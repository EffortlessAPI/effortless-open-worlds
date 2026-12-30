// A house dropped on another fills in the gaps (owner, 2026-12-30, after dropping ASCII Town on a Fair: "This house could not be opened: ... 4 stated facts would
// have no property or person to stand on (Caret|borrowsFrom|BracketLibrary ...)". "I should be able to drop any world onto any other world, and it should just fill
// in the gaps. This message should effectively never need to show."). A kind of fact the dropped house states and the house dropped on has no row for is brought
// along with the facts, as a kind of fact of the world it lands in; the rules the house dropped on has stand as they are.
//
// Run: node --test testing/app/house-drop-fills-gaps.test.mjs        (port 44822)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const PORT = 44822;
const launcher = () => ({ WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') });
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ask, ok };
}
async function signedIn(email) {
  const v = visitor(`http://localhost:${PORT}`);
  await v.ok('POST', '/api/join', { email });
  await v.ok('POST', '/api/auth/simulated/sign-in', { email });
  return v;
}
async function inCopy(url) {
  const v = visitor(new URL(url).origin), u = new URL(url);
  assert.equal((await v.ask('GET', u.pathname + u.search)).status, 200);
  return v;
}

test('ASCII Town dropped on a Fair, and a Fair on ASCII Town: the facts come, and the kinds of fact they need that the other world lacks come with them', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: launcher() });
  const open = [];
  let wendy;
  try {
    wendy = await signedIn('wendy@example.org');
    await wendy.ok('POST', '/api/worlds', { from: 'world:family-fair', label: 'A fair' });
    await wendy.ok('POST', '/api/worlds', { from: 'world:ascii-town', label: 'A town of symbols' });
    const home = await wendy.ok('GET', '/api/home');
    const houseOf = (label) => home.worlds.find((w) => w.label === label).houses[0];
    const fair = houseOf('A fair'), symbols = houseOf('A town of symbols');
    const kindsOf = (h) => h.data.kinds.map((k) => k.id);
    assert.ok(kindsOf(symbols).includes('borrowsFrom'), 'ASCII Town states who borrows from the library');
    assert.ok(!kindsOf(fair).includes('borrowsFrom'), 'the Fair has no such kind of fact');

    // the town of symbols dropped on the fair: nothing is refused, the people come, and so do the kinds of fact they are stated in
    const dropped = await wendy.ask('POST', '/api/houses/open', { into: fair.key, from: symbols.key });
    assert.equal(dropped.status, 200, `a house dropped on another is opened, whatever the two hold: ${dropped.body?.error}`);
    open.push(dropped.body.copy);
    const mixed = await inCopy(dropped.body.url);
    const pending = (await mixed.ok('GET', '/api/versions')).pending;
    assert.ok(pending, 'the mix is not saved yet');
    assert.ok(pending.data.people.some((p) => p.id === 'Caret'), 'the dropped house\'s people are there');
    for (const kind of ['borrowsFrom', 'worksAt']) assert.ok(pending.data.kinds.some((k) => k.id === kind), `${kind}, stated of them, is a kind of fact of the mix`);
    await wendy.ok('POST', `/api/copies/${dropped.body.copy}/close`);
    open.pop();

    // and the other way round
    const back = await wendy.ask('POST', '/api/houses/open', { into: symbols.key, from: fair.key });
    assert.equal(back.status, 200, `the other way too: ${back.body?.error}`);
    open.push(back.body.copy);
  } finally { for (const id of open) await wendy?.ok('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});
