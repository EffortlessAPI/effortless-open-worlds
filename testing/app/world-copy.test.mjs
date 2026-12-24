// A copy of the site that runs one world (notes/service-plan.md; owner, 2026-12-14: "when someone logs in and picks a specific rulebook version - THAT VERSION should
// be used to start a new workload, that starts up with the same build of the world - but without the login, or version picker ... it could even be run in an
// iframe of the main site"). RUN_AS=world: the copy answers only the site that started it (a token) and the one browser that site gave a ticket to; it is
// handed its world by one request; it has no versions of its own to go to; and the page that shows it is told when a version is saved, and pulls it.
//
// Run: node --test testing/app/world-copy.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43865, FRONT_PORT = 43869;
const TOKEN = 'the-front-says-this-to-the-copy-0001', TICKET = 'the-browser-shows-this-ticket-0001', FRONT = `http://localhost:${FRONT_PORT}`;
const env = { RUN_AS: 'world', WORLD_TOKEN: TOKEN, WORLD_TICKET: TICKET, WORLD_FRONT_ORIGIN: FRONT };
const copyAt = (port) => `http://localhost:${port}`;
const asFront = async (port, method, url, body) => {
  const r = await fetch(copyAt(port) + url, { method, headers: { 'content-type': 'application/json', 'X-World-Token': TOKEN }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
  return j;
};
const fullWorld = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-world.json'), 'utf8'));
// (asked of the TypeScript engine by name: the tests keep no database for the model's Postgres engine)
const peopleOf = async (port) => (await asFront(port, 'GET', '/api/world?backend=typescript')).individuals.map((r) => r.id);

test('a copy answers the site that started it and the browser that site gave a ticket to, and nobody else', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    const bare = await fetch(`${copyAt(PORT)}/api/world`);
    assert.equal(bare.status, 403, 'a stranger is refused');
    // (the app's own pages and scripts are code, open to anybody: a page loads before it can show its ticket; everything that reads or changes the world is closed)
    assert.equal((await fetch(`${copyAt(PORT)}/`)).status, 200, 'its pages are code, open');
    for (const url of ['/api/world', '/api/world/saved', '/world-tables/effortless-rulebook.rulebook.json', '/rulebook/effortless-rulebook.json', '/editor/ontology/', '/world-tables/explainer/rulebook-explainer-dag/embedded-graph.js']) {
      assert.equal((await fetch(copyAt(PORT) + url)).status, 403, `${url} needs the ticket`);
    }
    assert.equal((await fetch(`${copyAt(PORT)}/..%2f..%2fserver.js`)).status, 403, 'and nothing outside the public folder is open');
    assert.equal((await fetch(`${copyAt(PORT)}/api/health`)).status, 200, 'but it says it is up');
    assert.equal((await fetch(`${copyAt(PORT)}/?ticket=not-the-ticket-not-the-ticket-000`, { redirect: 'manual' })).status, 403, 'a wrong ticket is refused');
    const shown = await fetch(`${copyAt(PORT)}/?stop=street&ticket=${TICKET}`, { redirect: 'manual' });
    assert.equal(shown.status, 200, 'the page is shown with the ticket in its address: the page takes it (public/ticket.js), and is not sent away');
    const cookie = shown.headers.get('set-cookie');
    assert.match(cookie, /^world=the-browser-shows-this-ticket-0001; Path=\/; HttpOnly; SameSite=Lax$/, 'kept as a cookie the page cannot read');
    const page = await fetch(`${copyAt(PORT)}/api/world`, { headers: { cookie: cookie.split(';')[0] } });
    assert.equal(page.status, 200, 'the browser with the ticket is answered');
    // A browser that keeps no cookie for another site (Safari, an iPhone; owner, 2026-12-19) says the ticket in a header instead.
    assert.equal((await fetch(`${copyAt(PORT)}/api/world`, { headers: { 'X-World-Ticket': TICKET } })).status, 200, 'the ticket in a header is answered with no cookie at all');
    assert.equal((await fetch(`${copyAt(PORT)}/api/world`, { headers: { 'X-World-Ticket': 'not-the-ticket-not-the-ticket-000' } })).status, 403, 'a wrong one is not');
    assert.equal(page.headers.get('content-security-policy'), `frame-ancestors 'self' ${FRONT}`, 'and only the front may frame it (and the copy its own pages: a stop frames the street and the graph)');
    assert.equal((await fetch(`${copyAt(PORT)}/api/world`, { headers: { 'X-World-Token': 'not-the-token-not-the-token-000000000' } })).status, 403);
    assert.ok((await peopleOf(PORT)).length > 0, 'the front is answered');
    // the browser's ticket is not the front's token: it cannot hand the copy a world or read what was saved in it
    for (const [method, url] of [['POST', '/api/world'], ['GET', '/api/world/saved']]) {
      const r = await fetch(copyAt(PORT) + url, { method, headers: { cookie: cookie.split(';')[0], 'content-type': 'application/json' }, body: method === 'POST' ? JSON.stringify({ world: fullWorld() }) : undefined });
      assert.equal(r.status, 400);
      assert.match((await r.json()).error, /Only the site that started this copy/);
    }
    // a copy has no home and no versions page of its own
    for (const url of ['/worlds.html', '/versions.html']) {
      const r = await fetch(copyAt(PORT) + url, { redirect: 'manual', headers: { 'X-World-Token': TOKEN } });
      assert.deepEqual([r.status, r.headers.get('location')], [302, '/'], `${url} is the world`);
    }
    assert.equal((await fetch(copyAt(PORT) + '/', { redirect: 'manual', headers: { 'X-World-Token': TOKEN } })).status, 200, 'and / is the page of its views (a copy has no home)');
    assert.deepEqual((await asFront(PORT, 'GET', '/api/frame?form=ontology')).copy, { front: FRONT }, 'and its pages are told they are a copy');
  } finally { app.stop(); }
});

