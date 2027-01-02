// Owner, 2027-01-01: "like we can edit subjects, and objects, we need to be able to edit that predicate - maybe even clicking on the predicate and changing it's name or other
// details about it", "Then we should be able to start building the subclass, inverse, symmetric, transitive, and other owl attributes of those predicates. Yeah - clicking a
// penscil on a line should open up the predicate editor", "We could even add a formula editor aggregations and calcualted fields (using the current excel style syntax)", and
// the aim: "we should be able to design a new accounting world, with customers, and payments, and invoices, and tax returns, and more - all through th graph interface."
//
// Until this date a line of the graph had a menu that moved it or took it away, and nothing opened the kind of fact itself. The editor of a kind of fact
// (app/public/kind-editor.js) opens from a pencil on a line, a press on its words, the line's menu, and the "+ kind of fact" of the graph's bar. Each Save is one change.
// Run: node --test testing/app/kind-of-fact-editor.test.mjs        (ports 44970-44974; SHOTS_DIR=<folder> keeps pictures of the panel)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, are, holds, linksOf, valueOf, worldSays, hubOf, onEveryEngine, showCard, CARD } from './world.mjs';

const K = '#kind-editor';
const GRAPH = (port) => `http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`;
const $ = (sel) => `document.querySelector(${JSON.stringify(`${K} ${sel}`)})`;
const OPEN = `!!document.querySelector('${K}')`, GONE = `!document.querySelector('${K}')`;
const edge = (s, p, o) => `#graph .edge[data-edge="${s}|${p}|${o}"]`;
const centre = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const kindOf = (t, words) => t.properties.find((p) => p.Label === words) ?? null;
const shot = async (page, name) => { if (process.env.SHOTS_DIR) for (const [w, h] of [[1200, 800], [380, 760]]) { await page.size(w, h); await new Promise((r) => setTimeout(r, 250)); await page.shot(path.join(process.env.SHOTS_DIR, `${name}-${w}.png`), { width: w, height: h }); } await page.size(1200, 800); };

const press = (page, sel) => page.run(`(() => { ${$(sel)}.click(); return 1; })()`);
const fill = async (page, sel, text) => { await page.run(`(() => { const i = ${$(sel)}; i.focus(); i.select(); return 1; })()`); await page.type(text); };
const pick = (page, name, value) => page.run(`(() => { const s = ${$(`[data-ke="${name}"]`)}; if (![...s.options].some((o) => o.value === ${JSON.stringify(value)})) throw new Error('${name} does not offer ${value}: ' + [...s.options].map((o) => o.value)); s.value = ${JSON.stringify(value)}; s.dispatchEvent(new Event('change', { bubbles: true })); return 1; })()`);
const pickNew = async (page, name, words) => { await pick(page, name, '+new'); await fill(page, `[data-ke="${name}-new"]`, words); };
const value = (page, name) => page.run(`${$(`[data-ke="${name}"]`)}.value`);
const isOn = (page, name) => page.run(`${$(`[data-ke="${name}-on"]`)}.checked`);
const like = (page, name) => page.run(`${$(`[data-ke-switch="${name}"] .ke-like`)}.textContent`);
const escape = (page) => page.run(`(() => { document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); return 1; })()`);
const save = async (page) => { await press(page, '[data-ke-save]'); await page.until(GONE, 'the panel goes when it is saved'); };
const refused = (page) => page.until(`[...document.querySelectorAll('${K} [data-ke-said]')].find((p) => !p.hidden)?.textContent`, 'why it was not saved');
const COUNT = `(() => { const real = window.fetch; window.__sent = []; window.fetch = (url, o) => { if (String(url).endsWith('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return real(url, o); }; return 1; })()`;
const noErrors = async (page, but = /favicon/) => assert.deepEqual((await page.errors()).filter((e) => !but.test(e)), []);
// The editor of a line's kind, by a press on its words.
const openLine = async (page, s, p, o) => {
  await page.until(`document.querySelector(${JSON.stringify(edge(s, p, o))})`, `the line ${s} ${p} ${o}`);
  await new Promise((r) => setTimeout(r, 200));
  await page.click(...await page.run(centre(`${edge(s, p, o)} > text`)));
  await page.until(OPEN, 'the editor');
};
const openNew = async (page, make) => {
  await page.until(`document.getElementById('kind-new')`, 'the + kind of fact');
  await page.click(...await page.run(centre('#kind-new')));
  await page.until(OPEN, 'the editor');
  if (make) await page.run(`(() => { ${$(`[data-ke-make][value="${make}"]`)}.click(); return 1; })()`);
};
// The caret put in the formula and the text typed, a brace and all.
const typeFormula = async (page, text) => { await page.run(`(() => { const f = ${$('[data-ke="formula"]')}; f.focus(); f.select(); return 1; })()`); await page.type(text); };

