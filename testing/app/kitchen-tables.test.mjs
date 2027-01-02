// Owner, 2026-12-31: "let's make tables a formal part of the model. Then the table can have a serve time promised which should be a setting on the
// restaurant of how many minutes after the table is seated the food should be expected ... the ticket can show the minutes till the food is due, but also
// show the minimum number of minutes that the food can take to prepare ... a truck that is behind makes the ticket at risk if it is due to be late, OR if
// the total cook time (dish time + delivery window) is bigger than the number of minutes left." And: "extend the management dashboard to manage
// (add/remove/change) tables, and then have each ticket be tied to the specific tables from that formal list."
// - The Corner Kitchen has a restaurant, three tables of it, each seated at a time; a dish is for one of them (a link). When a dish is to be served is
//   worked out: its table's seating time and the minutes the restaurant promises. The least a dish can still take is its cooking and the longest wait for
//   a delivery it depends on that has not arrived. A dish short on time is at risk, as one that waits on a delivery due soon is.
// - The three engines agree on all of it.
// - The Manager's desk lists the tables and changes them, and a ticket's table is picked from the list; the Kitchen's ticket says the least minutes.
// Run: node --test testing/app/kitchen-tables.test.mjs        (ports 44900-44902)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { kitchenPlan } from '../../app/public/kitchen/plan.js';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('kitchen-tables-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const said = (w) => {
  const val = (p) => Object.fromEntries(w.values.filter((v) => v.property === p).map((v) => [v.individual, String(v.value)]).sort());
  const of = (c) => w.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
  return { minutesPastServe: val('minutesPastServe'), promised: val('promisedMinutes'), untilHere: val('minutesUntilHere'), wait: val('deliveryWaitMinutes'), least: val('leastMinutes'), short: val('isShortOnTime'),
    tables: of('Table'), restaurants: of('Restaurant'), shortOnTime: of('ShortOnTimeDish'), atRisk: of('WarnedDish'), late: of('AtRiskDish') };
};

test('the three engines agree: when a table\'s food is due, the least a dish can take, and who is short on time once the restaurant promises less', { timeout: 20 * 60 * 1000 }, async () => {
  const answers = {};
  for (const engine of ['typescript', 'postgres', 'owl']) {
    const app = await startApp({ engine, port: 44900, env: { RULEBOOK_PATH: world() } });
    try {
      const before = await app.api('GET', '/api/world');
      // the restaurant promises the food in half an hour, where it promised an hour and a half: twenty minutes left on every ticket
      const after = (await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'TheCornerKitchen', property: 'serveWithinMinutes', value: 30 }] })).view;
      answers[engine] = { before: said(before), after: said(after), due: before.values.find((v) => v.individual === 'Table4' && v.property === 'foodDueAt')?.value };
    } finally { app.stop(); }
  }
  const t = answers.typescript;
  assert.deepEqual(t.before.tables, ['Table1', 'Table2', 'Table4']);
  assert.deepEqual(t.before.restaurants, ['TheCornerKitchen']);
  assert.equal(Date.parse(String(t.due).replace(' ', 'T')), Date.parse('2026-12-21T19:00:00Z'), 'seated at half past five, ninety minutes promised: due at seven');
  assert.deepEqual(t.before.minutesPastServe, { PlumTart: '-80', RoastChicken: '-80', TomatoSoup: '-80' }, 'eighty minutes left at twenty to six');
  assert.deepEqual(t.before.untilHere, { CrumbBakery: '20', GreenAcre: '0', HillFarm: '0' }, 'the bakery is twenty minutes out; the farm that is late and the one that arrived are no wait that is known');
  assert.deepEqual(t.before.least, { PlumTart: '40', RoastChicken: '20', TomatoSoup: '25' }, 'the tart: twenty to make and twenty for its pastry to come');
  assert.deepEqual(t.before.shortOnTime, [], 'with eighty minutes left nothing is short on time');
  assert.deepEqual(t.before.atRisk, []);
  assert.deepEqual(t.after.minutesPastServe, { PlumTart: '-20', RoastChicken: '-20', TomatoSoup: '-20' });
  assert.deepEqual(t.after.shortOnTime, ['PlumTart', 'TomatoSoup'], 'twenty minutes left: the tart needs forty and the soup twenty-five; the chicken needs twenty and makes it');
  assert.deepEqual(t.after.atRisk, ['PlumTart', 'TomatoSoup'], 'short on time is at risk');
  for (const engine of ['postgres', 'owl']) assert.deepEqual({ before: answers[engine].before, after: answers[engine].after }, { before: t.before, after: t.after }, `${engine} says what TypeScript says`);
});

