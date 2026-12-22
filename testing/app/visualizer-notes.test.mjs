// Every visualizer has notes under its picture: what the world holds, in words (owner, 2026-12-20: "There should be a default 'extra info' underneath the
// visualizer - or at the bottom of each visualizer - like the street view already does"). One widget (v2/street/widgets/notes.js): by default a section for
// each class, whoever is most specifically of it with what the world says of them; the Street hands it its own sections (who lives where, the schools).
// Run: node --test testing/app/visualizer-notes.test.mjs        (ports 44121-44122)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('notes-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sections = `[...document.querySelectorAll('.world-notes section')].map((s) => [s.querySelector('h2').textContent, [...s.querySelectorAll('li')].map((li) => li.dataset.thing ?? li.querySelector('b').textContent)])`;

test('the Garage has notes by class under it, and a line is the thing it is about: a click picks it', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44121, env: { RULEBOOK_PATH: world('rosas-garage.world.json') } });
  const page = await openPage('http://127.0.0.1:44121/v2/garage/');
  try {
    await page.until('window.garage?.plan() && document.querySelectorAll(".world-notes section").length > 0', 'the notes');
    const notes = Object.fromEntries(await page.run(sections));
    assert.deepEqual(notes.Mechanic?.sort(), ['Rosa', 'Sam'], 'the mechanics, under Mechanic');
    assert.ok(notes.Customer?.includes('Ann'), 'the customers, under Customer');
    assert.match(await page.run(`document.querySelector('.world-notes li[data-thing="Sam"] small').textContent`), /works at Rosa's Garage/, 'with what the world says of them');
    await page.run(`document.querySelector('.world-notes li[data-thing="Sam"]').click()`);
    await page.until(`window.garage.picked() === 'Sam'`, 'a click on the line picks Sam');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Street hands the same notes its own two sections', { timeout: 180000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44122 });
  const page = await openPage('http://127.0.0.1:44122/v2/street/');
  try {
    await page.until('window.street?.plan() && document.querySelectorAll(".world-notes section").length === 2', 'the street\'s notes');
    assert.deepEqual((await page.run(sections)).map(([title]) => title), ['Who lives where', 'Schools and buildings']);
    assert.ok(await page.run(`!!document.querySelector('.world-notes li[data-lives~="Otto"]')`), 'a line lights the people it is about');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