const OFFICE = [{ op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'join', label: 'Bingham Financial' },
  { op: 'state', subject: 'Bob', property: 'isA', objectNamed: 'Accountant' }, { op: 'state', subject: 'Linda', property: 'isA', objectNamed: 'Accountant' }, { op: 'state', subject: 'BinghamFinancial', property: 'isA', objectNamed: 'Building' },
  { op: 'kind', label: 'works at' }, { op: 'state', subject: 'Bob', property: 'worksAt', object: 'BinghamFinancial' }];

test('the pencil on a line opens the editor of its kind: new words, the classes it runs between, and the other way round in new words, in one Save and one Undo', { timeout: 600000 }, async () => {
  const port = 44970, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, ...OFFICE);
  const page = await openPage(GRAPH(port));
  try {
    await page.size(1200, 800);
    const line = edge('Bob', 'worksAt', 'BinghamFinancial');
    await page.until(`document.querySelector(${JSON.stringify(`${line} .scene-pencil`)})`, 'the pencil of the line');
    assert.equal(await page.run(`document.querySelectorAll('#graph .edge[data-o^="class:"] .scene-pencil').length`), 0, 'a line that says what somebody is has none: is a is no kind of fact to change');
    const seen = () => page.run(`Number(getComputedStyle(document.querySelector(${JSON.stringify(`${line} .scene-pencil`)})).opacity)`);
    assert.equal(await seen(), 0, 'not there until the line is pointed at');
    await page.hover(...await page.run(centre(`${line} > text`)));
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await seen(), 1, 'pointed at, it is there');
    if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'line-pencil.png'), { width: 1200, height: 800 });
    await page.click(...await page.run(centre(`${line} .scene-pencil`)));
    await page.until(OPEN, 'the editor');
    await page.run(COUNT);
    assert.equal(await value(page, 'words'), 'works at');
    assert.match(await page.run(`${$('.ke-about')}.textContent`), /: 1/, 'how many facts are stated with it');
    assert.equal(await like(page, 'symmetric'), 'If Bob works at Bingham Financial, then Bingham Financial works at Bob.', 'the example is this world\'s own fact');
    const [panel, at] = await page.run(`[document.querySelector('${K}'), document.querySelector(${JSON.stringify(line)})].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })`);
    assert.ok(panel[0] >= at[1] || panel[1] <= at[0], `the line it is about is not under it: ${JSON.stringify({ panel, at })}`);
    assert.ok(panel[2] >= 0 && panel[3] <= 800, 'the panel is inside the window');

    await fill(page, '[data-ke="words"]', 'is employed at');
    assert.equal(await like(page, 'symmetric'), 'If Bob is employed at Bingham Financial, then Bingham Financial is employed at Bob.', 'and reads as it will');
    await pick(page, 'from', 'Accountant'); await pick(page, 'to', 'Building');
    await press(page, '[data-ke="inverse-on"]');
    await pickNew(page, 'inverse', 'employs');
    assert.equal(await like(page, 'inverse'), 'If Bob is employed at Bingham Financial, then Bingham Financial employs Bob.');
    await shot(page, 'link');
    await save(page);
    assert.equal(await page.run('window.__sent.length'), 1, 'one change');
    let t = await worldOf(app);
    const p = t.properties.find((x) => x.PropertyId === 'worksAt');
    assert.deepEqual([p.Label, p.DomainClass, p.RangeClass], ['is employed at', 'Accountant', 'Building']);
    await page.until(`document.querySelector(${JSON.stringify(`${line} > text`)}).textContent === 'is employed at'`, 'the line says the new words');
    await page.until(`document.querySelector(${JSON.stringify(edge('BinghamFinancial', 'employs', 'Bob'))})?.dataset.state === 'concluded'`, 'and what follows is drawn');
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'worksAt'), linksOf(w, 'employs'), are(w, 'Accountant'), are(w, 'Building')], [['Bob>BinghamFinancial'], ['BinghamFinancial>Bob'], ['Bob', 'Linda'], ['BinghamFinancial']], engine));

    // opened again it says what was saved, and a Save with nothing changed sends nothing
    await openLine(page, 'Bob', 'worksAt', 'BinghamFinancial');
    assert.deepEqual([await value(page, 'words'), await value(page, 'from'), await value(page, 'to'), await isOn(page, 'inverse'), await value(page, 'inverse')], ['is employed at', 'Accountant', 'Building', true, 'employs']);
    await save(page);
    assert.equal(await page.run('window.__sent.length'), 1);
    // the inverse is said of both, so it is read and taken back from either
    await openLine(page, 'BinghamFinancial', 'employs', 'Bob');
    assert.deepEqual([await isOn(page, 'inverse'), await value(page, 'inverse')], [true, 'worksAt']);
    await press(page, '[data-ke="inverse-on"]');
    await save(page);
    assert.deepEqual([(await worldOf(app)).axioms, linksOf(await worldOf(app), 'employs')], [[], []]);
    await app.api('POST', '/api/edits/undo');
    assert.deepEqual(linksOf(await worldOf(app), 'employs'), ['BinghamFinancial>Bob']);

    // and one Undo takes the first Save back whole
    await app.api('POST', '/api/edits/undo');
    t = await worldOf(app);
    const back = t.properties.find((x) => x.PropertyId === 'worksAt');
    assert.deepEqual([back.Label, back.DomainClass, back.RangeClass, kindOf(t, 'employs'), t.axioms, linksOf(t, 'worksAt')], ['works at', null, null, null, [], ['Bob>BinghamFinancial']]);
    await noErrors(page);
  } finally { await page.close(); app.stop(); }
});

