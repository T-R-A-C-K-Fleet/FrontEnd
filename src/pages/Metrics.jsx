import { useState } from 'react';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, MetricCard } from '../components/ui.jsx';
import { getRulAlert } from '../rulAlerts.js';
import RulAlertDetails from '../components/RulAlertDetails.jsx';

const signals = [
  ['rpm', 'Engine RPM', 'rpm', 8000, '#e86c78'],
  ['speed', 'Speed', 'km/h', 200, '#4599e2'],
  ['coolant', 'Coolant temp', '°C', 120, '#26a968'],
  ['load', 'Engine load', '%', 100, '#ee9437'],
  ['throttle', 'Throttle', '%', 100, '#a05bb3'],
  ['intake', 'Intake air temp', '°C', 100, '#28b6c0'],
  ['maf', 'Air flow (MAF)', 'g/s', 100, '#d9ad38'],
  ['fuel', 'Fuel level', '%', 100, '#76b932'],
  ['voltage', 'Module voltage', 'V', 16, '#d7659b'],
];

function Trend({ frames, index }) {
  const [signal, setSignal] = useState('speed');
  const meta = signals.find(s => s[0] === signal);
  const samples = frames.slice(Math.max(0, index - 59), index + 1)
    .filter(f => Number.isFinite(f[signal]));
  const values = samples.map(f => f[signal]);
  const low = values.length ? Math.min(...values) : 0;
  const high = values.length ? Math.max(...values) : 0;
  const span = high - low || 1;
  const points = samples.map((f, i) => `${10 + 700 * i / Math.max(1, samples.length - 1)},${165 - 140 * (f[signal] - low) / span}`).join(' ');
  return <article className="panel telemetry-panel">
    <div className="panel-head">
      <div><h2>Telemetry trends</h2><p>Last 60 replay samples</p></div>
      <select aria-label="Trend signal" className="replay-select" value={signal} onChange={e => setSignal(e.target.value)}>
        {signals.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </div>
    <div className="chart-lines"><i /><i /><i />
      <svg viewBox="0 0 720 190" preserveAspectRatio="none" role="img" aria-label={meta[1] + ' trend'}>
        <polyline points={points} fill="none" stroke={meta[4]} strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
    <div className="chart-foot"><span>Range {low.toFixed(1)}–{high.toFixed(1)} {meta[2]}</span><span>Latest reading</span></div>
  </article>;
}

function RulAssessment({ frame }) {
  const rul = frame?.rul;
  const estimate = !rul || rul.status === 'calibrating' ? 'Calibrating'
    : rul.status === 'failed' ? 'Threshold reached'
    : rul.rul_s == null ? 'No finite estimate'
    : rul.rul_s >= 3600 ? '1 hour or more'
    : `${Math.round(rul.rul_s)} s`;
  return <aside className="panel assessment">
    <div className="panel-head"><div><h2>RUL assessment</h2><p>Demo baseline estimator</p></div></div>
    <div className="health-percentage">
      <span>Health index</span>
      <strong>{rul?.health_index == null ? '—' : Math.round(rul.health_index * 100) + '%'}</strong>
      <div className="meter"><i style={{ width: (rul?.health_index ?? 0) * 100 + '%', background: '#26a968' }} /></div>
    </div>
    <div className="criticality">
      <div><b>Remaining useful life</b><small>Heuristic estimate</small></div>
      <strong className="rul-estimate">{estimate}</strong>
      <p>Status · {rul?.status || 'calibrating'}</p>
    </div>
    <RulAlertDetails alert={getRulAlert(frame)} />
    <h3>Health scores</h3>
    {[['Coolant', rul?.scores?.coolant],
      ['Voltage', rul?.scores?.voltage], ['Airflow', rul?.scores?.airflow]].map(([label, value]) =>
      <div className="signal-row" key={label}><b>{label}</b><span>{value == null ? '—' : Math.round(value * 100) + '%'}</span></div>)}
    <p className="assessment-note">These scores are simulated from threshold rules. The CSV has no ground-truth RUL labels.</p>
  </aside>;
}

export default function Metrics({ trucks, replay }) {
  const { frame, frames } = replay;
  const truck = trucks.find(t => t.id === frame?.vehicle_id);
  return <DashFrame active="metrics">
    <PageHead eyebrow="Fleet operations" title="Vehicle metrics" subtitle={frame ? frame.vehicle_id + ' · CSV replay' : 'CSV vehicle simulation'} />
    <section className="panel replay-controls">
      <div><b>CSV simulation</b><small>{frame?.time || 'Loading readings…'} · {frames.length ? replay.index + 1 : 0} / {frames.length}</small></div>
      <button className="button button-blue" onClick={replay.toggle} disabled={!frames.length}>{replay.playing ? 'Pause' : 'Play'}</button>
      <button className="button" onClick={replay.restart} disabled={!frames.length}>Restart</button>
      <label>Rate <select className="replay-select" value={replay.rate} onChange={e => replay.setRate(Number(e.target.value))}>
        {[1, 4, 10].map(n => <option key={n} value={n}>{n}×</option>)}
      </select></label>
      <input aria-label="Replay position" type="range" min="0" max={Math.max(0, frames.length - 1)}
        value={replay.index} onChange={e => replay.setIndex(Number(e.target.value))} disabled={!frames.length} />
    </section>
    {replay.error && <p role="alert">{replay.error}</p>}
    {truck && <p className="vehicle-context">Device · {truck.device} · Driver · {truck.assignedDriver || 'Unassigned'}</p>}
    {frame && <section className="metrics-layout">
      <div className="metrics-main">
        <div className="metric-grid">{signals.map(([key, label, unit, max, color]) =>
          <MetricCard key={key} label={label} value={frame[key] ?? '—'} unit={unit}
            percent={Math.max(0, Math.min(100, (frame[key] || 0) / max * 100))} color={color} />)}</div>
        <Trend frames={frames} index={replay.index} />
      </div>
      <RulAssessment frame={frame} />
    </section>}
  </DashFrame>;
}
