// The Town Hall is an editor of where things stand, not only of who votes for whom (owner, 2026-12-21: "the bespoke editor is the conceptual front end for the
// entire ontology"): a shop dragged onto a ward is in that ward (and in no other), a resident dragged onto a ward lives there, and somebody waiting in the
// list at the side dragged onto a ward moves in. Each drop is one change of facts through /api/world/edit.
// Run: node --test testing/app/town-hall-moves.test.mjs        (port 43431)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, openListFor } from './browser.mjs';

function townHall() {
  const hubPath = path.join(tempDir('town-hall-moves-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const centre0 = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const centre = async (page, selector) => { await openListFor(page, selector); return centre0(page, selector); };
const plan = (page) => page.run('window.townHall.plan()');

test('a shop is dragged onto a ward, a resident onto a ward, and somebody from the list onto a ward', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43431, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage('http://127.0.0.1:43431/town-hall/');
  try {
    await page.size(1500, 1000);
    await page.until('window.townHall?.plan() && document.querySelectorAll(".board-row").length >= 1', 'the board');
    assert.equal((await plan(page)).businesses.find((b) => b.id === 'CopperKettle').ward, 'NorthWard');
    // the Copper Kettle, by its sign, onto the South Ward's banner
    const from = await centre(page, '.business[data-business="CopperKettle"] .shop-sign'), to = await centre(page, '.ward-banner[data-ward="SouthWard"]');
    await page.drag(from[0], from[1], to[0], to[1], { steps: 16 });
    await page.until('window.townHall.plan().businesses.find((b) => b.id === "CopperKettle").ward === "SouthWard"', 'the Kettle in the South Ward');
    const links = (await app.api('GET', '/api/world')).links.filter((l) => l.subject === 'CopperKettle' && l.property === 'isInWard');
    assert.deepEqual(links.map((l) => l.object), ['SouthWard'], 'the North Ward is taken back, not left beside it');
    // the rule applies in the North Ward only, so the chain takes the notice out of the Kettle's window once it is in the South Ward
    await page.until('!document.querySelector(".business[data-business=CopperKettle] .posted")', 'the notice gone from the Kettle\'s window');
    // a shop dropped on no ward is set back where it was
    const k2 = await centre(page, '.business[data-business="CopperKettle"] .shop-sign');
    await page.drag(k2[0], k2[1], 700, 300, { steps: 12 });
    await new Promise((r) => setTimeout(r, 800));
    assert.equal((await plan(page)).businesses.find((b) => b.id === 'CopperKettle').ward, 'SouthWard');
    assert.equal(await page.run('document.querySelectorAll(".business.carried-away").length'), 0);
    // Pia, by her head, onto the South Ward
    await page.run('window.townHall.pick(null)');
    const p = await centre(page, '.person[data-person="Pia"] .ring'), sw = await centre(page, '.ward-banner[data-ward="SouthWard"]');
    await page.drag(p[0], p[1], sw[0], sw[1], { steps: 16 });
    await page.until('window.townHall.plan().residents.find((r) => r.id === "Pia").ward === "SouthWard"', 'Pia in the South Ward');
    assert.deepEqual((await app.api('GET', '/api/world')).links.filter((l) => l.subject === 'Pia' && l.property === 'livesInWard').map((l) => l.object), ['SouthWard']);
    // somebody who joined and is listed as not drawn moves in when dropped on a ward
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Wim', portrait: 'Wim' }] });
    await page.until('document.querySelector("#carried [data-unknown=Wim]")', 'Wim in the list');
    const w = await centre(page, '#carried [data-unknown="Wim"]'), nw = await centre(page, '.ward-banner[data-ward="NorthWard"]');
    await page.drag(w[0], w[1], nw[0], nw[1], { steps: 16 });
    await page.until('window.townHall.plan().residents.find((r) => r.id === "Wim")?.ward === "NorthWard"', 'Wim a resident of the North Ward');
    assert.deepEqual(page.errors().filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
