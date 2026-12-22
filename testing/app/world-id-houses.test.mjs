// A house saved while the world row's id was "world" (until 2026-12-21; it is "world" since, as the world's tables call it) opens, alone and mixed with
// a house saved after. A house opens by being handed to a copy of the site (POST /api/world: the world, and `changes` for a mix), the one way the front
// opens it (siteOrCopy): alone it is as it was saved, with its own id and nothing unsaved; mixed, every row names the one world of the world it is laid
// into (oneWorld in layworld.mjs), whichever id each house had, and a fact only the other house states holds.
//
// Run: node --test testing/app/world-id-houses.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const PORT = 44143;
const TOKEN = 'the-front-says-this-to-the-copy-0143', TICKET = 'the-browser-shows-this-ticket-0143';
const env = { RUN_AS: 'world', WORLD_TOKEN: TOKEN, WORLD_TICKET: TICKET, WORLD_FRONT_ORIGIN: 'http://localhost:44149' };
const asFront = async (port, method, url, body) => {
  const r = await fetch(`http://localhost:${port}${url}`, { method, headers: { 'content-type': 'application/json', 'X-World-Token': TOKEN }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
  return j;
};
// The tests' world as saved now ("world"), and as a house saved before 2026-12-21 had it ("town").
const now = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-world.json'), 'utf8'));
const before = () => {
  const rows = now();
  rows.Graphs.data = rows.Graphs.data.map((g) => ({ ...g, GraphId: 'town' }));
  rows.Statements.data = rows.Statements.data.map((r) => ({ ...r, Graph: 'town' }));
  return rows;
};
// One more fact the other house states: Otto is a friend of Martin.
const withFriend = (rows) => {
  const most = Math.max(...world.Statements.data.map((r) => r.ActivationSeq));
  rows.Statements.data = rows.Statements.data.map((r) => (r.StatementId === 'Otto|isFriendOf|Martin' ? { ...r, IsStated: true, IsListed: true, ActivationSeq: most + 1 } : r));
  return rows;
};
const worldsOf = async (port) => {
  const ids = [];
  for (const t of ['Graphs', 'Statements', 'DisjointChecks', 'Scenarios']) for (const r of (await asFront(port, 'GET', `/api/world-admin/tables/${t}`)).rows) ids.push(t === 'Graphs' ? r.GraphId : r.Graph);
  return [...new Set(ids)];
};
const rows = (port) => asFront(port, 'GET', '/api/world?backend=typescript');
const friends = (t) => t.links.some((l) => l.subject === 'Otto' && l.property === 'isFriendOf' && l.object === 'Martin' && l.stated);

test('the fixture is a house of now: its world is "world"', () => {
  const t = now();
  assert.deepEqual([...new Set([...t.Graphs.data.map((g) => g.GraphId), ...t.Statements.data.map((r) => r.Graph)])], ['world']);
});

test('a house saved with the old id opens alone as it was saved, and mixed with a house of now either way', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    // Alone: its own id everywhere (the build's candidate rows follow it), nothing unsaved, and the world is computed.
    await asFront(PORT, 'POST', '/api/world', { world: before() });
    assert.deepEqual(await worldsOf(PORT), ['town'], 'alone, every row names its own world');
    assert.equal((await asFront(PORT, 'GET', '/api/world-admin/changes')).unsavedTotal, 0, 'nothing unsaved: it is the house as it was saved');
    const alone = await rows(PORT);
    assert.ok(alone.individuals.some((i) => i.id === 'Martin') && alone.links.some((l) => l.property === 'isParentOf'), 'the world is computed');
    assert.ok(!friends(alone));
    // The old house, with the facts of a house of now laid over it (a mix): one world, the old house's, and the new fact holds.
    await asFront(PORT, 'POST', '/api/world', { world: before(), changes: { Statements: withFriend(now()).Statements } });
    assert.deepEqual(await worldsOf(PORT), ['town'], 'mixed into the old house, every row names its world');
    assert.ok(friends(await rows(PORT)), 'the fact only the house of now states holds');
    assert.ok((await asFront(PORT, 'GET', '/api/world-admin/changes')).unsavedTotal > 0, 'a mix is unsaved');
    // A house of now, with the facts of the old house laid over it: one world, "world".
    await asFront(PORT, 'POST', '/api/world', { world: now(), changes: { Statements: withFriend(before()).Statements } });
    assert.deepEqual(await worldsOf(PORT), ['world'], 'mixed into a house of now, every row names its world');
    assert.ok(friends(await rows(PORT)), 'and the old house\'s fact holds');
  } finally { app.stop(); }
});
