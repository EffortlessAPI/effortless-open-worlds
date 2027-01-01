// The platform's catalog keeps up with the platform (owner, 2026-12-25: "the pizza ontology doesn't load"; the app said "The platform's catalog is the world
// "The Platform" v1 saved by EJ: The catalog (The Platform) states 0 visualizers a world of type Pizza opens in"). Opening Administration makes the admin's own
// The Platform, begun from the built-in catalog, and its version 1 was the catalog for everyone from then on: a type of world, a visualizer or a widget the
// platform shipped after that day was in no catalog, and a world of that type could not be opened. Now the catalog is the built-in one as it is today with
// what the admin CHANGED laid over it: what their newest saved version says that the version their world was begun from does not, and what it no longer says.
// Run: node --test testing/app/catalog-keeps-up-with-the-platform.test.mjs        (port 43471)
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir } from '../her-app/lib.mjs';
import { readingOf } from '../../app/lib/catalog.mjs';

const PORT = 43471;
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
const swap = (from, to) => [
  { op: 'unstate', subject: 'Turns', property: 'binds', value: `tooShort=${from[0]}` }, { op: 'unstate', subject: 'Turns', property: 'binds', value: `tooTall=${from[1]}` },
  { op: 'state', subject: 'Turns', property: 'binds', value: `tooShort=${to[0]}` }, { op: 'state', subject: 'Turns', property: 'binds', value: `tooTall=${to[1]}` }];
const RIGHT = ['TooShortToRideAlone', 'TooTallForTheRide'], SWAPPED = ['TooTallForTheRide', 'TooShortToRideAlone'];
// The types of world the platform shipped after the catalog below was begun: a catalog of before says nothing of them, nor of a visualizer showing them.
const LATER = ['Pizza', 'Garages'];

test('a catalog an admin saved before a type of world was shipped: a world of that type opens, and what the admin changed is still the catalog', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  // (a statement of megabytes goes to psql as a file: piped in, its end never reached psql on 2027-01-01 and the test waited for ever)
  const sql = (q, input) => {
    const file = input === undefined ? null : path.join(tempDir('catalog-sql-'), 'statement.sql');
    if (file) fs.writeFileSync(file, input);
    return execFileSync('psql', ['-At', '-v', 'ON_ERROR_STOP=1', app.databaseUrl, ...(file ? ['-f', file] : ['-c', q])], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
  };
  const site = async (email) => { const v = visitor(`http://localhost:${PORT}`); await v.ok('POST', '/api/auth/simulated/sign-in', { email }); return v; };
  try {
    const admin = await site('admin@towns.test'), donny = await site('donny@towns.test');
    const { slug } = await admin.ok('POST', '/api/administration');
    // Its version 1 as it would have been saved before the later types: no fact names them, and no individual is one.
    const [id, json] = sql("SELECT rulebook_version_id || '|' || rows_json FROM rulebook_versions WHERE rows_json::jsonb -> 'Graphs' -> 0 ->> 'WorldType' = 'Administration'").split(/\|(.*)/s);
    const rows = JSON.parse(json);
    const names = (s) => LATER.includes(s.Subject) || LATER.includes(s.ObjectThing);
    assert.ok(rows.Statements.some(names), 'the built-in catalog states the later types (or this test simulates nothing)');
    rows.Statements = rows.Statements.filter((s) => !names(s));
    rows.Things = rows.Things.filter((t) => !LATER.includes(t.ThingId));
    sql(null, `UPDATE rulebook_versions SET rows_json = $rows$${JSON.stringify(rows)}$rows$ WHERE rulebook_version_id = '${id}';`);
    // The admin changes the catalog of before and saves it: the Fair's height signs the other way round (version 2)
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number: 1 } });
    await admin.ok('POST', '/api/world/edit', { ops: swap(RIGHT, SWAPPED) });
    await admin.ok('POST', '/api/world-admin/save', { name: 'too short and too tall, the other way round' });
    await admin.ok('POST', '/api/copies/site/pull');
    const fair = async () => { const m = (await donny.ok('GET', '/api/visualizers/Fair')).widgets.Turns.roles; return [m.tooShort, m.tooTall]; };
    assert.deepEqual(await fair(), SWAPPED, 'what the admin changed is the catalog everyone reads');
    // A member begins a Pizza world and a garage world: each opens in the visualizer today's platform says
    for (const [template, opens] of [['open-crust', 'Pizzeria'], ['anns-brakes', 'Garage']]) {
      const { world } = await donny.ok('POST', '/api/worlds', { from: `world:${template}`, label: template });
      const mine = (await donny.ok('GET', '/api/home')).worlds.find((w) => w.id === world);
      await donny.ok('POST', '/api/houses/open', { at: { world: mine.slug, number: 1 } });
      const shown = await donny.ask('GET', '/api/visualizers');
      assert.equal(shown.status, 200, `${template} opens: ${shown.body?.error ?? ''}`);
      assert.equal(shown.body.visualizers[0].id, opens, `a world of type ${shown.body.type} opens in ${opens}`);
    }
    // And a fact the admin takes away stays away, though the built-in catalog states it (a visualizer hosted nowhere is an error that names the saved catalog)
    const latest = (await admin.ok('POST', '/api/administration')).number;
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number: latest } });
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'HostedApp', property: 'hosting', value: 'external' }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'The hosted app is hosted nowhere' });
    await admin.ok('POST', '/api/copies/site/pull');
    const broken = await donny.ask('GET', '/api/visualizers/Street');
    assert.equal(broken.status, 400);
    assert.match(broken.body.error, /The platform's catalog is the world "The Platform" v3 saved by Town Admin: .*0 values of hosting for the visualizer HostedApp/);
  } finally { app.stop(); }
});

// Owner, 2027-01-01, of a garage whose list still had no "owns" after the catalog said it: "not seeing ownership". An admin's saved catalog is read once and kept,
// and it was kept under the saved version's key alone, though it is that version laid over the built-in catalog's FILE: a running app went on with the file as it
// was when it first read it. The reading is kept under both, so a changed file is read again.
test('a saved catalog is read again once the built-in catalog it is laid over has changed', () => {
  const file = path.join(tempDir('catalog-reading-'), 'administration.world.json');
  fs.writeFileSync(file, '{"facts":[]}');
  const before = readingOf('The Platform/2', file);
  assert.equal(readingOf('The Platform/2', file), before, 'the same version over the same file is one reading');
  fs.writeFileSync(file, '{"facts":[["WaitingRoom","supportsTerm","owns"]]}');
  assert.notEqual(readingOf('The Platform/2', file), before, 'the file changed: another reading');
  assert.notEqual(readingOf('The Platform/3', file), readingOf('The Platform/2', file), 'and another version is another');
});
