// A visualizer hosted outside the platform (owner, 2026-12-19: "It is ESSENTIAL that the iframe ... NOT LOSE A SINGLE STATE CONNECTION WITH THE REST OF THE
// PLATFORM ... like websocket level connected"; 2026-12-20: get every open item done). It is registered in the catalog (hosting external, hasPage the whole
// address of its page, shows Town) by an admin in The Platform, and its tab frames that page. The stop page is its only connection (stops.js `bridge`, and
// the page's side bridge.js over postMessage): the page is handed the same answer as GET /api/world when it says hello and after every change the stop sees,
// and its edits are ops of POST /api/world/edit, which the stop performs and confirms. Only the origin the catalog names is answered, and only from its frame.
// The outside page here is testing/app/hosted-example/, served by this test from another site (127.0.0.1, where the platform is localhost).
//
// Run: node --test testing/app/hosted-visualizer.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SPEED_FACTOR, startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44093, OUTSIDE = 44094;
const SHOTS = process.env.SHOTS_DIR;
const EXAMPLE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'hosted-example');
const OUTSIDE_ORIGIN = `http://127.0.0.1:${OUTSIDE}`;

function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? ''}`); return r.body; };
  return { ask, ok };
}
// The other site: the example's files, and nothing else.
function outsideSite() {
  const server = http.createServer((req, res) => {
    const file = path.join(EXAMPLE, new URL(req.url, OUTSIDE_ORIGIN).pathname.replace(/\/$/, '/index.html'));
    if (!file.startsWith(EXAMPLE + path.sep) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(file));
  });
  return new Promise((resolve) => server.listen(OUTSIDE, '127.0.0.1', () => resolve(server)));
}
const inside = (js) => `(() => { const w = document.getElementById('world')?.contentWindow; if (!w || !w.document || !w.document.body) return null; ${js} })()`;

test('a visualizer hosted on another site is a tab of a world: handed the world through the stop page, a change made elsewhere reaches it, and its edit lands', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const outside = await outsideSite();
  let page = null;
  try {
    // An admin registers it in The Platform, and saves: the catalog everyone reads
    const admin = visitor(`http://localhost:${PORT}`);
    await admin.ok('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    const home = await admin.ok('GET', '/api/home');
    const platform = await admin.ok('POST', '/api/administration');
    await admin.ok('POST', '/api/houses/open', { at: { world: platform.slug, number: platform.number } });
    await admin.ok('POST', '/api/world/edit', { ops: [
      { op: 'state', subject: 'HostedApp', property: 'hasPage', value: `${OUTSIDE_ORIGIN}/` },
      { op: 'state', subject: 'HostedApp', property: 'shows', object: 'Town' }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'A visualizer from another site' });
    await admin.ok('POST', '/api/copies/site/pull');
    const world = home.worlds[0];
    await admin.ok('POST', '/api/houses/open', { at: { world: world.slug, number: 1 } });
    const hosted = (await admin.ok('GET', '/api/visualizers')).visualizers.find((v) => v.id === 'HostedApp');
    assert.deepEqual([hosted.canShow, hosted.origin, hosted.page], [true, OUTSIDE_ORIGIN, `${OUTSIDE_ORIGIN}/`]);
    // The world shows the views it names (none: the Street and the forms); the hosted app is one + away, and installed (owner, 2026-12-20: "a demo can
    // start with one world, and add the [visualizers] themselves")
    assert.ok((await admin.ok('GET', '/api/views')).available.some((v) => v.id === 'HostedApp'), 'the + offers the hosted app');
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'HostedApp', on: true }] });

    // The tab shows the page from the other site, framed; it is handed the world once it says hello
    page = await openPage(`http://localhost:${PORT}/worlds`, { timeoutMs: 60000 });
    await page.size(1400, 900);
    const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => b.textContent.includes('Town Admin'))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => b.textContent.includes('Town Admin')).click(); return true`));
    await page.until(`document.querySelector('.world .house-card [data-open]')`, 'home');
    await page.run(`location.href = ${JSON.stringify(`/worlds/${world.slug}/v1/HostedApp`)}`);
    await page.until(inside(`return w.document.body.dataset.visualizer === 'HostedApp'`), 'the hosted app\'s tab');
    assert.equal(await page.run(inside(`return new URL(w.document.getElementById('stop-editor').src).origin`)), OUTSIDE_ORIGIN, 'framed from its own site');
    assert.equal(await page.run(inside(`return w.document.getElementById('stop-editor').getAttribute('sandbox')`)), 'allow-scripts allow-same-origin allow-forms allow-popups', 'it may not navigate the platform\'s page');
    assert.equal(await page.run(inside(`return w.document.getElementById('visualizer-external').hidden`)), true, 'no "cannot show" pane');
    const frame = await page.frame(OUTSIDE_ORIGIN);
    await frame.until(`window.hosted && window.hosted.worlds >= 1`, 'the world handed to it');
    const individuals = (await admin.ok('GET', '/api/world')).individuals.map((i) => i.id);
    const before = await frame.run(`window.hosted.links`);
    assert.deepEqual(before.length, (await admin.ok('GET', '/api/world')).links.length, 'the same links as GET /api/world');
    // A change made elsewhere (another client, through the platform's API) reaches it within seconds
    const [a, b] = individuals.filter((id) => !before.includes(`${id} isFriendOf ${individuals[0]}`) && id !== individuals[0]).slice(0, 2);
    const friend = `${a} isFriendOf ${individuals[0]}`;
    const sent = Date.now();
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'state', subject: a, property: 'isFriendOf', object: individuals[0] }] });
    await frame.until(`window.hosted.links.includes(${JSON.stringify(friend)})`, 'the change made elsewhere');
    const took = Date.now() - sent;
    assert.ok(took < 8000 * SPEED_FACTOR, `it took ${took} ms`);
    // Its own edit: the same op as POST /api/world/edit, performed by the stop page and confirmed
    const own = `${b} isSiblingOf ${individuals[0]}`;
    await frame.run(`document.getElementById('subject').value = ${JSON.stringify(b)}; document.getElementById('property').value = 'isSiblingOf'; document.getElementById('object').value = ${JSON.stringify(individuals[0])}; document.querySelector('#state button').click(); true`);
    await frame.until(`window.hosted.said === 'stated'`, 'the edit confirmed');
    assert.ok((await admin.ok('GET', '/api/world')).links.some((l) => `${l.subject} ${l.property} ${l.object}` === own && l.stated), 'the edit landed in the world');
    await frame.until(`window.hosted.links.includes(${JSON.stringify(own)})`, 'and the world is handed to it again');
    // An edit the world refuses is refused in the platform's words
    await frame.run(`window.hosted.said = null; document.getElementById('subject').value = 'Nobody-at-all'; document.querySelector('#state button').click(); true`);
    await frame.until(`window.hosted.said && window.hosted.said !== 'stated'`, 'the refusal');
    assert.match(await frame.run(`window.hosted.said`), /Nobody-at-all/);
    // Only its own frame, from its own origin, is answered; and it hears only the stop page
    await page.run(inside(`w.postMessage({ type: 'erb-bridge-edit', id: 99, ops: [{ op: 'state', subject: ${JSON.stringify(b)}, property: 'isFriendOf', object: ${JSON.stringify(a)} }] }, '*'); return true`));
    await page.run(inside(`w.document.getElementById('stop-editor').contentWindow.postMessage({ type: 'erb-bridge-world', world: { individuals: [], links: [{ subject: 'Foreign', property: 'says', object: 'this' }] } }, '*'); return true`));
    await new Promise((r) => setTimeout(r, 1500));
    assert.ok(!(await admin.ok('GET', '/api/world')).links.some((l) => l.subject === b && l.property === 'isFriendOf' && l.object === a && l.stated), 'an edit from the platform\'s own page is not the hosted page\'s: refused');
    // (the stop page may hand it the world again meanwhile: its frames look at the rows every few seconds after a change; what is held is that the foreign world is never taken)
    assert.ok((await frame.run(`window.hosted.links.length`)) > 0 && !(await frame.run(`window.hosted.links.includes('Foreign says this')`)), 'a world from any window but its parent is not taken');
    if (SHOTS) await page.shot(`${SHOTS}/hosted-visualizer.png`, { width: 1400, height: 900 });
  } finally { if (page) await page.close(); app.stop(); outside.close(); }
});