test('a new link between two, both ways; carrying on, a kind of, never together and a chain; what the world refuses is said with everything typed kept', { timeout: 900000 }, async () => {
  const port = 44971, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, ...OFFICE, { op: 'join', label: 'Leeds' }, { op: 'kind', label: 'is based in' }, { op: 'state', subject: 'BinghamFinancial', property: 'isBasedIn', object: 'Leeds' });
  const page = await openPage(GRAPH(port));
  try {
    await page.size(1200, 800);
    await page.until(`document.querySelector('#graph [data-link-from="Linda"]')`, 'the graph');
    await new Promise((r) => setTimeout(r, 400));
    // Bob's ring dropped on Linda: the menu has the kinds there are, and a new one
    const ring = await page.run(`(() => { const r = document.querySelector('[data-link-from="Bob"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.width / 2]; })()`);
    await page.drag(ring[0] - ring[2] * 0.7, ring[1] - ring[2] * 0.7, ...await page.run(centre('#graph [data-node="Linda"] .shape')), { steps: 12 });
    await page.until(`document.querySelector('#link-menu:not([hidden]) [data-link-kind]')`, 'the menu, with a new kind of fact');
    await page.run(`(() => { document.querySelector('#link-menu [data-link-kind]').click(); return 1; })()`);
    await page.until(OPEN, 'the editor');
    await page.run(COUNT);
    await page.type('is friend of');
    assert.match(await page.run(`${$('[data-ke-says]')}.textContent`), /Bob is friend of Linda$/, 'it says the fact the Save states');
    await press(page, '[data-ke="symmetric-on"]');
    await save(page);
    assert.equal(await page.run('window.__sent.length'), 1, 'the kind and the fact are one change');
    await onEveryEngine(port, (w, engine) => assert.deepEqual(linksOf(w, 'isFriendOf'), ['Bob>Linda', 'Linda>Bob'], engine));

    // the line's menu opens it too; carrying on, and a kind of a kind said in new words
    await change(app, { op: 'join', label: 'Ann' }, { op: 'kind', label: 'reports to' }, { op: 'state', subject: 'Bob', property: 'reportsTo', object: 'Linda' }, { op: 'state', subject: 'Linda', property: 'reportsTo', object: 'Ann' });
    await page.reload(); await page.run(COUNT);
    await page.until(`document.querySelector(${JSON.stringify(edge('Bob', 'reportsTo', 'Linda'))})`, 'the line');
    await page.run(`(() => { document.querySelector(${JSON.stringify(`${edge('Bob', 'reportsTo', 'Linda')} path.hit`)}).dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 300, clientY: 300 })); return 1; })()`);
    await page.until(`document.querySelector('#link-menu:not([hidden]) [data-link-edit-kind]')`, 'the menu of the line');
    await page.run(`(() => { document.querySelector('#link-menu [data-link-edit-kind]').click(); return 1; })()`);
    await page.until(OPEN, 'the editor');
    assert.equal(await like(page, 'transitive'), 'If Bob reports to Linda, and Linda reports to Ann, then Bob reports to Ann.');
    await press(page, '[data-ke="transitive-on"]');
    await press(page, '[data-ke="subproperty-on"]');
    await press(page, '[data-ke-save]');
    assert.match(await refused(page), /Is a kind of/, 'a switch that is on needs its kind of fact');
    await pickNew(page, 'subproperty', 'knows');
    await save(page);
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'reportsTo'), linksOf(w, 'knows')], [['Bob>Ann', 'Bob>Linda', 'Linda>Ann'], ['Bob>Ann', 'Bob>Linda', 'Linda>Ann']], engine));

    // a chain: a new kind that follows from two there are, from the bar
    await openNew(page);
    await page.type('commutes to');
    await press(page, '[data-ke="chain-on"]');
    await pick(page, 'chain-first', 'worksAt'); await pick(page, 'chain-second', 'isBasedIn');
    await shot(page, 'new-link-chain');
    await save(page);
    await onEveryEngine(port, (w, engine) => assert.deepEqual(linksOf(w, 'commutesTo'), ['Bob>Leeds'], engine));
    await openLine(page, 'Bob', 'commutesTo', 'Leeds');
    assert.deepEqual([await value(page, 'chain-first'), await value(page, 'chain-second')], ['worksAt', 'isBasedIn'], 'a line a rule concluded opens its kind too');

    // never together: with the pair said, a second fact contradicts. Both are chips once saved, and one is dropped with its x.
    await press(page, '[data-ke="disjoint-on"]'); await pick(page, 'disjoint', 'isBasedIn');
    await save(page);
    assert.deepEqual((await worldOf(app)).axioms.filter((a) => a.kind === 'disjoint').map((a) => [a.property, a.first]), [['commutesTo', 'isBasedIn']]);
    await openLine(page, 'BinghamFinancial', 'isBasedIn', 'Leeds');
    assert.equal(await page.run(`${$('[data-ke-switch="disjoint"] [data-ke-has="commutesTo"]')} !== null`), true, 'the pair is read from its other side');
    await press(page, '[data-ke-drop="disjoint"]');
    await press(page, '[data-ke="disjoint-on"]');
    await save(page);
    assert.deepEqual((await worldOf(app)).axioms.filter((a) => a.kind === 'disjoint'), []);

    // refused by the world: words another kind has
    const before = JSON.stringify((await worldOf(app)).properties);
    await openLine(page, 'Bob', 'worksAt', 'BinghamFinancial');
    await fill(page, '[data-ke="words"]', 'reports to');
    await pickNew(page, 'from', 'Employee');
    await press(page, '[data-ke="symmetric-on"]');
    await press(page, '[data-ke-save]');
    assert.match(await refused(page), /kind of fact "reports to" already/, 'in the world\'s own words');
    assert.deepEqual([await value(page, 'words'), await value(page, 'from-new'), await isOn(page, 'symmetric')], ['reports to', 'Employee', true], 'everything typed is kept');
    await shot(page, 'refused');
    // another line's words while this is unsaved: this one stays, and says so
    await page.run(`(() => { document.querySelector(${JSON.stringify(`${edge('Bob', 'reportsTo', 'Linda')} > text`)}).dispatchEvent(new MouseEvent('click', { bubbles: true })); return 1; })()`);
    assert.match(await refused(page), /Save or cancel/);
    assert.equal(await value(page, 'from-new'), 'Employee');
    await escape(page);
    await page.until(GONE, 'Escape closes it');
    assert.equal(JSON.stringify((await worldOf(app)).properties), before, 'and nothing was changed');
    await openLine(page, 'Bob', 'worksAt', 'BinghamFinancial');
    await fill(page, '[data-ke="words"]', 'sleeps at');
    await press(page, '[data-ke-cancel]');
    await page.until(GONE, 'Cancel closes it');
    assert.equal(JSON.stringify((await worldOf(app)).properties), before);

    // removed, with the facts stated with it, after it is asked
    await openLine(page, 'Bob', 'reportsTo', 'Linda');
    await press(page, '[data-ke-remove]');
    assert.match(await page.run(`${$('.ke-about')}.textContent`), /reports to.*: 2\./, 'how many facts go with it');
    await press(page, '[data-ke-remove-yes]');
    await page.until(GONE, 'the panel goes');
    const t = await worldOf(app);
    assert.deepEqual([kindOf(t, 'reports to'), linksOf(t, 'reportsTo'), t.axioms.filter((a) => a.kind === 'subproperty')], [null, [], []]);
    await noErrors(page, /favicon|already|400|422|500/);
  } finally { await page.close(); app.stop(); }
});

