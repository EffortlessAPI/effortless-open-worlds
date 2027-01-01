// Owner, 2027-01-01: "When you are picking a new thing to add to the world we only need a name and (ooptionally) a picture", "We want to be able to a simple
// complete thing - but as a tripple right out of the gate if we want", and the scenario played here: "Add a new thing, and pick the avatar for bob, and set the
// type to be 'isA' that lists existing things, or lets me add a new one, right there ... drag out from bob and pick a new thing, pick a building picture, call it
// Bingham Financial, and then invent the predicate 'works at' and make it a new class 'Building'. Then I should be able to click bingham financial, drag it out and
// add linda - who also works there."
//
// Until this date the graph's + was a grid of spare portraits with a name box after it, and a ring dropped on empty canvas opened the same grid. All three are
// the Add a thing dialog now (app/public/add-thing.js): the +, the drag, and the + of a thing under a view. What it saves is one change, so one Undo.
// Run: node --test testing/app/add-a-thing.test.mjs        (ports 44960-44964; SHOTS_DIR=<folder> keeps pictures of the dialog)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, are, everybody, holds, worldSays } from './world.mjs';

const scratchHub = () => {
  const hubPath = path.join(tempDir('add-thing-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};
const GRAPH = (port) => `http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`;
const D = '#add-thing';
const $ = (sel) => `document.querySelector(${JSON.stringify(`${D} ${sel}`)})`;
const OPEN = `document.querySelector('${D}')?.open === true`;
const GONE = `!document.querySelector('${D}')`;
const centre = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const classIds = (t) => t.classes.map((c) => c.id).sort();
const shot = (page, name, size) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), size) : null);

// The box is filled as a person fills it: the caret put in it, then typed.
const fill = async (page, sel, text) => { await page.run(`(() => { const i = ${$(sel)}; i.focus(); i.select(); return 1; })()`); await page.type(text); };
const press = (page, sel) => page.run(`(() => { ${$(sel)}.click(); return 1; })()`);
const escape = (page) => page.run(`(() => { document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); return 1; })()`);
const plus = async (page) => {
  await page.until(`document.getElementById('join-open')`, 'the graph and its +');
  await page.click(...await page.run(centre('#join-open')));
  await page.until(OPEN, 'the dialog');
};
// A ring dragged onto canvas with nothing under it: the first such place, far from everybody.
const dragOut = async (page, label) => {
  const id = await page.until(`[...document.querySelectorAll('#graph [data-link-from]')].find((n) => n.closest('[data-node]').textContent.includes(${JSON.stringify(label)}))?.dataset.linkFrom`, `${label}'s ring`);
  await new Promise((r) => setTimeout(r, 400));
  const [x, y, r] = await page.run(`(() => { const b = document.querySelector('[data-link-from=${JSON.stringify(id)}]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width / 2]; })()`);
  const to = await page.run(`(() => { const s = document.getElementById('graph').getBoundingClientRect(), nodes = [...document.querySelectorAll('#graph [data-node]')].map((n) => n.getBoundingClientRect());
    for (let y = s.top + 30; y < Math.min(s.bottom, innerHeight) - 30; y += 20) for (let x = s.left + 30; x < s.right - 30; x += 20) {
      if (document.elementFromPoint(x, y)?.closest('#graph') && nodes.every((n) => Math.hypot(n.x + n.width / 2 - x, n.y + n.height / 2 - y) > 110)) return [x, y]; }
    return null; })()`);
  assert.ok(to, 'the graph has an empty place');
  await page.drag(x - r * 0.7, y - r * 0.7, to[0], to[1], { steps: 12 });
  await page.until(OPEN, 'the dialog, after the drag');
};
// Every change the page sends from here on is counted: a Save is one.
const COUNT = `(() => { const real = window.fetch; window.__sent = []; window.fetch = (url, o) => { if (String(url).endsWith('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return real(url, o); }; return 1; })()`;
const idOf = (t, label) => t.individuals.find((i) => i.label === label)?.id;

