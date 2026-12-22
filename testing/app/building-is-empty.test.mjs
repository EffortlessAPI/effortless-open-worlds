// A building is empty or it is not (owner, 2026-12-19): the street draws the EMPTY sign if and only if the world says the building is empty, and what makes a
// building empty is the world's own rule, a row of its definitions. By default a school is empty when no student attends it. A world whose buildings have
// employees says so in its definition (no student attends AND nobody works there), and a library is a building, never a school.
//
// Run: node --test testing/app/building-is-empty.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committed, tempDir, startApp } from '../her-app/lib.mjs';
import { layWorld, worldTables } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { worldOf, change, are } from './world.mjs';
import { openPage } from './browser.mjs';

const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'ascii-town.world.json'), 'utf8'));
const hubOf = () => { const hub = path.join(tempDir('worlds-empty-'), 'effortless-rulebook.json'); fs.copyFileSync(committed('effortless-rulebook/effortless-rulebook.json'), hub); const rows = worldRows(file, hub), ws = new Workspace(hub); layWorld({ hubPath: hub, world: Object.fromEntries([...worldTables(ws), 'ClassDefinitions'].map((n) => [n, { data: rows[n] }])) }); return hub; };

test('ASCII Town: the library is a building, not a school, and is empty by what its own definition says', async () => {
  assert.ok(file.classes.some((c) => c.id === 'Library' && c.subClassOf === 'Building'), 'a Library is a kind of Building');
  assert.ok(!file.facts.some(([s, p, o]) => s === 'BracketLibrary' && o === 'School'), 'the library is never said to be a school');
  assert.ok(file.properties.some((p) => p.id === 'worksAt'), 'the world brings a kind of fact for who works where');
  assert.ok(file.definitions?.some((d) => d.ClassDefinitionId === 'EmptyBuilding'), 'and its own wording of what an empty building is');
  const app = await startApp({ engine: 'typescript', port: 43289, env: { RULEBOOK_PATH: hubOf() } });
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    const t = await worldOf(app);
    const empty = are(t, 'EmptyBuilding');
    assert.ok(!empty.includes('HashElementary'), 'a school with students is not empty');
    assert.ok(!empty.includes('BracketLibrary'), 'the library has a librarian who works there: not empty, though no student attends');
    assert.ok(are(t, 'Building').includes('BracketLibrary') && !are(t, 'School').includes('BracketLibrary'), 'it is a building, not a school');
    await change(app, { op: 'unstate', subject: 'Asterisk', property: 'worksAt', object: 'BracketLibrary' });
    assert.ok(are(await worldOf(app), 'EmptyBuilding').includes('BracketLibrary'), 'nobody attends and nobody works there: empty');
    await change(app, { op: 'state', subject: 'Asterisk', property: 'worksAt', object: 'BracketLibrary' });
    assert.ok(!are(await worldOf(app), 'EmptyBuilding').includes('BracketLibrary'), 'a librarian is back: not empty');
  } finally { app.stop(); }
});

test('the street: the library\'s EMPTY sign is the world\'s isEmpty, it says the world\'s own reason, and a definition is no kind of building', async () => {
  const app = await startApp({ engine: 'typescript', port: 43292, env: { RULEBOOK_PATH: hubOf() } });
  const page = await openPage('http://127.0.0.1:43292/v2/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    const lib = `document.querySelector('[data-building="BracketLibrary"]')`;
    await page.until(`window.street && street.plan() && ${lib}`, 'the library on the street');
    assert.deepEqual(await page.run(`street.plan().structures.find((b) => b.id === 'BracketLibrary').types`), ['Library'], 'named for what it is, never for a class the world works out');
    assert.equal(await page.run(`!!${lib}.querySelector('.empty-neon')`), false, 'somebody works there: no sign');
    await change(app, { op: 'unstate', subject: 'Asterisk', property: 'worksAt', object: 'BracketLibrary' });
    await page.until(`${lib}?.querySelector('.empty-neon[data-empty-neon="on"]')`, 'the EMPTY sign over the library');
    const meaning = file.definitions.find((d) => d.ClassDefinitionId === 'EmptyBuilding').Meaning;
    assert.ok((await page.run(`${lib}.querySelector('.empty-neon').dataset.why || ''`)).includes(meaning.split('.')[0]), 'its popup says the world\'s own definition');
    await change(app, { op: 'state', subject: 'Asterisk', property: 'worksAt', object: 'BracketLibrary' });
    await page.until(`!${lib}?.querySelector('.empty-neon[data-empty-neon="on"]')`, 'and the sign goes out');
  } finally { await page.close(); app.stop(); }
});
