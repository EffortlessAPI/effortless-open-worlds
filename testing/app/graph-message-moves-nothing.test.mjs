// From filming the graph (2027-01-01): "Cora has joined the world" stood in a bar above the graph, and when it went, about ten seconds later, the whole graph jumped
// up under the pointer: a pointer resting on one line was on another. The bar lies over the picture now, in the graph alone and in the graph beside a view, clear of
// the graph's own buttons, and the pointer goes through it.
// Run: node --test testing/app/graph-message-moves-nothing.test.mjs        (port 45070; SHOTS_DIR=<folder> keeps a picture of each)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const PORT = 45070, pause = (ms) => new Promise((r) => setTimeout(r, ms));
// A message that is no error is taken away by a timer of 12 s (admin-shared.js say). The browser's own timer is shortened here, for that one wait, in every document.
const SOONER = `(() => { const real = window.setTimeout.bind(window); window.setTimeout = (fn, ms, ...rest) => real(fn, ms === 12000 ? 2500 : ms, ...rest); })()`;
const LINE = 'Ben|knows|Ada';
// Where things are, in the window of the graph's own page: somebody, the middle of a line and its words, the picture, and what is at the line's middle.
const where = (G) => `(() => { const d = ${G}, box = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); };
  const p = d.querySelector('#graph .edge[data-edge="${LINE}"] > path.hit'), m = p.getScreenCTM(), q = p.getPointAtLength(p.getTotalLength() * 0.3), at = [m.a * q.x + m.e, m.d * q.y + m.f];
  return { ben: box(d.querySelector('#graph [data-node="Ben"] .shape')), line: at.map(Math.round), words: box(d.querySelector('#graph .edge[data-edge="${LINE}"] > text')), picture: box(d.getElementById('graph')),
    under: d.elementFromPoint(...at)?.closest('[data-edge]')?.getAttribute('data-edge') ?? null }; })()`;

for (const [name, url, G] of [['the graph alone', '/graph.html?frame=graph&backend=typescript', 'document'], ['the graph beside a view', '/?stop=Street&backend=typescript', `document.getElementById('stop-world').contentDocument`]]) {
  for (const [width, height] of [[560, 800], [1200, 800]]) {
    test(`${name}, ${width} wide: what is said of a change comes and goes and the picture stays where it is`, { timeout: 300000 }, async () => {
      const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
      try {
        await change(app, { op: 'view', id: 'Street', on: true }, { op: 'join', label: 'Ada' }, { op: 'join', label: 'Ben' }, { op: 'join', label: 'Dev' }, { op: 'kind', label: 'knows' }, { op: 'state', subject: 'Ben', property: 'knows', object: 'Ada' });
        const page = await openPage('about:blank', { timeoutMs: 60000 });
        try {
          await page.size(width, height);
          await page.inEveryPage(SOONER);
          await page.goto(`http://127.0.0.1:${PORT}${url}`);
          await page.until(`${G}?.querySelector('#graph .edge[data-edge="${LINE}"] > path.hit') && ${G}.getElementById('join-open')`, 'the graph');
          await pause(1200);
          const before = await page.run(where(G));
          // Cora joins, by the + of the graph
          await page.run(`(() => { ${G}.getElementById('join-open').click(); return 1; })()`);
          await page.until(`${G}.querySelector('#add-thing [data-at="name"]')`, 'Add a thing');
          await page.run(`(() => { const i = ${G}.querySelector('#add-thing [data-at="name"]'); i.value = 'Cora'; i.form.requestSubmit(); return 1; })()`);
          await page.until(`/Cora has joined/.test(${G}.getElementById('message').textContent) && !${G}.getElementById('add-thing') && ${G}.querySelector('#graph [data-node="Cora"]')`, 'Cora has joined the world');
          const during = await page.run(where(G));
          // it can be read: whole in the window, nothing over it, and not over the graph's buttons
          const bar = await page.run(`(() => { const d = ${G}, w = d.defaultView, m = d.getElementById('message'), r = m.getBoundingClientRect(), was = m.style.pointerEvents; m.style.pointerEvents = 'auto';
            const top = [0.1, 0.5, 0.9].every((f) => d.elementFromPoint(r.x + r.width * f, r.y + r.height / 2) === m); m.style.pointerEvents = was;
            const over = [...d.querySelectorAll('#graph-bar button')].filter((b) => b.offsetParent).filter((b) => { const q = b.getBoundingClientRect(); return q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; }).map((b) => b.id);
            return { whole: r.width > 60 && r.height > 14 && r.left >= 0 && r.top >= 0 && r.right <= w.innerWidth && r.bottom <= w.innerHeight && m.scrollWidth <= m.clientWidth + 1, top, over, solid: !/rgba\\(.*, 0(\\.\\d+)?\\)|transparent|\\/ 0/.test(w.getComputedStyle(m).backgroundColor) }; })()`);
          if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, `message-${G === 'document' ? 'alone' : 'beside'}-${width}.png`), { width, height });
          await page.until(`${G}.getElementById('message').textContent === ''`, 'the message gone');
          await pause(300);
          const after = await page.run(where(G));
          assert.deepEqual({ during, after }, { during: before, after: before }, 'the picture, somebody in it and a line of it, before the message, while it shows and after it');
          assert.equal(before.under, LINE, 'a pointer on the line is on that line');
          assert.deepEqual(bar, { whole: true, top: true, over: [], solid: true }, 'the message is read where it lies');
          assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
        } finally { await page.close(); }
      } finally { app.stop(); }
    });
  }
}
