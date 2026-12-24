// Beside the world's graph, a PERSON picked in the Town Hall is picked on the graph, and somebody picked on the graph is picked in the Town Hall
// (owner, 2026-12-21, of the Town Hall film: "it's selecting a person, and the graph is not selecting those"). A click on a person is the shared pick
// (street/scene/pick.js: erb-select to the stop's page, which hands it to the graph, and back); merely pointing at a person only draws their links in the
// picture, as in every visualizer, so a film that wants the graph to follow clicks the person.
// Run: node --test testing/app/town-hall-selection.test.mjs        (port 43437)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function townHall() {
  const hubPath = path.join(tempDir('hall-pick-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('Town Hall beside the graph: a person clicked in the hall is picked on the graph (and their links lit there), and a person picked on the graph is picked in the hall', { timeout: 300000 }, async () => {
  const port = 43437, app = await startApp({ port, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage(`http://127.0.0.1:${port}/?stop=TownHall`);
  const inFrame = (frame, js) => page.run(`(() => { const w = document.getElementById(${JSON.stringify(frame)}).contentWindow; return w.eval(${JSON.stringify(js)}); })()`);
  const at = (frame, sel) => page.run(`(() => { const f = document.getElementById(${JSON.stringify(frame)}); const el = f.contentDocument.querySelector(${JSON.stringify(sel)}); if (!el) return null; const a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return [a.x + r.x + r.width / 2, a.y + r.y + r.height / 2]; })()`);
  const lit = `[...document.getElementById('stop-world').contentDocument.querySelectorAll('.node.sel')].map((e) => e.dataset.node)`;
  try {
    await page.size(1800, 872);
    await page.until(`(() => { const w = document.getElementById('stop-editor').contentWindow; return w.townHall?.plan() && w.document.querySelector('.person[data-person="Tomas"]'); })()`, 'the Town Hall in the left frame');
    await page.until(`!!document.getElementById('stop-world').contentDocument?.querySelector('.node[data-node="Tomas"]')`, 'Tomas on the graph');
    await sleep(1500);
    // Pointing at Tomas draws his links in the picture and shows him on the graph while the pointer is on him (f18543b: a hover shows the person there, picks nothing); letting go takes it back.
    const tomas = await at('stop-editor', '.person[data-person="Tomas"] .ring');
    await page.hover(tomas[0], tomas[1]); await sleep(700);
    assert.deepEqual(await page.run(lit), ['Tomas'], 'the one the pointer is on is shown on the graph');
    assert.equal(await inFrame('stop-editor', 'window.townHall.picked()'), null, 'but a hover picks nothing in the hall');
    await page.hover(tomas[0] - 500, tomas[1] - 300); await sleep(800);
    assert.deepEqual(await page.run(lit), [], 'and when the pointer leaves, nobody is shown there');
    // A click on Tomas picks him on the graph, and he stays picked when the pointer leaves.
    await page.click(tomas[0], tomas[1]);
    await page.until(`${lit}.join() === 'Tomas'`, 'Tomas picked on the graph');
    await page.hover(tomas[0] - 500, tomas[1] - 300); await sleep(800);
    assert.deepEqual(await page.run(lit), ['Tomas']);
    assert.equal(await inFrame('stop-editor', 'window.townHall.picked()'), 'Tomas');
    // Pia picked on the graph is picked in the hall.
    const pia = await at('stop-world', '.node[data-node="Pia"]');
    await page.click(pia[0], pia[1]);
    await page.until(`document.getElementById('stop-editor').contentWindow.townHall.picked() === 'Pia'`, 'Pia picked in the hall');
    assert.deepEqual(await inFrame('stop-editor', `[...document.querySelectorAll('.picked')].map((el) => el.dataset.thing)`), ['Pia']);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
