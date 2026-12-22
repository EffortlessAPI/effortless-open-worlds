// The gear's box never covers the picture (the Town Hall film, 2026-12-21: with the gear open its box covered the results board and the bakery window the
// narration names, and the film closed the gear after each press). Measured in the stop page at the film's size, 1800 x 979, the visualizer framed beside
// the world's graph: with the gear open the world bar's box meets neither the Town Hall's results board nor the bakery's shopfront, and the picture is
// still all there (the scene gives the box the room: street/scene/worldbar.js, worldbar.css).
// Run: node --test testing/app/world-bar-box-clears-the-picture.test.mjs        (port 43442)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('bargear-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAMED = `[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument; } catch { return null; } }).find((d) => d && d.getElementById('world-bar'))`;
const rect = (sel) => `(() => { const d = ${FRAMED}; const el = d.querySelector(${JSON.stringify(sel)}); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height }; })()`;
const meets = (a, b) => a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y;

test('with the gear open the world bar\'s box covers neither the Town Hall\'s results board nor the bakery', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43442, env: { RULEBOOK_PATH: world('town-hall.world.json') } });
  const page = await openPage('http://127.0.0.1:43442/v2/?stop=TownHall');
  try {
    await page.size(1800, 979);
    await page.until(`(() => { const d = ${FRAMED}; return !!d && !!d.querySelector('#world-bar iframe') && !!d.querySelector('g.board') && !!d.querySelector('[data-business="LarkspurBakery"]'); })()`, 'the Town Hall and its bar');
    await new Promise((r) => setTimeout(r, 1500));
    const gear = await page.run(`(() => { const d = ${FRAMED}; const f = d.querySelector('#world-bar iframe'), el = f.contentDocument.querySelector('#props-open'); const o = document.getElementById('stop-editor').getBoundingClientRect(), a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: o.x + a.x + r.x + r.width / 2, y: o.y + a.y + r.y + r.height / 2 }; })()`);
    await page.click(gear.x, gear.y);
    await page.until(`(() => { const d = ${FRAMED}; return d.getElementById('world-bar').classList.contains('open') && d.getElementById('world-bar').getBoundingClientRect().width > 300; })()`, 'the gear\'s box is open');
    await new Promise((r) => setTimeout(r, 1200));   // the scene gives it room
    const box = await page.run(rect('#world-bar')), board = await page.run(rect('g.board')), bakery = await page.run(rect('[data-business="LarkspurBakery"]')), svg = await page.run(rect('#hall'));
    assert.ok(box.w > 300 && board && bakery, 'the box is open and the picture is there');
    assert.ok(!meets(box, board), `the box ${JSON.stringify(box)} covers the results board ${JSON.stringify(board)}`);
    assert.ok(!meets(box, bakery), `the box ${JSON.stringify(box)} covers the bakery ${JSON.stringify(bakery)}`);
    assert.ok(svg.w > 250, `the picture is still drawn (${svg.w} px wide)`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
