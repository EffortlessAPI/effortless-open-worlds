// Owner, 2027-01-01: "We shoud be able to see both the traditional tripples, and the owl details", "like the triples each can be edited (and the meta behind them)". A card has a Details fold:
// what the world holds of this one as subject, predicate and object, the concluded ones marked, each with the way to the editor of its class or its kind of fact; and under them what the OWL
// file says of it, which is the platform's text (GET /api/owl/ontology.ttl?of=), to read and to copy. Shut, it asks for nothing and the card is no taller. The pencils of a card's chips and
// lines lead to the same editors, and its picture opens the pictures.
// Run: node --test testing/app/thing-details.test.mjs        (ports 44983, 44986; SHOTS_DIR=<folder> keeps pictures)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const CARD = `#person-pop[open] .person[data-id="Bob"]`;
const $ = (sel) => `document.querySelector(${JSON.stringify(`${CARD} ${sel}`)})`;
const openCard = async (page) => {
  await page.until(`document.querySelector('#graph [data-edit-person="Bob"]')`, 'Bob in the graph');
  await page.run(`(() => { document.querySelector('#graph [data-edit-person="Bob"]').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); return 1; })()`);
  await page.until(`document.querySelector(${JSON.stringify(CARD)})`, 'the card of Bob');
};
const press = (page, sel) => page.run(`(() => { ${$(sel)}.click(); return 1; })()`);
const ASKED = `(() => { const real = window.fetch; window.__asked = []; window.fetch = (url, o) => { if (/ontology\\.ttl|\\/api\\/views/.test(String(url))) window.__asked.push(String(url)); return real(url, o); }; return 1; })()`;
const TRIPLES = `[...document.querySelectorAll(${JSON.stringify(`${CARD} .triples tr`)})].map((r) => [r.className, ...[...r.children].map((c) => c.textContent)])`;
const shot = (page, name, size) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), size) : null);
const world = async (app) => {
  await change(app, { op: 'class', label: 'Person' }, { op: 'class', label: 'Accountant', subClassOf: 'Person' }, { op: 'kind', label: 'works at', inverseLabel: 'employs' }, { op: 'kind', label: 'works with', symmetric: true }, { op: 'kind', label: 'salary', datatype: 'integer' },
    { op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'join', label: 'Bingham Financial' });
  await change(app, { op: 'state', subject: 'Bob', property: 'isA', object: 'Accountant' }, { op: 'state', subject: 'Bob', property: 'works at', objectNamed: 'Bingham Financial' }, { op: 'state', subject: 'Linda', property: 'works with', object: 'Bob' }, { op: 'state', subject: 'Bob', property: 'salary', value: '52000' });
};

