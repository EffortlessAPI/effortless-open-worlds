// Owner, 2026-12-31, of a fair built in a world started from scratch, saved and opened again: "Why can't I see the time left on the ferris wheel?" and
// "Why is ben not on the ride either?". Ben's card said his turn was riding with six seconds left, the world said "is riding Ferry", and the picture had him
// standing on the green with no ring over him.
//
// He had two turns on the ride. The first joined at 12:03:12 by the world's clock. Then the version was saved and opened, and the clock of a world that is
// opened starts again at the world's own time (12:00), so the second turn, made after it, joined at 12:00:09. The Fair draws ONE turn of a person, and it
// took the last by its joining time: the turn of 12:03:12, three minutes ahead of the clock, which nobody is on yet. The turn the world says is under way
// was never drawn.
//
// The turn drawn is the last that has joined by the world's clock; a turn that joins later than now is nobody's turn yet.
// Run: node --test testing/app/fair-draws-the-turn-under-way.test.mjs        (port 44907)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { fairPlan } from '../../app/public/fair/plan.js';
import { openPage } from './browser.mjs';
import { turnOps, ridingAt } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-under-way-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const NOW = '2026-12-20T12:00:20Z', LATER = '2026-12-20T12:03:12Z';

test('somebody whose other turn joins later than the world\'s clock is drawn on the turn that is under way, with its time left', { timeout: 300000 }, async () => {
  const port = 44907, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  try {
    await edit({ op: 'clock', running: false, at: NOW });
    // the turn made before the clock started again, and the one made after: on the ride now
    await edit(...turnOps('Nora', 'BigWheel', LATER));
    await edit(...ridingAt('Nora', 'BigWheel', NOW));
    const view = await app.api('GET', '/api/world'), bindings = (await app.api('GET', '/api/visualizers/Fair')).widgets;
    assert.ok(view.links.some((l) => l.subject === 'Nora' && l.property === 'isRiding' && l.object === 'BigWheel'), 'the world says Nora is riding the Big Wheel');
    const plan = fairPlan(view, bindings), leo = plan.people.find((p) => p.id === 'Nora');
    assert.equal(leo.turns.length, 2);
    assert.deepEqual([leo.where, leo.at, leo.turn.stage], ['riding', 'BigWheel', 'riding'], 'the picture puts her where the turn under way does');
    assert.ok(plan.rides.find((r) => r.id === 'BigWheel').riders.includes('Nora'), 'in a seat of the wheel');
    assert.ok(leo.turn.left > 0 && leo.turn.length > 0, `with its time left (${leo.turn.left} of ${leo.turn.length} s)`);
    // and the page draws the ring over him
    const page = await openPage(`http://127.0.0.1:${port}/fair/?backend=typescript`, { timeoutMs: 60000 });
    try {
      await page.until(`document.querySelector('[data-countdown="Nora"]')`, 'the ring of the time left, over Nora');
    } finally { await page.close(); }
    // nobody is on a turn that has not begun: with that turn alone she is on the green
    await edit({ op: 'clock', running: false, at: '2026-12-20T12:02:00Z' });
    const after = fairPlan(await app.api('GET', '/api/world'), bindings).people.find((p) => p.id === 'Nora');
    assert.equal(after.where, 'green', `the ride is over and the other turn has not begun: she is on the green (${after.where})`);
  } finally { app.stop(); }
});