test('a value is made and is on the card; a worked-out value is made by a formula, refused in the platform\'s words when it cannot be computed, and changed', { timeout: 600000 }, async () => {
  const port = 44972, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, ...OFFICE);
  const page = await openPage(GRAPH(port));
  try {
    await page.size(1200, 800);
    await openNew(page, 'value');
    await fill(page, '[data-ke="words"]', 'salary');
    await pick(page, 'holds', 'number'); await pick(page, 'from', 'Accountant');
    await shot(page, 'value');
    await save(page);
    let p = kindOf(await worldOf(app), 'salary');
    assert.deepEqual([p.PropertyId, p.Datatype, p.DomainClass, p.PropertyKind], ['salary', 'xsd:decimal', 'Accountant', 'datatype']);
    const card = await openPage(`http://127.0.0.1:${port}${CARD}`);
    try {
      await showCard(card, 'Bob');
      await card.run(`(() => { const i = document.querySelector('#person-pop [data-value="salary"]'); i.value = '52000'; i.dispatchEvent(new Event('change', { bubbles: true })); return 1; })()`);
      await worldSays(app, (w) => Number(valueOf(w, 'Bob', 'salary')) === 52000, 'Bob\'s salary, said on his card');
    } finally { await card.close(); }
    await page.reload();

    // worked out: the names it can use are offered as they are typed
    await openNew(page, 'formula');
    await fill(page, '[data-ke="words"]', 'monthly pay');
    await pick(page, 'from', 'Accountant');
    await typeFormula(page, '{{sal');
    assert.deepEqual(await page.until(`(() => { const n = [...document.querySelectorAll('${K} .ke-names:not([hidden]) [data-ke-name]')].map((b) => b.dataset.keName); return n.length && n; })()`, 'the names'), ['salary']);
    await shot(page, 'formula-names');
    await page.run(`(() => { ${$('[data-ke="formula"]')}.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return 1; })()`);
    assert.equal(await value(page, 'formula'), '{{salary}}', 'Enter takes the name, and closes it');
    // a formula the platform cannot compute
    await typeFormula(page, '{{salry}} / 12');
    await press(page, '[data-ke-save]');
    assert.match(await refused(page), /salry/, 'why, in the platform\'s words');
    assert.equal(await page.run(`${$('.ke-body [data-ke-said]')}.hidden`), false, 'under the box');
    assert.deepEqual([await value(page, 'words'), await value(page, 'formula')], ['monthly pay', '{{salry}} / 12'], 'and what was typed is kept');
    await shot(page, 'formula-refused');
    await typeFormula(page, '{{salary}} / 12');
    await save(page);
    p = kindOf(await worldOf(app), 'monthly pay');
    assert.deepEqual([p.DomainClass, Math.round(Number(valueOf(await worldOf(app), 'Bob', p.PropertyId)))], ['Accountant', 4333]);

    // and changed: the gear of the graph has no line for a value, so a page opens it by its id, as a card does
    await page.reload();
    await page.until(`window.KindEditor && document.getElementById('kind-new')`, 'the page');
    await page.run(`(async () => { const view = await (await fetch('/api/world', { headers: { 'X-ERB-Backend': 'typescript' } })).json();
      const words = (k, v = {}) => { if (view.texts[k] == null) throw new Error(k); return view.texts[k].replace(/\\{(\\w+)\\}/g, (_, x) => v[x]); };
      const edit = async (ops) => { const r = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops }) }); if (!r.ok) throw new Error((await r.json()).error); };
      KindEditor.open({ view, words, edit, property: '${p.PropertyId}' }); return 1; })()`);
    assert.equal(await value(page, 'formula'), '={{salary}} / 12');
    await typeFormula(page, '=ROUND({{salary}} / 10, 0)');
    await save(page);
    await onEveryEngine(port, (w, engine) => assert.equal(Number(valueOf(w, 'Bob', p.PropertyId)), 5200, engine));
    await noErrors(page, /favicon|salry|400|422|500/);
  } finally { await page.close(); app.stop(); }
});

