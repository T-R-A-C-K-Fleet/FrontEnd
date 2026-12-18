import { mapPins } from '../data.js';

export function MapGraphic({ compact = false }) {
  return (
    <div className={`map-graphic ${compact ? 'compact' : ''}`}>
      <svg viewBox="0 0 1200 650" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map showing truck locations and delivery routes">
        <rect width="1200" height="650" fill="#e8dfcf" />
        <path d="M-20 475C135 440 210 586 357 543s244-89 380-34 281 104 488 35" fill="none" stroke="#91bde0" strokeWidth="38" />
        <path d="M778-30c-18 144-58 199-30 302s113 111 120 224-42 127-54 186" fill="none" stroke="#91bde0" strokeWidth="35" />
        <path d="M-10 120 240 250 470 198 680 335 920 260 1210 365M-10 335 190 290 350 120 535 70 740 140 920 68 1210 175M70 660 150 490 315 420 460 600 585 490 760 530 905 405 1110 590M225-20 255 160 190 290 255 470 225 670M510-20 490 185 560 360 525 620M1035-20 980 170 1040 365 980 650" fill="none" stroke="#fffaf2" strokeWidth="11" />
        <path d="M0 120 240 250 470 198 680 335 920 260 1200 365M0 335 190 290 350 120 535 70 740 140 920 68 1200 175M70 650 150 490 315 420 460 600 585 490 760 530 905 405 1110 590" fill="none" stroke="#7799b2" strokeWidth="5" />
        <path d="m535 70 205 70 153 123-13 101-195-29-120-142Z" fill="none" stroke="#245a98" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 120 240 250 470 198M0 335 190 290 350 120 535 70M70 650 150 490 315 420 460 600" fill="none" stroke="#fff" strokeWidth="2" opacity=".7" />
        {mapPins.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r={i === 5 ? 23 : 18} fill={i === 6 || i === 12 ? '#a1431d' : i === 8 ? '#426174' : '#245a98'} stroke="white" strokeWidth="4" />
            <path d="M-10 -3h13v9h-13zM3 0h5l4 4v2H3z" fill="none" stroke="white" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="-6" cy="8" r="2.2" fill="white" />
            <circle cx="7" cy="8" r="2.2" fill="white" />
          </g>
        ))}
      </svg>
      <div className="map-callout">
        <strong>TRK-108 <span className="pill in-transit">● En route</span></strong>
        <span>North Hub → Riverside Depot</span>
        <small>42 km/h&nbsp; · &nbsp;Updated just now</small>
      </div>
    </div>
  );
}

export function TelemetryLegend({ compact = false }) {
  return (
    <div className={`chart-legend ${compact ? 'compact-legend' : ''}`.trim()}>
      <span><i className="dot red" />Engine RPM&nbsp; 1130</span>
      <span><i className="dot blue" />Speed&nbsp; 128</span>
      <span><i className="dot green" />Coolant&nbsp; 99</span>
    </div>
  );
}

export function StatusChart() {
  return (
    <div className="chart">
      <div className="chart-lines">
        <i /><i /><i />
        <svg viewBox="0 0 720 190" preserveAspectRatio="none">
          <path d="M0 145 C85 132 112 112 170 96 S275 49 359 62 482 93 540 113 645 139 720 149" stroke="#e86c78" />
          <path d="M0 78 C70 94 140 111 165 137 S235 149 286 136 407 111 487 82 624 45 720 30" stroke="#4599e2" />
          <path d="M0 112 C120 110 148 102 183 57 S269 61 365 55 500 50 720 28" stroke="#43bd6d" />
        </svg>
      </div>
      <TelemetryLegend />
      <div className="chart-foot"><span>Earlier readings</span><span>Latest reading</span></div>
    </div>
  );
}

export function PerformanceChart() {
  return (
    <div className="performance-chart">
      <div className="chart-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div>
      <svg viewBox="0 0 400 210" preserveAspectRatio="none">
        <path d="M0 138 65 114 130 132 195 75 260 91 330 48 400 64" fill="none" stroke="#245a98" strokeWidth="4" />
        <path d="M0 138 65 114 130 132 195 75 260 91 330 48 400 64V210H0Z" fill="#eaf2fb" />
      </svg>
      <div className="day-labels">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
      </div>
    </div>
  );
}
