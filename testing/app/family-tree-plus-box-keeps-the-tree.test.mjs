// The picture keeps its width while the world bar's + box is open (the Linden Family film, 2026-12-22: with the box open the tree was drawn in about half the
// width it has, the list of what it does not draw lying over what was left). The box has a room of its own and covers nothing of the picture (the Town Hall ruling,
// world-bar-box-clears-the-picture.test.mjs); in a stop that room is given by the stop, which widens the picture's side over the graph's side by the box's width
// (stops.js, `erb-bar-room`), so the box lies over the graph and the tree is as wide with it open as with it shut, and the box meets neither the tree nor the list of
// what the tree does not draw. Measured in the stop page at the film's size, 1800 x 979, the tree framed beside the world's graph.
// Run: node --test testing/app/family-tree-plus-box-keeps-the-tree.test.mjs        (port 44046)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function lindens() {
  const hubPath = path.join(tempDir('tree-plus-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'linden-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAMED = `[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument; } catch { return null; } }).find((d) => d && d.getElementById('world-bar'))`;
const meets = (a, b) => a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y;

test('the tree is as wide with the + box open as with it shut', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44046, env: { RULEBOOK_PATH: lindens() } });
  const page = await openPage('http://127.0.0.1:44046/v2/?stop=FamilyTree');
  try {
    await page.size(1800, 979);
    await page.until(`(() => { const d = ${FRAMED}; return !!d && !!d.querySelector('#world-bar iframe') && d.querySelectorAll('.person').length === 9; })()`, 'the tree and its bar');
    await new Promise((r) => setTimeout(r, 1500));
    const shut = await page.run(`(() => { const d = ${FRAMED}; return d.getElementById('tree').getBoundingClientRect().width; })()`);
    const plus = await page.run(`(() => { const d = ${FRAMED}; const f = d.querySelector('#world-bar iframe'), el = f.contentDocument.querySelector('#join-open'); const o = document.getElementById('stop-editor').getBoundingClientRect(), a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: o.x + a.x + r.x + r.width / 2, y: o.y + a.y + r.y + r.height / 2 }; })()`);
    await page.click(plus.x, plus.y);
    await page.until(`(() => { const d = ${FRAMED}; return d.getElementById('world-bar').classList.contains('open') && d.getElementById('world-bar').getBoundingClientRect().width > 300; })()`, 'the + box is open');
    await new Promise((r) => setTimeout(r, 1500));
    const m = await page.run(`(() => { const d = ${FRAMED}; const q = (s) => { const r = d.querySelector(s).getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width }; }; return { frame: d.documentElement.clientWidth, box: q('#world-bar'), tree: q('#tree'), list: q('#carried') }; })()`);
    console.log(JSON.stringify(m));
    assert.ok(shut > 600, `the tree is drawn (${shut} px wide)`);
    assert.ok(Math.abs(m.tree.w - shut) < 2, `the tree was ${shut} px wide and is ${m.tree.w} px with the + box open (frame ${m.frame}, box ${m.box.w})`);
    assert.ok(!meets(m.box, m.tree), `the box ${JSON.stringify(m.box)} covers the tree ${JSON.stringify(m.tree)}`);
    assert.ok(!meets(m.box, m.list), `the box ${JSON.stringify(m.box)} covers the list ${JSON.stringify(m.list)}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
