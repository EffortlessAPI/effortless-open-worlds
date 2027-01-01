// Owner, 2027-01-01: "So right out of the gate we have a tripple and an OWL Class. There should be a pencil on the class in the graph just like the other tripples where we can edit/change
// it", "We sholud be able to explore ALL of the elements of the open world ... We need to be able to change it coherently." Until this date a class was a circle nobody could open.
// The class editor (app/public/class-editor.js) is a panel: its name, its picture, what it is a kind of, what it is never together with, who is one, and what works it out. One Save is one
// change, so one Undo. What the world refuses is said in the panel in the world's words, with everything typed kept.
// Run: node --test testing/app/class-editor.test.mjs        (ports 44980-44982; SHOTS_DIR=<folder> keeps pictures of the panel)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, are, everybody, hubOf, worldSays, onEveryEngine, showCard } from './world.mjs';

const GRAPH = (port) => `http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`;
const E = '#class-editor';
const $ = (sel) => `document.querySelector(${JSON.stringify(`${E} ${sel}`)})`;
const OPEN = `!!document.querySelector('${E}')`, GONE = `!document.querySelector('${E}')`;
const NODE = (id) => `#graph [data-node=${JSON.stringify(`class:${id}`)}]`;
const cls = (t, id) => t.classes.find((c) => c.id === id);
const middle = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const shot = (page, name, size) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), size) : null);
const fill = async (page, name, text) => { await page.run(`(() => { const i = ${$(`[data-ce="${name}"]`)}; i.focus(); i.select(); return 1; })()`); await page.type(text); };
const press = (page, sel) => page.run(`(() => { ${$(sel)}.click(); return 1; })()`);
const pick = (page, name, value) => page.run(`(() => { const s = ${$(`[data-ce="${name}"]`)}; s.value = ${JSON.stringify(value)}; if (s.value !== ${JSON.stringify(value)}) throw new Error('no such choice'); s.dispatchEvent(new Event('change', { bubbles: true })); return 1; })()`);
const key = (page, k) => page.run(`(() => { document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(k)}, bubbles: true, cancelable: true })); return 1; })()`);
const chips = (page, what) => page.run(`[...document.querySelectorAll('${E} [data-ce-${what}]')].map((c) => c.getAttribute('data-ce-${what}')).sort()`);
const COUNT = `(() => { if (window.__sent) { window.__sent = []; return 1; } const real = window.fetch; window.__sent = []; window.fetch = (url, o) => { if (String(url).endsWith('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return real(url, o); }; return 1; })()`;
const sent = (page) => page.run('window.__sent.length');
// A class's circle pointed at, and its pencil pressed.
const openIt = async (page, id) => {
  await page.until(`document.querySelector(${JSON.stringify(NODE(id))})`, `the circle of ${id}`);
  await page.hover(...await page.run(middle(`${NODE(id)} .shape`)));
  await page.until(`Number(getComputedStyle(document.querySelector(${JSON.stringify(`${NODE(id)} .pencil`)})).opacity) > 0.9`, `the pencil of ${id}, while it is pointed at`);
  await page.click(...await page.run(middle(`${NODE(id)} .pencil`)));
  await page.until(OPEN, 'the class editor');
};
// (with the mouse, as a person does: the pointer leaves the pencil for the panel)
const save = async (page) => { await page.click(...await page.run(middle(`${E} [data-ce-save]`))); await page.until(GONE, 'the panel goes after a Save'); };

