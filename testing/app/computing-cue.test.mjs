// While the world is being computed, the pages say so (owner, 2026-12-19: "We need to show when it is working. OWL/SHACL takes a
// minute for it to compute ... right now, the UI just looked broken"). He set a big school's least number of students from 3 to 5 on
// the street with OWL & SHACL picked; for about a minute the street still said BIG and "big from 3", with nothing to say the engine
// was at work. Now a change on its way (POST /api/world/edit) or a look at the world that is taking its time (GET /api/world) shows
// "Computing with <engine>…" beside the world's name and counts on the street, and beside the engine and its time over the graph of a
// stop, and the numbers that are about to change are dimmed; when the answer is in, the cue goes. A frame of a stop that is computing
// tells the stop's page, which tells the other frames, so the graph beside the street is dimmed while the street's change is made.
//
// The engine is stood in for by a slow answer: the page's own fetch of /api/world/edit is held back 2.5 s, which is what the page sees of
// an engine that takes its time.
//
// Run: node --test testing/app/computing-cue.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43886;
// The window `win` (an expression) answers /api/world/edit 2.5 s late.
const slowEdits = (win) => `(() => { const w = ${win}; const f = w.fetch.bind(w);
  w.fetch = (url, opts) => (String(url).startsWith('/api/world/edit') ? new Promise((r) => setTimeout(r, 2500)).then(() => f(url, opts)) : f(url, opts)); return true; })()`;
const shown = (doc, id) => `(() => { const el = ${doc}.getElementById('${id}'); return !!el && !el.hidden && el.getBoundingClientRect().width > 0 ? el.textContent : ''; })()`;

test('the street says it is computing while a change is made, dims its counts, and the cue goes when the answer is in', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/street/?backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && document.getElementById('street-gear') && !document.getElementById('street-gear').hidden`, 'the street');
    await page.until(`!${shown('document', 'world-computing')}`, 'no cue while nothing is computed');
    await page.run(slowEdits('window'));
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`document.querySelector('#street-settings input[data-feature="juggler"]')`, 'the juggler switch');
    await page.run(`document.querySelector('#street-settings input[data-feature="juggler"]').click()`);
    await page.until(`/Computing with TypeScript/.test(${shown('document', 'world-computing')})`, 'Computing with TypeScript… on the street');
    assert.ok(await page.run(`document.getElementById('world-facts').classList.contains('stale')`), 'the counts that are about to change are dimmed');
    await page.until(`window.street.plan().people.every((p) => !p.juggler)`, 'the change, computed');
    await page.until(`!${shown('document', 'world-computing')} && !document.getElementById('world-facts').classList.contains('stale')`, 'the cue gone once the answer is in');
  } finally { await page.close(); app.stop(); }
});

test('a stop says it over the graph, and each frame is told while the other computes', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=street&backend=typescript`);
  const street = `document.getElementById('stop-editor').contentWindow`, graph = `document.getElementById('stop-world').contentWindow`;
  try {
    await page.size(1500, 950);
    await page.until(`${street}.street && ${street}.street.plan() && !${street}.document.getElementById('street-gear').hidden`, 'the street in the stop');
    await page.until(`${graph}.document.querySelector('input[data-rule="inverse"]') && /ms/.test(document.getElementById('graph-engine').textContent)`, 'the graph beside it, with its engine and time');
    assert.equal(await page.run(shown('document', 'graph-computing')), '', 'no cue while nothing is computed');

    // the street's change: the stop says it over the graph, and the graph's counts are dimmed
    await page.run(slowEdits(street));
    await page.run(`${street}.document.getElementById('street-gear').click()`);
    await page.until(`${street}.document.querySelector('#street-settings input[data-feature="juggler"]')`, 'the juggler switch');
    await page.run(`${street}.document.querySelector('#street-settings input[data-feature="juggler"]').click()`);
    await page.until(`/Computing with TypeScript/.test(${shown('document', 'graph-computing')})`, 'Computing with TypeScript… over the graph');
    assert.ok(await page.run(`document.getElementById('graph-engine').classList.contains('stale')`), 'the engine\'s time beside it is the last answer\'s, dimmed');
    await page.until(`${graph}.document.getElementById('headline').classList.contains('stale')`, 'the graph\'s counts dimmed while the street\'s change is computed');
    await page.until(`!${shown('document', 'graph-computing')} && !${graph}.document.getElementById('headline').classList.contains('stale') && !${shown(`${street}.document`, 'world-computing')}`, 'every cue gone once the answer is in');

    // the graph's change (a rule switched there): the street says it too
    await page.run(slowEdits(graph));
    await page.run(`${graph}.document.querySelector('input[data-rule="inverse"]').click()`);
    await page.until(`/Computing with TypeScript/.test(${shown('document', 'graph-computing')}) && /Computing with/.test(${shown(`${street}.document`, 'world-computing')})`, 'the cue over the graph and on the street');
    await page.until(`!${shown('document', 'graph-computing')} && !${shown(`${street}.document`, 'world-computing')}`, 'gone once the answer is in');
    assert.deepEqual(page.errors(), [], 'nothing thrown');
  } finally { await page.close(); app.stop(); }
});
