import { StatusPill } from './ui.jsx';
import { matches } from '../data.js';

// Used by both "Assign a truck" and the admin dashboard.
export default function AssignmentTable({ trucks, selectedTruck, onSelect, query = '' }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th></th><th>Truck ID</th><th>Make and model</th><th>VIN</th><th>Device ID</th><th>Status</th></tr>
        </thead>
        <tbody>
          {trucks.map((t) => (
            <tr
              key={t.id}
              className={`selectable-row ${t.id === selectedTruck ? 'selected' : ''}`}
              hidden={!matches(query, t.id, t.make, t.vin, t.device, t.status)}
              onClick={() => { if (t.device === '—') onSelect(t.id); }}
            >
              <td>
                <input type="radio" name="selected-truck" value={t.id} checked={t.id === selectedTruck} disabled={t.device !== '—'} onChange={() => onSelect(t.id)} aria-label={`Select ${t.id}`} />
              </td>
              <td><b>{t.id}</b></td>
              <td>{t.make}</td>
              <td>{t.vin}</td>
              <td>{t.device}</td>
              <td><StatusPill text={t.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