test('the owner\'s scenario: Bob with a picture and a new class, Bingham Financial dragged out of him by new words, Linda dragged out of it and flipped', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44960, env: { RULEBOOK_PATH: scratchHub() } });
  const page = await openPage(GRAPH(44960));
  try {
    await page.size(1200, 900);
    const { pictures } = await app.api('GET', '/api/pictures');
    const empty = await worldOf(app), image = (id) => pictures.find((p) => p.id === id).image;
    await page.until(`document.getElementById('join-open')`, 'the +');
    await page.run(COUNT);

    // The +: a name, a picture, and what Bob is, which the world has no class for yet.
    await plus(page);
    assert.equal(await page.run(`document.activeElement === ${$('[data-at="name"]')}`), true, 'the caret is in the name box');
    assert.equal(await page.run(`!!${$('.at-sentence')}`), false, 'no sentence: nothing was dragged');
    await page.type('Bob');
    await page.until($('[data-picture-pick="Banker"]'), 'the library');
    await press(page, '[data-picture-pick="Banker"]');
    assert.equal(await page.run(`${$('[data-picture-pick="Banker"]')}.getAttribute('aria-pressed')`), 'true', 'the picture picked is marked');
    assert.equal(await page.run(`${$('.at-pic img')}.getAttribute('src')`), image('Banker'), 'and shown beside the name');
    await fill(page, '[data-at="class"]', 'Accountant');
    await shot(page, 'add-thing-900x700', { width: 900, height: 700 });
    await shot(page, 'add-thing-380', { width: 380, height: 700 });
    await page.size(1200, 900);
    await press(page, '[data-at-save]');
    let t = await worldSays(app, (w) => everybody(w).includes('Bob'), 'Bob is in the world');
    assert.deepEqual([classIds(t), are(t, 'Accountant'), t.individuals.find((i) => i.id === 'Bob').image], [['Accountant'], ['Bob'], image('Banker')]);
    await page.until(GONE, 'the dialog goes');
    assert.equal(await page.run('window.__sent.length'), 1, 'one change');
    await page.until(`document.querySelector('#graph [data-node="Bob"].sel')`, 'Bob is the one picked');
    // One Undo takes the whole thing back.
    await app.api('POST', '/api/edits/undo');
    t = await worldOf(app);
    assert.deepEqual([everybody(t), classIds(t), t.portraits.length], [[], [], empty.portraits.length], 'Bob, the class and the picture are gone together');
    await app.api('POST', '/api/edits/redo');
    await page.reload();
    await page.until(`document.querySelector('#graph [data-node="Bob"]')`, 'Bob again');
    await page.run(COUNT);

    // Bob's ring, dropped on empty canvas.
    await dragOut(page, 'Bob');
    const sentence = () => page.run(`(() => { const s = ${$('.at-sentence')}, k = s.querySelector('[data-at="kind"]'), w = s.querySelector('[data-at="words"]'); return [...s.children].filter((c) => c.matches('.at-end, .at-kind')).map((c) => (c.matches('.at-end') ? c.textContent : (k.value ? k.selectedOptions[0].textContent : w.value))).join(' '); })()`);
    assert.equal(await page.run(`${$('[data-at="kind"]')}.value`), '', 'a world with no kind of link asks for words');
    await fill(page, '[data-at="words"]', 'works at');
    assert.equal(await sentence(), 'Bob works at the new thing');
    await fill(page, '[data-at="name"]', 'Bingham Financial');
    assert.equal(await sentence(), 'Bob works at Bingham Financial', 'the sentence reads as the fact will');
    await press(page, '[data-picture-pick="Bank"]');
    assert.ok(await page.run(`!!${$('[data-at-class="Accountant"]')}`), 'the class there is, to press');
    await fill(page, '[data-at="class"]', 'Building');
    await shot(page, 'add-thing-drag-900x700', { width: 900, height: 700 });
    await shot(page, 'add-thing-drag-380', { width: 380, height: 700 });
    await page.size(1200, 900);
    await press(page, '[data-at-save]');
    t = await worldSays(app, (w) => idOf(w, 'Bingham Financial'), 'Bingham Financial is in the world');
    const bank = idOf(t, 'Bingham Financial'), worksAt = t.properties.find((p) => p.Label === 'works at');
    assert.ok(worksAt, 'works at is a kind of fact of the world');
    assert.deepEqual([holds(t, 'Bob', worksAt.PropertyId, bank), are(t, 'Building'), are(t, 'Accountant')], [true, [bank], ['Bob']]);
    await page.until(GONE, 'the dialog goes');
    assert.equal(await page.run('window.__sent.length'), 1, 'one change');
    await page.until(`document.querySelector('#graph [data-node=${JSON.stringify(bank)}].sel')`, 'Bingham Financial is the one picked');

    // And its ring: Linda, said the other way round.
    await dragOut(page, 'Bingham Financial');
    await fill(page, '[data-at="name"]', 'Linda');
    await page.run(`(() => { const k = ${$('[data-at="kind"]')}; k.value = ${JSON.stringify(worksAt.PropertyId)}; k.dispatchEvent(new Event('change', { bubbles: true })); return 1; })()`);
    assert.equal(await page.run(`${$('[data-at="words"]')}.hidden`), true, 'no box for new words while a kind of fact is picked');
    assert.equal(await sentence(), 'Bingham Financial works at Linda');
    await press(page, '[data-at-flip]');
    assert.equal(await sentence(), 'Linda works at Bingham Financial');
    // (Enter in the name box saves)
    await page.run(`(() => { ${$('[data-at="name"]')}.form.requestSubmit(); return 1; })()`);
    t = await worldSays(app, (w) => everybody(w).includes('Linda'), 'Linda is in the world');
    assert.deepEqual([holds(t, 'Linda', worksAt.PropertyId, bank), holds(t, bank, worksAt.PropertyId, 'Linda')], [true, false]);
    await page.until(GONE, 'the dialog goes');

    // The same words typed again are the same kind of fact, never a second one.
    await dragOut(page, 'Bob');
    await fill(page, '[data-at="name"]', 'Corner Shop');
    await page.run(`(() => { const k = ${$('[data-at="kind"]')}; k.value = ''; k.dispatchEvent(new Event('change', { bubbles: true })); return 1; })()`);
    await fill(page, '[data-at="words"]', 'Works at');
    await press(page, '[data-at-save]');
    t = await worldSays(app, (w) => idOf(w, 'Corner Shop'), 'Corner Shop is in the world');
    assert.equal(t.properties.filter((p) => p.PropertyKind === 'object').length, 1);
    assert.ok(holds(t, 'Bob', worksAt.PropertyId, idOf(t, 'Corner Shop')));
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});

