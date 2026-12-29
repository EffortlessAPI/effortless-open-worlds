// The database grid never rests with a column half covered by its frozen first column (the reviews of the films, 2026-12-24 and 2026-12-25: "the database
// grid shows a fragment of a column beside the frozen one", a "-kitchen" beside the names). The first column stays in place while the rest scroll under
// it, so a grid scrolled to any place showed the tail of whichever column was passing. The grid now comes to rest only where a column starts at the frozen
// column's edge (scroll snapping, with the frozen column's width as the padding).
// Run: node --test testing/app/tables-no-column-fragment.test.mjs        (port 44211)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, worldHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('scrolled to any place, the database grid shows whole columns beside its frozen first column', { timeout: 180000 }, async () => {
  const hub = path.join(tempDir('worlds-tables-fragment-'), 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  const port = 44211, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`http://127.0.0.1:${port}/stop-tables.html?stop=postgres`, { timeoutMs: 90000 });
  // The grid's place, and the column that starts beside the frozen one: how much of it the frozen column covers.
  const SEEN = `(() => { const wrap = document.querySelector('#model .gridwrap'), heads = [...wrap.querySelectorAll('thead th')];
    const frozen = heads[0].getBoundingClientRect().right, next = heads.slice(1).map((th) => th.getBoundingClientRect()).find((r) => r.right > frozen + 1);
    return { at: Math.round(wrap.scrollLeft), most: wrap.scrollWidth - wrap.clientWidth, covered: next ? Math.round(frozen - next.left) : 0 }; })()`;
  try {
    await page.size(1280, 720);
    await page.until(`document.querySelectorAll('#model .gridwrap thead th').length > 12`, 'the grid of the individuals, wider than the page');
    const start = await page.run(SEEN);
    assert.ok(start.most > 1500, `the grid scrolls sideways (${start.most} px)`);
    for (const to of [137, 613, 1201]) {
      await page.run(`document.querySelector('#model .gridwrap').scrollLeft = ${to}`);
      await new Promise((r) => setTimeout(r, 900));
      const seen = await page.run(SEEN);
      assert.ok(seen.at > 0, `scrolled to ${to}, the grid is scrolled (${seen.at})`);
      assert.ok(Math.abs(seen.covered) <= 1, `scrolled to ${to} the grid rests at ${seen.at} with ${seen.covered} px of the next column under the frozen one`);
    }
    // and it still scrolls back to its start, and up and down as it did
    await page.run(`document.querySelector('#model .gridwrap').scrollLeft = 0`);
    await new Promise((r) => setTimeout(r, 600));
    assert.equal((await page.run(SEEN)).at, 0);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