test('the plan reads the tables through the catalog, and the tables are changed by facts: one added, a ticket moved to it, renamed, seated, taken away', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44901, env: { RULEBOOK_PATH: world() } });
  try {
    const manager = await app.api('GET', '/api/visualizers/Manager'), kitchen = await app.api('GET', '/api/visualizers/Kitchen');
    for (const v of [manager, kitchen]) assert.deepEqual(Object.keys(v.widgets.Tables.roles).sort(), ['foodDueAt', 'hasTable', 'restaurant', 'seatedAt', 'serveWithin', 'servedAt', 'table'], 'the catalog says what of a world the Tables read');
    assert.equal(kitchen.widgets.Pass.roles.least, 'leastMinutes');
    const plan = () => app.api('GET', '/api/world').then((w) => kitchenPlan(w, manager.widgets));
    let p = await plan();
    assert.deepEqual(p.tables.map((t) => [t.label, t.dishes]), [['Table 1', ['RoastChicken']], ['Table 2', ['TomatoSoup']], ['Table 4', ['PlumTart']]]);
    assert.deepEqual(p.restaurants.map((r) => [r.id, r.serveWithin]), [['TheCornerKitchen', 90]]);
    assert.deepEqual(p.dishes.map((d) => [d.id, d.table, d.tableId, d.least]).sort(), [['PlumTart', 'Table 4', 'Table4', 40], ['RoastChicken', 'Table 1', 'Table1', 20], ['TomatoSoup', 'Table 2', 'Table2', 25]]);
    assert.ok(!p.carried.some((c) => /Table|Corner/.test(c.label)), 'a table and the restaurant are read, not left at the side as what the picture cannot draw');
    const t = p.terms, edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
    // a table added (as the desk's form says it), and the tart moved to it
    await edit({ op: 'join', label: 'Table 7' }, { op: 'state', subjectNamed: 'Table 7', property: 'isA', object: t.tableClass }, { op: 'state', subject: 'TheCornerKitchen', property: t.hasTable, objectNamed: 'Table 7' });
    p = await plan();
    const seven = p.tables.find((x) => x.label === 'Table 7');
    assert.ok(seven && seven.seatedAt === null && seven.of.includes('TheCornerKitchen'), 'Table 7 is a table of the restaurant, not seated');
    await edit({ op: 'unstate', subject: 'PlumTart', property: t.servedAt, object: 'Table4' }, { op: 'state', subject: 'PlumTart', property: t.servedAt, object: seven.id });
    p = await plan();
    const tart = () => p.dishes.find((d) => d.id === 'PlumTart');
    assert.deepEqual([tart().table, tart().minutesPast], ['Table 7', null], 'the tart is for Table 7, which nobody has seated: no serving time is known');
    // seated now, on the world's clock: ninety minutes from now
    await edit({ op: 'state', subject: seven.id, property: t.seatedAt, value: p.clock.now });
    p = await plan();
    assert.equal(tart().minutesPast, -90, 'seated now, ninety minutes promised');
    await edit({ op: 'rename', id: seven.id, label: 'The window table' });
    p = await plan();
    assert.equal(tart().table, 'The window table', 'the ticket says the table\'s new name');
    // taken away: the ticket has no table again, and the world still answers
    await edit({ op: 'leave', id: seven.id });
    p = await plan();
    assert.deepEqual([p.tables.length, tart().tableId, tart().table], [3, null, null]);
  } finally { app.stop(); }
});

