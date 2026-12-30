// Owner, 2026-12-29, with a picture of the Comet's station: "The cars appear to be on the wrong z-index." A coaster car at the station ran over the height board's sign. The board
// is drawn after the cars, so in front of them; and a click on it still picks its ride.
// Run: node --test testing/app/fair-cars-pass-behind-the-board.test.mjs        (port 44887)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-z-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
test('the height board is painted over the coaster cars, and a click on it picks its ride', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44887, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44887/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".coaster-car").length === 2 && document.querySelector(\'.height-board[data-board="Comet"]\')', 'the Comet, its cars and its board');
    const order = await page.run(`(() => { const board = document.querySelector('.height-board[data-board="Comet"]'); return [...document.querySelectorAll('.coaster-car')].map((car) => !!(car.compareDocumentPosition(board) & Node.DOCUMENT_POSITION_FOLLOWING)); })()`);
    assert.deepEqual(order, [true, true], 'the board comes after each car, so it is painted over it');
    const at = await page.run(`(() => { const r = document.querySelector('.height-board[data-board="Comet"] rect[fill="#ffd23f"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + 10]; })()`);
    await page.click(at[0], at[1]);
    await page.until(`window.fair.picked() === 'Comet'`, 'the Comet picked by a click on its board');
  } finally { await page.close(); app.stop(); }
});
