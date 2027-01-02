// Owner, 2027-01-01: "When we click on bob - with the owl editor open, it can zoom right to bob. If we click on an isA link - it should be able to highlight that class in the same way. The
// editor I was picturing was just that blob of text that it can highlight, and then changes made there would be written back into the OWL file directly when they click save." Somebody picked
// in the graph was brought into view in the OWL text; a class and a line were not. Each is now, picked or pointed at: a class's circle and an "is a" line the class, any other line the kind
// of fact it says; and the whole block is marked, not its first line alone. The text stays the one that is typed in and applied (owl-edit-moves-the-tart.test.mjs, stops-page.test.mjs).
// Run: node --test testing/app/owl-view-reveals-classes.test.mjs        (port 44984; SHOTS_DIR=<folder> keeps a picture)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, hubOf, are } from './world.mjs';

const FOUND = `[...document.getElementById('stop-editor').contentDocument.querySelectorAll('#tab-owl .code-sheet .ln.found')].map((l) => l.textContent)`;
const graph = (js) => `(() => { const f = document.getElementById('stop-world'), d = f.contentDocument; return ${js}; })()`;
// A point of the graph, in the page: the middle of an element of the frame, or of a line the middle of its path (its words are the editor's of its kind of fact).
const spot = (sel) => graph(`(() => { const o = f.getBoundingClientRect(), el = d.querySelector(${JSON.stringify(sel)}); if (!el) return null;
  if (el.matches('path')) { const p = el.getPointAtLength(el.getTotalLength() * 0.22), m = el.getScreenCTM(); return [o.x + p.x * m.a + m.e, o.y + p.y * m.d + m.f]; }
  const r = el.getBoundingClientRect(); return [o.x + r.x + r.width / 2, o.y + r.y + r.height / 2]; })()`);