test('the Details of a card: shut it asks for nothing; open, the triples of Bob and his Turtle, each way in to an editor, and Copy', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44983, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await world(app);
  const page = await openPage('http://127.0.0.1:44983/graph.html?frame=graph&backend=typescript');
  try {
    await page.size(1200, 800);
    await page.until(`document.getElementById('join-open')`, 'the graph');
    await page.run(ASKED);
    await openCard(page);
    await new Promise((r) => setTimeout(r, 600));
    assert.deepEqual([await page.run(`${$('.card-details')}.open`), await page.run('window.__asked'), await page.run(`!!${$('.triples')}`)], [false, [], false], 'shut: nothing is asked for and nothing is in it');
    // Shut, the card is as tall as it is without the fold.
    const tall = `document.querySelector(${JSON.stringify(CARD)}).getBoundingClientRect().height`;
    assert.equal(await page.run(`(() => { const d = ${$('.card-details')}, a = ${tall}; d.style.display = 'none'; const b = ${tall}; d.style.display = ''; return a - b; })()`), 0);
    await shot(page, 'card-details-shut', { width: 1200, height: 800 });

    await press(page, '.card-details > summary');
    await page.until(`/NamedIndividual/.test(${$('.turtle-of')}?.textContent ?? '')`, 'the Turtle of Bob');
    const rows = await page.run(TRIPLES);
    assert.deepEqual(rows, [['concluded', 'Bob', 'is a', 'Personconcluded'], ['stated', 'Bob', 'is an', 'Accountant'], ['stated', 'Bob', 'works at', 'Bingham Financial'], ['concluded', 'Bob', 'works with', 'Lindaconcluded'], ['stated', 'Bob', 'salary', '52000'], ['stated', 'Linda', 'works with', 'Bob']]);
    const turtle = await page.run(`${$('.turtle-of')}.textContent`);
    assert.match(turtle, /^world:Bob a owl:NamedIndividual, world:Accountant ;[^]*world:worksAt world:BinghamFinancial/);
    assert.ok(!turtle.includes('@prefix'), 'the lines of Bob, without the prefixes');
    assert.equal((await page.run('window.__asked')).filter((u) => /ontology\.ttl\?.*of=Bob/.test(u)).length, 1, 'asked for once');
    await shot(page, 'card-details-open', { width: 1200, height: 800 });
    if (process.env.SHOTS_DIR) {
      await page.hover(...await page.run(`(() => { const r = ${$('.facts li')}.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`));
      await new Promise((r) => setTimeout(r, 300));
      await shot(page, 'card-line-pencil', { width: 1200, height: 800 });
      await page.size(380, 800);
      await openCard(page);
      await shot(page, 'card-details-380', { width: 380, height: 800 });
      await page.size(1200, 800);
      await openCard(page);
    }

    // Copy: the lines with the prefixes they use, so what is pasted is a file.
    await page.run(`(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } }); return 1; })()`);
    await press(page, '[data-copy-turtle]');
    await page.until(`window.__copied && ${$('[data-copy-turtle]')}.textContent === 'Copied'`, 'it says so');
    const copied = await page.run('window.__copied');
    assert.ok(copied.startsWith('@prefix world:') && copied.includes(turtle), 'the prefixes, then the same lines');

    // A change of the world is in both, and the text is asked for again, once.
    await change(app, { op: 'unstate', subject: 'Bob', property: 'works at', object: 'BinghamFinancial' });
    await page.run(`(() => { window.postMessage({ type: 'erb-look', force: true }, location.origin); return 1; })()`);
    await page.until(`!/worksAt/.test(${$('.turtle-of')}.textContent) && !${TRIPLES}.some((r) => r[2] === 'works at')`, 'the fact taken back is in neither');

    // The ways in: a predicate to the editor of its kind of fact, an "is a" to the class's.
    await press(page, '.triples [data-edit-class="Accountant"]');
    await page.until(`document.querySelector('#class-editor [data-ce="name"]')?.value === 'Accountant'`, 'the class editor');
    await page.run(`(() => { document.querySelector('#class-editor [data-ce-cancel]').click(); return 1; })()`);
    assert.ok(await page.run(`document.getElementById('person-pop').open`), 'the card is still there');
    await press(page, '.triples [data-edit-kind="worksWith"]');
    await page.until(`document.querySelector('#kind-editor [data-ke="words"]')?.value === 'works with'`, 'the editor of the kind of fact');
    await page.run(`(() => { document.querySelector('#kind-editor [data-ke-cancel]').click(); return 1; })()`);
    await press(page, '.facts [data-edit-kind="salary"]');
    await page.until(`document.querySelector('#kind-editor [data-ke="words"]')?.value === 'salary'`, 'and from the end of its line');
    await page.run(`(() => { document.querySelector('#kind-editor [data-ke-cancel]').click(); return 1; })()`);
    await press(page, '[data-new-kind]');
    await page.until(`document.querySelector('#kind-editor [data-ke="words"]')?.value === ''`, '+ kind of fact: a new one');
    await page.run(`(() => { document.querySelector('#kind-editor [data-ke-cancel]').click(); return 1; })()`);
    // A pencil on a chip opens the class and states nothing: the chip's own press takes a stated class back.
    await press(page, '.classes [data-edit-class="Accountant"]');
    await page.until(`!!document.querySelector('#class-editor')`, 'the class editor, from the chip');
    // (the editor of a kind of fact opened beside it does not cover it)
    await press(page, '.facts [data-edit-kind="worksAt"], .facts [data-edit-kind="worksWith"]');
    await page.until(`(() => { const a = document.getElementById('class-editor')?.getBoundingClientRect(), b = document.getElementById('kind-editor')?.getBoundingClientRect(); return a && b && (a.right <= b.left || b.right <= a.left); })()`, 'the two editors side by side');
    await page.run(`(() => { document.querySelector('#kind-editor [data-ke-cancel]').click(); document.querySelector('#class-editor [data-ce-cancel]').click(); return 1; })()`);
    assert.ok((await app.api('GET', '/api/world')).isA.some((m) => m.individual === 'Bob' && m.class === 'Accountant' && m.stated));

    // The picture opens the pictures; a press on the name shows Bob in the graph.
    await press(page, '[data-open-picture]');
    await page.until(`${$('[data-chip$="|portrait"]')}.open && !!${$('[data-picture-pick]')}`, 'the pictures');
    assert.equal(await page.run(`!!document.querySelector('#graph [data-node="Bob"].sel')`), false);
    await press(page, 'input.name');
    await page.until(`document.querySelector('#graph [data-node="Bob"].sel')`, 'Bob is picked in the graph');
  } finally { await page.close(); app.stop(); }
});

