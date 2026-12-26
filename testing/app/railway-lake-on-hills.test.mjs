// The river's lake lies in the hills, never above them (owner, 2026-12-25, of the Valley Flyer film: "Somehow the lake is floating above the hills"):
// the river began at y 292, and the far hills' crest runs from 260 to 318, so where the crest dipped the lake stood in the sky against the mountains.
// The lake's whole bank must lie below the lowest point of the far hills' crest (318).
// Run: node --test testing/app/railway-lake-on-hills.test.mjs        (port 44165)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

test('the lake is on the hills: its bank starts below the far hills crest, in a world with one station and in the Valley Line', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('railway-lake-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44165, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage('http://127.0.0.1:44165/railway/', { timeoutMs: 30000 });
  try {
    await page.size(1800, 979);
    await page.until(`document.querySelectorAll('.station').length >= 2`, 'the stations drawn', 30000);
    const bank = await page.run(`(() => { const e = document.querySelector('#layer-river ellipse, .river ellipse'); return { cy: +e.getAttribute('cy'), ry: +e.getAttribute('ry') }; })()`);
    assert.ok(bank.cy - bank.ry >= 318, `the lake's bank starts at y ${bank.cy - bank.ry}, below the lowest crest of the far hills (318)`);
  } finally { await page.close(); await app.stop(); }
});
