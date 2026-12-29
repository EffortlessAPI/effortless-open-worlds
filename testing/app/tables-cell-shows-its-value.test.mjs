// A value a person typed is shown whole in the database's grid (the stop Postgres database, stop-tables.js). Until 2026-12-26 a stored text
// or number stood in a box nine letters wide whatever it said, so "almonds, a tree nut" read "almonds, a tre" (a critic's review of the short
// "Table Four Has a Nut Allergy", 2026-12-24: "a cell the page is showing is not clipped"). The box is now as wide as what it holds, never
// narrower than it was, and grows as a longer value is typed into it.
//
// Run: node --test testing/app/tables-cell-shows-its-value.test.mjs        (port 44531; nothing is written to the project: the app runs on a copy of the hub)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, worldHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change } from './world.mjs';

test('the database grid shows a typed value whole: its box is as wide as what it says', { timeout: 180000 }, async () => {
  const hub = path.join(tempDir('worlds-tables-cell-'), 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  const port = 44531, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hub } });
  // a text somebody stated of an individual of the tests' world, said again at a length the old box cut
  const world = await worldOf(app);
  const said = world.values.find((v) => !v.derived && typeof v.value === 'string' && !/^\d{4}-\d\d-\d\d/.test(v.value));
  assert.ok(said, 'the tests\' world states a text value of somebody');
  const LONG = 'almonds, a tree nut, and a trace of sesame';
  await change(app, { op: 'state', subject: said.individual, property: said.property, value: LONG });
  const page = await openPage(`${base}/stop-tables.html?stop=postgres`, { timeoutMs: 90000 });
  // the box that holds the value, and whether all of what it says is inside it (a box's scrollWidth is what its text needs)
  const BOX = `[...document.querySelectorAll('#model table.rows input[type="text"][data-says]')].find((i) => i.value.startsWith('almonds, a tree nut'))`;
  const fits = () => page.run(`(() => { const i = ${BOX}; return { needs: i.scrollWidth, has: i.clientWidth }; })()`);
  try {
    await page.size(1280, 720);
    await page.until(`!!(${BOX})`, 'the grid of the individuals, with the stated value in it');
    const drawn = await fits();
    assert.ok(drawn.needs <= drawn.has, `the value is shown whole (it needs ${drawn.needs} px and its box has ${drawn.has})`);
    // a short value keeps the box it always had: no column grows narrower
    const short = await page.run(`(() => { const all = [...document.querySelectorAll('#model table.rows input[type="text"][data-says]')]; const i = all.find((x) => x.value.length < 4); const em = parseFloat(getComputedStyle(i).fontSize); return i.getBoundingClientRect().width / em; })()`);
    assert.ok(short >= 8.9, `a short value's box is at least nine letters wide (${short.toFixed(2)} em)`);
    // and it grows while a longer value is typed
    await page.run(`(() => { const i = ${BOX}; i.value = i.value + ', says the supplier of the pastry'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    const typed = await fits();
    assert.ok(typed.needs <= typed.has, `the value is still whole while it is typed (it needs ${typed.needs} px and its box has ${typed.has})`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
