import { useEffect, useState } from 'react';

export function useReplay() {
  const [frames, setFrames] = useState([]);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [rate, setRate] = useState(4);
  const [source, setSource] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch(import.meta.env.BASE_URL + 'data/fleet-replay.json', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Could not load the CSV replay.');
        return response.json();
      })
      .then(data => { setFrames(data.frames); setSource(data.source); })
      .catch(err => { if (err.name !== 'AbortError') setError(err.message); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!playing || !frames.length) return;
    if (index >= frames.length - 1) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setIndex(i => Math.min(i + 1, frames.length - 1)), 1000 / rate);
    return () => window.clearTimeout(timer);
  }, [playing, frames, index, rate]);

  const toggle = () => {
    if (!playing && index >= frames.length - 1) setIndex(0);
    setPlaying(!playing);
  };
  const restart = () => { setIndex(0); setPlaying(true); };
  return { frames, frame: frames[index], index, setIndex, playing, toggle, restart, rate, setRate, error, source };
}