test('an accounting world: what is still owed on an invoice is its amount less the payments that are for it', { timeout: 600000 }, async () => {
  const port = 44973, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  const isA = (subject, objectNamed) => ({ op: 'state', subjectNamed: subject, property: 'isA', objectNamed });
  await change(app, ...['Acme', 'Invoice 1', 'Invoice 2', 'Payment 1', 'Payment 2'].map((label) => ({ op: 'join', label })),
    isA('Acme', 'Customer'), isA('Invoice 1', 'Invoice'), isA('Invoice 2', 'Invoice'), isA('Payment 1', 'Payment'), isA('Payment 2', 'Payment'),
    { op: 'kind', label: 'bills', from: 'Invoice', to: 'Customer' }, { op: 'kind', label: 'is for' }, { op: 'kind', label: 'amount', datatype: 'number' },
    ...['Invoice1', 'Invoice2'].map((subject) => ({ op: 'state', subject, property: 'bills', object: 'Acme' })), ...['Payment1', 'Payment2'].map((subject) => ({ op: 'state', subject, property: 'isFor', object: 'Invoice1' })),
    ...Object.entries({ Invoice1: 500, Invoice2: 80, Payment1: 120, Payment2: 200.5 }).map(([subject, v]) => ({ op: 'state', subject, property: 'amount', value: v })));
  const page = await openPage(GRAPH(port));
  try {
    await page.size(1200, 800);
    // "is for" read from the invoice: the other way round, which is what the sum runs over
    await openLine(page, 'Payment1', 'isFor', 'Invoice1');
    await pick(page, 'from', 'Payment'); await pick(page, 'to', 'Invoice');
    await press(page, '[data-ke="inverse-on"]'); await pickNew(page, 'inverse', 'is paid by');
    await save(page);
    await page.until(`document.querySelector(${JSON.stringify(edge('Invoice1', 'isPaidBy', 'Payment1'))})`, 'is paid by, drawn');
    await openNew(page, 'formula');
    await fill(page, '[data-ke="words"]', 'amount owed');
    await pick(page, 'from', 'Invoice');
    await typeFormula(page, '{{amount}} - ');
    await page.run(`(() => { ${$('[data-ke-put="SUM({{"]')}.click(); return 1; })()`);
    await page.type('paid');
    await page.until(`document.querySelectorAll('${K} .ke-names:not([hidden]) [data-ke-name]').length === 1`, 'the one link of that name');
    await press(page, '[data-ke-name="isPaidBy"]');
    assert.match(await value(page, 'formula'), /SUM\(\{\{isPaidBy\.$/, 'a link goes on with a value of its other end');
    await press(page, '[data-ke-name="amount"]');
    await page.type(')');
    assert.equal(await value(page, 'formula'), '{{amount}} - SUM({{isPaidBy.amount}})');
    await shot(page, 'amount-owed');
    await save(page);
    const owed = kindOf(await worldOf(app), 'amount owed').PropertyId;
    await onEveryEngine(port, (w, engine) => assert.deepEqual(['Invoice1', 'Invoice2', 'Payment1'].map((id) => { const v = valueOf(w, id, owed); return v === null ? null : Number(v); }), [179.5, 80, null], engine));
    await noErrors(page);
  } finally { await page.close(); app.stop(); }
});

test('beside a view the panel is drawn over the whole page; a kind of fact of the platform\'s is read there, not changed; a narrow window has it as a sheet', { timeout: 600000 }, async () => {
  const port = 44974, app = await startApp({ engine: 'typescript', port });
  const page = await openPage(`http://127.0.0.1:${port}/?stop=OntologyEditor`, { timeoutMs: 60000 });
  try {
    await page.size(1200, 800);
    const inGraph = (expression) => `(() => { const d = document.getElementById('stop-world')?.contentDocument; return d && (${expression}); })()`;
    const words = await page.until(inGraph(`(() => { const g = d.querySelector('#graph .edge[data-says="isFriendOf"]'); if (!g) return null; const r = g.querySelector('text').getBoundingClientRect(), f = document.getElementById('stop-world').getBoundingClientRect(); return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`), 'a friend of somebody, in the graph beside the view');
    await new Promise((r) => setTimeout(r, 500));
    await page.click(...words);
    await page.until(OPEN, 'the editor, in the page around the graph');
    assert.match(await page.run(`${$('.ke-fixed')}.textContent`), /is friend of.*not changed/);
    assert.deepEqual(await page.run(`[!!${$('[data-ke-save]')}, !!${$('[data-ke-remove]')}, [...document.querySelectorAll('${K} :is(input, select)')].every((i) => i.disabled), ${$('[data-ke="symmetric-on"]')}.checked]`), [false, false, true, true]);
    const room = await page.run(`(() => { const r = document.querySelector('${K}').getBoundingClientRect(); return [r.width, r.top, r.bottom]; })()`);
    assert.ok(room[0] === 380 && room[1] >= 0 && room[2] <= 800, JSON.stringify(room));
    if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'beside-a-view.png'), { width: 1200, height: 800 });
    // Escape, with the caret in the graph's own frame
    await page.run(inGraph(`(d.body.dispatchEvent(new d.defaultView.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })), 1)`));
    await page.until(GONE, 'Escape in the frame closes it');

    await page.goto(GRAPH(port));
    await page.size(380, 760);
    await openNew(page);
    const m = await page.run(`(() => { const d = document.querySelector('${K}'), r = d.getBoundingClientRect(), s = ${$('[data-ke-save]')}.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, over: d.scrollWidth - d.clientWidth, save: s.bottom }; })()`);
    assert.ok(m.l === 0 && m.r === 380 && m.t > 0 && m.b <= 760 && m.over <= 0 && m.save <= 760, `a sheet with Save in sight: ${JSON.stringify(m)}`);
    await escape(page);
    await noErrors(page);
  } finally { await page.close(); app.stop(); }
});
