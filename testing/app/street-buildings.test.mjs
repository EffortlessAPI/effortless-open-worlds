// A building on the real model (owner, 2026-12-19): said to be a Building it is drawn as a hall with columns and its name on a plaque, a different shape from a school; only a school
// has a student count, a playground and a bus; its EMPTY sign is the town's (isA EmptyBuilding).
//
//   node --test testing/app/street-buildings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change } from './town.mjs';

const PORT = 43931;

test('a Building is drawn as a hall with a plaque and no school things; EMPTY follows the town\'s EmptyBuilding', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' });
    await page.until(`document.querySelector('.building[data-building="Annex"] .plaque')`, 'the building, with its name on a plaque');
    const b = `.building[data-building="Annex"]`;
    assert.equal(await page.run(`document.querySelectorAll('${b} .column').length`), 4, 'a hall with four columns');
    assert.equal(await page.run(`!!document.querySelector('${b} .student-count, ${b} .playground, ${b} .grade-label')`), false, 'no student count, playground or grades: only a school has them');
    assert.equal(await page.run(`document.querySelectorAll('.school .student-count').length > 0`), true, 'a school has its count');
    assert.equal(await page.run(`street.plan().structures.find((s) => s.id === 'Annex').empty`), true, 'nobody attends it: the town says it is an EmptyBuilding');
    assert.equal(await page.run(`!!document.querySelector('${b} .closed')`), true, 'and the sign is drawn');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "Let's make empty board up the windows too." A school or a building the town says is an EmptyBuilding has planks across every window; one in use has none.
test('an empty school or building has its windows boarded up; one in use has none', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' });
    await page.until(`document.querySelector('.building[data-building="Annex"] .plaque') && street.plan().schools.some((s) => s.empty)`, 'an empty school and an empty building');
    const boarded = (sel) => page.run(`(() => { const g = document.querySelector(${JSON.stringify(sel)}); return g ? [g.querySelectorAll('.window').length, g.querySelectorAll('.board').length] : null; })()`);
    const emptySchool = await page.run(`street.plan().schools.find((s) => s.empty).id`), used = await page.run(`street.plan().schools.find((s) => !s.empty).id`);
    for (const sel of [`.school[data-school="${emptySchool}"]`, `.building[data-building="Annex"]`]) {
      const [windows, boards] = await boarded(sel);
      assert.ok(windows > 0 && boards >= windows * 2, `${sel}: every window boarded (${boards} planks over ${windows} windows)`);
    }
    assert.equal((await boarded(`.school[data-school="${used}"]`))[1], 0, 'a school in use has its windows open');
    // Light wood (owner: "The boards should be a lighter color"): every plank is lighter than mid grey.
    const dark = await page.run(`[...document.querySelectorAll('.board')].map((l) => getComputedStyle(l).stroke).filter((c) => { const [r, g, b] = c.match(/\\d+/g).map(Number); return 0.299 * r + 0.587 * g + 0.114 * b < 160; })`);
    assert.deepEqual(dark, [], 'the planks are light');
    // Crossed (owner: "And crossed"): each window's two planks slope opposite ways, an X.
    const crossed = await page.run(`[...document.querySelectorAll('.board')].map((l) => Math.sign((l.y2.baseVal.value - l.y1.baseVal.value) * (l.x2.baseVal.value - l.x1.baseVal.value)))`);
    assert.ok(crossed.length >= 2 && crossed.filter((v) => v > 0).length === crossed.filter((v) => v < 0).length, `half slope one way, half the other: ${crossed}`);
  } finally { await page.close(); app.stop(); }
});
