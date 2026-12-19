import { useEffect, useRef, useState } from 'react';
import { getRulAlert } from './rulAlerts.js';

export function useReplay(enabled) {
  const [frames, setFrames] = useState([]);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [rate, setRate] = useState(4);
  const [source, setSource] = useState('');
  const [alerts, setAlerts] = useState([]);
  const lastAlertKey = useRef('');

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch(import.meta.env.BASE_URL + 'data/fleet-replay.json', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Could not load the CSV replay.');
        return response.json();
      })
      .then(data => { setFrames(data.frames); setSource(data.source); })
      .catch(err => { if (err.name !== 'AbortError') setError(err.message); });
    return () => controller.abort();
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !playing || !frames.length) return;
    if (index >= frames.length - 1) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setIndex(i => Math.min(i + 1, frames.length - 1)), 1000 / rate);
    return () => window.clearTimeout(timer);
  }, [enabled, playing, frames, index, rate]);

  useEffect(() => {
    if (!enabled) return;
    const alert = getRulAlert(frames[index]);
    const key = alert ? alert.status + ':' + alert.details.map(d => d.label).join(',') : '';
    if (key && key !== lastAlertKey.current) {
      setAlerts(previous => [alert, ...previous.filter(a => a.time !== alert.time || a.status !== alert.status)].slice(0, 5));
    }
    lastAlertKey.current = key;
  }, [enabled, frames, index]);

  const toggle = () => {
    if (!playing && index >= frames.length - 1) setIndex(0);
    setPlaying(!playing);
  };
  const restart = () => { lastAlertKey.current = ''; setAlerts([]); setIndex(0); setPlaying(true); };
  return { frames, frame: frames[index], index, setIndex, playing, toggle, restart, rate, setRate, error, source, alerts };
}
