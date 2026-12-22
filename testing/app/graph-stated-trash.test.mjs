// What is stated, beside a stop, has a trash can on every line, as the street's list has (owner, 2026-12-20: "We need trash cans next to the stated facts
// here too"): a link, a class stated of somebody and a value are each taken back at once by theirs (Undo brings them back).
// Run: node --test testing/app/graph-stated-trash.test.mjs        (port 44115)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf } from './world.mjs';

test('every line of What is stated has a trash can that takes that fact back', { timeout: 120000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44115 });
  const page = await openPage('http://127.0.0.1:44115/v2/graph.html?frame=graph&backend=typescript');
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelectorAll('#stated li').length > 0`, 'What is stated');
    assert.equal(await page.run(`[...document.querySelectorAll('#stated li')].every((li) => li.querySelector('button.trash[data-unstate-said]'))`), true, 'a trash can on every line');
    const before = await worldOf(app);
    const link = before.links.find((l) => l.stated);
    const key = `${link.subject}|${link.property}|${link.object}`;
    assert.ok(await page.run(`!!document.querySelector('#stated [data-unstate-said="${key}"]')`), `the line ${key} has one`);
    await page.run(`document.querySelector('#stated [data-unstate-said="${key}"]').click()`);
    await page.until(`!document.querySelector('#stated [data-unstate-said="${key}"]')`, 'the line goes');
    const after = await worldOf(app);
    assert.ok(!after.links.some((l) => l.stated && l.subject === link.subject && l.property === link.property && l.object === link.object), 'the fact is taken back');
    // a value, too
    const value = after.values.find((v) => !v.derived);
    if (value) {
      const vkey = `${value.individual}|${value.property}|${value.value}`;
      await page.run(`document.querySelector('#stated [data-unstate-said="${vkey}"]').click()`);
      await page.until(`!document.querySelector('#stated [data-unstate-said="${vkey}"]')`, 'the value\'s line goes');
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