test('on the Manager\'s desk: the tables are listed and changed, a ticket\'s table is picked from them, and each ticket says the least it needs', { timeout: 5 * 60 * 1000 }, async () => {
  const port = 44902, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/manager/`);
  const world_ = () => app.api('GET', '/api/world');
  try {
    await page.until('document.querySelectorAll("#tables tbody tr").length === 3', 'a row for each table');
    assert.equal(await page.run('document.getElementById("tables-section").hidden'), false);
    assert.equal(await page.run('document.getElementById("serve-within").value'), '90', 'the minutes the restaurant promises');
    assert.deepEqual(await page.run('[...document.querySelectorAll("#tickets tbody tr")].map((r) => [r.dataset.dish, r.querySelector("select").value, r.querySelector(".needs").textContent])'),
      [['RoastChicken', 'Table1', '20 min'], ['TomatoSoup', 'Table2', '25 min'], ['PlumTart', 'Table4', '40 min']]);
    // a table added from the form
    await page.run('(() => { document.getElementById("new-table").value = "Table 9"; document.getElementById("add-table").requestSubmit(); })()');
    await page.until('document.querySelectorAll("#tables tbody tr").length === 4', 'the new table\'s row');
    const nine = (await world_()).individuals.find((i) => i.label === 'Table 9').id;
    assert.ok((await world_()).links.some((l) => l.property === 'hasTable' && l.subject === 'TheCornerKitchen' && l.object === nine && l.stated), 'it is a table of the restaurant');
    // the tart's ticket moved to it by its picker
    await page.run(`(() => { const s = document.querySelector('[data-table-of="PlumTart"]'); s.value = ${JSON.stringify(nine)}; s.dispatchEvent(new Event('change')); })()`);
    await page.until(`document.querySelector('[data-table-of="PlumTart"]').value === ${JSON.stringify(nine)} && document.querySelector('tr[data-table="${nine}"] td:nth-child(4)').textContent === 'Plum tart'`, 'the tart listed at Table 9');
    assert.deepEqual((await world_()).links.filter((l) => l.property === 'isServedAt' && l.subject === 'PlumTart' && l.stated).map((l) => l.object), [nine], 'one table, the one picked');
    // seated, and the restaurant's promise changed: the ticket's time left follows
    await page.run(`document.querySelector('[data-seat="${nine}"]').click()`);
    await page.until(`/90 min left/.test(document.querySelector('tr[data-dish="PlumTart"] .left').textContent)`, 'ninety minutes from now');
    await page.run('(() => { const i = document.getElementById("serve-within"); i.focus(); i.value = "25"; i.dispatchEvent(new Event("change")); i.blur(); })()');
    await page.until(`/25 min left/.test(document.querySelector('tr[data-dish="PlumTart"] .left').textContent)`, 'twenty-five minutes promised');
    // the chicken's table was seated ten minutes ago: fifteen minutes left, twenty needed. Nothing it waits for is late or near: it is at risk for time alone.
    await page.until(`document.querySelector('tr[data-dish="RoastChicken"]').classList.contains('warned')`, 'twenty needed, fifteen left: at risk');
    assert.equal(await page.run(`document.querySelector('tr[data-dish="RoastChicken"] .status').textContent`), 'At risk');
    assert.match(await page.run(`document.querySelector('tr[data-dish="RoastChicken"] .left').textContent`), /15 min left/);
    // taken away
    await page.run(`document.querySelector('[data-remove-table="${nine}"]').click()`);
    await page.until('document.querySelectorAll("#tables tbody tr").length === 3', 'three tables again');
    assert.equal(await page.run(`document.querySelector('[data-table-of="PlumTart"]').value`), '', 'the tart has no table');
  } finally { await page.close?.(); app.stop(); }
});
