// A property taken out of the world's ontology concludes nothing either (owner, 2026-12-15: "This needs to be able to turn off grandpa", with
// "is ancestor of" unticked on the graph's gear and Otto still "ancestor of" everybody under it). Until this date a property out of the ontology
// only kept its STATED facts out of effect: her ontology's Firings and the world's Grandparenthoods and Ancestries went on concluding it, so
// the two properties nobody states (grandparent, ancestor) could not be switched off at all, and the gear did not even list grandparent.
// Now a rule application whose conclusion is of a property out of the ontology does not fire (Firings.Applies), and the world's two
// concluded properties read their PropertyDefinitions row (Reasoning.GrandparentIsDefined, AncestorIsDefined). The gear lists every
// relationship that can be switched, and has All and None.
//
// Run: node --test testing/app/concluded-property-off.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, worldHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const copy = () => { const dir = tempDir('worlds-concluded-off-'), file = path.join(dir, path.basename(worldHub())); fs.copyFileSync(worldHub(), file); return file; };
const env = () => ({ RULEBOOK_PATH: copy() });

const define = (app, id, on) => app.api('POST', '/api/world/edit', { ops: [{ op: 'property', property: id, on }] });
const holding = async (app, property) => (await app.api('GET', '/api/world-admin/tables/Statements?computed=1')).rows.filter((r) => r.Property === property && r.Holds === true).length;
const world = (app) => app.api('GET', '/api/world');
// (a click on the page changes its own box at once; the server's answer comes after it)
async function soon(read, ok, what) {
  for (let i = 0; i < 50; i++) { const v = await read(); if (ok(v)) return v; await new Promise((r) => setTimeout(r, 200)); }
  throw new Error(`Never: ${what} (last ${JSON.stringify(await read())})`);
}
// (how many links of a kind hold in the world's tables: all of them, or only the ones a rule concluded)
const worldCount = async (app, property, concluded = false) => (await world(app)).links.filter((l) => l.property === property && (!concluded || l.concluded)).length;

for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`${engine}: grandparent and ancestor switched off conclude nothing, in her ontology and in the world; switched on they come back`, async () => {
    const app = await startApp({ engine, port: 43281, env: env() });
    try {
      assert.ok(await holding(app, 'isGrandparentOf') > 0, 'the full world concludes grandparents');
      assert.ok(await holding(app, 'isAncestorOf') > 0, 'and ancestors');
      assert.ok(await worldCount(app, 'isGrandparentOf', true) > 0, 'so do the world\'s tables');

      await define(app, 'isGrandparentOf', false);
      assert.equal(await holding(app, 'isGrandparentOf'), 0, 'grandparent is off: no grandparent holds in her ontology');
      assert.equal(await worldCount(app, 'isGrandparentOf', true), 0, 'nor in the world\'s tables');
      assert.ok(await holding(app, 'isAncestorOf') > 0, 'ancestors are untouched');
      const g = (await app.api('GET', '/api/world-admin/tables/Graphs?computed=1')).rows[0];
      assert.equal(g.IsComplete, true, 'what is off is not counted as missed');

      await define(app, 'isAncestorOf', false);
      assert.equal(await holding(app, 'isAncestorOf'), 0, 'ancestor is off: no ancestor holds');
      assert.equal(await worldCount(app, 'isAncestorOf'), 0, 'nor in the world\'s tables');

      await define(app, 'isGrandparentOf', true);
      await define(app, 'isAncestorOf', true);
      assert.ok(await holding(app, 'isGrandparentOf') > 0 && await holding(app, 'isAncestorOf') > 0, 'switched on, both come back');
    } finally { app.stop(); }
  });
}

test('the graph gear lists grandparent, unticking it takes grandparents off the graph, and All and None switch everything it lists', async () => {
  const app = await startApp({ engine: 'typescript', port: 43282, env: env() });
  const page = await openPage('http://127.0.0.1:43282/v2/graph.html?frame=graph&backend=typescript');
  // (All and None are the kinds of fact and the classes the world works out; the kinds of thing the world includes, type:<class>, are switched one by one)
  const boxes = `[...document.querySelectorAll('#props-pop input[type=checkbox]:not([data-pick^="type:"])')]`;
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('props-open')`, 'the graph and its gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden && document.querySelector('#props-pop input[data-pick="isGrandparentOf"]')`, 'the gear lists grandparent');
    await page.run(`document.querySelector('#props-pop input[data-pick="isGrandparentOf"]').click()`);
    await page.until(`!document.querySelector('#props-pop input[data-pick="isGrandparentOf"]').checked`, 'grandparent unticked');
    await soon(() => holding(app, 'isGrandparentOf'), (n) => n === 0, 'unticked on the gear: no grandparent');

    await page.run(`document.querySelector('#props-pop [data-picks-none]').click()`);
    await page.until(`${boxes}.every((i) => !i.checked)`, 'None unticks everything the gear lists');
    await soon(async () => (await world(app)).properties.filter((r) => r.IsOutOfOntology !== true).length, (n) => n === 0, 'None: every relationship is out');

    await page.run(`document.querySelector('#props-pop [data-picks-all]').click()`);
    await page.until(`${boxes}.every((i) => i.checked)`, 'All ticks everything the gear lists');
    await soon(() => holding(app, 'isGrandparentOf'), (n) => n > 0, 'All: grandparents are back (the chain rule with them)');
  } finally { await page.close(); app.stop(); }
});