test('a class, an "is a" line and a line of another kind, picked or pointed at, are brought into view in the OWL text, whole', { timeout: 600000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44984, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  // (enough of a world for the text to be longer than its box)
  await change(app, { op: 'class', label: 'Person' }, { op: 'class', label: 'Town Bank' }, { op: 'class', label: 'Accountant', subClassOf: 'Person' }, ...['Ada', 'Ben', 'Cy', 'Di', 'Ed', 'Flo', 'Gus', 'Hal'].map((label) => ({ op: 'class', label: `Kind ${label}` })),
    { op: 'kind', label: 'works at', from: 'Accountant', to: 'Town Bank' }, { op: 'kind', label: 'visits' }, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'join', label: 'Bingham' });
  await change(app, { op: 'state', subject: 'Bob', property: 'isA', object: 'Accountant' }, { op: 'state', subject: 'Bob', property: 'works at', object: 'Bingham' }, { op: 'state', subject: 'Linda', property: 'visits', object: 'Bingham' });
  const { views } = await app.api('GET', '/api/views');
  if (!views.some((v) => v.id === 'OwlAndShacl')) await change(app, { op: 'view', id: 'OwlAndShacl', on: true });
  const page = await openPage('http://127.0.0.1:44984/?stop=OwlAndShacl');
  const shows = async (first, block, what) => {
    try { await page.until(`(() => { const l = ${FOUND}; return l.length && ${first}.test(l[0]); })()`, what); } catch (e) { throw new Error(`${e.message}\nmarked: ${JSON.stringify(await page.run(FOUND))}`); }
    const lines = await page.run(FOUND);
    assert.match(lines.join('\n'), block, `${what}: the whole block`);
    assert.ok(lines.slice(1).every((l) => /^\s+\S/.test(l)), `${what}: one block, and nothing of the next (${JSON.stringify(lines)})`);
    assert.equal(await page.run(`(() => { const d = document.getElementById('stop-editor').contentDocument, t = d.getElementById('owl-text'), l = d.querySelector('#tab-owl .ln.found'); return l.offsetTop >= t.scrollTop && l.offsetTop < t.scrollTop + t.clientHeight; })()`), true, `${what}: it is in view`);
  };
  const away = async () => { await page.hover(...await page.run(spot('#stated-title'))); };
  const click = async (sel) => { const at = await page.run(spot(sel)); assert.ok(at, `${sel} is in the graph`); await page.click(...at); };
  try {
    await page.size(1500, 900);
    await page.until(graph(`!!d.querySelector('#graph [data-node="class:Accountant"]')`), 'the graph beside');
    await page.until(`document.getElementById('stop-editor').contentDocument.getElementById('owl-text').value.includes('world:Accountant')`, 'the Turtle');

    await click('#graph [data-node="class:Accountant"] .shape');
    await shows('/^world:Accountant a owl:Class/', /subClassOf world:Person/, 'the class whose circle is picked');
    await away();
    await shows('/^world:Accountant a owl:Class/', /./, 'still, once the pointer has gone');
    if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'owl-view-class.png'), { width: 1500, height: 900 });
    await click('#graph [data-node="class:TownBank"] .shape');
    await shows('/^world:TownBank a owl:Class/', /"Town Bank"/, 'a class of two words');

    // A line: the kind of fact it says, or the class of an "is a".
    await click('#graph [data-edge="Bob|worksAt|Bingham"] .hit');
    await shows('/^world:worksAt a owl:ObjectProperty/', /rdfs:range world:TownBank/, 'the kind of fact of the line picked');
    await page.run(graph(`(d.querySelector('#link-menu [data-link-cancel]')?.click(), 1)`));
    await away();
    await shows('/^world:worksAt a owl:ObjectProperty/', /./, 'still, once the pointer has gone');
    await click('#graph [data-edge="Bob|isA|Accountant"] .hit');
    await shows('/^world:Accountant a owl:Class/', /./, 'the class of the "is a" line picked');

    // Pointed at: for as long as the pointer is there, then what is picked again.
    await page.hover(...await page.run(spot('#graph [data-edge="Linda|visits|Bingham"] .hit')));
    await shows('/^world:visits a owl:ObjectProperty/', /./, 'the line pointed at');
    await page.hover(...await page.run(spot('#graph [data-node="class:TownBank"] .shape')));
    await shows('/^world:TownBank a owl:Class/', /./, 'the class pointed at');
    await away();
    await shows('/^world:Accountant a owl:Class/', /./, 'what is picked, again');
    // Somebody, as it was; and with nothing picked nothing is marked.
    await click('#graph [data-node="Bob"] .shape');
    await shows('/^world:Bob a owl:NamedIndividual/', /world:worksAt world:Bingham/, 'somebody picked');
    await click('#graph [data-node="Bob"] .shape');
    await away();
    await page.until(`${FOUND}.length === 0`, 'let go, and no mark');

    // While a text is typed and not applied the pointer moves nothing under the writer; applied, it changes the world.
    await page.run(`(() => { const t = document.getElementById('stop-editor').contentDocument.getElementById('owl-text'); t.value = t.value.replace('world:Linda a owl:NamedIndividual', 'world:Linda a owl:NamedIndividual, world:Accountant'); t.dispatchEvent(new Event('input', { bubbles: true })); t.scrollTop = 0; return 1; })()`);
    await page.hover(...await page.run(spot('#graph [data-node="class:TownBank"] .shape')));
    await new Promise((r) => setTimeout(r, 500));
    assert.deepEqual([await page.run(FOUND), await page.run(`document.getElementById('stop-editor').contentDocument.getElementById('owl-text').scrollTop`)], [[], 0]);
    await page.run(`(() => { document.getElementById('stop-editor').contentDocument.getElementById('apply').click(); return 1; })()`);
    await page.until(graph(`!!d.querySelector('#graph [data-edge="Linda|isA|Accountant"]')`), 'the change typed in the text, in the graph');
    assert.deepEqual(are(await worldOf(app), 'Accountant'), ['Bob', 'Linda']);

    // An address that names a thing opens the text on it (a card's "Edit in the OWL view").
    await page.goto('http://127.0.0.1:44984/?stop=OwlAndShacl&thing=Linda');
    await shows('/^world:Linda a owl:NamedIndividual/', /./, 'the thing the address names');
  } finally { await page.close(); app.stop(); }
});
