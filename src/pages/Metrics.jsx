import { useState } from 'react';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, MetricCard } from '../components/ui.jsx';
import { StatusChart, TelemetryLegend } from '../components/Charts.jsx';
import { metricData } from '../data.js';

export default function Metrics({ trucks }) {
  const [selectedId, setSelectedId] = useState('TRK-106');
  const selected = trucks.find((t) => t.id === selectedId);
  const subtitle = selected ? `${selected.id} · ${selected.make}` : '';

  const handleChange = (event) => {
    setSelectedId(event.target.value);
  };

  const picker = (
    <label className="select-label">
      Vehicle
      <select id="metric-truck" value={selectedId} onChange={handleChange}>
        {trucks.map((t) => <option key={t.id} value={t.id}>{t.id} · {t.make}</option>)}
      </select>
    </label>
  );

  return (
    <DashFrame active="metrics">
      <PageHead eyebrow="Fleet operations" title="Vehicle metrics" subtitle={subtitle} right={picker} />
      <section className="metrics-layout">
        <div className="metrics-main">
          <div className="metric-grid">
            {metricData.map(([label, value, unit, percent, color]) => (
              <MetricCard key={label} label={label} value={value} unit={unit} percent={percent} color={color} />
            ))}
          </div>
          <article className="panel telemetry-panel">
            <div className="panel-head">
              <h2>Telemetry trends</h2>
              <TelemetryLegend compact />
            </div>
            <StatusChart />
          </article>
        </div>

        <aside className="panel assessment">
          <div className="panel-head">
            <div><h2>ML maintenance assessment</h2><p>Vehicle-specific breakdown risk assessment</p></div>
          </div>
          <div className="criticality">
            <div><b>Breakdown criticality</b><small>Sample model output</small></div>
            <strong>84 <small>/ 100</small></strong>
            <div className="meter"><i style={{ width: '84%' }} /></div>
            <p>Higher scores indicate greater concern, not a breakdown probability.</p>
          </div>
          <h3>Observed vehicle signals</h3>
          <div className="signal-row"><b>Brake pad wear</b><span>90% wear</span></div>
          <div className="signal-row"><b>Coolant temperature</b><span>98.5 °C · Rising</span></div>
          <div className="next-step">
            <b>Recommended next step</b>
            <p>Ask maintenance to inspect the brake pads and review the cooling system before clearing the truck for dispatch.</p>
          </div>
          <p className="assessment-note">Use the score to prioritize inspection. It does not confirm a fault or predict a breakdown time.</p>
        </aside>
      </section>
    </DashFrame>
  );
}
