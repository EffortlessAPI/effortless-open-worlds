// Switching a rule on a running world leaves the app answering (film rehearsal of the Family Fair, 2026-12-22: Property chain switched off and on again from the
// world's gear, then every fetch of the page failed with ERR_CONNECTION_REFUSED), and the picture follows the rule both ways: Theo watches the Big Wheel from its
// fence while Max rides it only while the chain rule is on, as GET /api/world says.
// Run: node --test testing/app/rule-switch-keeps-serving.test.mjs        (port 43480)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

function world() {
  const hubPath = path.join(tempDir('rule-switch-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('Property chain off and on in the Family Fair: no request fails, and Theo watches the Big Wheel only while the rule is on', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43480, env: { RULEBOOK_PATH: world() } });
  let looking = true;
  try {
    const base = 'http://127.0.0.1:43480';
    const failed = [];
    const get = async (url, opts) => { try { const r = await fetch(base + url, opts); return r; } catch (e) { failed.push(`${url}: ${e.message}`); throw e; } };
    // (a page looks at the world every second or so, all through the switch)
    const poller = (async () => { while (looking) { try { await get('/api/world'); await get('/api/page'); } catch {} await new Promise((r) => setTimeout(r, 150)); } })();
    const world0 = async () => (await get('/api/world')).json();
    const post = async (url, body) => { const r = await get(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); assert.equal(r.status, 200, `${url}: ${await r.text()}`); };
    // Max rides the Big Wheel and Theo is with him: Theo watches it from its fence, by the Property chain rule alone.
    await post('/api/facts', { subject: 'Max', property: 'isRiding', object: 'Big Wheel' });
    const watching = (w) => w.links.some((l) => l.property === 'isWatching' && l.subject === 'Theo' && l.object === 'BigWheel');
    const sw = (on) => post('/api/world/edit', { ops: [{ op: 'rule', rule: 'chain', on }] });     // (what the world's gear sends)
    const before = watching(await world0());
    await sw(false); await new Promise((r) => setTimeout(r, 1500));
    const off = watching(await world0());
    await sw(true); await new Promise((r) => setTimeout(r, 1500));
    const on = watching(await world0());
    looking = false; await poller;
    assert.deepEqual(failed, [], `no request failed while the rule was switched; the app said:\n${app.log().slice(-1500)}`);
    assert.deepEqual({ before, off, on }, { before: true, off: false, on: true });
  } finally { looking = false; app.stop(); }
});