test('RUN_AS=world refuses to start without the three things the front makes for it', async () => {
  await assert.rejects(startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: 'world', WORLD_TOKEN: TOKEN, WORLD_FRONT_ORIGIN: FRONT } }), /RUN_AS=world needs WORLD_TICKET/);
  await assert.rejects(startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: 'front-door' } }), /RUN_AS is "front-door"/);
});

test('the front hands a copy its world; what is saved in the copy is the front\'s to pull; handed another world, the copy is that world and nothing else', async () => {
  // this copy starts on the committed version 1 (six individuals), as a container of the build does
  const dir = tempDir('worlds-copy-'), hub = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT + 2, env: { ...env, RULEBOOK_PATH: hub } });
  try {
    const before = await peopleOf(PORT + 2);
    assert.ok(!before.includes('Tessa'), `the build's own world has no Tessa (${before.join(', ')})`);
    const laid = await asFront(PORT + 2, 'POST', '/api/world', { world: fullWorld(), engine: 'postgres' });
    assert.equal(laid.version, 1, 'the world it is handed is its version 1');
    assert.equal(laid.engine, 'postgres', 'on the engine the version was saved with');
    const people = await peopleOf(PORT + 2);
    assert.ok(people.includes('Tessa') && people.includes('BremenHigh'), `the tests' world is in the copy (${people.join(', ')})`);
    const state = await asFront(PORT + 2, 'GET', '/api/world-admin/changes');
    assert.deepEqual([state.version, state.unsavedTotal, state.engine], [1, 0, 'postgres'], 'version 1, nothing unsaved');
    assert.equal(state.file.changedOnDisk, false, 'and no file is held: the copy wrote its own concept file');
    assert.deepEqual((await asFront(PORT + 2, 'GET', '/api/world/saved')).saved, [], 'nothing is saved yet');
    // a change and a Save in the copy
    await asFront(PORT + 2, 'POST', '/api/facts', { subject: 'Liam', property: 'attends', object: 'Bremen Elementary' });
    assert.equal((await asFront(PORT + 2, 'POST', '/api/world-admin/save', { name: 'Liam enrols' })).version, 2);
    const pulled = await asFront(PORT + 2, 'GET', '/api/world/saved');
    assert.deepEqual(pulled.saved.map((v) => [v.number, v.name, v.baseNumber, v.engine]), [[2, 'Liam enrols', 1, 'postgres']]);
    assert.ok(pulled.saved[0].rulebook.Things.data.some((r) => r.ThingId === 'Liam'), 'the saved version comes as a rulebook, with its rows');
    assert.ok(Array.isArray(pulled.saved[0].rulebook.Things.schema), 'and its fields');
    assert.deepEqual((await asFront(PORT + 2, 'GET', '/api/world/saved?after=2')).saved, [], 'asked again after it, there is nothing new');
    // what was pulled is a world: handed back to a copy, it is that world (and the copy's own earlier saves are gone)
    await asFront(PORT + 2, 'POST', '/api/world', { world: pulled.saved[0].rulebook });
    const again = await peopleOf(PORT + 2);
    assert.ok(again.includes('Liam'), `Liam is in the world handed back (${again.join(', ')})`);
    assert.deepEqual((await asFront(PORT + 2, 'GET', '/api/world/saved')).saved, []);
    assert.equal((await asFront(PORT + 2, 'GET', '/api/world-admin/changes')).version, 1);
    await assert.rejects(asFront(PORT + 2, 'POST', '/api/world', {}), /No world was handed over/);
  } finally { app.stop(); }
});

