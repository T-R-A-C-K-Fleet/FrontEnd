import { useState } from 'react';

const locations = [
  ['TRK-108', 69.5, 50, 'North Hub → Riverside Depot', '42 km/h'],
  ['TRK-101', 15.5, 24, 'West Depot → Central Market', '38 km/h'],
  ['TRK-102', 26, 17, 'North Hub → Northside Retail', '35 km/h'],
  ['TRK-104', 60.5, 45, 'East Hub → Harbor Warehouse', '41 km/h'],
  ['TRK-105', 35.5, 81, 'Central Hub → South Depot', '0 km/h'],
  ['TRK-106', 76, 75, 'West Depot → North Hub', '0 km/h'],
];

export function MapGraphic({ compact = false, trucks = [] }) {
  const [selected, setSelected] = useState(0);
  const location = locations[selected];
  const truck = trucks.find(t => t.id === location[0]);
  return (
    <div className={'map-graphic ' + (compact ? 'compact' : 'large')}>
      {compact && <img className="map-preview-image" src="/assets/map-preview.png" alt="Fleet map preview" />}
      {!compact && <>
        {locations.map(([id, x, y], index) => (
          <button key={id} className="map-marker" style={{ left: x + '%', top: y + '%' }}
            aria-label={'View ' + id} onClick={() => setSelected(index)} />
        ))}
        <div className="map-callout" aria-live="polite">
          {truck?.assignedDriver && <small>Driver · {truck.assignedDriver}</small>}
          {truck?.status === 'Linked' && <small>Device · {truck.device}</small>}
          <strong>{location[0]} <span className="pill in-transit">● En route</span></strong>
          <span>{location[3]}</span>
          <small>{location[4]} · Updated just now</small>
        </div>
      </>}
    </div>
  );
}

export function TelemetryLegend() {
  return <div className="chart-legend">
    <span><i className="dot red" />Engine RPM&nbsp; 1130</span>
    <span><i className="dot blue" />Speed&nbsp; 128</span>
    <span><i className="dot green" />Coolant&nbsp; 99</span>
  </div>;
}

export function StatusChart() {
  return <div className="chart">
    <div className="chart-lines">
      <i /><i /><i />
      <svg viewBox="0 0 720 190" preserveAspectRatio="none" aria-label="Telemetry trends">
        <path d="M0 145 C85 132 112 112 170 96 S275 49 359 62 482 93 540 113 645 139 720 149" stroke="#e86c78" />
        <path d="M0 78 C70 94 140 111 165 137 S235 149 286 136 407 111 487 82 624 45 720 30" stroke="#4ca8e4" />
        <path d="M0 98 C120 96 125 99 145 68 S170 50 220 48 500 43 720 30" stroke="#4bc65f" />
      </svg>
    </div>
    <div className="chart-foot"><span>Earlier readings</span><span>Latest reading</span></div>
  </div>;
}

export function PerformanceChart() {
  return <div className="performance-chart">
    <div className="chart-labels">{['100%','95%','90%','85%'].map(v => <span key={v}>{v}</span>)}</div>
    <svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-label="Delivery performance for the last seven days">
      <path d="M0 0 L67 133 L133 0 L200 0 L267 120 L333 0 L400 0 V140 H0Z" fill="#e4efea" />
      <path d="M0 0 L67 133 L133 0 L200 0 L267 120 L333 0 L400 0" fill="none" stroke="#318065" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      {[[0,0],[67,133],[133,0],[200,0],[267,120],[333,0],[400,0]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" fill="#318065" stroke="white" strokeWidth="1" />)}
    </svg>
    <div className="day-labels">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}</div>
  </div>;
}
