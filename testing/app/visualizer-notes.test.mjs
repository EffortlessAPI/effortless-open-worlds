// Every visualizer has notes under its picture: what the world holds, in words (owner, 2026-12-20: "There should be a default 'extra info' underneath the
// visualizer - or at the bottom of each visualizer - like the street view already does"). One widget (street/widgets/notes.js): by default a section for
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
import { defaultSections } from '../../app/public/street/widgets/notes.js';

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
  const page = await openPage('http://127.0.0.1:44121/garage/');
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
  const page = await openPage('http://127.0.0.1:44122/street/');
  try {
    await page.until('window.street?.plan() && document.querySelectorAll(".world-notes section").length === 2', 'the street\'s notes');
    assert.deepEqual((await page.run(sections)).map(([title]) => title), ['Who lives where', 'Schools and buildings']);
    assert.ok(await page.run(`!!document.querySelector('.world-notes li[data-lives~="Otto"]')`), 'a line lights the people it is about');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

// The words under a picture follow the card's two rulings (notes/the-fair-turns-and-its-board.md, "A turn's card reads as a person reads it"): a kind of
// fact the world marks as a working (Properties.IsAWorking: helper arithmetic, "seconds past its last moment to go in -1440") is not listed, and neither is
// a yes/no the world works out as no (in an open world a fact is true or not known: a list never says "false"). Until 2026-12-26 the notes wrote both
// under every picture. What is stated, a yes the world works out, and every other worked-out value are still said.
test('the words under a picture leave out a working, and a yes/no the world works out as no', () => {
  const formula = '=DATETIME_DIFF(NOW(), {{mustGoInBy}}, "seconds")';
  const view = {
    classes: [{ id: 'Pizza', label: 'Pizza' }], individuals: [{ id: 'Pie', label: 'A pie' }], isA: [{ individual: 'Pie', class: 'Pizza' }], links: [], clock: null,
    properties: [{ PropertyId: 'secondsPastStart', Datatype: 'xsd:integer', ValueFormula: formula, IsAWorking: true }, { PropertyId: 'hasMissedItsStart', Datatype: 'xsd:boolean', ValueFormula: '={{secondsPastStart}} > 0' },
      { PropertyId: 'isBaking', Datatype: 'xsd:boolean', ValueFormula: '={{secondsToReady}} > 0' }, { PropertyId: 'bakeMinutes', Datatype: 'xsd:integer' }, { PropertyId: 'isJuggler', Datatype: 'xsd:boolean' },
      { PropertyId: 'menuPrice', Datatype: 'xsd:decimal', ValueFormula: '=SUM({{hasTopping.price}})' }],
    values: [{ individual: 'Pie', property: 'secondsPastStart', words: 'seconds past its last moment to go in', value: -1440, derived: true },
      { individual: 'Pie', property: 'hasMissedItsStart', words: 'has missed its last moment to go in', value: false, derived: true },
      { individual: 'Pie', property: 'isBaking', words: 'is baking', value: true, derived: true },
      { individual: 'Pie', property: 'menuPrice', words: 'is on the menu at', value: 8.5, derived: true },
      { individual: 'Pie', property: 'bakeMinutes', words: 'bakes in this many minutes', value: 6 },
      { individual: 'Pie', property: 'isJuggler', words: 'is a juggler', value: false }],
  };
  const [section] = defaultSections(view, (key) => key);
  const said = section.lines[0].said;
  assert.doesNotMatch(said, /seconds past its last moment/, 'a working is not listed');
  assert.doesNotMatch(said, /has missed its last moment/, 'a yes/no the world works out as no is not listed');
  assert.match(said, /is baking true/, 'a yes the world works out is');
  assert.match(said, /is on the menu at 8\.5/, 'and so is any other value it works out');
  assert.match(said, /bakes in this many minutes 6/, 'and what is stated');
  assert.match(said, /is a juggler false/, 'a no somebody stated is theirs to say');
});
