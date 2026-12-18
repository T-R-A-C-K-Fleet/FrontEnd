import { StatusPill } from './ui.jsx';
import { matches } from '../data.js';

export function assignmentStatus(truck) {
  if (truck.assignedDriver || truck.id === 'TRK-104') return 'Assigned';
  if (truck.id === 'TRK-106') return 'In maintenance';
  return 'Available';
}

export default function AssignmentTable({ trucks, selectedTruck, onSelect, query = '', mode = 'admin' }) {
  const assigning = mode === 'assign';
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th className="radio-cell"></th>{(assigning ? ['Truck ID','Make','Model','VIN','Status'] : ['Truck ID','Make and model','VIN','Device ID','Status']).map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {trucks.map(t => {
            const status = assigning ? assignmentStatus(t) : t.status;
            const selectable = assigning ? status === 'Available' : t.device === '—';
            return (
              <tr key={t.id} className={'selectable-row ' + (t.id === selectedTruck ? 'selected' : '')}
                hidden={!matches(query, t.id, t.make, t.vin, t.device, status)}
                onClick={() => { if (selectable) onSelect(t.id); }}>
                <td className="radio-cell">
                  {selectable ? <input type="radio" name={'selected-' + mode} checked={t.id === selectedTruck}
                    onChange={() => onSelect(t.id)} aria-label={'Select ' + t.id} /> : assigning ? '–' : null}
                </td>
                <td><b>{t.id}</b></td>
                <td>{assigning ? t.short : t.make}</td>
                {assigning && <td>{t.make.slice(t.short.length).trim()}</td>}
                <td>{t.vin}</td>
                {!assigning && <td>{t.device}</td>}
                <td><StatusPill text={status} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
