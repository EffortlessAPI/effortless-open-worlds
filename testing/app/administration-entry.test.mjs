// Administration (owner, 2026-12-19: "in an admin area within the tool, we need an entire world builder model - which is itself an open world implementation
// of this whole platform"; 2026-12-20: "where is the admin functionality? I am logged in as an admin but I am not seeing ..."). An admin has an entry in the
// header of every world (and at home) that opens The Platform, the platform's own catalog as a world of type Administration, as a house of its own at its own
// address, on the visualizer the catalog says that type opens in. It is begun from the built-in world the first time and is the same world after. What an admin
// saves there is the catalog every page reads, for everyone (owner: "Who an administrator's change to the catalog reaches: Everyone"); a saved catalog that
// cannot be read says so, by name. A member sees no entry and may not open it.
//
// Run: node --test testing/app/administration-entry.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44091;
const SHOTS = process.env.SHOTS_DIR;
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
async function signedIn(email) {
  const v = visitor(`http://localhost:${PORT}`);
  await v.ok('POST', '/api/auth/simulated/sign-in', { email });
  return v;
}
// A browser signed in through the door's own "pick who you are".
async function browserAs(name) {
  const page = await openPage(`http://localhost:${PORT}/worlds`, { timeoutMs: 60000 });
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  await page.size(1400, 900);
  await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => b.textContent.includes(${JSON.stringify(name)}))`), 'the door');
  await page.run(gate(`[...r.querySelectorAll('button')].find((b) => b.textContent.includes(${JSON.stringify(name)})).click(); return true`));
  await page.until(`document.querySelector('.world .house-card [data-open]')`, `${name}'s worlds`);
  return page;
}
const inside = (js) => `(() => { const w = document.getElementById('world')?.contentWindow; if (!w || !w.document || !w.document.body) return null; ${js} })()`;

test('an admin has Administration in the header and at home: it opens The Platform at its own address on the Board; a member has none', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  let page = null;
  try {
    const admin = await signedIn('admin@towns.test'), donny = await signedIn('donny@towns.test');
    assert.deepEqual((await admin.ok('GET', '/api/frame?form=tables')).who, { admin: true });
    assert.deepEqual((await donny.ok('GET', '/api/frame?form=tables')).who, { admin: false });
    assert.match((await donny.ask('POST', '/api/administration')).body.error, /for administrators/, 'a member may not open it');
    await admin.ok('GET', '/api/home');
    const worlds = (await admin.ok('GET', '/api/home')).worlds.length;
    // the first time, The Platform is begun from the built-in world of type Administration; after, it is the same world
    const opened = await admin.ok('POST', '/api/administration');
    assert.equal(opened.path, '/worlds/the-platform/v1/Board', 'its own address, on its first view: the Board (2026-12-20: every view at /worlds/<world>/v<n>/<view>)');
    assert.equal((await admin.ok('GET', '/api/home')).worlds.length, worlds + 1);
    assert.deepEqual(await admin.ok('POST', '/api/administration'), opened, 'asked again: the same world and house');
    assert.equal((await admin.ok('GET', '/api/home')).worlds.length, worlds + 1, 'no second Platform');

    // In a browser: the admin's entry at home and in the header of a world; a click goes to The Platform, shown on the Board
    page = await browserAs('Town Admin');
    await page.until(`!document.getElementById('home-administration').hidden && document.getElementById('home-administration').textContent === 'Administration'`, 'the entry at home');
    const home = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const starter = home.worlds.find((t) => t.label !== 'The Platform');
    await page.run(`location.href = ${JSON.stringify(`/worlds/${starter.slug}/v1/street`)}`);
    await page.until(inside(`const a = w.document.getElementById('administration'); return a && !a.hidden && a.textContent === 'Administration'`), 'the entry in the header of a world');
    if (SHOTS) await page.shot(`${SHOTS}/administration-entry-header.png`, { width: 1400, height: 900 });
    await page.run(inside(`w.document.getElementById('administration').click(); return true`));
    await page.until(`location.pathname === '/worlds/the-platform/v1/Board'`, 'The Platform, at its own address: its view, the Board');
    await page.until(inside(`return w.document.body.dataset.visualizer === 'Board' && /\\/v2\\/board\\//.test(w.document.getElementById('stop-editor').src)`), 'on the Board');
    await page.until(inside(`return w.document.getElementById('stop-editor').contentWindow.document.querySelector('svg, .board, canvas')`), 'the board drawn');
    if (SHOTS) { await new Promise((r) => setTimeout(r, 2500)); await page.shot(`${SHOTS}/administration-platform-board.png`, { width: 1400, height: 900 }); }
    // the address comes back after a reload
    await page.run(`location.reload()`);
    await page.until(inside(`return w.document.body.dataset.visualizer === 'Board'`), 'after a reload, the Board again');
    await page.close(); page = null;

    // A member: no entry, at home or in a world
    page = await browserAs('Donny');
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal(await page.run(`document.getElementById('home-administration').hidden`), true, 'no entry at home');
    const his = await page.run(`fetch('/api/home').then((r) => r.json())`);
    await page.run(`location.href = ${JSON.stringify(`/worlds/${his.worlds[0].slug}/v1/street`)}`);
    await page.until(inside(`return w.document.getElementById('brand-app')?.textContent`), 'his world\'s header');
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal(await page.run(inside(`return w.document.getElementById('administration').hidden`)), true, 'no entry in the header');
  } finally { if (page) await page.close(); app.stop(); }
});

