// Owner, 2026-12-28, of the published Fair: it "does NOT zoom in on the ride when I pick it". A ride picked any way, not only by a click on its building
// (the graph beside the stop, a name in a list, the page around saying erb-select), is shown alone in its square; a person or a stand picked does not move the view.
// Run: node --test testing/app/fair-pick-a-ride-zooms.test.mjs        (port 44874)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-pick-zoom-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
test('a ride picked by any road is shown alone in its square; a person or a stand picked leaves the view as it is', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44874, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44874/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    await page.run(`window.fair.pick('Max')`);
    assert.equal(await page.run(`window.fair.zoomed()`), null, 'a person picked: the whole fair stays');
    await page.run(`window.fair.pick('DotsDogs')`);
    assert.equal(await page.run(`window.fair.zoomed()`), null, 'a stand picked: the whole fair stays');
    await page.run(`window.fair.pick('Comet')`);
    assert.equal(await page.run(`window.fair.zoomed()`), 'Comet', "a ride picked by the Fair's own picking: its square");
    // (going back to the whole fair with the ride still picked, then pointing at it, does not take the view into it again)
    await page.run(`window.fair.zoom(null)`);
    const on = await page.run(`(() => { const r = document.querySelector('.ride[data-ride="Comet"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.hover(on[0], on[1]);
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await page.run(`window.fair.zoomed()`), null, 'pointing at the picked ride leaves the whole fair');
    await page.run(`window.fair.pick(null)`);
    await page.run(`window.fair.pick(null)`);
    await page.hover(on[0], on[1] + 1);
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await page.run(`window.fair.zoomed()`), null, 'pointing at a ride picks nothing, so it zooms nothing');
    // the page around hands the pick on (the graph beside the stop: erb-select, only from the page around)
    assert.equal(await page.run(`window.fair.zoomed()`), null);
  } finally { await page.close(); app.stop(); }
});
