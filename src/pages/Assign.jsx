import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, SampleTag } from '../components/ui.jsx';
import AssignmentTable from '../components/AssignmentTable.jsx';
import { availableDevices } from '../data.js';

export default function Assign({ trucks, selectedTruck, setSelectedTruck, linkDevice }) {
  const [query, setQuery] = useState('');
  const [device, setDevice] = useState('');
  const [feedback, setFeedback] = useState('');

  const available = trucks.filter((t) => t.device === '—');
  const current = available.find((t) => t.id === selectedTruck);
  const devices = availableDevices(trucks);
  const deviceValue = devices.includes(device) ? device : devices[0] ?? '';

  const handleAssign = () => {
    if (!current || !deviceValue) return;
    linkDevice(current.id, deviceValue);
    setFeedback(`${current.id} is now linked to ${deviceValue}.`);
    setSelectedTruck(available.find((t) => t.id !== current.id)?.id ?? '');
  };

  return (
    <DashFrame active="assign">
      <PageHead eyebrow="Fleet management" title="Assign a truck" subtitle="Choose a truck from your fleet to activate." right={<SampleTag />} />
      <section className="assign-layout">
        <article className="panel">
          <div className="panel-head">
            <div><h2>Fleet trucks</h2><p>Search by truck ID, VIN, make, or model.</p></div>
            <span className="muted">{trucks.length} vehicles</span>
          </div>
          <label className="search-field">
            <Icon name="search" size={18} />
            <input id="truck-search" placeholder="Search fleet" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <AssignmentTable trucks={trucks} selectedTruck={selectedTruck} onSelect={setSelectedTruck} query={query} />
          <div className="table-note">Only unlinked trucks can be assigned an IoT device.</div>
        </article>

        <aside className="panel assign-details">
          <div className="panel-head">
            <div><h2>Assignment details</h2><p>Link an IoT device to a truck.</p></div>
          </div>
          <label className="field-label">
            Select a truck
            <select id="assign-truck" value={current?.id ?? ''} onChange={(e) => setSelectedTruck(e.target.value)}>
              {!current && <option value="">No truck selected</option>}
              {available.map((t) => <option key={t.id} value={t.id}>{t.id} · {t.short}</option>)}
            </select>
          </label>
          <div className="truck-summary">
            <span>Selected truck</span>
            <strong>{current ? `${current.id} · ${current.make}` : 'No unlinked trucks'}</strong>
            {current && <small>VIN {current.vin}</small>}
          </div>
          <label className="field-label">
            Available IoT device
            <select id="assign-device" value={deviceValue} onChange={(e) => setDevice(e.target.value)}>
              {!devices.length && <option value="">No devices available</option>}
              {devices.map((d) => <option key={d} value={d}>{d} · Available</option>)}
            </select>
          </label>
          <button className="button button-blue full-button" id="assign-button" disabled={!current || !deviceValue} onClick={handleAssign}>Assign truck</button>
          <div className="inline-feedback" id="assign-feedback" aria-live="polite">{feedback}</div>
          <div className="info-note">
            <Icon name="box" size={19} />
            <span>New trucks appear here after they are added to your fleet.</span>
          </div>
        </aside>
      </section>
    </DashFrame>
  );
}
