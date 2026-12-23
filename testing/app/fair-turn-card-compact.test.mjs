// A turn's card in the Fair is compact, and stands still (owner, 2026-12-23, of the Max film at 3:00: the card on the right was "way to big" and "glitching").
// The card of Max's turn on the Big Wheel stood at the frame's full height, a hair taller than the room it had, so a look that changed one of its numbers by a
// digit tipped it from full size to scaled down: every row wrapped anew in front of the camera. Now a card is shorter (the kind of fact in a column of its
// own, a worked-out value and a concluded link without their word, the classes it is not of folded behind one chip, a yes/no worked out as no folded with
// the workings) and 400 px wide, so in the
// film's frame it is at (nearly) full size; and while one card is shown it remembers the scales it was whole and too tall at (card.js fit), so it never flips.
// Run: node --test testing/app/fair-turn-card-compact.test.mjs        (port 44232)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { ridingAt } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-turn-card-compact-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAME = 'document.querySelector("#card-pop iframe")';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test("a turn's card is at (nearly) full size in the film's frame, and stays at one scale while the clock runs", { timeout: 300000 }, async () => {
  const port = 44232, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1920, 848);                      // (the Fair's frame in the Max film: 1920 x 1080 less the app's header)
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const now = '2026-12-20T15:02:50Z';
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: now, running: true, speed: 1 }, ...ridingAt('Max', 'BigWheel', now)] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().people.find((p) => p.id === "Max").where === "riding"', 'Max on the Big Wheel');
    const turn = await page.run('window.fair.plan().people.find((p) => p.id === "Max").turn.id');
    await page.run(`window.card.show(${JSON.stringify(turn)}, document.querySelector('.person[data-person="Max"]'))`);
    await page.until(`!!${FRAME}.contentDocument?.querySelector('#person-pop[open] .person[data-id=${JSON.stringify(turn)}] .chip.derived')`, "Max's turn's card, its values drawn");
    await sleep(1500);
    // Watched for six seconds of a running clock (its seconds left change every second): at full size the whole time, and well inside the frame.
    const seen = [];
    for (let k = 0; k < 12; k++) {
      seen.push(await page.run(`(() => { const f = ${FRAME}, pop = document.getElementById('card-pop'), d = f.contentDocument.getElementById('person-pop'), top = d.getBoundingClientRect().top;
        const content = Math.max(...[...d.children].map((e) => e.getBoundingClientRect().bottom - top));
        return { scale: Number(f.dataset.scale || 1), height: Math.round(pop.getBoundingClientRect().height), content: Math.round(content) }; })()`));
      await sleep(500);
    }
    console.log(JSON.stringify(seen[0]), JSON.stringify(seen[seen.length - 1]));
    assert.equal(new Set(seen.map((s) => s.scale)).size, 1, `the card stays at one scale while the clock runs: ${JSON.stringify(seen.map((s) => s.scale))}`);
    assert.ok(seen[0].scale >= 0.95, `the card is at (nearly) full size in the film's frame (${seen[0].scale.toFixed(3)}; it was 0.71 before, its rows 1,131 px tall): ${JSON.stringify(seen[0])}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
