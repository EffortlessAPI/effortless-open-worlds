// The visualizers of a stop (2026-12-19): the platform's catalog is the built-in world of type Administration, and the first stop's left side has one
// tab for each visualizer that world says can show the world's type (GET /api/visualizers). A visualizer hosted outside the platform is a tab that
// says the platform cannot show one yet.
// Run: node --test testing/app/visualizers.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';
import { openPage } from './browser.mjs';

const left = (expr) => `(() => { const d = document.getElementById('stop-editor').contentDocument; return ${expr}; })()`;

test('the default town: Street and Board can show it, each with its page, hosting and whether the platform can show it', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 43961 });
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    assert.deepEqual(visualizers.map((v) => v.id), ['Street', 'Board', 'Garage', 'Workflow', 'Fair', 'Railway', 'Kitchen'], 'the hosted app shows no type of world yet, so it is no tab of a town');
    const by = Object.fromEntries(visualizers.map((v) => [v.id, v]));
    assert.deepEqual([by.Street.page, by.Street.hosting, by.Street.canShow], ['/v2/street/', 'in-page', true]);
    assert.deepEqual([by.Board.page, by.Board.hosting, by.Board.canShow], ['/v2/board/', 'in-page', true]);
    assert.deepEqual(by.Board.shows, ['Town', 'Administration']);
    assert.ok(by.Street.implements.includes('Dwelling') && by.Board.implements.includes('BoxesAndArrows'));
  } finally { app.stop(); }
});

test('the first stop has the tabs; Board shows the board in the left frame, the address says so, and a reload keeps it', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 43962 });
  const page = await openPage('http://127.0.0.1:43962/v2/?stop=street');
  try {
    await page.until(`document.querySelectorAll('#visualizer-tabs button').length === 7`, 'the tabs');
    assert.equal(await page.run(`[...document.querySelectorAll('#visualizer-tabs button')].map((b) => b.textContent).join()`), 'Street,Board,Garage,Workflow,Fair,Railway,Kitchen');
    assert.equal(await page.run(`document.querySelector('#visualizer-tabs button[aria-selected=true]').dataset.visualizer`), 'Street', 'the first is selected');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/v2\/street\//);
    await page.run(`document.querySelector('#visualizer-tabs button[data-visualizer=Board]').click()`);
    await page.until(left('d.querySelectorAll(".box").length > 0'), 'the board in the left frame');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/v2\/board\//);
    assert.match(await page.run(left('d.getElementById("world-type").textContent')), /a world of type Town$/);
    assert.match(await page.run(`location.search`), /visualizer=Board/);
    await page.run(`window.__before = true; location.reload(); true`);
    await page.until(`!window.__before && ${left('d.querySelectorAll(".box").length > 0')}`, 'the board again after F5');
    await page.until(left('d.querySelectorAll(".box").length > 0'), 'the board again after F5');
    assert.equal(await page.run(`document.querySelector('#visualizer-tabs button[aria-selected=true]').dataset.visualizer`), 'Board');
    // A stop that is not a visualizer's page has no tabs.
    await page.run(`window.__before = true; location.href = '/v2/?stop=owl'; true`);
    await page.until(`!window.__before && document.body.dataset.stop === 'owl'`, 'the OWL stop');
    assert.equal(await page.run(`document.getElementById('visualizer-tabs').hidden`), true);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world of type Administration is shown only by the visualizers that show Administration', { timeout: 20 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('visualizers-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(path.join(PROJECT, 'towns', 'administration.town.json'), 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 43963, env: { RULEBOOK_PATH: hubPath } });
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Administration');
    assert.deepEqual(visualizers.map((v) => v.id), ['Board'], 'only the board shows an Administration world; the street does not');
  } finally { app.stop(); }
});
