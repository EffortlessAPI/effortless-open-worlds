// The Family Tree can light a CHOSEN set of facts and nothing else (owner, 2026-12-21: to explain a conclusion, light only the facts it rests on, one after
// the other, never the hover that draws every link a person has). The film of the Linden Family explains "Bruno is an ancestor of Hugo" this way: Ella is Hugo's
// parent, Carla is Ella's parent, Carla is Bruno's child (all entered), then the conclusion. window.familyTree.lightLinks([[subject, property, object], ...]) is
// the shared links widget's light (street/widgets/links.js), as the Fair and the Garage have it; lightLinks([]) lets go.
// Run: node --test testing/app/family-tree-lights-chosen-links.test.mjs        (port 44039)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function lindens() {
  const hubPath = path.join(tempDir('family-tree-light-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'linden-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const drawn = (page) => page.run(`[...document.querySelectorAll('#layer-links .relation')].map((g) => [g.dataset.s, g.dataset.o, g.classList.contains('stated') ? 'stated' : 'concluded'].join('|')).sort()`);

test('the family tree lights exactly the facts a conclusion rests on, one after the other, and lets go', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44039, env: { RULEBOOK_PATH: lindens() } });
  const page = await openPage('http://127.0.0.1:44039/v2/family-tree/');
  try {
    await page.size(1500, 900);
    await page.until('window.familyTree?.plan() && document.querySelectorAll(".person").length === 9', 'the tree');
    const one = await page.run(`window.familyTree.lightLinks([['Ella', 'isParentOf', 'Hugo']])`);
    assert.equal(one.length, 1);
    assert.deepEqual([one[0].s, one[0].o, one[0].state], ['Ella', 'Hugo', 'stated']);
    assert.deepEqual(await drawn(page), ['Ella|Hugo|stated']);
    await page.run(`window.familyTree.lightLinks([['Ella', 'isParentOf', 'Hugo'], ['Carla', 'isParentOf', 'Ella'], ['Carla', 'isChildOf', 'Bruno']])`);
    assert.deepEqual(await drawn(page), ['Carla|Bruno|stated', 'Carla|Ella|stated', 'Ella|Hugo|stated']);
    // A fact the world does not hold is refused by name, and the lit set stays as it was.
    const refused = await page.run(`(() => { try { window.familyTree.lightLinks([['Hugo', 'isParentOf', 'Ada']]); return 'lit'; } catch (e) { return e.message; } })()`);
    assert.match(refused, /Hugo isParentOf Ada/);
    assert.equal((await drawn(page)).length, 3);
    await page.run(`window.familyTree.lightLinks([])`);
    await page.until('window.familyTree.related().length === 0', 'nothing lit');
  } finally { await page.close(); app.stop(); }
});
