// "Valley Flyer is a Express" (Small Worlds films, 2026-12-21): the article before a class's name is "an" before a vowel sound. One place says it,
// TownTools.isWording / articled (v2/town-tools.js); the graph's facts, its rule effects and the picks' hovers all go through it.
// Run: node --test testing/app/article-before-a-vowel.test.mjs        (port 43449)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';
import { openPage } from './browser.mjs';

// (town-tools.js is a page's script that also answers Node: read as the page reads it, since the app's folder is a package of ES modules)
const TownTools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/v2/town-tools.js'), 'utf8'))(module); return module.exports; })();

test('a / an before a class name', () => {
  for (const w of ['Express', 'Ice cream', 'Orchard', 'Apple', 'Hour', 'Umbrella']) assert.equal(TownTools.isWording('is a', w), 'is an', w);
  for (const w of ['Train', 'Student', 'University', 'Unit', 'European', 'One-way street']) assert.equal(TownTools.isWording('is a', w), 'is a', w);
  assert.equal(TownTools.isWording('is a kind of', 'Express'), 'is a kind of', 'only a wording that ends in the article');
  assert.equal(TownTools.articled('Switched off, nobody is a Express, stated.', 'Express'), 'Switched off, nobody is an Express, stated.');
  assert.equal(TownTools.articled('nobody is a Student', 'Student'), 'nobody is a Student');
});

test('the graph of The Valley Line says "Valley Flyer is an Express"', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('article-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(path.join(PROJECT, 'towns', 'valley-line.town.json'), 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  const port = 43449, app = await startApp({ port, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/graph.html?frame=graph`);
  try {
    await page.until(`/Valley Flyer is an? Express/.test(document.body.textContent)`, 'the fact in the list of what is stated');
    const text = await page.run('document.body.textContent');
    assert.match(text, /Valley Flyer is an Express/);
    assert.doesNotMatch(text, /\bis a [AEIOUaeiou]/, 'no "is a" before a vowel anywhere on the page');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
