// From filming the School view in a world built by hand (2027-01-01): "Ada is spouse of Ben", stated on his house, left Ada by the lot. The view draws her in it by "lives at their
// spouse's home", which the world works out from the spouse and the home; the world did not have that kind of fact until somebody took it in by name.
// A kind of fact taken in for a view comes with the further ways it gives its widget to draw what it draws: each kind a chain works out beginning with that fact, when it is a
// narrower kind of one the same widget draws ("lives at"). It is read from the catalog and the definitions (terms.mjs `definitionOf`), for a spouse and for a child alike. What the world has and keeps out stays out, and a fact is never
// refused because what is drawn from it cannot come.
// Run: node --test testing/app/street-spouse-brings-the-home.test.mjs        (ports 45085-45088)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage, openListFor } from './browser.mjs';
import { worldOf, worldSays, change, hubOf, holds, are, isIn, linksOf, onEveryEngine } from './world.mjs';

const bare = (port, options = {}) => startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') }, ...options });
const COUNT = `(() => { const real = window.fetch; window.__sent = []; window.fetch = (url, o) => { if (String(url).endsWith('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return real(url, o); }; return 1; })()`;
const centre = (page, sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const message = `document.getElementById('message').textContent`;
const termsOfStreet = async (app) => (await app.api('GET', '/api/world/terms?view=Street')).views.find((v) => v.id === 'Street').terms;
const brings = async (app, id) => (await termsOfStreet(app)).find((t) => t.id === id).brings.map((b) => b.id);
async function dropFromList(page, who, onto) {
  const item = `[data-unknown="${who}"]`;
  await page.until(`document.querySelector('${item}') && document.querySelector('${onto}')`, `${who} in the list, and ${onto}`);
  await pause(500);
  await openListFor(page, item);
  await page.drag(...await centre(page, item), ...await centre(page, onto));
}

test('a spouse stated on a house lives in it, in a world that had no word for that, on each engine; the next one is one change', { timeout: 300000 }, async () => {
  const app = await bare(45085, { engine: undefined });
  try {
    await change(app, { op: 'view', id: 'Street', on: true }, ...['Ben', 'Ada', 'Cora', 'Dev'].map((label) => ({ op: 'join', label, portrait: label })));
    const page = await openPage('http://127.0.0.1:45085/street/?backend=typescript', { timeoutMs: 60000 });
    const marry = async (who, house) => {
      await dropFromList(page, who, house);
      await page.until(`document.querySelectorAll('#link-menu:not([hidden]) [data-choice]').length === 2`, 'what is true there');
      await page.run(`(() => { window.__sent.length = 0; document.querySelectorAll('#link-menu [data-choice]')[1].click(); return 1; })()`);
    };
    try {
      await page.size(1400, 900);
      await page.until(`document.querySelector('.lot')`, 'the street');
      await page.run(COUNT);
      await dropFromList(page, 'Ben', '.lot');
      await page.until(`document.querySelector('.house text.address') || ${message}`, 'Ben\'s home');
      assert.ok(!(await worldOf(app)).properties.some((p) => p.PropertyId === 'isSpouseOf' || p.PropertyId === 'spouseHome'), 'a home alone says nothing of spouses');

      await marry('Ada', '.house .address');
      await worldSays(app, (w) => holds(w, 'Ada', 'isSpouseOf', 'Ben'), 'Ada is spouse of Ben', 20000);
      await page.until(`window.street.plan().households[0].members.includes('Ben') && !document.querySelector('[data-unknown="Ada"]') || ${message}`, 'the street has the answer');
      assert.equal(await page.run(message), '');
      assert.deepEqual(await page.run(`({ home: window.street.plan().households[0].members.slice().sort(), lot: window.street.plan().nowhere })`), { home: ['Ada', 'Ben'], lot: [] }, 'Ada is at home with Ben');
      const sent = await page.run('window.__sent');
      assert.deepEqual(sent.map((ops) => ops.map((o) => o.op)), [['bring'], ['state']], 'the terms, then the fact');
      assert.deepEqual(sent[0][0].terms, ['isSpouseOf'], 'the page asks for the kind of fact it states, and for nothing else by name');
      const t = await worldOf(app), home = are(t, 'House')[0];
      assert.deepEqual(t.definitions.filter((d) => d.ClassDefinitionId === 'HasNoHomeStated').map((d) => t.world[d.SwitchField]), [false], 'the class it is worked out with is not put on show, as in the worlds that come with it');
      await onEveryEngine(45085, (w, engine) => assert.deepEqual(linksOf(w, 'livesAt'), [`Ada>${home}`, `Ben>${home}`], `${engine}: they live there`));

      // The next spouse needs nothing more.
      await dropFromList(page, 'Cora', '.lot');
      await page.until(`document.querySelectorAll('.house').length === 2`, 'a second home');
      await marry('Dev', '.house[data-house="1"] .address');
      await page.until(`window.street.plan().households[1].members.length === 2`, 'Dev at Cora\'s');
      assert.deepEqual(await page.run('window.__sent.map((ops) => ops.map((o) => o.op))'), [['state']]);
      assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('a spouse the world has already, and not where they live, is brought level by the next one stated; a child is the same', { timeout: 300000 }, async () => {
  const app = await bare(45086);
  try {
    await change(app, { op: 'view', id: 'Street', on: true }, ...['Ben', 'Ada', 'Dev'].map((label) => ({ op: 'join', label })), { op: 'join', label: 'Rose Cottage' });
    // (as a world of before this date has them: the kinds of fact made by hand, with the Town's own names)
    await change(app, { op: 'kind', label: 'is spouse of', symmetric: true }, { op: 'kind', label: 'is parent of' });
    await change(app, { op: 'bring', terms: ['hasHome'] });
    const cottage = (await worldOf(app)).individuals.find((i) => i.label === 'Rose Cottage').id;
    await change(app, ...['Ben', 'Ada', 'Dev'].map((subject) => ({ op: 'state', subject, property: 'isA', objectNamed: 'Person' })), { op: 'state', subject: 'Ben', property: 'hasHome', object: cottage });
    assert.ok((await brings(app, 'isSpouseOf')).includes('spouseHome') && (await brings(app, 'isParentOf')).includes('parentHome'), 'the list says what comes with each');
    const page = await openPage('http://127.0.0.1:45086/street/?backend=typescript', { timeoutMs: 60000 });
    try {
      await page.until(`window.worldStreet && window.street?.plan()?.households.length === 1`, 'the street');
      for (const [s, p, o] of [['Ada', 'isSpouseOf', 'Ben'], ['Ben', 'isParentOf', 'Dev']]) {
        await page.run(`window.worldStreet.link('${s}', '${p}', '${o}')`);
        assert.equal(await page.run(message), '', `${s} ${p} ${o}`);
      }
      await page.until(`window.street.plan().households[0].members.length === 3`, 'all three at the cottage');
      assert.deepEqual(linksOf(await worldOf(app), 'livesAt'), ['Ada', 'Ben', 'Dev'].map((x) => `${x}>${cottage}`));
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('what a world keeps out stays out, and a fact is stated where what is drawn from it cannot come', { timeout: 300000 }, async () => {
  // The tests' own world has every one of these kinds: where somebody lives is switched off in it, and a spouse stated on the street leaves it so.
  const town = await startApp({ engine: 'typescript', port: 45087 });
  try {
    for (const id of ['isSpouseOf', 'isParentOf', 'hasHome']) assert.deepEqual(await brings(town, id), [], `${id} brings nothing into a world that has it all`);
    await change(town, { op: 'property', property: 'spouseHome', on: false });
    assert.deepEqual(await brings(town, 'isSpouseOf'), []);
    const page = await openPage('http://127.0.0.1:45087/street/?backend=typescript', { timeoutMs: 60000 });
    try {
      await page.until(`window.worldStreet && window.street?.plan()`, 'the street');
      await page.run(COUNT);
      await page.run(`window.worldStreet.link('Otto', 'isSpouseOf', 'Clara')`);
      assert.deepEqual(await page.run('window.__sent.map((ops) => ops.map((o) => o.op))'), [['state']]);
      assert.equal(isIn(await worldOf(town), 'spouseHome'), false, 'kept out');
    } finally { await page.close(); }
  } finally { town.stop(); }

  // A thing called House: the class of that name cannot come, and the two are married all the same.
  const app = await bare(45088);
  try {
    await change(app, { op: 'view', id: 'Street', on: true }, ...['Ben', 'Ada'].map((label) => ({ op: 'join', label })), { op: 'join', label: 'House', portrait: 'House' });
    await change(app, { op: 'bring', terms: ['isSpouseOf'] });
    await change(app, { op: 'state', subject: 'Ada', property: 'isSpouseOf', object: 'Ben' });
    const t = await worldOf(app);
    assert.ok(holds(t, 'Ben', 'isSpouseOf', 'Ada'));
    assert.ok(!t.properties.some((p) => p.PropertyId === 'spouseHome') && t.individuals.some((i) => i.id === 'House'), 'the thing is as it was');
  } finally { app.stop(); }
});
