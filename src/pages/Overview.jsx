import Icon from '../components/Icon.jsx';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, Kpi, SampleTag, StatusPill, FleetLegend } from '../components/ui.jsx';
import { MapGraphic, PerformanceChart } from '../components/Charts.jsx';

function DeliveryTable({ trucks }) {
  const rows = [
    [trucks[0], 'Central Market', 'Staged'],
    [trucks[1], 'Northside Retail', 'Loading'],
    [trucks[3], 'Harbor Warehouse', 'In transit'],
  ];
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Truck</th><th>Shipment</th><th>Destination</th><th>Status</th><th>ETA</th></tr></thead>
        <tbody>
          {rows.map(([t, destination, status]) => (
            <tr key={t.id}>
              <td><b>{t.id}</b><small>{t.short}</small></td>
              <td>{t.shipment}</td>
              <td>{destination}</td>
              <td><StatusPill text={status} /></td>
              <td>{t.eta.replace('Today, ', '')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Overview({ trucks }) {
  return (
    <DashFrame active="overview">
      <PageHead eyebrow="Fleet operations" title="Fleet overview" subtitle="Track vehicles, spot delivery delays, and prioritize maintenance." right={<SampleTag />} />

      <section className="kpi-grid four">
        <Kpi label="Vehicles en route" value="22" note="Across 4 active routes" color="blue-text" />
        <Kpi label="On-time deliveries" value="96%" note="+4% this week" color="green-text" />
        <Kpi label="Vehicles needing attention" value="1" note="Requires review" color="orange-text" />
        <Kpi label="Maintenance flags" value="2" note="Due this week" color="red-text" />
      </section>

      <section className="overview-grid">
        <article className="panel map-panel">
          <div className="panel-head">
            <div><h2>Live tracking map</h2><p>Current location for your active vehicles.</p></div>
            <a href="#/map" className="text-link">Open map <Icon name="arrow" size={16} /></a>
          </div>
          <MapGraphic compact />
          <FleetLegend />
        </article>

        <article className="panel performance-panel">
          <div className="panel-head">
            <div><h2>Delivery performance</h2><p>Last 7 days</p></div>
            <select aria-label="Delivery performance period" defaultValue="Last 7 days">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <PerformanceChart />
          <div className="performance-foot">
            <strong>96% <small>on time</small></strong>
            <span>+4% from last week</span>
          </div>
        </article>
      </section>

      <section className="overview-grid lower-grid">
        <article className="panel">
          <div className="panel-head">
            <div><h2>Today's deliveries</h2><p>Latest shipment activity</p></div>
            <a href="#/cargo" className="text-link">View all <Icon name="arrow" size={16} /></a>
          </div>
          <DeliveryTable trucks={trucks} />
        </article>

        <article className="panel maintenance-panel">
          <div className="panel-head">
            <div><h2>ML maintenance predictions</h2><p>Sample model output</p></div>
            <StatusPill text="2 due" type="attention" />
          </div>
          <div className="prediction">
            <div><b>TRK-106</b><span>Brake pad wear</span></div>
            <strong>High</strong>
            <small>Inspection recommended this week</small>
          </div>
          <div className="prediction">
            <div><b>TRK-102</b><span>Coolant temperature</span></div>
            <strong className="medium">Medium</strong>
            <small>Monitor next scheduled route</small>
          </div>
          <a href="#/metrics" className="button button-outline small-button">Review vehicle metrics</a>
        </article>
      </section>
    </DashFrame>
  );
}
