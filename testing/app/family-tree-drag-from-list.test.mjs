// The Family Tree is an editor: somebody who could join (Wren) waits in its list of what it does not draw, and is dragged out of it onto somebody on the
// tree, as the Family Map does. The tree's menu says the link, and once it is stated the world makes her a person (a child's "is child of" is turned round
// by Inverse, and a parent's child is a person), so she is drawn on the fourth branch; a second drag (Iris onto her) gives her a second parent. A press on
// her in the list that does not move still opens her card. Without the drag the list only opened a card, and the tree could not state who she is.
// Run: node --test testing/app/family-tree-drag-from-list.test.mjs        (port 43461)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, openListFor } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('family-tree-list-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const centre0 = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const centre = async (page, selector) => { await openListFor(page, selector); return centre0(page, selector); };
const edit = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });

test('the tree is the editor: Wren is dragged out of the list of what is not drawn onto Ella and is a child there; Iris dragged onto her is a second parent', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43461, env: { RULEBOOK_PATH: world('linden-family.world.json') } });
  const page = await openPage('http://127.0.0.1:43461/family-tree/');
  const settled = () => page.until('window.familyTree.plan().people.every((p) => { const a = window.familyTree.at(p.id); return a && Math.abs(a.x - a.tx) < 1 && Math.abs(a.y - a.ty) < 1; })', 'everybody in place');
  try {
    await page.size(1500, 1000);
    await page.until('window.familyTree?.plan() && document.querySelectorAll(".person").length === 9', 'the nine people');
    await edit(app, { op: 'join', label: 'Wren', portrait: 'Wren' });
    await page.until('document.querySelector("#carried-things [data-unknown=Wren]")', 'Wren in the list');
    assert.ok(!(await page.run('window.familyTree.plan().people.some((p) => p.id === "Wren")')), 'nothing is known of her, so she is not drawn');
    await settled();
    const wren = await centre(page, '#carried-things [data-unknown=Wren]'), ella = await centre(page, '.person[data-person=Ella] .ring');
    await page.drag(wren[0], wren[1], ella[0], ella[1], { steps: 16 });
    await page.until('!document.getElementById("link-menu").hidden', 'the menu');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Wren is a child of Ella/);
    const child = await centre(page, '#link-menu [data-choice=child]');
    await page.click(child[0], child[1]);                       // (a real press on the menu's line, as the film makes it)
    await page.until('window.familyTree.plan().people.some((p) => p.id === "Wren")', 'Wren drawn');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'Ella' && l.property === 'isParentOf' && l.object === 'Wren' && l.stated), 'the link the tree states is the parent link, from Ella');
    await settled();
    assert.deepEqual((await page.run('window.familyTree.plan().families.find((f) => f.children.includes("Wren")).parents')), ['Ella']);
    // Iris dragged onto her: a parent too.
    const iris = await centre(page, '.person[data-person=Iris] .ring'), w2 = await centre(page, '.person[data-person=Wren] .ring');
    await page.drag(iris[0], iris[1], w2[0], w2[1], { steps: 16 });
    await page.until('!document.getElementById("link-menu").hidden', 'the second menu');
    const parent = await centre(page, '#link-menu [data-choice=parent]');
    await page.click(parent[0], parent[1]);
    await page.until('window.familyTree.plan().families.some((f) => f.children.includes("Wren") && f.parents.length === 2)', 'two parents');
    assert.ok(!(await page.run('!!document.querySelector("#card-pop iframe") && !document.getElementById("card-pop").hidden')), 'no card was opened by the drags');
    // The press that does not move still opens a card (Gus has nothing to do with it: a second newcomer waits in the list).
    await edit(app, { op: 'join', label: 'Lena', portrait: 'Lena' });
    await page.until('document.querySelector("#carried-things [data-unknown=Lena]")', 'Lena in the list');
    const lena = await centre(page, '#carried-things [data-unknown=Lena]');
    await page.click(lena[0], lena[1]);
    await page.until('!!document.querySelector("#card-pop iframe")', 'her card');
    assert.deepEqual(await page.errors(), [], 'no error on the page');
  } finally { await page.close(); app.stop(); }
});
