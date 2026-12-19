import { DashFrame } from '../components/Layout.jsx';
import { PageHead, Kpi, SampleTag, StatusPill, FleetLegend } from '../components/ui.jsx';
import { MapGraphic, PerformanceChart } from '../components/Charts.jsx';
import { initialTrucks } from '../data.js';
import RulAlertDetails from '../components/RulAlertDetails.jsx';

export default function Overview({ trucks, replay }) {
  const changes = trucks.flatMap(truck => {
    const original = initialTrucks.find(t => t.id === truck.id);
    const entries = [];
    if (original && truck.device !== original.device) entries.push(`${truck.id} · Device ${truck.device} linked`);
    if (truck.assignedDriver) entries.push(`${truck.id} · Assigned to ${truck.assignedDriver}`);
    return entries;
  });
  const deliveries = [
    ['SHP-4204', 'TRK-104', 'Electrical supplies', '14:00', '14:20', 'At risk'],
    ['SHP-4201', 'TRK-101', 'Packaged foods', '16:30', '16:30', 'On track'],
    ['SHP-4202', 'TRK-102', 'Paper products', '17:30', '17:15', 'On track'],
  ];
  return (
    <DashFrame active="overview">
      <PageHead eyebrow="Fleet operations" title="Fleet overview" subtitle="Track vehicles, spot delivery delays, and prioritize maintenance." right={<SampleTag />} />
      <section className="kpi-grid four">
        <Kpi label="Active trucks" value="22" note="En route · 32 tracked" color="blue-text" />
        <Kpi label="On-time deliveries" value="96%" note="48 of 50 · Last 7 days" color="green-text" />
        <Kpi label="Deliveries at risk" value="1" note="Of 3 due today" color="orange-text" />
        <Kpi label="ML maintenance flags" value="2" note="Ranked by criticality" color="red-text" />
      </section>
      {!!replay?.alerts?.length && <section className="panel simulation-alerts" aria-label="RUL simulation alerts">
        <div className="panel-head">
          <div><h2>RUL simulation alerts</h2><p>Recent events from the CSV replay</p></div>
          <a href="#/metrics" className="sample-tag">View metrics</a>
        </div>
        <div className="simulation-alert-list">
          {replay.alerts.slice(0, 3).map(alert => <article key={alert.time + alert.status}>
            <p className="alert-timestamp">{alert.vehicle} · {alert.time}</p>
            <RulAlertDetails alert={alert} />
          </article>)}
        </div>
      </section>}
      <section className="overview-grid">
        <article className="panel map-panel">
          <div className="panel-head">
            <div><h2>Live tracking map</h2><p>Vehicle locations and trip status</p></div>
            <a href="#/map" className="sample-tag">Map preview</a>
          </div>
          <MapGraphic compact />
          <FleetLegend />
        </article>
        <article className="panel performance-panel">
          <div className="panel-head">
            <div><h2>Delivery performance</h2><p>Daily share delivered on time</p></div>
            <span className="sample-tag">Last 7 days</span>
          </div>
          <PerformanceChart />
          <div className="performance-foot"><b>48 on time · 2 late</b><span>50 completed deliveries</span></div>
        </article>
      </section>
      <section className="overview-grid lower-grid">
        <article className="panel">
          <div className="panel-head"><h2>Today’s deliveries</h2><span className="muted">3 scheduled · 1 at risk</span></div>
          <div className="table-wrap"><table>
            <thead><tr>{['Shipment','Truck','Cargo','Due','ETA','Status'].map(v => <th key={v}>{v}</th>)}</tr></thead>
            <tbody>{deliveries.map(row => <tr key={row[0]}>{row.map((v,i) => <td key={i}>{i === 5 ? <StatusPill text={v} /> : i === 0 ? <b>{v}</b> : v}</td>)}</tr>)}</tbody>
          </table></div>
        </article>
        <article className="panel maintenance-panel">
          <div className="panel-head"><h2>ML maintenance predictions</h2><span className="sample-tag">Model sample</span></div>
          <p className="panel-description">Trucks prioritized by breakdown criticality score</p>
          {[['TRK-120 · Oil pressure dropping','Confirm vehicle status with the driver.','92 / 100'],['TRK-106 · Brake wear and rising coolant temperature','Confirm a maintenance inspection.','84 / 100']].map(([title, description, score], i) =>
            <div className="prediction" key={title}><div><b>{title}</b><small>{description}</small></div><span className={'pill ' + (i ? 'attention' : 'high')}>{score}</span></div>
          )}
        </article>
      </section>
      {changes.length > 0 && <section className="panel fleet-changes">
        <div className="panel-head"><div><h2>Fleet updates</h2><p>Shared fleet changes</p></div></div>
        {changes.map(change => <div className="signal-row" key={change}>{change}</div>)}
      </section>}
    </DashFrame>
  );
}
