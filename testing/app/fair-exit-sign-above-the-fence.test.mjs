// Owner, 2026-12-28, with a picture of the Comet and a red box over the grass above the Exit sign and to its left: the Exit sign moves up there, on the fence's top and
// inside the end of the ride, and no longer hangs under the fence out in the way of the people who walk out.
// Run: node --test testing/app/fair-exit-sign-above-the-fence.test.mjs        (port 44880)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-exit-sign-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
test('each ride\'s Exit sign stands up on the fence, inside the end of the ride', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44880, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44880/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".exit-sign").length === 3', 'the fair');
    const signs = await page.run(`[...document.querySelectorAll('.exit-sign')].map((s) => {
      const ride = document.querySelector('.ride[data-ride="' + s.dataset.exit + '"]'), fence = ride.querySelector('.fence').getBoundingClientRect(), a = s.getBoundingClientRect();
      return { ride: s.dataset.exit, signMid: (a.top + a.bottom) / 2, signBottom: a.bottom, fenceTop: fence.top, fenceMid: (fence.top + fence.bottom) / 2, signRight: a.right, fenceRight: fence.right };
    })`);
    for (const s of signs) {
      assert.ok(s.signBottom <= s.fenceMid, `${s.ride}: the sign stands on the fence, above its middle (sign bottom ${Math.round(s.signBottom)}, fence middle ${Math.round(s.fenceMid)})`);
      assert.ok(s.signRight <= s.fenceRight + 2, `${s.ride}: and inside the end of the ride (sign right ${Math.round(s.signRight)}, fence right ${Math.round(s.fenceRight)})`);
    }
  } finally { await page.close(); app.stop(); }
});
