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
