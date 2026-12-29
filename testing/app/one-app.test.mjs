// There is one app (owner, 2026-12-22: "fully upgrade to v2 ... we can stop even TALKING about the 'legacy' system once it's done").
//
// Until this date the four-tab app the project began as still answered: /v1/ was an alias of every page, the old tabs' addresses
// redirected to the view that showed the same thing, the first explainer page and its picture-in-a-panel were served, and the header
// could draw the four tabs in a second colour. All of it is deleted, not redirected. What is kept is a SAVED world: a catalog saved
// before states the pages a view frames with /v1/ in front, and is read in today's words (app/lib/upgrades.mjs).
//
// Run: node --test testing/app/one-app.test.mjs        (port 43471)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { upgraded } from '../../app/lib/upgrades.mjs';

const PORT = 43471;
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, location: r.headers.get('location'), body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? ''}`); return r.body; };
  return { ask, ok };
}

test('nothing of the previous app is in the source', () => {
  const read = (f) => fs.readFileSync(path.join(PROJECT, f), 'utf8');
  assert.ok(!fs.existsSync(path.join(PROJECT, 'app/public/app.js')), 'the first explainer page\'s script is deleted');
  assert.match(read('app/public/index.html'), /stops\.js/, 'index.html is the page of a world\'s views (the first explainer page, which had that name, is gone)');
  // (the server is app/server.js and the files of its areas and what they share, app/routes/ and app/core/)
  const server = ['app/server.js', ...['app/routes', 'app/core'].flatMap((d) => fs.readdirSync(path.join(PROJECT, d)).filter((f) => f.endsWith('.mjs')).map((f) => `${d}/${f}`))].map(read).join('\n');
  const header = read('app/public/admin-shared.js'), looks = read('app/public/style.css');
  // (a quoted address, and one written as a pattern: door.mjs stripped `^\/(v1\/)?` from a path until 2026-12-23, an alias that nothing served any more)
  assert.ok(!/LEGACY_STOP|['"`]\/v1\b|\bv1\\?\//.test(server), 'the server has no /v1 alias, not even stripped from a path, and no redirects from the old tabs');
  for (const word of ['V1', 'TABS', 'peekOpen', 'to-v2', 'data-app', 'withFrom']) assert.ok(!new RegExp(`\\b${word}\\b`).test(header), `the header says nothing of ${word}`);
  assert.ok(!/data-app|peek|\.to-v2|\.flip\b|\.coin\b/.test(looks), 'and its styles nothing of the tabs, the second colour or the peek panel');
  const catalog = read('worlds/administration.world.json');
  assert.ok(!catalog.includes('/v1/') && !catalog.includes('/v2/'), 'the catalog names no page under /v1/ or /v2/');
  assert.ok(!fs.existsSync(path.join(PROJECT, 'app/public/v2')), 'the pages are app/public/ itself: there is no v2 folder (2026-12-22: with one app, a version in its addresses said there was another)');
  assert.ok(!/['"`]\/v2\//.test(server) && !/['"`]\/v2\//.test(header), 'and neither the server nor the header names an address under /v2/');
});

test('the old addresses answer nothing, and the pages a view frames answer at their own', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const at = async (url) => { const r = await fetch(`http://localhost:${PORT}${url}`, { redirect: 'manual' }); return r.status; };
    for (const gone of ['/v1/', '/v1/index.html', '/v1/admin.html', '/v1/admin.html?frame=editor', '/v1/versions.html', '/sdlaf.html', '/owl.html', '/v2/', '/v2/?stop=street', '/v2/street/', '/v2/graph.html?frame=graph', '/v2/worlds.html'])
      assert.equal(await at(gone), 404, `${gone} is gone: no page, no redirect`);
    for (const here of ['/', '/index.html', '/admin.html?frame=editor', '/concepts.html?frame=editor', '/versions.html', '/file.html', '/?stop=street', '/street/', '/graph.html?frame=graph'])
      assert.equal(await at(here), 200, `${here} answers`);
    const pages = Object.fromEntries((await app.api('GET', '/api/visualizers')).visualizers.map((v) => [v.id, v.page]));
    for (const [id, page] of Object.entries(pages)) assert.ok(!/^\/v[12]\//.test(String(page)), `${id} is at ${page}`);
  } finally { app.stop(); }
});