test('the pencil on the Accountant circle: its name, its picture, a new class it is a kind of, in one Save; a refusal is said in the panel', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44980, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'state', subjectNamed: 'Bob', property: 'isA', objectNamed: 'Accountant' });
  const page = await openPage(GRAPH(44980));
  try {
    await page.size(1200, 800);
    const { pictures } = await app.api('GET', '/api/pictures'), image = (id) => pictures.find((p) => p.id === id).image;
    await page.until(`document.querySelector(${JSON.stringify(NODE('Accountant'))})`, 'the Accountant circle');
    await page.run(COUNT);
    await page.hover(5, 5);
    await page.until(`Number(getComputedStyle(document.querySelector(${JSON.stringify(`${NODE('Accountant')} .pencil`)})).opacity) === 0`, 'no pencil while nothing is pointed at');
    await openIt(page, 'Accountant');
    assert.equal(await page.run(`${$('[data-ce="name"]')}.value`), 'Accountant');
    assert.deepEqual(await chips(page, 'member'), ['Bob']);

    // Escape changes nothing, and so does Cancel.
    await fill(page, 'name', 'Nobody');
    await key(page, 'Escape');
    await page.until(GONE, 'Escape');
    // A double-click on the circle opens it too.
    const at = await page.run(middle(`${NODE('Accountant')} .shape`));
    await page.hover(5, 5);
    await page.run(`(() => { const svg = document.getElementById('graph'), o = { clientX: ${at[0]}, clientY: ${at[1]}, bubbles: true }; document.elementFromPoint(${at[0]}, ${at[1]}).dispatchEvent(new MouseEvent('dblclick', o)); return 1; })()`);
    await page.until(OPEN, 'a double-click opens it');
    await press(page, '[data-ce-cancel]');
    await page.until(GONE, 'Cancel');
    assert.deepEqual([await sent(page), (await worldOf(app)).classes.map((c) => c.label)], [0, ['Accountant']], 'nothing was sent');

    // A name that is somebody's: the world refuses it, in its own words, and what was typed stays.
    await openIt(page, 'Accountant');
    await fill(page, 'name', 'Bob');
    await press(page, '[data-ce-save]');
    await page.until(`/Bob is taken/.test(${$('.ce-said')}.textContent)`, 'the refusal, in the panel');
    assert.equal(await page.run(`${$('[data-ce="name"]')}.value`), 'Bob', 'what was typed is kept');
    assert.equal(cls(await worldOf(app), 'Accountant').label, 'Accountant');

    // Name, picture and a new class it is a kind of: one change.
    await page.run(COUNT);
    await fill(page, 'name', 'Book keeper');
    await pick(page, 'under', '+new');
    await fill(page, 'under-new', 'Person');
    await press(page, '[data-ce-picture]');
    await page.until($('[data-picture-pick="Banker"]'), 'the library');
    await shot(page, 'class-editor-pictures-1200', { width: 1200, height: 800 });
    await press(page, '[data-picture-pick="Banker"]');
    assert.equal(await page.run(`${$('[data-ce-picture] img')}.getAttribute('src')`), image('Banker'));
    await press(page, '[data-ce-picture]');
    await shot(page, 'class-editor-1200', { width: 1200, height: 800 });
    await shot(page, 'class-editor-380', { width: 380, height: 800 });
    await page.size(1200, 800);
    await save(page);
    let t = await worldOf(app);
    assert.deepEqual([cls(t, 'Accountant').label, cls(t, 'Accountant').subClassOf, cls(t, 'Accountant').image, are(t, 'Person'), await sent(page)], ['Book keeper', 'Person', image('Banker'), ['Bob'], 1]);
    await page.until(`document.querySelector(${JSON.stringify(`${NODE('Accountant')} image`)})?.getAttribute('href') === ${JSON.stringify(image('Banker'))}`, 'the circle wears the picture');
    assert.match(await page.run(`document.querySelector(${JSON.stringify(NODE('Accountant'))}).textContent`), /Book keeper/, 'and the new name');
    await shot(page, 'class-with-a-picture', { width: 1200, height: 800 });
    // One Undo takes the whole Save back.
    await app.api('POST', '/api/edits/undo');
    t = await worldOf(app);
    assert.deepEqual(t.classes.map((c) => [c.id, c.label, c.subClassOf, c.image]), [['Accountant', 'Accountant', null, null]]);
  } finally { await page.close(); app.stop(); }
});

