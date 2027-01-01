// The Handbook (app/public/handbook/): the world's rules in sentences, as they stand. An entry is a class the world works out: the meaning its definition states, each word that meaning turns
// on read from the row that says what the word is, and whom it holds of now. Nothing is changed on it; a change made on any other page is its sentence here at the next look, marked.
// Run: node --test testing/app/handbook.test.mjs        (port 44760)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { change } from './world.mjs';
import { openPage } from './browser.mjs';

const PORT = 44760, FILE = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/railroad-open-world.world.json'), 'utf8'));
let app, page;
before(async () => {
  const hubPath = path.join(tempDir('handbook-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(JSON.stringify(FILE), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  page = await openPage(`http://127.0.0.1:${PORT}/handbook/`, { timeoutMs: 30000 });
  await page.size(1280, 1000);
  await page.until('document.querySelectorAll("#book article").length >= 5', 'the entries');
});
after(async () => { await page?.close(); await app?.stop(); });
const note = (entry, id) => page.run(`document.querySelector('article[data-entry="${entry}"] li[data-note="${id}"] .says')?.textContent ?? null`);
const now = (entry) => page.run(`[...document.querySelectorAll('article[data-entry="${entry}"] [data-who]')].map((e) => e.dataset.who).join()`);

test('the page names no term of any world, and has nothing to press or type in', async () => {
  const code = fs.readFileSync(path.join(PROJECT, 'app/public/handbook/handbook.js'), 'utf8').split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n');
  const terms = [...FILE.individuals.map((i) => i.id), ...FILE.facts.map((f) => f[1])].filter((t) => t !== 'isA');
  assert.deepEqual([...new Set(terms)].filter((t) => new RegExp(`(['"\`])${t}\\1`).test(code)), []);
  assert.equal(await page.run('document.querySelectorAll("main :is(button, input, select, textarea, [contenteditable])").length'), 0);
});

test('each class the world works out is an entry, with its meaning as its definition states it', async () => {
  const world = await app.api('GET', '/api/world');
  for (const d of world.definitions) assert.equal(await page.run(`document.querySelector('article[data-entry="${d.ClassDefinitionId}"] .meaning')?.textContent ?? null`), d.Meaning, d.ClassDefinitionId);
  assert.equal(await page.run('document.querySelector(\'[data-entry="OverTheLimit"]\').closest("section").dataset.chapter'), 'Barred', 'under the class it is a kind of');
});

test('the words an entry turns on are read from their own rows, down to the facts', async () => {
  assert.equal(await note('OverTheLimit', 'isOverTheLimit'), 'its heaviest engine weighs (tons) is more than its bridge takes up to (tons)');
  assert.equal(await note('OverTheLimit', 'heaviestEngine'), 'the most that anything it is moved by weighs (tons)');
  assert.equal(await note('OverTheLimit', 'isMovedBy'), 'is pulled by');
  assert.equal(await note('OverTheLimit', 'reliesOnBuildOf'), 'goes over, or goes over something that is built the same as it');
  assert.equal(await now('OverTheLimit'), '');
});

test('what is said elsewhere is read here as it stands, and what is new is marked', async () => {
  await change(app, { op: 'add', table: 'PropertyAxioms', values: { PropertyAxiomId: 'subproperty:isPushedBy~isMovedBy', Kind: 'subproperty', Property: 'isPushedBy', First: 'isMovedBy' } });
  await page.until('/pushed/.test(document.querySelector(\'article[data-entry="OverTheLimit"] li[data-note="isMovedBy"]\').textContent)', 'pushing, in the entry');
  assert.equal(await note('OverTheLimit', 'isMovedBy'), 'is pulled by, or is pushed by');
  assert.equal(await page.run('[...document.querySelectorAll(\'article[data-entry="OverTheLimit"] li[data-note="isMovedBy"] .says > .new\')].map((e) => e.dataset.part).join()'), 'subproperty:isPushedBy~isMovedBy', 'that part alone');
  await change(app, { op: 'state', subject: 'RiverBridge', property: 'takesEnginesUpTo', value: '55' }, { op: 'state', subject: 'OldViaduct', property: 'isBuiltSameAs', object: 'RiverBridge' });
  await page.until('document.querySelector(\'article[data-entry="OverTheLimit"] [data-note="facts:takesEnginesUpTo"]\')', 'the fifty-five');
  assert.equal(await note('OverTheLimit', 'facts:takesEnginesUpTo'), 'River bridge 55');
  assert.match(await note('OverTheLimit', 'links:isBuiltSameAs'), /Old viaduct and River bridge/);
  const world = await app.api('GET', '/api/world');
  assert.equal(await now('OverTheLimit'), world.isA.filter((m) => m.class === 'OverTheLimit').map((m) => m.individual).join(), 'and whom it holds of');
  assert.match(await now('OverTheLimit'), /BeachTrain/);
  const dir = shotsDir('handbook'); fs.mkdirSync(dir, { recursive: true }); await page.shot(path.join(dir, 'railroad.png'), { width: 1280, height: 1300 });
});