test('what an admin saves in The Platform is the catalog everyone reads; a saved catalog that cannot be read says so, by name', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: '' } });
  const site = (email) => { const v = visitor(`http://localhost:${PORT + 1}`); return v.ok('POST', '/api/auth/simulated/sign-in', { email }).then(() => v); };
  try {
    const admin = await site('admin@towns.test'), donny = await site('donny@towns.test');
    assert.equal((await donny.ok('GET', '/api/visualizers/HostedApp')).page, null, 'the built-in catalog: the hosted app has no page yet');
    const { slug, number } = await admin.ok('POST', '/api/administration');
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number } });
    await admin.ok('POST', '/api/world/edit', { ops: [
      { op: 'state', subject: 'HostedApp', property: 'hasPage', value: 'https://visualizer.example.org/world/' },
      { op: 'state', subject: 'HostedApp', property: 'shows', object: 'Town' }] });
    assert.equal((await donny.ok('GET', '/api/visualizers/HostedApp')).page, null, 'an unsaved change to the catalog is the admin\'s alone');
    await admin.ok('POST', '/api/world-admin/save', { name: 'The hosted app has a page' });
    await admin.ok('POST', '/api/copies/site/pull');
    const seen = await donny.ok('GET', '/api/visualizers/HostedApp');
    assert.deepEqual([seen.page, seen.canShow, seen.origin, seen.shows], ['https://visualizer.example.org/world/', true, 'https://visualizer.example.org', ['Town']], 'saved, it is the catalog a member reads');
    // A member opens a world: the hosted app is one of its visualizers
    const home = await donny.ok('GET', '/api/home');
    await donny.ok('POST', '/api/houses/open', { at: { world: home.worlds[0].slug, number: 1 } });
    assert.ok((await donny.ok('GET', '/api/visualizers')).visualizers.some((v) => v.id === 'HostedApp' && v.canShow), 'a tab of a world');
    // A saved catalog the platform cannot read: the error names it, and no other catalog is read in its place
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number: 2 } });
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'HostedApp', property: 'hosting', value: 'external' }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'The hosted app is hosted nowhere' });
    await admin.ok('POST', '/api/copies/site/pull');
    const broken = await donny.ask('GET', '/api/visualizers');
    assert.equal(broken.status, 400);
    assert.match(broken.body.error, /The platform's catalog is the world "The Platform" v3 saved by Town Admin: .*0 values of hosting for the visualizer HostedApp/);
    assert.match((await donny.ask('GET', '/api/visualizers/Street')).body.error, /The platform's catalog is the world "The Platform" v3/);
    // the broken house taken away, the catalog is the newest one left (a version that says what v2 says IS v2, so stating it again saves no new house)
    const v3 = (await admin.ok('GET', '/api/home')).worlds.find((t) => t.slug === slug).houses.find((h) => h.number === 3);
    await admin.ok('DELETE', `/api/houses/${v3.key}`);
    assert.equal((await donny.ok('GET', '/api/visualizers/HostedApp')).page, 'https://visualizer.example.org/world/');
  } finally { app.stop(); }
});

test('a member whose worlds run in an engine of their own reads the catalog an admin saved: the front hands it to the engine with the house', { timeout: 15 * 60 * 1000 }, async () => {
  const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };
  const app = await startApp({ engine: 'typescript', port: PORT + 4, env: launcher });
  const origin = `http://localhost:${PORT + 4}`;
  let wendy = null, copyId = null;
  try {
    const admin = visitor(origin);
    await admin.ok('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    assert.deepEqual((await admin.ok('GET', '/api/home')).engine.site, true, 'an admin\'s worlds run in the site itself');
    const { slug, number } = await admin.ok('POST', '/api/administration');
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number } });
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'HostedApp', property: 'hasPage', value: 'https://visualizer.example.org/world/' }, { op: 'state', subject: 'HostedApp', property: 'shows', object: 'Town' }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'The hosted app has a page' });
    await admin.ok('POST', '/api/copies/site/pull');
    wendy = visitor(origin);
    await wendy.ok('POST', '/api/join', { email: 'wendy@example.org' });
    await wendy.ok('POST', '/api/auth/simulated/sign-in', { email: 'wendy@example.org' });
    assert.equal((await wendy.ask('POST', '/api/administration')).status, 403, 'a member in an engine of her own: not hers, the front\'s door says so');
    const home = await wendy.ok('GET', '/api/home');
    for (let i = 0; i < 400 && (await wendy.ok('GET', '/api/copies/mine')).engine.state === 'starting'; i++) await new Promise((r) => setTimeout(r, 500));
    const opened = await wendy.ok('POST', '/api/houses/open', { facts: home.worlds[0].houses[0].key });
    copyId = opened.copy;
    const copy = visitor(new URL(opened.url).origin), u = new URL(opened.url);
    await copy.ask('GET', u.pathname + u.search);
    const ticket = u.searchParams.get('ticket');
    const r = await fetch(`${new URL(opened.url).origin}/api/visualizers/HostedApp`, { headers: { 'X-World-Ticket': ticket } });
    const seen = await r.json();
    assert.deepEqual([r.status, seen.page, seen.canShow], [200, 'https://visualizer.example.org/world/', true], 'her engine reads the catalog the admin saved');
    const list = await (await fetch(`${new URL(opened.url).origin}/api/visualizers`, { headers: { 'X-World-Ticket': ticket } })).json();
    assert.ok(list.visualizers.some((v) => v.id === 'HostedApp' && v.canShow), 'a tab of her world');
  } finally {
    if (wendy && copyId) await wendy.ask('POST', `/api/copies/${copyId}/close`).catch(() => {});
    app.stop();
  }
});
