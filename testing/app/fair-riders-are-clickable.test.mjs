// A rider seated on a moving ride is clicked where they are: every point of their body, not only their face, belongs to them, so a click there picks them
// and never lands on the ride behind (Small Worlds films, 2026-12-21). Each person carries a transparent pick target that moves with them (.hit).
// Run: node --test testing/app/fair-riders-are-clickable.test.mjs        (port 43445)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-hit-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('every point of a seated rider\'s body picks the rider, on the Big Wheel, the Merry-go-round and the Comet', { timeout: 300000 }, async () => {
  const port = 43445, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const now = (await app.api('GET', '/api/world')).clock.now;
    await edit({ op: 'unstate', subject: 'Leo', property: 'isRiding', object: 'Comet' }, { op: 'state', subject: 'Leo', property: 'isRiding', object: 'MerryGoRound' }, { op: 'state', subject: 'Leo', property: 'startedRidingAt', value: now },
      { op: 'state', subject: 'Nora', property: 'isRiding', object: 'BigWheel' }, { op: 'state', subject: 'Nora', property: 'startedRidingAt', value: now }, { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: now });
    await page.until(`['Leo', 'Nora', 'Ivy'].every((id) => window.fair.plan().people.find((p) => p.id === id).where === 'riding')`, 'three riders');
    for (let round = 0; round < 3; round++) {
      // (points of the body in the person's own drawing, from the top of the head to the hips (below, the ride's own timer board may stand), mapped to the screen: the ride turns them as it moves)
      const misses = await page.run(`(() => ['Leo', 'Nora', 'Ivy'].flatMap((who) => {
        const fig = document.querySelector('.person[data-person="' + who + '"] .figure'), m = fig.getScreenCTM(), svg = fig.ownerSVGElement, out = [];
        for (let y = -16; y <= 34; y += 2) for (const dx of [-14, -11, -8, -4, 0, 4, 8, 11, 14]) { const p = svg.createSVGPoint(); p.x = dx; p.y = y; const q = p.matrixTransform(m); const h = document.elementFromPoint(q.x, q.y); if (!h || !h.closest('.person, .ride-timer')) out.push(who + '@' + dx + ',' + y + ' -> ' + (h?.closest('[data-thing]')?.dataset.thing ?? (h?.tagName + '.' + h?.getAttribute('class') + ' in ' + h?.parentNode?.getAttribute('class') + ' in ' + h?.parentNode?.parentNode?.getAttribute('class')))); }
        return out; }))()`);
      assert.deepEqual(misses, [], 'a click on a rider\'s body lands on a person (or the ride timer), never on the ride behind');
      await new Promise((r) => setTimeout(r, 600));            // (the rides move on)
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
