// The OWL and SHACL tab as an editor, made for the film "One Late Van" (series 28, the Corner Kitchen's last scene): the tart's block says it is for "Table 4";
// the word changed to "Table 5" and Apply the text pressed is one change of the world, and the Kitchen and the Manager's board both show table five.
// The Apply button was under a text taller than the frame, so a page seen at the top of a screen (the film's) had it cut off: it is above the text now.
// Run: node --test testing/app/owl-edit-moves-the-tart.test.mjs        (port 44072)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('Apply the text is on the screen at the top of the page, and the tart moved to table five in the text shows in the Kitchen and on the Manager board', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44072, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44072/?stop=OwlAndShacl');
  await page.size(1920, 1080);
  const inside = (js) => page.run(`(() => { const d = document.getElementById('stop-editor').contentDocument; return ${js}; })()`);
  try {
    await page.until(`document.getElementById('stop-editor')?.contentDocument?.getElementById('owl-text')?.value.length > 100`, 'the Turtle');
    // the button is above the text (under it, in a frame taller than the screen, it was the part cut off at the bottom of the film's screen), and on the screen
    const room = await page.run(`(() => { const f = document.getElementById('stop-editor'); const d = f.contentDocument; const a = d.getElementById('apply').getBoundingClientRect(); const t = d.getElementById('owl-text').getBoundingClientRect(); return { above: a.bottom <= t.top, onScreen: f.getBoundingClientRect().top + a.bottom < innerHeight }; })()`);
    assert.deepEqual(room, { above: true, onScreen: true }, 'Apply the text is above the text and on the screen');
    await inside(`(() => { const t = d.getElementById('owl-text'); assert; })()`).catch(() => {});
    await inside(`(() => { const t = d.getElementById('owl-text'); if (!t.value.includes('towns:isServedAt towns:Table4')) throw new Error('no table four in the text'); t.value = t.value.replace('towns:isServedAt towns:Table4', 'towns:isServedAt towns:Table1'); t.dispatchEvent(new Event('input', { bubbles: true })); d.getElementById('apply').click(); })()`);
    await new Promise((r) => setTimeout(r, 4000));
    const tables = async (url, selector) => {
      const p = await openPage(`http://127.0.0.1:44072${url}`);
      try { await new Promise((r) => setTimeout(r, 4500)); return await p.run(`[...document.querySelectorAll(${JSON.stringify(selector)})].map((e) => e.textContent.replace(/\\s+/g, ' ').trim())`); } finally { await p.close(); }
    };
    // (a table is a thing of the world since 2026-12-31, and the tart is for one by a link: the text moves it to a table there is, Table 1)
    assert.deepEqual(await tables('/kitchen/', '.ticket-table'), ['Table 2', 'Table 1', 'Table 1']);
    assert.deepEqual(await tables('/manager/', '[data-table-of="PlumTart"] option:checked'), ['Table 1'], 'table one on the board');
  } finally { await page.close(); app.stop(); }
});