test('a name and nothing else is a whole thing; classes there are can be pressed; one of the world\'s own pictures can be worn', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44961, env: { RULEBOOK_PATH: scratchHub() } });
  const page = await openPage(GRAPH(44961));
  try {
    await page.size(1200, 900);
    await change(app, { op: 'class', label: 'Person' }, { op: 'class', label: 'Cook' });
    await page.reload();
    await plus(page);
    await page.type('Jo');
    await page.run(`(() => { ${$('[data-at="name"]')}.form.requestSubmit(); return 1; })()`);
    let t = await worldSays(app, (w) => everybody(w).includes('Jo'), 'Jo is in the world');
    assert.deepEqual([t.individuals[0].portrait ?? null, t.isA, t.links], [null, [], []], 'nothing else is said');
    await page.until(GONE, 'the dialog goes');
    // "In this world" is the pictures somebody or something in the world wears, never the spare ones a world began with (owner, 2027-01-01: "it should only
    // show the ACTUAL people in the world ... there are like 25 'in this world' but there is currently only 1 actual 'thing'"). Nobody wears one yet: no such list.
    assert.ok(t.portraits.length > 1, 'the world began with spare portraits');
    await plus(page);
    assert.deepEqual(await page.run(`[document.querySelectorAll('${D} [data-portrait-pick]').length, !!document.querySelector('${D} .pp-head')]`), [0, false]);
    await escape(page);
    await page.until(GONE, 'the dialog goes');
    await change(app, { op: 'portrait', id: 'Jo', portrait: 'Ada' });
    await page.reload();
    await plus(page);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('${D} [data-portrait-pick]')].map((b) => b.dataset.portraitPick).filter(Boolean)`), ['Ada'], 'the one picture worn in the world');
    await page.type('Sam');
    await press(page, '[data-portrait-pick="Ada"]');
    await press(page, '[data-at-class="Person"]'); await press(page, '[data-at-class="Cook"]');
    assert.equal(await page.run(`[...document.querySelectorAll('${D} [data-at-class][aria-pressed="true"]')].length`), 2);
    await press(page, '[data-at-save]');
    t = await worldSays(app, (w) => everybody(w).includes('Sam'), 'Sam is in the world');
    assert.deepEqual([t.individuals.find((i) => i.id === 'Sam').portrait, t.isA.filter((m) => m.individual === 'Sam' && m.stated).map((m) => m.class).sort()], ['Ada', ['Cook', 'Person']]);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});

test('what the world refuses is said in the dialog with everything typed kept; Escape, Cancel and a press outside change nothing', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44962, env: { RULEBOOK_PATH: scratchHub() } });
  const page = await openPage(GRAPH(44962));
  try {
    await page.size(1200, 900);
    await change(app, { op: 'class', label: 'Person' }, { op: 'join', label: 'Jo' });
    await page.reload();
    const before = JSON.stringify([everybody(await worldOf(app)), classIds(await worldOf(app))]);
    const same = async (why) => assert.equal(JSON.stringify([everybody(await worldOf(app)), classIds(await worldOf(app))]), before, why);
    await plus(page);
    await press(page, '[data-at-save]');
    assert.equal(await page.run(`${$('.at-said')}.hidden`), false, 'no name: it says so');
    await page.type('Person');
    await page.until($('[data-picture-pick="Bank"]'), 'the library');
    await press(page, '[data-picture-pick="Bank"]');
    await press(page, '[data-at-class="Person"]');
    await fill(page, '[data-at="class"]', 'Cook');
    await press(page, '[data-at-save]');
    await page.until(`/an individual cannot take its name/.test(${$('.at-said')}?.textContent)`, 'why, in the world\'s words');
    assert.deepEqual(await page.run(`[${$('[data-at="name"]')}.value, ${$('[data-at="class"]')}.value, ${$('[data-at-class="Person"]')}.getAttribute('aria-pressed'), ${$('[data-picture-pick="Bank"]')}.getAttribute('aria-pressed')]`), ['Person', 'Cook', 'true', 'true'], 'everything typed is kept');
    await same('nothing was changed by it');
    // somebody of that name is there already: never the picture of the one there changed by it
    await fill(page, '[data-at="name"]', 'Jo');
    await press(page, '[data-at-save]');
    assert.match(await page.until(`/Jo is in the world already/.test(${$('.at-said')}.textContent) && ${$('.at-said')}.textContent`, 'Jo is there'), /Jo/);
    await same('Jo is who Jo was');
    await escape(page);
    await page.until(GONE, 'Escape closes it');
    await same('Escape');
    await plus(page); await page.type('Ann'); await press(page, '[data-at-cancel]');
    await page.until(GONE, 'Cancel closes it');
    await same('Cancel');
    await plus(page); await page.type('Ann');
    await page.click(8, 890);
    await page.until(GONE, 'a press outside closes it');
    await same('a press outside');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon|cannot take its name|400|422|500/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});

test('the dialog fits a window of 900 x 700 and one 380 px wide', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44963, env: { RULEBOOK_PATH: scratchHub() } });
  const page = await openPage(GRAPH(44963));
  try {
    await change(app, ...['Person', 'Accountant', 'Building', 'Customer', 'Invoice', 'Tax return', 'Payment', 'Supplier', 'Account', 'Receipt', 'Employee', 'Department', 'Tax office', 'Contract', 'Delivery'].map((label) => ({ op: 'class', label })), { op: 'join', label: 'Bob' });
    for (const [w, h] of [[900, 700], [380, 700]]) {
      await page.size(w, h);
      await page.reload();
      await plus(page);
      await page.until($('[data-picture-pick="Bank"]'), 'the library');
      const m = await page.run(`(() => { const d = document.querySelector('${D}'), r = d.getBoundingClientRect(), s = ${$('[data-at-save]')}.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, over: d.scrollWidth - d.clientWidth, save: [s.left, s.right, s.top, s.bottom], w: innerWidth, h: innerHeight }; })()`);
      assert.ok(m.l >= 0 && m.t >= 0 && m.r <= m.w && m.b <= m.h, `inside the window ${JSON.stringify(m)}`);
      assert.ok(m.over <= 0, `nothing runs past its side ${JSON.stringify(m)}`);
      assert.equal(await page.run(`(() => { const i = ${$('[data-at="class"]')}, r = i.getBoundingClientRect(); return [r.top + 2, r.bottom - 2].every((y) => document.elementFromPoint(r.left + r.width / 2, y) === i); })()`), true, 'the box for a new kind is whole, however many kinds there are');
      assert.ok(m.save[0] >= 0 && m.save[1] <= m.w && m.save[3] <= m.h, `Add is in sight without scrolling ${JSON.stringify(m)}`);
    }
  } finally { await page.close(); app.stop(); }
});

test('the + of a thing under a view opens it with that kind picked', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44964, env: { RULEBOOK_PATH: scratchHub() } });
  await change(app, { op: 'view', id: 'Garage', on: true });
  const page = await openPage('http://127.0.0.1:44964/garage/?backend=typescript', { timeoutMs: 60000 });
  const before = classIds(await worldOf(app));
  try {
    await page.size(1200, 900);
    const plusOf = `#view-terms li[data-term="Garage"] [data-plus]`;
    await page.until(`document.querySelector('${plusOf}:not([disabled])')`, 'the + of a garage');
    await page.run(`document.querySelector('${plusOf}').click()`);
    await page.until(OPEN, 'the dialog');
    assert.equal(await page.run(`${$('[data-at-class="Garage"]')}.getAttribute('aria-pressed')`), 'true', 'a garage is what it is');
    await escape(page);
    await page.until(GONE, 'Escape closes it');
    assert.deepEqual(classIds(await worldOf(app)), before, 'and a kind this world does not have was not taken in by looking');
    await page.run(`document.querySelector('${plusOf}').click()`);
    await page.until(OPEN, 'the dialog');
    await page.type('The corner garage');
    await page.until($('[data-picture-pick="Bank"]'), 'the library, on a page that is not the graph');
    await press(page, '[data-picture-pick="Bank"]');
    await press(page, '[data-at-save]');
    const t = await worldSays(app, (w) => idOf(w, 'The corner garage') && are(w, 'Garage').length === 1, 'the corner garage is a garage');
    assert.ok(t.individuals[0].image, 'wearing the picture');
    await page.until(GONE, 'the dialog goes');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