test('"Edit in the OWL view" goes to the OWL view at this thing, in a world that shows that view, and is not there in one that does not', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44986, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await world(app);
  const { views } = await app.api('GET', '/api/views');
  if (views.some((v) => v.id === 'OwlAndShacl')) await change(app, { op: 'view', id: 'OwlAndShacl', on: false });
  await change(app, { op: 'view', id: 'Board', on: true });          // (Hello World shows the Graph alone)
  const page = await openPage('http://127.0.0.1:44986/?stop=Board');
  const inGraph = (js) => `(() => { const d = document.getElementById('stop-world').contentDocument, window = document.getElementById('stop-world').contentWindow; return ${js}; })()`;
  const LINK = `d.querySelector('#person-pop .card-details [data-owl-view]')`;
  try {
    await page.size(1500, 900);
    await page.until(inGraph(`!!d.querySelector('#graph [data-edit-person="Bob"]')`), 'the graph beside the Board');
    await page.run(inGraph(`(d.querySelector('#graph [data-edit-person="Bob"]').dispatchEvent(new window.PointerEvent('pointerdown', { bubbles: true, cancelable: true })), 1)`));
    await page.until(inGraph(`!!d.querySelector('#person-pop .card-details > summary')`), 'the card');
    await page.run(inGraph(`(d.querySelector('#person-pop .card-details > summary').click(), 1)`));
    await page.until(inGraph(`/NamedIndividual/.test(d.querySelector('#person-pop .turtle-of')?.textContent ?? '')`), 'the Turtle');
    await new Promise((r) => setTimeout(r, 500));
    assert.equal(await page.run(inGraph(`!!${LINK}`)), false, 'no OWL view, no link');
    await change(app, { op: 'view', id: 'OwlAndShacl', on: true });
    await page.run(`(() => { document.getElementById('stop-world').contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); return 1; })()`);      // (an open card waits for the next look)
    await page.until(inGraph(`!!${LINK}`), 'the link, once the world shows the view');
    await page.run(inGraph(`(${LINK}.click(), 1)`));
    await page.until(`new URLSearchParams(location.search).get('stop') === 'OwlAndShacl' && new URLSearchParams(location.search).get('thing') === 'Bob'`, 'the OWL view, on Bob');
    await page.until(`/^world:Bob a /.test(document.getElementById('stop-editor')?.contentDocument?.querySelector('.code-sheet .ln.found')?.textContent ?? '')`, 'his block is marked');
  } finally { await page.close(); app.stop(); }
});
