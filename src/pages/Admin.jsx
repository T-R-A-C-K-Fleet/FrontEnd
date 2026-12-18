import { useState } from 'react';
import { DashFrame } from '../components/Layout.jsx';
import { PageHead, Kpi, SampleTag, StatusPill } from '../components/ui.jsx';
import AssignmentTable from '../components/AssignmentTable.jsx';
import { availableDevices } from '../data.js';

export default function Admin({ trucks, selectedTruck, setSelectedTruck, linkDevice, inviteNotice, setInviteNotice }) {
  const [device, setDevice] = useState('');
  const [feedback, setFeedback] = useState('');
  const [unlinkId, setUnlinkId] = useState('');

  const selected = trucks.find((t) => t.id === selectedTruck && t.device === '—');
  const devices = availableDevices(trucks);
  const deviceValue = devices.includes(device) ? device : devices[0] ?? '';
  const linkedCount = trucks.filter((t) => t.device !== '—').length;
  const linked = trucks.filter(t => t.status === 'Linked');
  const unlinkTruck = linked.find(t => t.id === unlinkId) || linked[0];

  const handleLink = async () => {
    if (!selected || !deviceValue) return;
    if (!await linkDevice(selected.id, deviceValue)) {
      setFeedback('Device link could not be saved.');
      return;
    }
    setFeedback(`${selected.id} has been linked to ${deviceValue}.`);
    setSelectedTruck(trucks.find((t) => t.device === '—' && t.id !== selected.id)?.id ?? '');
  };

  const handleInvite = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setInviteNotice(`Invitation sent to ${data.get('email')}.`);
    event.currentTarget.reset();
  };

  return (
    <DashFrame active="admin">
      <PageHead eyebrow="Fleet administration" title="Admin dashboard" subtitle="Link trucks to IoT devices and manage access to your fleet workspace." right={<SampleTag />} />

      <section className="kpi-grid four">
        <Kpi label="Fleet trucks" value="6" note="Truck records" />
        <Kpi label="Linked trucks" value={linkedCount} note="Device assigned" color="green-text" />
        <Kpi label="Unlinked trucks" value={trucks.length - linkedCount} note="Need a device" color="orange-text" />
        <Kpi label="Pending invites" value="1" note="Awaiting acceptance" />
      </section>

      <section className="admin-layout">
        <article className="panel">
          <div className="panel-head">
            <div><h2>Truck-device assignments</h2><p>Select an unlinked truck to pair it with an available IoT device.</p></div>
          </div>
          <AssignmentTable trucks={trucks} selectedTruck={selectedTruck} onSelect={setSelectedTruck} />
          <div className="admin-link-row">
            <div>
              <span>Selected truck</span>
              <strong>{selected ? `${selected.id} · ${selected.make}` : 'No unlinked trucks'}</strong>
            </div>
            <select id="admin-device" value={deviceValue} onChange={(e) => setDevice(e.target.value)}>
              {!devices.length && <option value="">No devices available</option>}
              {devices.map((d) => <option key={d} value={d}>{d} · Available</option>)}
            </select>
            <button className="button button-blue" id="admin-link" disabled={!selected || !deviceValue} onClick={handleLink}>Link device</button>
          </div>
          <div className="inline-feedback" id="admin-feedback" aria-live="polite">{feedback}</div>
          {unlinkTruck && <div className="admin-link-row">
            <label>Linked truck
              <select value={unlinkTruck.id} onChange={e => setUnlinkId(e.target.value)}>
                {linked.map(t => <option key={t.id} value={t.id}>{t.id} · {t.device}</option>)}
              </select>
            </label>
            <button className="button" onClick={async () => {
              setFeedback(await linkDevice(unlinkTruck.id, '') ? 'Device unlinked.' : 'Device change could not be saved.');
            }}>Unlink device</button>
          </div>}
        </article>

        <aside className="admin-side">
          <article className="panel invite-panel">
            <div className="panel-head">
              <div><h2>Invite a user</h2><p>Send an invite to set up a fleet account.</p></div>
            </div>
            <form id="invite-form" onSubmit={handleInvite}>
              <div className="field-row">
                <label>First name<input name="first" placeholder="Alex" required /></label>
                <label>Last name<input name="last" placeholder="Rivera" required /></label>
              </div>
              <label>Work email<input type="email" name="email" placeholder="alex.rivera@example.com" required /></label>
              <label>
                Role
                <select name="role" defaultValue="Fleet manager">
                  <option>Fleet manager</option>
                  <option>Dispatcher</option>
                  <option>Maintenance</option>
                  <option>Driver</option>
                </select>
              </label>
              <button className="button button-blue full-button">Send invitation</button>
              <p className="inline-feedback" id="invite-feedback" aria-live="polite">{inviteNotice}</p>
            </form>
          </article>
          <article className="panel pending-card">
            <b>Pending invitation</b>
            <div>
              <div><strong>Morgan Lee</strong><small>Dispatcher · Sent today</small></div>
              <StatusPill text="Pending" />
            </div>
          </article>
        </aside>
      </section>
    </DashFrame>
  );
}