test('never also, members put in and taken out, a class worked out from a kind of fact, and a class removed', { timeout: 900000 }, async () => {
  const port = 44981, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, { op: 'class', label: 'Building' }, { op: 'class', label: 'Accountant' }, { op: 'kind', label: 'works at' }, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'join', label: 'Bank' });
  await change(app, { op: 'state', subject: 'Bob', property: 'isA', object: 'Accountant' }, { op: 'state', subject: 'Bank', property: 'isA', object: 'Building' }, { op: 'state', subject: 'Linda', property: 'works at', object: 'Bank' });
  const page = await openPage(GRAPH(port));
  try {
    await page.size(1200, 800);
    await openIt(page, 'Accountant');
    await page.run(COUNT);
    await pick(page, 'never', 'Building');
    assert.deepEqual(await chips(page, 'never'), ['Building'], 'picked, it is a chip');
    await save(page);
    let t = await worldOf(app);
    assert.deepEqual([cls(t, 'Accountant').disjointWith, t.totals.IsConsistent], [['Building'], true]);
    await change(app, { op: 'state', subject: 'Bob', property: 'isA', object: 'Building' });
    await onEveryEngine(port, (w, engine) => assert.deepEqual([w.totals.IsConsistent, w.checks.map((c) => c.subject)], [false, ['Bob']], engine));
    await page.until(`document.querySelector('#graph [data-node="Bob"].bad')`, 'the graph marks Bob');
    await change(app, { op: 'unstate', subject: 'Bob', property: 'isA', object: 'Building' });
    await page.until(`!document.querySelector('#graph [data-node="Bob"].bad')`, 'and no more');

    // From the other side: Building lists what says it of Building, and its x takes it back of the class that said it.
    await openIt(page, 'Building');
    assert.deepEqual(await chips(page, 'never'), ['Accountant']);
    await press(page, '[data-ce-never="Accountant"] button');
    await save(page);
    assert.deepEqual(cls(await worldOf(app), 'Accountant').disjointWith, []);

    // Members: Bob out, Linda in, and somebody the world does not have yet. One change.
    await openIt(page, 'Accountant');
    await page.run(COUNT);
    await press(page, '[data-ce-member="Bob"] button');
    await fill(page, 'member', 'linda');
    await key(page, 'Enter');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('${E} [data-ce-member]')].map((c) => c.firstChild.textContent)`), ['Linda'], 'somebody there, whatever the case');
    await fill(page, 'member', 'Maria');                       // (left in the box: Save takes it)
    await save(page);
    t = await worldOf(app);
    assert.deepEqual([are(t, 'Accountant'), everybody(t), await sent(page)], [['Linda', 'Maria'], ['Bank', 'Bob', 'Linda', 'Maria'], 1]);
    await app.api('POST', '/api/edits/undo');
    assert.deepEqual(are(await worldOf(app), 'Accountant'), ['Bob'], 'one Undo');
    await page.until(`document.querySelector('#graph [data-edge="Bob|isA|Accountant"]')`, 'Bob again');

    // Worked out: whoever works at something. What was stated is taken back, and who is one is the world's answer.
    await openIt(page, 'Accountant');
    await page.run(COUNT);
    await press(page, '.ce-worked > summary');
    await press(page, '[data-ce="worked-on"]');
    await pick(page, 'has', 'worksAt');
    await shot(page, 'class-editor-worked-1200', { width: 1200, height: 800 });
    await page.size(1200, 800);
    await save(page);
    assert.equal(await sent(page), 1);
    await onEveryEngine(port, (w, engine) => assert.deepEqual([are(w, 'Accountant'), w.isA.some((m) => m.class === 'Accountant' && m.stated)], [['Linda'], false], engine));
    // It is read again from Linda's card, in words, and changed: at least two buildings, which nobody has.
    const open = async () => {
      await page.run(`(() => { const g = document.querySelector('#graph [data-edit-person="Linda"]'); g.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); return 1; })()`);
      await page.until(`document.querySelector('#person-pop[open] .person[data-id="Linda"] [data-edit-class="Accountant"]')`, 'the way in on the chip');
      await page.run(`(() => { document.querySelector('#person-pop .person[data-id="Linda"] [data-edit-class="Accountant"]').click(); return 1; })()`);
      await page.until(OPEN, 'the class editor');
    };
    await open();
    assert.match(await page.run(`${$('.ce-worked')}.textContent`), /Accountant ≡ works at something|Accountant ≡ ≥ 1 that works at it/);
    assert.deepEqual([await page.run(`${$('[data-ce="has"]')}.value`), await page.run(`!!${$('[data-ce="member"]')}`)], ['worksAt', false], 'nobody is added by hand to a class that is worked out');
    await pick(page, 'to', 'Building');
    await fill(page, 'least', '2');
    await save(page);
    assert.deepEqual(are(await worldOf(app), 'Accountant'), []);
    const d = (await worldOf(app)).definitions.find((x) => x.ClassDefinitionId === 'Accountant');
    assert.deepEqual([d.OnProperty, d.MinCount, d.OnClass, d.SomeValuesFrom ?? null], ['worksAt', 2, 'Building', null]);

    // Removed: the confirm says how many members it has, and they stay in the world.
    await openIt(page, 'Building');
    await press(page, '[data-ce-remove]');
    assert.match(await page.run(`${$('.ce-about')}.textContent`), /Building.*: 1/);
    await press(page, '[data-ce-remove-no]');
    assert.ok(await page.run(OPEN));
    await press(page, '[data-ce-remove]');
    await press(page, '[data-ce-remove-yes]');
    await page.until(`/Accountant/.test(${$('.ce-said')}?.textContent ?? '')`, 'refused: Accountant is worked out from it');
    await change(app, { op: 'remove', table: 'ClassDefinitions', key: 'Accountant' });
    await press(page, '[data-ce-remove-yes]');
    await page.until(GONE, 'removed');
    t = await worldOf(app);
    assert.deepEqual([t.classes.map((c) => c.id), everybody(t)], [['Accountant'], ['Bank', 'Bob', 'Linda']]);
  } finally { await page.close(); app.stop(); }
});

test('one of the platform\'s own classes is read, not changed; and from a card in a frame of its own', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44982 });
  const page = await openPage(GRAPH(44982));
  try {
    await page.size(1200, 800);
    await openIt(page, 'School');
    assert.deepEqual(await page.run(`[!!${$('.ce-fixed')}, !!${$('[data-ce-save]')}, !!${$('[data-ce-remove]')}, [...document.querySelectorAll('${E} :is(input, select, [data-ce-picture])')].every((i) => i.disabled), document.querySelectorAll('${E} [data-ce-member] button').length]`), [true, false, false, true, 0]);
    await shot(page, 'class-editor-platform-1200', { width: 1200, height: 800 });
    await page.goto('http://127.0.0.1:44982/graph.html?frame=card&backend=typescript');
    await showCard(page, 'Donny');
    await page.run(`(() => { document.querySelector('#person-pop [data-edit-class]').click(); return 1; })()`);
    await page.until(`${OPEN} && document.querySelector('${E}').getBoundingClientRect().height > 100`, 'the panel is seen beside a card that is the whole frame');
    await page.click(...await page.run(middle(`${E} h2`)));
    assert.ok(await page.run(`document.getElementById('person-pop').open`), 'a press in the panel leaves the card open');
  } finally { await page.close(); app.stop(); }
});
