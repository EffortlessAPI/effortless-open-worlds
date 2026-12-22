// The Deliveries (a delivery as a small state machine, its moves edited on the picture) and the Manager's desk (the same tickets and deliveries kept as a list, a late
// supplier called from it) are two more visualizers of the same world (owner, 2026-12-22): tabs that read exactly the facts the Kitchen reads and say facts back.
// Run: node --test testing/app/deliveries-and-manager.test.mjs        (ports 44062-44063)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('kitchen-desk-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const get = async (port, url) => (await fetch(`http://127.0.0.1:${port}${url}`)).json();
const edit = async (port, ...ops) => { const r = await fetch(`http://127.0.0.1:${port}/api/world/edit`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops }) }); if (!r.ok) throw new Error((await r.json()).error); };
const valueOf = async (port, id, property) => (await get(port, '/api/world')).values.find((v) => v.individual === id && v.property === property)?.value;

test('the catalog lists both as visualizers of a world of type Town, each with its page', { timeout: 120000 }, async () => {
  const port = 44062, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  try {
    for (const [id, page] of [['Deliveries', '/deliveries/'], ['Manager', '/manager/']]) {
      const v = await get(port, `/api/visualizers/${id}`);
      assert.ok(v.widgets.DeliveryClock?.roles?.window, `${id}: the delivery clock's window is bound`);
      assert.equal((await fetch(`http://127.0.0.1:${port}${page}`)).status, 200, `${id}'s page`);
    }
  } finally { app.stop(); }
});

test('the Deliveries draws each delivery as five states with the current one lit, and its edits are facts of the world', { timeout: 240000 }, async () => {
  const port = 44063, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/deliveries/`);
  try {
    await page.until('document.querySelectorAll(".machine").length === 3', 'a machine for each delivery');
    assert.equal(await page.run('document.querySelectorAll(".machine[data-delivery=GreenAcre] .state").length'), 5, 'five states');
    assert.equal(await page.run('document.querySelector(".machine[data-delivery=GreenAcre] .state.now").dataset.state'), 'late', 'Green Acre is past due at 5:40');
    assert.equal(await page.run('document.querySelector(".machine[data-delivery=CrumbBakery] .state.now").dataset.state'), 'ahead');
    // the window is changed on the picture: it is the world's own value
    await page.run('(() => { const i = document.querySelector("[data-window=CrumbBakery]"); i.value = 30; i.dispatchEvent(new Event("change")); })()');
    await page.until('document.querySelector(".machine[data-delivery=CrumbBakery] .state.now").dataset.state === "soon"', 'the bakery due soon with a thirty minute window');
    assert.equal(String(await valueOf(port, 'CrumbBakery', 'dueSoonMinutes')), '30');
    // arrived, then left, are said by their buttons
    await page.run('document.querySelector("[data-arrived=GreenAcre]").click()');
    await page.until('document.querySelector(".machine[data-delivery=GreenAcre] .state.now").dataset.state === "arrived"', 'arrived');
    await page.run('document.querySelector("[data-left=GreenAcre]").click()');
    await page.until('document.querySelector(".machine[data-delivery=GreenAcre] .state.now").dataset.state === "left"', 'left');
  } finally { await page.close?.(); app.stop(); }
});

test('the Manager lists the tickets with what is at risk and the deliveries with a button to call a late supplier', { timeout: 240000 }, async () => {
  const port = 44064, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/manager/`);
  try {
    await page.until('document.querySelectorAll("#tickets tbody tr").length === 3', 'a row for each ticket');
    assert.deepEqual(await page.run('[...document.querySelectorAll("#tickets tbody tr")].map((r) => [r.dataset.dish, r.className])'),
      [['RoastChicken', 'ok'], ['TomatoSoup', 'at-risk'], ['PlumTart', 'at-risk']], 'tables one, two and four: the chicken is on track, the soup and the tart are at risk');
    assert.equal(await page.run('document.querySelector(".delivery[data-delivery=GreenAcre]").dataset.stage'), 'late');
    await page.run('document.querySelector("[data-call=GreenAcre]").click()');
    await page.until('document.querySelector("[data-call=GreenAcre]").disabled', 'called');
    assert.equal(String(await valueOf(port, 'GreenAcre', 'wasCalled')), 'true', 'the call is a fact of the world');
    await page.run('document.querySelector("[data-arrived=GreenAcre]").click()');
    await page.until('document.querySelectorAll("#tickets tr.at-risk").length === 0', 'nothing at risk once the supplier arrived');
  } finally { await page.close?.(); app.stop(); }
});
