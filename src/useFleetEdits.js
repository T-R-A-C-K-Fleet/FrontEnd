import { useCallback, useEffect, useState } from 'react';
import { initialTrucks } from './data.js';

const oldKey = 'track-fleet-edits-v1';
const endpoint = '/api/fleet-edits';

async function request(path = '', options) {
  const response = await fetch(endpoint + path, options);
  if (!response.ok) throw new Error(`Fleet changes unavailable (${response.status}).`);
  return response.json();
}

function applyEdits(edits) {
  return initialTrucks.map(truck => {
    const edit = edits.find(e => e.truckId === truck.id);
    if (!edit) return truck;
    const device = edit.device == null ? truck.device : edit.device || '\u2014';
    return { ...truck, device, status: edit.device == null ? truck.status : edit.device ? 'Linked' : 'Unlinked',
      assignedDriver: edit.driver || undefined };
  });
}

async function writeField(id, field, value) {
  return request(`/${encodeURIComponent(id)}/${field}`, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value: value || '' }),
  });
}

export function useFleetEdits(enabled) {
  const [trucks, setTrucks] = useState(initialTrucks);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    let busy = false;
    let migrated = false;
    const refresh = async () => {
      if (busy) return;
      busy = true;
      try {
        let edits = await request();
        if (!active) return;
        if (!migrated) {
          const saved = (() => {
            try { return JSON.parse(localStorage.getItem(oldKey)); } catch { return null; }
          })();
          if (Array.isArray(saved)) {
            for (const truck of initialTrucks) {
              const local = saved.find(t => t.id === truck.id);
              const remote = edits.find(e => e.truckId === truck.id);
              if (!local) continue;
              if (remote?.device == null && local.device && local.device !== truck.device)
                await writeField(truck.id, 'device', local.device);
              if (remote?.driver == null && local.assignedDriver)
                await writeField(truck.id, 'driver', local.assignedDriver);
            }
            edits = await request();
            localStorage.removeItem(oldKey);
          }
          migrated = true;
        }
        if (active) { setTrucks(applyEdits(edits)); setError(''); }
      } catch (failure) {
        if (active) setError(failure instanceof TypeError
          ? 'Could not connect to the backend.'
          : 'Could not load fleet changes. ' + failure.message);
      } finally { busy = false; }
    };
    refresh();
    const timer = window.setInterval(refresh, 5000);
    window.addEventListener('focus', refresh);
    return () => { active = false; window.clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, [enabled]);

  const save = useCallback(async (id, field, value) => {
    try {
      const edit = await writeField(id, field, value);
      setTrucks(list => {
        const updated = applyEdits([edit]).find(t => t.id === id);
        const current = list.find(t => t.id === id);
        if (!updated || !current) return list;
        return list.map(t => t.id === id ? (field === 'device'
          ? { ...t, device: updated.device, status: updated.status }
          : { ...t, assignedDriver: updated.assignedDriver }) : t);
      });
      setError('');
      return true;
    } catch (failure) {
      setError(failure instanceof TypeError
        ? 'Could not connect to the backend.'
        : 'Could not save the fleet change. ' + failure.message);
      return false;
    }
  }, []);
  return { trucks, error, save };
}
