// Small presentational building blocks shared by the dashboard pages.

export function StatusPill({ text, type = '' }) {
  return <span className={`pill ${type || text.toLowerCase().replaceAll(' ', '-')}`}>{text}</span>;
}

export function PageHead({ eyebrow, title, subtitle, right = null }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {right}
    </div>
  );
}

export function Kpi({ label, value, note, color = '' }) {
  return (
    <article className="kpi-card">
      <div>
        <span>{label}</span>
        <strong className={color}>{value}</strong>
      </div>
      <small>{note}</small>
    </article>
  );
}

export const SampleTag = () => <span className="sample-tag">Sample fleet data</span>;

export function MetricCard({ label, value, unit, percent, color }) {
  return (
    <article className="metric-card">
      <span>{label}</span>
      <strong style={{ color }}>{value}<small>{unit}</small></strong>
      <div className="meter"><i style={{ width: `${percent}%`, background: color }} /></div>
    </article>
  );
}

export function FleetLegend({ className = '', children }) {
  return (
    <div className={`map-legend ${className}`.trim()}>
      <b>Fleet status</b>
      <span><i className="dot blue" />22 En route</span>
      <span><i className="dot slate" />6 Idle</span>
      <span><i className="dot orange" />4 Delayed</span>
      {children}
    </div>
  );
}
