// A visualizer's own Stated list holds a fact of a kind the picture does not draw (the frame-by-frame review of the films, 2026-12-24, on the Corner Kitchen:
// "only the count goes up", so a fact just stated was not in the list beside the picture). On 2026-12-25 the fault was no longer there: this holds that it
// stays away. A kind of fact the Kitchen has no drawing for is added as the card's "Add a property" adds it (POST /api/concepts/edit) and stated of the tart;
// the Kitchen's count of stated facts goes up by one, the list has as many lines as the count says, and the new fact is one of them.
// Run: node --test testing/app/stated-list-holds-what-is-not-drawn.test.mjs        (port 44206)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('stated-list-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a fact of a kind the Kitchen does not draw is in its Stated list, and the list is as long as its count', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44206, app = await startApp({ port, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage(`http://127.0.0.1:${port}/kitchen/`, { timeoutMs: 30000 });
  try {
    await page.size(1500, 1000);
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the Kitchen');
    await page.run(`window.kitchen.facts.open('stated')`);
    await page.until('!!document.querySelector(".facts-pop li.fact")', 'the Stated list');
    const count = () => page.run('Number(document.querySelector(".fact-count.stated b").textContent)');
    const before = await count();
    assert.equal(await page.run('document.querySelectorAll(".facts-pop li.fact").length'), before, 'the list is as long as its count');
    await app.api('POST', '/api/concepts/edit', [{ op: 'addColumn', table: 'Dish', name: 'containsAllergen', label: 'contains allergen', datatype: 'string' }]);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'PlumTart', property: 'containsAllergen', value: 'almonds, a tree nut' }] });
    await page.until(`Number(document.querySelector(".fact-count.stated b").textContent) === ${before + 1}`, 'the count, one more');
    assert.equal(await page.run('document.querySelectorAll(".facts-pop li.fact").length'), before + 1, 'and the list one line longer');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".facts-pop li.fact .f-text")].filter((l) => /allergen/.test(l.textContent)).map((l) => l.textContent.trim())'), ['Plum tart contains allergen almonds, a tree nut'], 'the fact just stated is a line of the list');
    // With the tart picked the list is the facts that name it, the new one among them.
    await page.run(`window.kitchen.pick('PlumTart')`);
    await page.until('[...document.querySelectorAll(".facts-pop li.fact .f-text")].every((l) => /Plum tart/.test(l.textContent))', 'the tart\'s own facts');
    assert.ok(await page.run('[...document.querySelectorAll(".facts-pop li.fact .f-text")].some((l) => /contains allergen almonds/.test(l.textContent))'), 'with the tart picked, its allergen is listed');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
