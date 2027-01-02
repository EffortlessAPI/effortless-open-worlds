// The visualizers (2026-12-19; one row of views since 2026-12-20): the platform's catalog is the built-in world of type Administration, and
// GET /api/visualizers lists the visualizers that world says can show the world's type, the one the type opens in first. The line has one tab for each
// of the world's views (GET /api/views): a world that names none starts with the one its type opens in, the Graph and the Ontology, and every other
// visualizer is one + away. A visualizer hosted outside the platform shows no type until a world installs it.
// Run: node --test testing/app/visualizers.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const FORMS = ['Graph', 'OwlAndShacl', 'LinkML', 'OntologyEditor', 'ConceptEditor', 'PostgresTables', 'RulebookEditor', 'Excel', 'Docs'];
const left = (expr) => `(() => { const d = document.getElementById('stop-editor').contentDocument; return ${expr}; })()`;

test('the default world: Street and Board can show it, each with its page, hosting and whether the platform can show it', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 43961 });
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    assert.deepEqual(visualizers.map((v) => v.id), ['Street', 'Board', 'Garage', 'Workflow', 'Fair', 'Railway', 'Kitchen', 'Deliveries', 'Manager', 'FamilyTree', 'FamilyMap', ...FORMS, 'Handbook', 'Discuss', 'TownHall', 'Validator', 'ClassTree', 'HelpDesk'], 'the Street first, then the catalog\'s order; the hosted app shows no type of world, so it is suggested for none');
    const by = Object.fromEntries(visualizers.map((v) => [v.id, v]));
    assert.deepEqual([by.Street.page, by.Street.hosting, by.Street.canShow], ['/street/', 'in-page', true]);
    assert.deepEqual([by.Board.page, by.Board.hosting, by.Board.canShow], ['/board/', 'in-page', true]);
    assert.deepEqual(by.Board.shows, ['Town', 'Garages', 'Administration', 'Process', 'Pizza', 'Railways', 'World']);
    assert.ok(by.Street.implements.includes('Dwelling') && by.Board.implements.includes('BoxesAndArrows'));
  } finally { app.stop(); }
});

test('the line has a tab for each view: the Board is one + away, its tab shows the board in the left frame, the address says so, and a reload keeps it', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 43962 });
  const page = await openPage('http://127.0.0.1:43962/?stop=Street');
  const tabs = `[...document.querySelectorAll('#steps .line-stops .step')].map((s) => s.dataset.view).join()`;
  try {
    // (the tests' world names the tour's ten views: testing/fixtures/full-world.json)
    await page.until(`document.querySelectorAll('#steps .line-stops .step').length === ${1 + FORMS.length}`, 'the tabs');
    assert.equal(await page.run(tabs), ['Street', ...FORMS].join(), 'the tests\' world names the Street, then the Graph and the forms');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Street', 'the first is shown');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/street\//);
    await page.run(`document.querySelector('#steps .line-add').click()`);
    await page.until(`document.querySelector('#view-pick [data-view-pick=Board]')`, 'the + offers the Board');
    await page.run(`document.querySelector('#view-pick [data-view-pick=Board]').click()`);
    await page.until(left('d.querySelectorAll(".box").length > 0'), 'the board in the left frame');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/board\//);
    assert.match(await page.run(left('d.getElementById("world-type").textContent')), /a world of type Town$/);
    assert.match(await page.run(`location.search`), /stop=Board/);
    await page.run(`window.__before = true; location.reload(); true`);
    await page.until(`!window.__before && ${left('d.querySelectorAll(".box").length > 0')}`, 'the board again after F5');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Board');
    assert.equal(await page.run(tabs), ['Street', ...FORMS, 'Board'].join(), 'installed last');
    // There is one row of tabs: no view has tabs of its own.
    await page.run(`window.__before = true; location.href = '/?stop=OwlAndShacl'; true`);
    await page.until(`!window.__before && document.body.dataset.stop === 'owl'`, 'the OWL view');
    assert.equal(await page.run(`document.getElementById('visualizer-tabs')`), null);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world of type Administration is shown only by the visualizers that show Administration', { timeout: 20 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('visualizers-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 43963, env: { RULEBOOK_PATH: hubPath } });
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Administration');
    assert.deepEqual(visualizers.map((v) => v.id), ['Board', ...FORMS, 'Handbook', 'Discuss', 'Validator', 'ClassTree'], 'of the pictures, only the board shows an Administration world; the street does not (the HermiT validator, the Class tree and the Handbook, which name no class and no property, show every type)');
    const views = await app.api('GET', '/api/views');
    assert.deepEqual([views.named, views.views.map((v) => v.id)], [true, ['Board', 'Graph', 'OntologyEditor', 'RulebookEditor', 'Docs']], 'The Platform names its views: the Board, the Graph, the Ontology, the Rulebook editor and Docs');
  } finally { app.stop(); }
});
