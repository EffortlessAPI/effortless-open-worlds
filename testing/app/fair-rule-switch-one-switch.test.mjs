// One rule, one switch (found filming the Family Fair video): the world's gear greys Symmetric out (the Fair's friend, sibling and spouse links need it, and a pick that a
// ticked pick needs is locked: notes/the-street-and-the-stops.md), yet the Dashboard's rules section let it be switched off. Both read the one answer of the world
// (world-tools.js picks): a rule the gear locks is a disabled box on the Dashboard, and a rule the gear lets go is a box that works.
// Run: node --test testing/app/fair-rule-switch-one-switch.test.mjs        (port 43492)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('fair-rule-one-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('a rule the gear locks is locked on the Dashboard, and one the gear lets go is switchable there', { timeout: 300000 }, async () => {
  const port = 43492, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  try {
    // the gear's reading: every rule's pick box, and whether it is disabled
    let page = await openPage(`http://127.0.0.1:${port}/?stop=Fair`);
    let gear;
    try {
      await page.size(1920, 1080);
      await page.until(`location.href.startsWith('http') && document.readyState === 'complete'`, 'the page');
      await page.run(`localStorage.setItem('worlds.stops.split.Fair', JSON.stringify({ left: null, max: 'left' }))`);
      await page.run(`location.reload()`);
      const fair = `document.getElementById('stop-editor').contentWindow`;
      await page.until(`(() => { const w = ${fair}; return w.fair?.plan() && w.document.querySelector('#world-bar iframe')?.contentDocument?.getElementById('props-open'); })()`, 'the fair and its gear');
      const inGear = (js) => page.run(`(() => { const d = ${fair}.document.querySelector('#world-bar iframe').contentDocument; ${js} })()`);
      await inGear(`d.getElementById('props-open').click();`);
      await page.until(`${fair}.document.querySelector('#world-bar iframe').contentDocument.querySelector('#props-pop [data-picks-mode="advanced"]')`, "the gear's Advanced");
      await inGear(`d.querySelector('#props-pop [data-picks-mode="advanced"]').click();`);
      await page.until(`${fair}.document.querySelector('#world-bar iframe').contentDocument.querySelector('#props-pop input[data-pick="rule:symmetric"]')`, 'the symmetric rule in the gear');
      gear = await inGear(`return Object.fromEntries([...d.querySelectorAll('#props-pop input[data-pick^="rule:"]')].map((b) => [b.dataset.pick.slice(5), b.disabled]));`);
    } finally { await page.close(); }
    assert.equal(gear.symmetric, true, "the gear locks Symmetric: the Fair's friend, sibling and spouse links need it");
    assert.ok(Object.values(gear).includes(false), 'and lets some rule go');
    // the Dashboard's reading
    page = await openPage(`http://127.0.0.1:${port}/fair/?face=board`);
    try {
      await page.size(1920, 1080);
      await page.until('window.fair?.plan() && !document.getElementById("board").hidden && document.querySelector(".board .rules input[data-rule]")', 'the Dashboard');
      const board = await page.run(`Object.fromEntries([...document.querySelectorAll('.board .rules input[data-rule]')].map((b) => [b.dataset.rule, b.disabled]))`);
      assert.deepEqual(board, gear, 'the Dashboard locks exactly the rules the gear locks');
      // a click on the locked one changes nothing
      await page.run(`document.querySelector('.board .rules input[data-rule="symmetric"]').click()`);
      await new Promise((r) => setTimeout(r, 1500));
      const rules = (await app.api('GET', '/api/world')).rules;
      assert.equal(rules.find((r) => r.RuleId === 'symmetric').IsEnabled, true, 'Symmetric is still on');
    } finally { await page.close(); }
  } finally { app.stop(); }
});
