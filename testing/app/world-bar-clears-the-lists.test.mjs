// The world's bar (+ ⚙ ?, top right of every visualizer) never covers what is beside it (Small Worlds films, 2026-12-21: it covered the heading of "Carried
// facts" on the Garage and the Fair, "Not drawn here" on the Railway and the Family Tree, the Workflow's legend, and Town Hall's list covered the notices board).
// Measured in the stop page, the visualizer framed beside the world's graph, at 1500 x 816: the bar's rectangle meets no list, no legend, and Town Hall's list
// meets neither the notices board nor the bar. Fixed once, in street/scene/worldbar.css, never per visualizer.
// Run: node --test testing/app/world-bar-clears-the-lists.test.mjs        (ports 43442-43447)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('barclear-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAMED = `[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument; } catch { return null; } }).find((d) => d && d.getElementById('world-bar'))`;
// The rectangles in the visualizer's own frame: the bar, and each thing it must not cover.
const rects = (selectors) => `(() => { const d = ${FRAMED}; const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
  const out = { bar: box(d.getElementById('world-bar')) };
  for (const s of ${JSON.stringify(selectors)}) out[s] = [...d.querySelectorAll(s)].filter((el) => !el.hidden && el.getBoundingClientRect().width > 0).map(box);
  return out; })()`;
const meets = (a, b) => a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y;

const CASES = [
  { view: 'Garage', file: 'rosas-garage.world.json', must: ['.unknowns'] },
  { view: 'Fair', file: 'family-fair.world.json', must: ['.unknowns'] },
  { view: 'Railway', file: 'valley-line.world.json', must: ['.unknowns'] },
  { view: 'FamilyTree', file: 'linden-family.world.json', must: ['.unknowns'] },
  { view: 'Workflow', file: 'brake-job.world.json', must: ['#legend', '#progress'] },
  { view: 'TownHall', file: 'town-hall.world.json', must: ['.unknowns'], apart: ['.notices', '.ward-banner', '.person'] },
];

test('the world bar covers no list, no legend and no heading of any visualizer, and Town Hall\'s list leaves the notices board alone', { timeout: 900000 }, async () => {
  let port = 43442;
  for (const c of CASES) {
    const app = await startApp({ port, env: { RULEBOOK_PATH: world(c.file) } });
    const page = await openPage(`http://127.0.0.1:${port++}/v2/?stop=${c.view}`);
    try {
      await page.size(1500, 816);
      await page.until(`(() => { const d = ${FRAMED}; return !!d && !!d.querySelector('#world-bar iframe') && d.querySelectorAll('.unknowns:not([hidden]), #legend:not([hidden])').length > 0; })()`, `${c.view}: its bar and its list`);
      await new Promise((r) => setTimeout(r, 1500));   // the bar's frame says how big it is
      const m = await page.run(rects([...c.must, ...(c.apart || [])]));
      for (const s of c.must) { assert.ok(m[s].length, `${c.view}: ${s} is shown`); for (const r of m[s]) assert.ok(!meets(m.bar, r), `${c.view}: the world bar ${JSON.stringify(m.bar)} covers ${s} ${JSON.stringify(r)}`); }
      for (const s of c.apart || []) { assert.ok(m[s].length, `${c.view}: ${s} is shown`); for (const r of m[s]) assert.ok(!meets(m['.unknowns'][0], r), `${c.view}: the list ${JSON.stringify(m['.unknowns'][0])} covers ${s} ${JSON.stringify(r)}`); }
      assert.deepEqual(await page.errors(), [], `${c.view}: no error`);
    } finally { await page.close(); app.stop(); }
  }
});