test('a catalog saved before is read in today\'s words: its pages lose /v1/, and nothing else of it changes', { timeout: 10 * 60 * 1000 }, async () => {
  // The rows as a version keeps them
  const saved = { Statements: [
    { StatementId: 'OntologyEditor|hasPage|/v1/admin.html?frame=editor', Subject: 'OntologyEditor', Property: 'hasPage', ObjectThing: null, ObjectValue: '/v1/admin.html?frame=editor', IsStated: true },
    { StatementId: 'Street|hasPage|/v2/street/', Subject: 'Street', Property: 'hasPage', ObjectThing: null, ObjectValue: '/v2/street/', IsStated: true },
    { StatementId: 'Hosted|hasPage|https://a.example.org/v2/', Subject: 'Hosted', Property: 'hasPage', ObjectThing: null, ObjectValue: 'https://a.example.org/v2/', IsStated: true },
    { StatementId: 'Otto|hasFavoriteColor|/v1/ blue', Subject: 'Otto', Property: 'hasFavoriteColor', ObjectThing: null, ObjectValue: '/v1/ blue', IsStated: true }] };
  const now = upgraded(structuredClone(saved)).Statements;
  assert.deepEqual([now[0].ObjectValue, now[0].StatementId], ['/admin.html?frame=editor', 'OntologyEditor|hasPage|/admin.html?frame=editor']);
  assert.deepEqual([now[1].ObjectValue, now[1].StatementId], ['/street/', 'Street|hasPage|/street/'], 'and /v2/ (2026-12-22)');
  assert.deepEqual(now.slice(2), saved.Statements.slice(2), 'a page of another site and a fact that is no page are as they were saved');

  // ...and through the site. An administrator saves a catalog; its rows in the database are then put as a catalog saved before 2026-12-22
  // says them (/v1/ in front of the page), and a site started on that database reads it: the view's page is where it is now, and answers.
  const first = await startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: '' } });
  const signIn = async (port) => { const v = visitor(`http://localhost:${port}`); await v.ok('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' }); return v; };
  try {
    const admin = await signIn(PORT + 1);
    const { slug, number } = await admin.ok('POST', '/api/administration');
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number } });
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'HostedApp', property: 'hasPage', value: 'https://a.example.org/world/' }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'a catalog an administrator saved' });
    await admin.ok('POST', '/api/copies/site/pull');
  } finally { first.stop(); }
  const changed = execFileSync('psql', ['-d', first.databaseUrl, '-v', 'ON_ERROR_STOP=1', '-qAtc',
    "UPDATE rulebook_versions SET rows_json = replace(rows_json, '/admin.html?frame=editor', '/v1/admin.html?frame=editor') WHERE rows_json LIKE '%OntologyEditor|hasPage|/admin.html%' RETURNING number"], { encoding: 'utf8' });
  assert.ok(changed.trim().length, 'the saved catalogs in the database now say /v1/admin.html, as one saved before did');
  const second = await startApp({ engine: 'typescript', port: PORT + 2, env: { RUN_AS: '', DATABASE_URL: first.databaseUrl } });
  try {
    const admin = await signIn(PORT + 2);
    const page = (await admin.ok('GET', '/api/visualizers/OntologyEditor')).page;
    assert.equal(page, '/admin.html?frame=editor', 'the saved catalog is read with the page where it is now');
    assert.equal((await admin.ask('GET', page)).status, 200, 'and the page answers');
    assert.equal((await admin.ok('GET', '/api/visualizers/HostedApp')).page, 'https://a.example.org/world/', 'it IS the saved catalog that was read (the page the administrator stated)');
  } finally { second.stop(); }
});
