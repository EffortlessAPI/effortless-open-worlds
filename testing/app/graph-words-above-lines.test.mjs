// The words of a line of the graph, and the pencil at their end, are above every other line (2027-01-01, from filming the graph at 560 x 620). Each line was drawn
// whole, one after another (its path, its wide hit path, its words), so a later line's hit path, 16 px wide and not seen, lay over an earlier line's words:
// pointing at "is parent of" between Bob and Nina reached the long curve of "Bob is a Person", and the words' own pencil never showed.
// Now the lines are drawn first and the words of them all after (drawGraph in app/public/graph.js), two groups that say the same data-edge.
// Run: node --test testing/app/graph-words-above-lines.test.mjs        (port 45040)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const PORT = 45040, pause = (ms) => new Promise((r) => setTimeout(r, ms));
const join = (label) => ({ op: 'join', label }), state = (subject, property, object) => ({ op: 'state', subject, property, object });
const isA = (subject, objectNamed) => ({ op: 'state', subject, property: 'isA', objectNamed });
const WORLD = [join('Bob'), join('World'), { op: 'kind', label: 'says hello to' }, state('Bob', 'saysHelloTo', 'World'),
  join('Lancet Financial'), { op: 'kind', label: 'works at' }, state('Bob', 'worksAt', 'LancetFinancial'),
  { op: 'class', label: 'Person' }, { op: 'class', label: 'Accountant', subClassOf: 'Person' }, isA('Bob', 'Accountant'),
  join('Marco'), { op: 'kind', label: 'is friend of', symmetric: true }, state('Bob', 'isFriendOf', 'Marco'),
  join('Rita'), { op: 'kind', label: 'lives with' }, { op: 'kind', label: 'is married to', symmetric: true }, { op: 'axiom', kind: 'subproperty', property: 'isMarriedTo', first: 'livesWith', on: true }, state('Bob', 'isMarriedTo', 'Rita'),
  join('Nina'), { op: 'kind', label: 'is parent of' }, state('Bob', 'isParentOf', 'Nina')];

// Of one line, whatever groups it is drawn in: a part of it, the middle of that part, and the line an element belongs to.
const LINE = `window.__line = {
  part: (id, sel) => document.querySelector('#graph .edge[data-edge="' + CSS.escape(id) + '"] > ' + sel),
  middle: (el) => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; },
  at: (x, y) => { const el = document.elementFromPoint(x, y), g = el?.closest('[data-edge]'); return g ? g.getAttribute('data-edge') : 'no line: ' + (el?.closest('[data-node]')?.getAttribute('data-node') ?? el?.tagName); },
  on: (id) => { const p = window.__line.part(id, 'path.hit'), m = p.getScreenCTM(), n = p.getTotalLength();
    for (let i = 1; i < 40; i++) { const q = p.getPointAtLength(n * i / 40), x = m.a * q.x + m.e, y = m.d * q.y + m.f; if (document.elementFromPoint(x, y) === p) return [x, y]; } return null; },
}; 1`;
const L = (call) => `window.__line.${call}`, q = JSON.stringify;

for (const [width, height] of [[560, 620], [1200, 800]]) {
  test(`at ${width} x ${height} the words of every line, and their pencil, are reached where they are seen, and a line and its words answer as one`, { timeout: 300000 }, async () => {
    const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
    await change(app, ...WORLD);
    const page = await openPage(`http://127.0.0.1:${PORT}/graph.html?frame=graph&backend=typescript`);
    try {
      await page.size(width, height);
      await page.until(`document.querySelector('#graph [data-edge="Bob|isParentOf|Nina"]') && document.querySelector('#graph .scene-pencil')`, 'the graph and its pencils');
      await pause(700);
      await page.run(LINE);
      const lines = await page.run(`[...new Set([...document.querySelectorAll('#graph .edge[data-edge]')].map((g) => g.getAttribute('data-edge')))]`);
      for (const id of ['Bob|isParentOf|Nina', 'Bob|isA|Person', 'Bob|isA|Accountant', 'Marco|isFriendOf|Bob', 'Bob|livesWith|Rita']) assert.ok(lines.includes(id), `${id} is drawn: ${lines}`);
      const wrong = [];
      for (const id of lines) {
        await page.run(`(() => { ${L(`part(${q(id)}, 'text')`)}.scrollIntoView({ block: 'center' }); return 1; })()`);
        const words = await page.run(L(`middle(${L(`part(${q(id)}, 'text')`)})`));
        const under = await page.run(L(`at(${words})`));
        if (under !== id) wrong.push(`the words of ${id} reach ${under}`);
        if (id.includes('|isA|')) continue;                          // (is a is no kind of fact to change: no pencil)
        await page.hover(...words);
        await pause(250);
        const pen = await page.run(L(`middle(${L(`part(${q(id)}, '.scene-pencil')`)})`));
        const there = await page.run(`[${L(`at(${pen})`)}, getComputedStyle(${L(`part(${q(id)}, '.scene-pencil')`)}).opacity]`);
        if (there[0] !== id) wrong.push(`the pencil of ${id} reaches ${there[0]}`);
        if (there[1] !== '1') wrong.push(`the pencil of ${id} does not show when its words are pointed at`);
      }
      assert.deepEqual(wrong, []);

      // The line pointed at, away from its words: its words are marked and its pencil shows; off it, they are not.
      const nina = 'Bob|isParentOf|Nina', seen = `[getComputedStyle(${L(`part(${q(nina)}, '.scene-pencil')`)}).opacity, getComputedStyle(${L(`part(${q(nina)}, 'text')`)}).textDecorationLine]`;
      await page.run(`(() => { ${L(`part(${q(nina)}, 'text')`)}.scrollIntoView({ block: 'center' }); return 1; })()`);
      const on = await page.run(L(`on(${q(nina)})`));
      assert.ok(on, 'the line itself can be pointed at');
      await page.hover(...on);
      await pause(250);
      assert.deepEqual(await page.run(seen), ['1', 'underline'], 'the line pointed at: its words and its pencil answer');
      await page.hover(...await page.run(L(`middle(document.querySelector('#graph [data-node="Rita"] .shape'))`)));
      await pause(250);
      assert.deepEqual(await page.run(seen), ['0', 'none'], 'off it, they do not');

      // A press on the line opens its menu; a press on its words the editor of what they say.
      await page.click(...on);
      await page.until(`document.querySelector('#link-menu:not([hidden]) [data-link-edit-kind]')`, 'the menu of the line');
      await page.run(`(() => { document.querySelector('#link-menu [data-link-cancel]').click(); return 1; })()`);
      await page.click(...await page.run(L(`middle(${L(`part(${q(nina)}, 'text')`)})`)));
      await page.until(`document.querySelector('#kind-editor [data-ke="words"]')?.value === 'is parent of'`, 'the editor of "is parent of"');
      assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
    } finally { await page.close(); app.stop(); }
  });
}
