// The world's graph lays out any kind of world, not only a family (owner, 2026-12-19, of Rosa's Garage standing in a plain grid: "make it generic
// so that it just groups things by their is-a type - rather than in a grid. The graph is not visualizer specific ... I want to be able to tackle
// lots of different domains"). Until this date only a link whose property has a Lineage (is parent of) placed anybody, so a world with no family
// stood in rows of six in the order it was written. Now a stated link points down the picture, things of one type share a row and stand together,
// and the classes stand under everybody, broader under narrower (layout in graph.js). And a line between two of the top row bows above it:
// the picture is made to hold it and its words (owner: "the edge connecting them and the label is off the top of the screen").
//
// Run: node --test testing/app/graph-any-world.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedWorld, PROJECT } from '../her-app/lib.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { openPage } from './browser.mjs';

const PORT = 43874;

function garage() {
  const hub = committedWorld();
  const rows = worldRows(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'rosas-garage.world.json'), 'utf8')), hub);
  layWorld({ hubPath: hub, world: Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, { data: v }])) });
  return hub;
}

test('Rosa\'s Garage stands by what points at what and by type, the classes under it all, and nothing drawn is cut off', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: garage() } });
  const page = await openPage(`http://127.0.0.1:${PORT}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1000, 1400);
    await page.until(`document.querySelector('#graph [data-node="Rosa"]') && document.querySelector('#graph [data-node="Bay1"]') && document.querySelector('#graph [data-node="class:Vehicle"]')`, 'the graph');
    await new Promise((r) => setTimeout(r, 800));
    const at = Object.fromEntries(await page.run(`[...document.querySelectorAll('#graph [data-node]')].map((g) => { const c = g.querySelector('circle.shape'); return [g.dataset.node, [+c.getAttribute('cx'), +c.getAttribute('cy')]]; })`));
    const y = (id) => at[id][1], where = JSON.stringify(at);
    // What points at what goes down the picture.
    assert.ok(y('Rosa') < y('RosasGarage') && y('Rosa') < y('AnnsCar'), `a mechanic stands above where she works and what she repairs: ${where}`);
    assert.ok(y('Ann') < y('AnnsCar'), `an owner stands above what she owns: ${where}`);
    assert.ok(y('AnnsCar') < y('Bay1') && y('RosasGarage') < y('Bay1'), `a car and the garage stand above the bay: ${where}`);
    // One type, one row.
    assert.equal(y('Rosa'), y('Sam'), `the two mechanics share a row: ${where}`);
    assert.equal(y('Ann'), y('Ben'), `the two customers share a row: ${where}`);
    assert.equal(y('Bay1'), y('Bay2'), `the two bays share a row: ${where}`);
    // The classes stand under every individual, a broader class under the narrower ones.
    const individuals = Object.keys(at).filter((id) => !id.startsWith('class:')), classes = Object.keys(at).filter((id) => id.startsWith('class:'));
    const lowest = Math.max(...individuals.map(y));
    for (const c of classes) assert.ok(y(c) > lowest, `${c} stands under everybody: ${where}`);
    assert.ok(y('class:Mechanic') < y('class:Person') && y('class:Car') < y('class:Vehicle'), `a broader class stands under its kinds: ${where}`);
    // Not a grid: a row is not filled six at a time in the order the world was written.
    assert.notEqual(y('Rosa'), y('RosasGarage'), 'not the old grid');
    // Everything drawn is inside the picture: the lines, their words and the faces, and the pencil at the end of a line's words (its box is its own, moved to where it stands).
    await page.until(`document.querySelector('#graph .edge > .scene-pencil')`, 'the pencils of the lines');
    const cut = await page.run(`(() => { const svg = document.querySelector('#graph'), vb = svg.viewBox.baseVal, out = [];
      for (const el of svg.querySelectorAll('.edge > text, .edge > path:not(.hit), .edge > .scene-pencil, [data-node] circle.shape')) { const b = el.getBBox(), m = el.transform.baseVal.consolidate()?.matrix; if (m) { b.x += m.e; b.y += m.f; } if (b.y < vb.y - 0.5 || b.x < vb.x - 0.5 || b.x + b.width > vb.x + vb.width + 0.5 || b.y + b.height > vb.y + vb.height + 0.5) out.push((el.textContent || el.getAttribute('d') || '').slice(0, 40)); }
      return out; })()`);
    assert.deepEqual(cut, [], 'nothing reaches outside the picture');
  } finally { await page.close(); app.stop(); }
});
