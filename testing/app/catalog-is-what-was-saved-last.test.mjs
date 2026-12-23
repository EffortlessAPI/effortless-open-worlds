// The platform's catalog is the version of The Platform that an administrator's saving made current last, not the one with the highest number (owner,
// 2026-12-21, of video 08: "whatever THE RIGHT/best answer is. do not cut corners"). An admin who changes the catalog, saves, puts the words back and saves
// again has saved rows that say what version 1 says, and a Save of rows a version says already IS that version (no new house): until this date the
// catalog stayed the changed version 2, because it was the highest number, while the admin's own house said version 1.
// Run: node --test testing/app/catalog-is-what-was-saved-last.test.mjs        (port 43451)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43451;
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
// (the words of the Fair's height signs are the Turns widget's since a go on a ride became a turn: notes/the-fair-turns-and-its-board.md; its too short is
// Too short to ride alone since a child rides with a parent, 2026-12-23)
const RIGHT = ['TooShortToRideAlone', 'TooTallForTheRide'], SWAPPED = ['TooTallForTheRide', 'TooShortToRideAlone'];

test('the catalog is the version an admin\'s Save made current last, even when that Save is a version kept before', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const site = async (email) => { const v = visitor(`http://localhost:${PORT}`); await v.ok('POST', '/api/auth/simulated/sign-in', { email }); return v; };
  try {
    const admin = await site('admin@towns.test'), donny = await site('donny@towns.test');
    const page = async () => (await donny.ok('GET', '/api/visualizers/HostedApp')).page;
    const fair = async () => { const m = (await donny.ok('GET', '/api/visualizers/Fair')).widgets.Turns.roles; return [m.tooShort, m.tooTall]; };
    const { slug } = await admin.ok('POST', '/api/administration');
    const houses = async () => (await admin.ok('GET', '/api/home')).worlds.find((t) => t.slug === slug).houses.map((h) => h.number);
    // From version 1, a page for the hosted app (saved: v2); from version 1 again, another page (saved: v3)
    const from1 = async (value, name) => {
      await admin.ok('POST', '/api/houses/open', { at: { world: slug, number: 1 } });
      await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'HostedApp', property: 'hasPage', value }] });
      await admin.ok('POST', '/api/world-admin/save', { name });
      await admin.ok('POST', '/api/copies/site/pull');
    };
    await from1('https://a.example.org/world/', 'page a');
    assert.equal(await page(), 'https://a.example.org/world/');
    await from1('https://b.example.org/world/', 'page b');
    assert.equal(await page(), 'https://b.example.org/world/');
    assert.deepEqual(await houses(), [1, 2, 3]);
    // From version 1, page a again: the same rows as v2, so the Save IS v2 (no new house). The admin's Save made v2 current: it is the catalog.
    await from1('https://a.example.org/world/', 'page a, again');
    assert.deepEqual(await houses(), [1, 2, 3], 'no fourth house: the rows ARE version 2');
    assert.equal(await page(), 'https://a.example.org/world/', 'the version the admin\'s Save made current (v2) is the catalog, not the highest number (v3)');
    assert.equal((await admin.ok('POST', '/api/administration')).number, 2, 'and Administration opens the catalog\'s own version');
    // Words swapped and put back by hand (crosses and pluses), each saved: the words put back are the catalog
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number: 2 } });
    await admin.ok('POST', '/api/world/edit', { ops: swap(RIGHT, SWAPPED) });
    await admin.ok('POST', '/api/world-admin/save', { name: 'too short and too tall, the other way round' });
    await admin.ok('POST', '/api/copies/site/pull');
    assert.deepEqual(await fair(), SWAPPED, 'the swap saved is the catalog');
    const latest = (await admin.ok('POST', '/api/administration')).number;
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number: latest } });
    await admin.ok('POST', '/api/world/edit', { ops: swap(SWAPPED, RIGHT) });
    await admin.ok('POST', '/api/world-admin/save', { name: 'put back' });
    await admin.ok('POST', '/api/copies/site/pull');
    assert.deepEqual(await fair(), RIGHT, 'the words put back are the catalog');
  } finally { app.stop(); }
});
