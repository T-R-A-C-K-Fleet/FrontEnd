import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { initialTrucks, availableDrivers, demoDrivers } from '../src/data.js';
import { getRulAlert } from '../src/rulAlerts.js';

let vite;
before(async () => {
  vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
});
after(async () => { await vite?.close(); });

for (const [page, expected] of [
  ['Overview', 'Fleet overview'],
  ['Metrics', 'Vehicle metrics'],
  ['MapPage', 'Live fleet map'],
  ['Assign', 'Assign a truck'],
  ['Cargo', 'Cargo tracking'],
  ['Admin', 'Truck-device assignments'],
]) {
  test(page + ' renders its main content', async () => {
    const { default: Component } = await vite.ssrLoadModule('./src/pages/' + page + '.jsx');
    const html = renderToStaticMarkup(createElement(Component, {
      trucks: initialTrucks, selectedTruck: 'TRK-105',
      replay: { frames: [], index: 0, playing: false, alerts: [], rate: 4 },
      setSelectedTruck: () => {}, assignTruck: () => {}, linkDevice: () => {},
      setInviteNotice: () => {},
    }));
    assert.ok(html.includes(expected), 'Expected page content: ' + expected);
    assert.ok(!html.includes('undefined'), 'Page contains an undefined value');
  });
}

test('CSV replay contains ordered frames and RUL scores', async () => {
  const replay = JSON.parse(await readFile(new URL('../public/data/fleet-replay.json', import.meta.url), 'utf8'));
  assert.ok(replay.frames.length > 0);
  for (const [index, frame] of replay.frames.entries()) {
    assert.ok(frame.vehicle_id);
    assert.ok(index === 0 || frame.elapsed >= replay.frames[index - 1].elapsed);
    assert.ok(frame.rul.health_index >= 0 && frame.rul.health_index <= 1);
  }
});

test('assigned drivers disappear from the available list and return when removed', () => {
  const name = demoDrivers[0][0];
  const assigned = initialTrucks.map((truck, index) => index === 0 ? { ...truck, assignedDriver: name } : truck);
  assert.ok(!availableDrivers(assigned).some(([driver]) => driver === name));
  assert.equal(availableDrivers(assigned).length, demoDrivers.length - 1);
  assert.ok(availableDrivers(initialTrucks).some(([driver]) => driver === name));
});

test('RUL alerts explain the threshold and lowest signal in the replay', async () => {
  const replay = JSON.parse(await readFile(new URL('../public/data/fleet-replay.json', import.meta.url), 'utf8'));
  const frame = replay.frames.find(f => f.rul.status === 'failed');
  const alert = getRulAlert(frame);
  assert.equal(alert.status, 'failed');
  assert.ok(alert.explanation.includes('2%'));
  assert.ok(alert.fitted <= 2);
  assert.ok(alert.details.length > 0);
  assert.equal(getRulAlert(replay.frames.find(f => f.rul.status === 'stable')), null);
  const { default: Overview } = await vite.ssrLoadModule('./src/pages/Overview.jsx');
  const html = renderToStaticMarkup(createElement(Overview, { trucks: initialTrucks, replay: { alerts: [alert] } }));
  assert.ok(html.includes('RUL simulation alerts'));
  assert.ok(html.includes('RUL health threshold reached'));
  assert.ok(html.includes('Airflow'));
});
