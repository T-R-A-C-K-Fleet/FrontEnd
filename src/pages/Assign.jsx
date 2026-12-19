import { useState } from 'react';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, SampleTag, StatusPill } from '../components/ui.jsx';
import AssignmentTable, { assignmentStatus } from '../components/AssignmentTable.jsx';
import { availableDrivers } from '../data.js';

export default function Assign({ trucks, assignTruck }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('TRK-101');
  const [driver, setDriver] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const current = trucks.find(t => t.id === selected && assignmentStatus(t) === 'Available');
  const available = trucks.filter(t => assignmentStatus(t) === 'Available');
  const freeDrivers = availableDrivers(trucks);
  const currentDriver = freeDrivers.find(([name]) => name === driver) || freeDrivers[0];
  const handleAssign = async () => {
    if (!current || !currentDriver || saving) return;
    setSaving(true);
    const saved = await assignTruck(current.id, currentDriver[0]);
    setSaving(false);
    if (!saved) {
      setFeedback('Assignment could not be saved.');
      return;
    }
    setFeedback(current.id + ' assigned to ' + currentDriver[0] + '.');
    setDriver('');
    setSelected(available.find(t => t.id !== current.id)?.id ?? '');
  };

  return (
    <DashFrame active="assign">
      <PageHead eyebrow="Fleet management" title="Assign a truck" subtitle="Choose a truck from your fleet to assign to a driver." right={<SampleTag />} />
      <section className="assign-layout">
        <article className="panel flush-panel">
          <div className="assign-panel-head">
            <div className="panel-head"><h2>Fleet trucks</h2><span className="muted">{available.length} available&nbsp; / &nbsp;{trucks.length} total</span></div>
            <label className="search-field"><input aria-label="Search fleet trucks" placeholder="Search by truck ID, VIN, make, or model" value={query} onChange={e => setQuery(e.target.value)} /></label>
          </div>
          <AssignmentTable mode="assign" trucks={trucks} selectedTruck={selected} onSelect={setSelected} query={query} />
          <div className="table-note">Only available trucks can be assigned.</div>
        </article>
        <aside className="panel assign-details">
          <div className="panel-head"><div><h2>Assignment details</h2><p>Review the driver and truck before assigning.</p></div></div>
          <label className="field-label">Driver
            <div className="driver-select">
              <strong>{currentDriver?.[0] || 'No available drivers'}</strong><small>{currentDriver?.[1] || 'All drivers are assigned'}</small>
              <select aria-label="Driver" value={currentDriver?.[0] || ''} disabled={!currentDriver || saving} onChange={e => setDriver(e.target.value)}>
                {!currentDriver && <option value="">No available drivers</option>}
                {freeDrivers.map(([name]) => <option key={name} value={name}>{name}</option>)}
              </select>
            </div>
          </label>
          <div className="selected-truck-label">Selected truck</div>
          <div className="truck-summary">
            {current ? <>
              <div><strong>{current.id}</strong><StatusPill text="Available" /></div>
              {[['Make',current.short],['Model',current.make.slice(current.short.length).trim()],['VIN',current.vin]].map(([label,value]) =>
                <div key={label}><span>{label}</span><b>{value}</b></div>)}
            </> : <strong>No available truck</strong>}
          </div>
          <button className="button button-blue full-button" disabled={!current || !currentDriver || saving} onClick={handleAssign}>Assign truck</button>
          {feedback && <p className="inline-feedback" aria-live="polite">{feedback}</p>}
        </aside>
      </section>
      <section className="panel fleet-changes">
        <div className="panel-head"><h2>Current assignments</h2></div>
        {trucks.filter(t => t.assignedDriver).map(t => <div className="signal-row" key={t.id}>
          <b>{t.id} · {t.assignedDriver}</b>
          <button className="button" onClick={async () => {
            setFeedback(await assignTruck(t.id, '') ? 'Assignment removed.' : 'Assignment could not be saved.');
          }}>Remove</button>
        </div>)}
        {!trucks.some(t => t.assignedDriver) && <p className="empty-state">No new assignments.</p>}
      </section>
    </DashFrame>
  );
}
