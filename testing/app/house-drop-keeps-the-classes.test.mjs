// Owner, 2026-12-30, dropping the Linden family's facts on a Fair in the FINAL-CUT-REDO session: the world opened, and then every page of it failed with
// KeyError: 'Turn' (the other way round: "Property isPetOf has the domain or range 'Pet', which is not a class"). A house dropped on another takes the other house's
// people and facts; its classes were taken with them and replaced the world's own, while the kinds of fact the world keeps still name those classes.
// The world a house is dropped on keeps its classes, and the classes the dropped facts stand in, that it lacks, come with them.
// Run: node --test testing/app/house-drop-keeps-the-classes.test.mjs        (port 44892)
// A house dropped on another fills in the gaps (owner, 2026-12-30, after dropping ASCII Town on a Fair: "This house could not be opened: ... 4 stated facts would
// have no property or person to stand on (Caret|borrowsFrom|BracketLibrary ...)". "I should be able to drop any world onto any other world, and it should just fill
// in the gaps. This message should effectively never need to show."). A kind of fact the dropped house states and the house dropped on has no row for is brought
// along with the facts, as a kind of fact of the world it lands in; the rules the house dropped on has stand as they are.
//
// Run: node --test testing/app/house-drop-fills-gaps.test.mjs        (port 44892)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const PORT = 44892;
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

test('Linden dropped on a Fair, and a Fair on Linden: the world still answers, and keeps its classes', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: launcher() });
  const open = [];
  let wendy;
  try {
    wendy = await signedIn('wendy@example.org');
    await wendy.ok('POST', '/api/worlds', { from: 'world:family-fair', label: 'A fair' });
    await wendy.ok('POST', '/api/worlds', { from: 'world:starter-fair', label: 'A starter' });
    await wendy.ok('POST', '/api/worlds', { from: 'world:linden-family', label: 'Linden' });
    const home = await wendy.ok('GET', '/api/home');
    const houseOf = (label) => home.worlds.find((w) => w.label === label).houses[0];
    for (const [into, from, kept] of [['A fair', 'Linden', 'Turn'], ['A starter', 'Linden', 'Turn'], ['Linden', 'A fair', 'Pet'], ['Linden', 'A starter', 'Pet']]) {
      const dropped = await wendy.ask('POST', '/api/houses/open', { into: houseOf(into).key, from: houseOf(from).key });
      assert.equal(dropped.status, 200, `${from} on ${into}: ${dropped.body?.error}`);
      open.push(dropped.body.copy);
      const mixed = await inCopy(dropped.body.url);
      const world = await mixed.ask('GET', '/api/world');
      assert.equal(world.status, 200, `${from} on ${into}: the world answers (${String(world.body?.error ?? '').split('\n').slice(-2).join(' | ')})`);
      assert.ok(world.body.classes.some((c) => c.id === kept), `${from} on ${into}: the class ${kept} of the world dropped on is still there`);
      await wendy.ok('POST', `/api/copies/${dropped.body.copy}/close`); open.pop();
    }
  } finally { for (const id of open) await wendy?.ok('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});