// (owner, 2026-12-15: "Same with ancestor. I can turn it on, but the sub-property and transitive properties don't follow along ... Turning them off should
// disable that function if the rule in question is the last one that uses it ... the rules follow along from their properties, automatically.")
// (owner, 2026-12-19, reversing the second half: "Turning off isAncestorOf turns of the subProperty - which breaks the empty flag. Can we have all of the
// types of rules enabled by default?" A rule is needed by more than the picks that name it, so unticking a kind of fact leaves every rule as it is.)
test('a rule follows its relationships on the gear: ticked, a relationship brings the rules it needs; unticked, every rule stays as it is', async () => {
  const app = await startApp({ engine: 'typescript', port: 43283, env: env() });
  const page = await openPage('http://127.0.0.1:43283/v2/graph.html?frame=graph&backend=typescript');
  // (the rules as the fields this test names them by: <Rule>IsOn)
  const FIELD = { inverse: 'InverseIsOn', symmetric: 'SymmetricIsOn', chain: 'ChainIsOn', domain: 'DomainRangeIsOn', disjoint: 'DisjointIsOn', subproperty: 'SubpropertyIsOn', transitive: 'TransitiveIsOn', subclass: 'SubclassIsOn' };
  const rules = async () => Object.fromEntries((await world(app)).rules.map((r) => [FIELD[r.RuleId], r.IsEnabled === true]));
  const click = (id) => page.run(`document.querySelector('#props-pop input[data-pick="${id}"]').click()`);
  const on = (fields) => soon(rules, (w) => fields.every(([f, v]) => !!w[f] === v), JSON.stringify(fields));
  try {
    await page.size(1300, 1000);
    await app.api('POST', '/api/world/reset/empty-world');
    await page.run(`location.reload()`);
    await page.until(`document.getElementById('props-open') && document.querySelectorAll('#props-pop input[data-pick]').length > 5`, 'the gear on the empty world');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden`, 'the gear open');
    await on([['SubpropertyIsOn', false], ['TransitiveIsOn', false], ['SymmetricIsOn', false], ['InverseIsOn', false]]);

    await click('isAncestorOf');
    await on([['SubpropertyIsOn', true], ['TransitiveIsOn', true]]);
    await soon(async () => (await world(app)).properties.find((r) => r.PropertyId === 'isAncestorOf').IsOutOfOntology !== true, Boolean, 'ancestor ticked');
    await new Promise((r) => setTimeout(r, 1500));              // (the page has the answer before the next click, as it does for a person)
    await click('isAncestorOf');
    await soon(async () => (await world(app)).properties.find((r) => r.PropertyId === 'isAncestorOf').IsOutOfOntology === true, Boolean, 'ancestor unticked');
    await new Promise((r) => setTimeout(r, 1500));
    assert.deepEqual([(await rules()).SubpropertyIsOn, (await rules()).TransitiveIsOn], [true, true], 'unticked, its rules stay on');

    await click('isChildOf');
    await on([['InverseIsOn', true]]);
    await new Promise((r) => setTimeout(r, 1500));
    await click('isChildOf');
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal((await rules()).InverseIsOn, true, 'is child of unticked: Inverse stays on');
  } finally { await page.close(); app.stop(); }
});

// (owner, 2026-12-15: "I need to be able to drag/drop the settings box anywhere on the page and have it remember that (based on my screen size) so it should
// remember it in local storage on that device.") The layout of the screen is the person's, never the world's: it is kept in the browser, per window size.
test('the gear\'s box is dragged by its title anywhere in the frame, and opens there again at the same window size', async () => {
  const app = await startApp({ engine: 'typescript', port: 43284, env: env() });
  const page = await openPage('http://127.0.0.1:43284/v2/graph.html?frame=graph&backend=typescript');
  const where = `(() => { const r = document.getElementById('props-pop').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)]; })()`;
  try {
    await page.size(1300, 1000);
    await page.until(`document.getElementById('props-open')`, 'the gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden`, 'the box open');
    const [x, y] = await page.run(`(() => { const r = document.querySelector('#props-pop .ss-head').getBoundingClientRect(); return [r.left + 20, r.top + 8]; })()`);
    await page.drag(x, y, 200, 300);
    const moved = await page.run(where);
    assert.ok(moved[0] < 400 && moved[1] > 250, `dragged to the left, lower (${moved})`);
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`document.getElementById('props-pop').hidden`, 'closed');
    await page.run(`location.reload()`);
    await page.until(`document.getElementById('props-open')`, 'the gear again');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden`, 'the box open again');
    assert.deepEqual(await page.run(where), moved, 'it opens where it was left');
    assert.ok(await page.run(`Object.keys(localStorage).some((k) => k.startsWith('worlds.gear.'))`), 'kept in this browser');
  } finally { await page.close(); app.stop(); }
});
