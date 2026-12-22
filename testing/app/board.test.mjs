// The Board (app/public/v2/board/): a second visualizer of the town, boxes, arrows and lanes, drawn from GET /api/town alone.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';
import { world } from '../scale/world.mjs';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('board-agent');

test('the board of the default town: a box per individual, an arrow per link, concluded ones dashed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 43941 });
  const page = await openPage('http://127.0.0.1:43941/v2/board/index.html');
  try {
    const town = await app.api('GET', '/api/town');
    await page.until('document.querySelectorAll(".box").length > 0', 'boxes');
    assert.equal(await page.run('document.querySelectorAll(".box").length'), town.individuals.length);
    assert.equal(await page.run('document.querySelectorAll("path.arrow").length'), town.links.length);
    const dashed = await page.run('document.querySelectorAll("path.arrow.concluded").length');
    assert.equal(dashed, town.links.filter((l) => l.concluded && !l.stated).length);
    assert.ok(dashed > 0, 'the town has a concluded link');
    assert.equal(await page.run('getComputedStyle(document.querySelector("path.arrow.concluded")).strokeDasharray !== "none"'), true);
    assert.equal(await page.run('getComputedStyle(document.querySelector("path.arrow:not(.concluded)")).strokeDasharray'), 'none');
    assert.match(await page.run('document.getElementById("totals").textContent'), new RegExp(`${town.totals.CountOfStatedFacts} stated facts`));
    // A click shows the facts of a box.
    await page.run('document.querySelector(".box").dispatchEvent(new MouseEvent("click", { bubbles: true }))');
    assert.ok(await page.run('document.querySelectorAll("#panel li").length') > 0);
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.shot(path.join(SHOTS, 'board-default.png'));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the board is a view of the world: its frame shows the board and names the type of the world', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 43943 });
  // (the tests' town names no views, and its type suggests the Street and the forms: the Board is one + away, and installed here; owner, 2026-12-20)
  assert.ok((await app.api('GET', '/api/views')).available.some((v) => v.id === 'Board'), 'the + offers the Board');
  await app.api('POST', '/api/town/edit', { ops: [{ op: 'view', id: 'Board', on: true, at: 1 }] });
  const page = await openPage('http://127.0.0.1:43943/v2/?stop=street&visualizer=Board');
  try {
    const town = await app.api('GET', '/api/town');
    const left = (expr) => `(() => { const d = document.getElementById('stop-editor').contentDocument; return ${expr}; })()`;
    await page.until(left('d.querySelectorAll(".box").length > 0'), 'the board in the left frame');
    assert.equal(await page.run(left('d.querySelectorAll(".box").length')), town.individuals.length);
    assert.match(await page.run('document.getElementById("stop-editor").src'), /\/v2\/board\//);
    await page.until('document.getElementById("stop-name").textContent === "2 Board"', 'the board is a view of its own, installed second of a Town (2026-12-20: one row of views)');
    assert.equal(await page.run('document.querySelector("#steps .step.here").dataset.view'), 'Board');
    assert.match(await page.run(left('d.getElementById("world-type").textContent')), /a world of type Town$/);
    assert.equal(await page.run(left('getComputedStyle(d.querySelector("header h1")).display')), 'none', 'no second heading inside the frame');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world of 65 loads in under 10 s and shows every individual', { timeout: 600000 }, async () => {
  const hubPath = path.join(tempDir('board-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(world(65), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 43942, env: { RULEBOOK_PATH: hubPath } });
  try {
    await app.api('GET', '/api/town'); // the first asking may have the catalog make an engine's part: not held to the limit
    const n = (await app.api('GET', '/api/town')).individuals.length;
    const page = await openPage('http://127.0.0.1:43942/v2/board/index.html', { timeoutMs: 30000 });
    try {
      const t0 = Date.now();
      await page.until(`document.querySelectorAll(".box").length === ${n}`, 'every individual as a box');
      const s = (Date.now() - t0) / 1000;
      assert.ok(s < 10, `the board took ${s} s`);
      assert.equal(n, 65);
      await page.shot(path.join(SHOTS, 'board-65.png'));
    } finally { await page.close(); }
  } finally { app.stop(); }
});
