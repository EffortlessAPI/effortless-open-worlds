// Owner, 2027-01-01: "those should be coming from the rulebook, which means that those should each have a name and a description ... we can also list those things
// (hopefully presented in a friendly way) underneath any visualizers at the bottom", and: "I want to be able to go to a visualizer, and then be able to easily
// populate that visualizer manually, or with the help of discuss."
//
// Every term a view draws has a row in the rulebook's ViewTerms: its name and what it is. Under every view that draws terms stands the list of them (view-terms.js),
// with a + for each that somebody states: a thing by its name, a fact through the popup that states facts, each taken into the world's ontology first when the
// world does not have it. An empty garage is filled from there, and Ask Discuss opens the conversation with a sentence ready.
// Run: node --test testing/app/a-view-lists-what-it-draws.test.mjs        (ports 44912-44914)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, builtInWorlds } from '../../app/lib/worldfile.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { visualizers } from '../../app/lib/catalog.mjs';
import { termsOf, termSources, definitionOf } from '../../app/lib/terms.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change } from './world.mjs';

const WORLDS = path.join(PROJECT, 'worlds');
const scratchHub = () => {
  const hubPath = path.join(tempDir('view-list-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(WORLDS, 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};

test('every term a view draws has its name and its description in the rulebook, and the rulebook describes no other', () => {
  const ws = new Workspace(committedHub()), sources = termSources(builtInWorlds(ws, WORLDS)), labels = new Map();
  for (const v of visualizers(ws, WORLDS)) for (const t of termsOf(v)) { if (!labels.has(t.id)) labels.set(t.id, new Set()); const d = definitionOf(t.id, sources, v.id); if (d) labels.get(t.id).add(d.label); }
  const rows = new Map(ws.rows('ViewTerms').map((r) => [r.ViewTermId, r]));
  assert.deepEqual([...labels.keys()].filter((id) => !rows.has(id)), [], 'terms the catalog names and ViewTerms does not describe: add a row, its name and what it is');
  assert.deepEqual([...rows.keys()].filter((id) => !labels.has(id)), [], 'rows of ViewTerms for terms no view draws');
  for (const [id, r] of rows) {
    assert.ok(r.Description?.trim().length > 10, `${id} has a description`);
    assert.ok(!labels.get(id).size || labels.get(id).has(r.Label), `${id} is named ${r.Label}, and its definition names it ${[...labels.get(id)].join(' or ')}`);
  }
});

test('an empty garage is filled from the list under it: a thing by its name, a fact in the popup, several at once', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44912, engine: 'typescript', env: { RULEBOOK_PATH: scratchHub() } });
  try {
    await change(app, { op: 'view', id: 'Garage', on: true });
    const page = await openPage('http://127.0.0.1:44912/garage/?backend=typescript', { timeoutMs: 60000 });
    const li = (id) => `document.querySelector('#view-terms li[data-term="${id}"]')`;
    const add = async (id, name) => {
      await page.until(`${li(id)}?.querySelector('[data-plus]:not([disabled])')`, `a + for ${id}`);
      await page.run(`${li(id)}.querySelector('[data-plus]').click()`);
      // (since 2027-01-01 the name is typed in Add a thing, the dialog of the graph's +, with this kind picked; until then a box opened in the line itself)
      await page.until(`document.querySelector('#add-thing [data-at-class="${id}"][aria-pressed="true"]')`, 'Add a thing, its kind picked');
      await page.run(`(() => { const i = document.querySelector('#add-thing [data-at="name"]'); i.value = ${JSON.stringify(name)}; i.form.requestSubmit(); })()`);
      await page.until(`!document.getElementById('add-thing') && /1 here/.test(${li(id)}.textContent)`, `${name} is here`);
    };
    try {
      await page.until(`document.getElementById('view-terms') && !document.getElementById('view-terms').hidden`, 'the list under the garage');
      assert.match(await page.run(`document.querySelector('#view-terms h2').textContent`), /What Garage can draw/);
      assert.match(await page.run(`${li('owns')}.textContent`), /Whose vehicle it is\./, 'each with what it is, from the rulebook');
      assert.equal(await page.run(`!!${li('waitsBy')}.querySelector('[data-plus]')`), false, 'what the world works out has no +');
      assert.ok(await page.run(`!!${li('waitsBy')}.closest('details')`), 'and is folded at the foot');
      await add('Garage', "Lou's Garage");
      await add('Car', 'The red car');
      await add('Customer', 'Ann');
      let t = await worldOf(app);
      const id = (l) => t.individuals.find((i) => i.label === l)?.id;
      assert.ok(t.isA.some((m) => m.individual === id('The red car') && m.class === 'Vehicle'), 'a car is a vehicle: it came with what it needs');
      await page.until(`/red car/i.test(document.getElementById('garage').textContent) || window.garage?.plan?.()?.vehicles?.length === 1`, 'and the picture draws it');
      // a fact: the one popup that states facts, with the kind already chosen
      await page.run(`${li('owns')}.querySelector('[data-plus]').click()`);
      await page.until(`document.querySelector('.fact-pop [data-fp="whom"]')`, 'the popup that states a fact');
      await page.run(`(() => { document.querySelector('.fact-pop [data-fp="who"]').value = ${JSON.stringify(id('Ann'))}; const w = document.querySelector('.fact-pop [data-fp="whom"]'); w.value = 'The red car'; w.dispatchEvent(new Event('change', { bubbles: true })); })()`);
      await page.until(`/1 here/.test(${li('owns')}.textContent)`, 'Ann owns the red car');
      t = await worldOf(app);
      assert.ok(t.links.some((l) => l.subject === id('Ann') && l.property === 'owns' && l.object === id('The red car')));
      await page.run(`document.querySelector('#view-terms .vt-several').click()`);
      await page.until(`document.getElementById('terms-pick')?.open && /Whose vehicle it is/.test(document.getElementById('terms-pick').textContent)`, 'the popup of ticks, with the descriptions');
      assert.deepEqual(await page.errors(), []);
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('every view the platform ships that draws terms has the list under its picture', { timeout: 300000 }, async () => {
  const ws = new Workspace(committedHub()), views = visualizers(ws, WORLDS).filter((v) => v.hosting === 'in-page' && termsOf(v).length);
  const app = await startApp({ port: 44913, engine: 'typescript', env: { RULEBOOK_PATH: scratchHub() } });
  try {
    for (const v of views) await change(app, { op: 'view', id: v.id, on: true });
    await change(app, { op: 'join', label: 'Ada' });
    for (const v of views) {
      const page = await openPage(`http://127.0.0.1:44913${v.page}${v.page.includes('?') ? '&' : '?'}backend=typescript`, { timeoutMs: 30000 });
      try {
        await page.until(`document.getElementById('view-terms') && !document.getElementById('view-terms').hidden`, `${v.id}: the list`);
        assert.ok(await page.run(`document.querySelectorAll('#view-terms li p').length`) >= termsOf(v).filter((t) => t.id !== 'isForTable').length, `${v.id}: each term with what it is`);
        if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, `${v.id}.png`), { width: 1300, height: 1500 });
      } finally { await page.close(); }
    }
  } finally { app.stop(); }
});

test('Ask Discuss opens the conversation with a sentence in its box, and sends nothing', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44914, engine: 'typescript', env: { RULEBOOK_PATH: scratchHub() } });
  try {
    await change(app, { op: 'view', id: 'Garage', on: true, at: 0 });
    const page = await openPage('http://127.0.0.1:44914/', { timeoutMs: 60000 });
    try {
      const garage = `document.getElementById('stop-editor')?.contentDocument`;
      await page.until(`${garage}?.querySelector('#view-terms .vt-ask')`, 'the garage, with Ask Discuss under it');
      await page.run(`${garage}.querySelector('#view-terms .vt-ask').click()`);
      const chat = `[...document.querySelectorAll('iframe')].find((f) => f.src.includes('stop-discuss'))?.contentDocument`;
      await page.until(`/Garage/.test(${chat}?.getElementById('said')?.value ?? '')`, 'the conversation, with a sentence about the Garage in its box');
      assert.equal(await page.run(`${chat}.querySelectorAll('#log .turn.user').length`), 0, 'not sent');
    } finally { await page.close(); }
  } finally { app.stop(); }
});