test('inside the page that shows it: the copy\'s header has no versions to go to, the logo asks that page for home, and a Save is told to it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3, env });
  // the page that shows the copy: another site, with the copy in a frame, keeping what the copy tells it
  const front = http.createServer((req, res) => {
    res.setHeader('content-type', 'text/html');
    res.end(`<!doctype html><title>front</title><script>window.told = []; addEventListener('message', (e) => { if (e.origin === '${copyAt(PORT + 3)}') told.push(e.data); });</script>
      <iframe id="world" style="width:1300px;height:800px" src="${copyAt(PORT + 3)}/?stop=street&ticket=${TICKET}"></iframe>`);
  });
  await new Promise((r) => front.listen(FRONT_PORT, '127.0.0.1', r));
  const page = await openPage(`${FRONT}/`);
  try {
    await page.size(1400, 900);
    // the copy's own pages are another site: the test asks the copy what its header shows through the frame's own messages and through the front's token
    await page.until(`document.getElementById('world')`, 'the frame');
    const told = () => page.run(`JSON.stringify(window.told)`).then(JSON.parse);
    // a change and a Save in the copy (through the front's token): within a few seconds the page around the copy is told
    await asFront(PORT + 3, 'POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await asFront(PORT + 3, 'POST', '/api/world-admin/save', { name: 'No chain' })).version, 2);
    await page.until(`window.told.some((m) => m.type === 'world-saved' && m.version === 2)`, 'the page around the copy told of the Save');
    assert.deepEqual((await told()).filter((m) => m.type === 'world-saved'), [{ type: 'world-saved', version: 2 }], 'told once');
  } finally { await page.close(); front.close(); app.stop(); }
});

// Owner, 2026-12-19: the world opened on his laptop and answered "This world is not open to you: open it from your houses" on his phone. A browser that keeps no cookie for
// a site inside another site (Safari, every browser on an iPhone) never sent the cookie back. Here the front is 127.0.0.1 and the copy localhost: two sites, so the
// cookie (SameSite=Lax, over http) is not sent in the frame, as on the phone. The page must still work, by the ticket it keeps itself and says in a header.
test('inside a page of another site, with no cookie sent back, the copy still works: the page says its ticket in a header', async () => {
  const OTHER = `http://127.0.0.1:${FRONT_PORT}`;
  const app = await startApp({ engine: 'typescript', port: PORT + 5, env: { ...env, WORLD_FRONT_ORIGIN: OTHER } });
  const front = http.createServer((req, res) => {
    res.setHeader('content-type', 'text/html');
    res.end(`<!doctype html><title>front</title><script>window.told = []; addEventListener('message', (e) => { if (e.origin === '${copyAt(PORT + 5)}') told.push(e.data); });</script>
      <iframe id="world" style="width:1300px;height:800px" src="${copyAt(PORT + 5)}/?stop=street&ticket=${TICKET}"></iframe>`);
  });
  await new Promise((r) => front.listen(FRONT_PORT, '127.0.0.1', r));
  const page = await openPage(`${OTHER}/`);
  try {
    await page.size(1400, 900);
    await page.until(`document.getElementById('world')`, 'the frame');
    await asFront(PORT + 5, 'POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await asFront(PORT + 5, 'POST', '/api/world-admin/save', { name: 'No chain' })).version, 2);
    await page.until(`window.told.some((m) => m.type === 'world-saved' && m.version === 2)`, 'the page around the copy told of the Save: the copy\'s own page asked its world, with no cookie, and was answered');
  } finally { await page.close(); front.close(); app.stop(); }
});

test('a world whose questions name somebody who is not in it is still opened: those questions go, and nothing else', async () => {
  // (owner, 2026-12-14: "Why can't I open any of the donny world snapshots?" A mix had put the rules of one house, which then carried the competency questions,
  // over the facts of a house Martin had left; the version saved from it named Martin in six questions and could not be opened again.)
  const app = await startApp({ engine: 'typescript', port: PORT + 4, env });
  try {
    const world = fullWorld();
    const asks = world.CompetencyQuestions.data.filter((q) => q.Subject === 'Otto' || q.Object === 'Otto').map((q) => q.CompetencyQuestionId);
    assert.ok(asks.length > 0, 'the tests\' world asks something about Otto');
    // Otto is not in this world, nor any fact about him; the questions about him are left behind
    world.Things.data = world.Things.data.filter((t) => t.ThingId !== 'Otto');
    world.Statements.data = world.Statements.data.filter((r) => r.Subject !== 'Otto' && r.ObjectThing !== 'Otto');
    world.VocabularyLinks.data = world.VocabularyLinks.data.filter((l) => l.Thing !== 'Otto');
    const laid = await asFront(PORT + 4, 'POST', '/api/world', { world });
    assert.equal(laid.version, 1, 'the world is opened');
    const people = await peopleOf(PORT + 4);
    assert.ok(!people.includes('Otto') && people.includes('Martin'), `Otto is not in it (${people.join(', ')})`);
    const kept = (await asFront(PORT + 4, 'GET', '/api/world-admin/tables/CompetencyQuestions')).rows.map((q) => q.CompetencyQuestionId);
    assert.deepEqual(kept.filter((id) => asks.includes(id)), [], 'the questions about him are gone');
    assert.equal(kept.length, world.CompetencyQuestions.data.length - asks.length, 'and the others are all there');
    assert.equal((await asFront(PORT + 4, 'GET', '/api/world-admin/changes')).unsavedTotal, 0);
  } finally { app.stop(); }
});
