// Nobody in the Family Fair starts under "No start time" (owner, 2026-12-22: "the 'no start time' is actually a bug ... those people are marked as riding a
// ride, but don't yet have a start time. They should not be riding ... It is a valid note when it happens, but it does not need to happen here").
// The file states Leo, Ivy and Max queuing for the Comet and Theo with no ride; the class stays right when it really happens (fair-no-start.test.mjs).
// A person dragged from a ride's line onto the ride rides it from the world's now and is out of its line.
// Run: node --test testing/app/fair-starts-with-nobody-without-a-start.test.mjs        (port 44098)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf, are, linksOf, holds } from './world.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-start-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the built-in Family Fair starts with nobody under "No start time", and Leo, Ivy and Max in the Comet\'s line', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: 44098, env: { RULEBOOK_PATH: familyFair() } });
  try {
    const w = await worldOf(app);
    assert.deepEqual(are(w, 'NoStartTime'), [], 'nobody is riding with no start said');
    assert.deepEqual(linksOf(w, 'isQueuingFor'), ['Ivy>Comet', 'Leo>Comet', 'Max>Comet']);
    assert.deepEqual(linksOf(w, 'isRiding'), [], 'nobody is riding at the start');
    assert.ok(holds(w, 'Max', 'isWith', 'Theo'), 'Max stays with Theo');
  } finally { app.stop(); }
});

test('a drag from a ride\'s line onto the ride states riding at the world\'s now and takes them out of the line', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: 44099, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44099/fair/');
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the fair');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: false }] });
    const now = (await worldOf(app)).clock.now;
    const centre = (sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.until(`window.fair.plan().people.find((p) => p.id === 'Leo').where === 'queue'`, 'Leo in the Comet\'s line');
    const from = await centre('.person[data-person="Leo"] .ring'), to = await centre('.ride[data-ride="Comet"] .drop-zone');
    await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
    await page.until(`window.fair.plan().people.find((p) => p.id === 'Leo').where === 'riding'`, 'Leo on the Comet');
    const w = await worldOf(app);
    assert.ok(holds(w, 'Leo', 'isRiding', 'Comet'));
    assert.ok(!holds(w, 'Leo', 'isQueuingFor', 'Comet'), 'out of the line');
    assert.equal(w.values.find((v) => v.individual === 'Leo' && v.property === 'startedRidingAt')?.value.replace(/Z$/, '').slice(0, 19), String(now).replace(/Z$/, '').replace(' ', 'T').slice(0, 19), 'started at the world\'s now');
    assert.deepEqual(are(w, 'NoStartTime'), []);
  } finally { await page.close(); app.stop(); }
});
