import { useState } from 'react';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, Kpi, SampleTag, StatusPill } from '../components/ui.jsx';
import { cargoManifest, cargoStatus, matches } from '../data.js';

export default function Cargo({ trucks }) {
  const [selectedCargo, setSelectedCargo] = useState('TRK-104');
  const [query, setQuery] = useState('');

  const active = trucks.find((t) => t.id === selectedCargo) || trucks[3];
  const manifest = cargoManifest(active);

  return (
    <DashFrame active="cargo">
      <PageHead eyebrow="Fleet operations" title="Cargo tracking" subtitle="See what each truck is carrying, where it’s headed, and when it’s due." right={<SampleTag />} />

      <section className="kpi-grid three">
        <Kpi label="Fleet trucks" value="6" note="Trucks monitored" />
        <Kpi label="Trucks with cargo" value="3" note="Staged, loading, or in transit" />
        <Kpi label="In transit" value="1" note="En route to delivery" color="green-text" />
      </section>

      <section className="cargo-layout">
        <article className="panel">
          <div className="panel-head cargo-table-head">
            <div><h2>Cargo by truck</h2><p>Select a truck to review its manifest.</p></div>
            <label className="search-field">
              <input id="cargo-search" aria-label="Search cargo" placeholder="Search truck, shipment, or cargo" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Truck</th><th>Cargo</th><th>Shipment ID</th><th>Status</th><th>Delivery ETA</th></tr></thead>
              <tbody>
                {trucks.map((t) => (
                  <tr
                    key={t.id}
                    className={`selectable-row ${selectedCargo === t.id ? 'selected' : ''}`}
                    hidden={!matches(query, t.id, t.make, t.cargo, t.shipment, cargoStatus(t), t.eta)}
                    onClick={() => setSelectedCargo(t.id)}
                  >
                    <td><b>{t.id}</b><small>{t.make}</small></td>
                    <td>{t.cargo}</td>
                    <td>{t.shipment}</td>
                    <td><StatusPill text={cargoStatus(t)} /></td>
                    <td>{t.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-note">6 trucks shown · 3 with cargo</div>
        </article>

        <aside className="panel manifest">
          <div className="panel-head">
            <div><h2>Shipment manifest</h2><p>{active.id} · {manifest.shipment}</p></div>
            <StatusPill text={manifest.status} />
          </div>
          <div className="route-card">
            <span>Delivery route</span>
            <b>{manifest.route}</b>
            <small>{manifest.eta}</small>
          </div>
          <div className="signal-row"><b>Assigned driver</b><span>{active.assignedDriver || 'Unassigned'}</span></div>
          <div className="signal-row"><b>Device</b><span>{active.device}</span></div>
          <div className="items-title"><b>Cargo items</b><span>{manifest.items.length} line items</span></div>
          {manifest.items.length ? (
            manifest.items.map(([name, qty, weight]) => (
              <div className="cargo-item" key={name}>
                <div><b>{name}</b><small>{qty}</small></div>
                <span>{weight}</span>
              </div>
            ))
          ) : (
            <div className="empty-state">No cargo is assigned to this truck.</div>
          )}
          <div className="manifest-total"><b>Total: {manifest.total}</b><strong>{manifest.weight}</strong></div>
        </aside>
      </section>
    </DashFrame>
  );
}
