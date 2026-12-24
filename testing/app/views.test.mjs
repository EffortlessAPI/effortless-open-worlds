// A saved world is three parts: its facts, its rules and how it is SHOWN (__meta__ version-view-fields: the street's switches, speed and note).
// Dropping one house on another takes the view only when asked, and taking the rules no longer takes it.
//
// Run: node --test testing/app/views.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { startApp, PROJECT, committedHub } from '../her-app/lib.mjs';

const PORT = 43991;
const launcher = () => ({ WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') });
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? ''}`); return r.body; };
  return { ask, ok };
}

test('the view part is named in __meta__: every street switch, the speed and the note, and nothing else', () => {
  const hub = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  const meta = (key) => JSON.parse(hub.__meta__.data.find((r) => r.MetaKey === key).JsonValue);
  const view = meta('version-view-fields');
  assert.deepEqual([...view].sort(), [...hub.StreetFeatures.data.map((f) => f.SwitchField), ...meta('street-settings')].sort());
  assert.ok(meta('version-rule-tables').includes('Graphs'), 'the world row is in the rule tables, less the view fields');
  for (const f of view) assert.ok(f in hub.Graphs.data[0], `${f} is a field of the world row`);
});

test('a house dropped on another: the view is taken only when asked, and the settings no longer bring it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: launcher() });
  try {
    const admin = visitor(`http://localhost:${PORT}`);
    await admin.ok('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    const one = (await admin.ok('GET', '/api/home')).worlds[0].houses[0];
    await admin.ok('POST', '/api/houses/open', { facts: one.key });
    // house 2: no chain rule, no juggler drawn, a faster day
    await admin.ok('POST', '/api/rules/chain/switch', { on: false });
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'set', values: { StreetJugglerIsOn: false, StreetSpeed: 5 } }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'No juggler, no chain' });
    await admin.ok('POST', '/api/copies/site/pull');
    const two = (await admin.ok('GET', '/api/home')).worlds[0].houses.find((h) => h.number === 2);
    assert.ok(two.view.features.some((f) => f.id === 'juggler' && !f.on), 'a house says which street features it draws');
    assert.equal(two.view.speed, 5);
    const world = async () => (await admin.ok('GET', '/api/world-admin/tables/Graphs')).rows[0];
    const drop = async (take) => { await admin.ok('POST', '/api/world-admin/discard').catch(() => {}); await admin.ok('POST', '/api/houses/open', { into: one.key, from: two.key, take: { facts: false, ...take } }); return { pending: (await admin.ok('GET', '/api/versions')).pending, world: await world() }; };

    let r = await drop({ view: true });
    assert.equal(r.world.StreetJugglerIsOn, false, 'the dropped house\'s street settings');
    assert.equal(r.world.StreetSpeed, 5);
    assert.deepEqual(r.pending.rules.on, one.rules.on, 'the rules are the house dropped on\'s');
    assert.deepEqual(r.pending.data.people.map((p) => p.id), one.data.people.map((p) => p.id), 'and so are its facts');

    r = await drop({ settings: true });
    assert.deepEqual(r.pending.rules.on, two.rules.on, 'the rules of the dropped house');
    assert.equal(r.world.StreetJugglerIsOn, true, 'its view is not taken with them');
    assert.notEqual(r.world.StreetSpeed, 5);

    await admin.ok('POST', '/api/world-admin/discard');
  } finally { app.stop(); }
});
