// Owner, 2026-12-28, of the Fair: "this keeps happening. The facts carried need to be in a toolbar button so that they never cover the story."
// What a picture does not draw is one button at its corner (street/widgets/unknowns.js, for every visualizer); the list opens under it when asked.
// Run: node --test testing/app/unknowns-are-a-toolbar-button.test.mjs        (port 44890)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('unknowns-button-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const box = (id) => `(() => { const r = document.getElementById('${id}').getBoundingClientRect(); return [r.width, r.height]; })()`;

test('what the Fair does not draw is one small button; it opens the list, and Escape closes it', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44890, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44890/fair/');
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && !document.getElementById("carried").hidden', 'the list of what is not drawn');
    const [w, h] = await page.run(box('carried'));
    assert.ok(w < 200 && h < 50, `closed, it is a button and nothing more (${w} x ${h})`);
    assert.equal(await page.run(`document.querySelector('#carried .unknown')?.offsetParent`), null, 'closed, nobody in the list is shown');
    assert.match(await page.run(`document.querySelector('#carried > .unknowns-toggle').textContent`), /Not drawn here/);
    const at = await page.run(`(() => { const r = document.querySelector('#carried > .unknowns-toggle').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(at[0], at[1]);
    await page.until(`document.querySelector('#carried .unknown')?.offsetParent !== null`, 'the list open');
    assert.ok((await page.run(box('carried')))[1] > h, 'open, the list is under the button');
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
    await page.until(`document.querySelector('#carried .unknown')?.offsetParent === null`, 'the list closed again');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
