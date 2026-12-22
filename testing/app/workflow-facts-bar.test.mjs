// The Workflow board carries the three counts every visualizer carries (app/public/street/scene/factsbar.js; owner, 2026-12-22, for the Garage film's board scenes: "the
// focused stated facts and conclusions lists are REALLY helpful"): stated, follows, defined. With the invoice of Ann's job picked, its Follows list holds the line
// "replace pads comes before invoice" (a conclusion of the transitive rule: no arrow joins the two), and that line pointed at (here pinned) lights the two steps it names
// on the board; let go, nothing is lit.
// Run: node --test testing/app/workflow-facts-bar.test.mjs        (port 44097)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const hubPath = () => {
  const p = path.join(tempDir('workflow-facts-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), p);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), p);
  layWorld({ hubPath: p, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return p;
};

test('the Workflow board has the Stated / Follows / Defined lists: the invoice picked, the pads come before it, and that line lights the two steps', { timeout: 240000 }, async () => {
  const port = 44097, app = await startApp({ port, env: { RULEBOOK_PATH: hubPath() } });
  const page = await openPage(`http://127.0.0.1:${port}/workflow/`);
  try {
    await page.size(1500, 900);
    await page.until(`document.querySelectorAll('#world-facts .fact-count').length === 3`, 'the three counts on the board');
    await page.run(`window.workflow.pick('Invoice'); document.querySelector('#world-facts [data-facts="follows"]').click(); true`);
    await page.until(`!document.getElementById('facts-pop').hidden`, 'the Follows list opens');
    const key = 'ReplacePads|comesBefore|Invoice';
    await page.until(`!!document.querySelector('#facts-pop li.fact[data-fact^="${key}"]')`, 'the pads come before the invoice, among what follows');
    assert.equal(await page.run(`document.querySelectorAll('.step.fact-lit').length`), 0, 'nothing is lit before a line is pointed at');
    await page.run(`window.workflow.facts.pin(${JSON.stringify(key)}, true); true`);
    await page.until(`document.querySelectorAll('.step.fact-lit').length === 2`, 'the two steps the line names are lit');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.step.fact-lit')].map((e) => e.dataset.step).sort()`), ['Invoice', 'ReplacePads']);
    await page.run(`window.workflow.facts.pin(${JSON.stringify(key)}, false); true`);
    await page.until(`document.querySelectorAll('.step.fact-lit').length === 0`, 'let go, nothing is lit');
  } finally { await page.close(); await app.stop(); }
});
