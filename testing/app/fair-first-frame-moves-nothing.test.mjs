// The Fair's first frame moves nothing. The scene starts its frames once the world has answered (GET /api/world), but its frame clock started when the page
// loaded, so the first frame counted the whole wait as its time (up to a tenth of a second, times the world clock's speed: a whole world second at a clock
// running ten times) and moved the rides that much at once from where the look drew them, the Big Wheel 9 degrees where a frame turns it 1.5. The Garage had
// the same clock (f34a0b2, garage-lift.test.mjs). Of the other scenes that start their frames after a look, the Family Tree, the Family Map, the Town Hall and
// the Kitchen draw each thing where the world says on their first look, and the Railway's new trains wait at their platforms: nothing moves on their first frame.
// The test holds the page's frames (FRAMES_HELD), reads before any frame, then after exactly one.
// Run: node --test testing/app/fair-first-frame-moves-nothing.test.mjs        (port 44851)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, FRAMES_HELD } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('fair-first-frame-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the Fair: the scene\'s world seconds start at nothing, and its first frame adds none: the Big Wheel turns on from where the look drew it', { timeout: 300000 }, async () => {
  const port = 44851, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  let page;
  try {
    // the clock at its fastest the scene follows (ten world seconds a second), so a frame's time counts for the most
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T14:00:00Z', running: true, speed: 10 }] });
    page = await openPage('about:blank');
    await page.size(1500, 900);
    await page.inEveryPage(FRAMES_HELD);
    await page.goto(`http://127.0.0.1:${port}/fair/`);
    await page.until(`window.fair?.plan()?.rides.some((r) => r.id === 'BigWheel')`, 'the fair, its Big Wheel drawn');
    assert.equal(await page.run(`window.fair.motion()`), 0, 'no world second has moved before a frame');
    const wheel = await page.run(`window.fair.wheelTurn('BigWheel')`);
    await page.run(`window.__frames.step()`);
    const motion = await page.run(`window.fair.motion()`), turned = Math.abs((await page.run(`window.fair.wheelTurn('BigWheel')`)) - wheel);
    // (a frame at 60 a second is a sixth of a world second here, and turns the wheel 1.5 degrees)
    assert.ok(turned < 0.01, `the first frame turned the wheel ${turned.toFixed(2)} degrees`);
    assert.ok(motion < 0.001, `the first frame moved the scene ${motion.toFixed(3)} world seconds`);
    await page.run(`window.__frames.go()`);
    await page.until(`window.fair.motion() > 1`, 'the scene moving on');
    assert.ok((await page.run(`window.fair.wheelTurn('BigWheel')`)) !== wheel, 'and the wheel turning');
    assert.deepEqual(await page.errors(), []);
  } finally { await page?.close(); app.stop(); }
});
