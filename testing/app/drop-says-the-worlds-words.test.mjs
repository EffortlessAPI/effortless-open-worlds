// A house dropped on another says what it brings in the words of its own world (2026-12-24). The list that opens on a drop said "People and places from
// v2" and, of each house's settings, "big school from – students" for a world of type Process (A Brake Job: steps and skills, no school): the first
// town's words on a brake job's version (found filming the short in which June's job card is read under today's rules). The house's own card already left
// the big-school size out where no defined class reads it (versions.mjs `readsSize`); the list now does the same, and says who is in the house as the
// house's card does (in the process, in town, in the catalog).
// Run: node --test testing/app/drop-says-the-worlds-words.test.mjs   (port 44033)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44033;

test('a brake job\'s house dropped on another: the list says "in the process" and says nothing of a big school', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.world .house-card').length === 1`, 'Donny\'s starter world');
    // A Brake Job, and two saves of it (the page's own routes, with its own cookie): v2 with two more ticks, v3 with Transitive switched off
    const ask = (method, url, body) => `fetch(${JSON.stringify(url)}, { method: ${JSON.stringify(method)}, headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: ${body ? JSON.stringify(JSON.stringify(body)) : 'undefined'} }).then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error); return j; })`;
    await page.run(ask('POST', '/api/worlds', { from: 'world:brake-job', label: 'A Brake Job' }));
    const slug = await page.run(`${ask('GET', '/api/home')}.then((h) => h.worlds.find((w) => w.label === 'A Brake Job').slug)`);
    await page.run(ask('POST', '/api/houses/open', { at: { world: slug, number: 1 } }));
    await page.run(ask('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'OrderPads', property: 'isDone', value: true }] }));
    await page.run(ask('POST', '/api/world-admin/save', { name: 'Ticked' }));
    await page.run(ask('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'transitive', on: false }] }));
    await page.run(ask('POST', '/api/world-admin/save', { name: 'No transitive' }));
    await page.run(ask('POST', '/api/copies/site/pull'));             // (a Save reaches home on a pull, as the logo's way home does)
    await page.run(`location.href = '/worlds'`);
    await page.until(`[...document.querySelectorAll('.world')].some((w) => w.querySelectorAll('.house-card').length === 3)`, 'the brake job\'s three houses');
    const drop = `(() => { const w = [...document.querySelectorAll('.world')].find((t) => t.querySelectorAll('.house-card').length === 3);
      const from = w.querySelector('.house-card[data-version="2"]'), into = w.querySelector('.house-card[data-version="3"]'), dt = new DataTransfer();
      from.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
      into.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
      into.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt })); from.dispatchEvent(new DragEvent('dragend', { bubbles: true })); return true; })()`;
    await page.run(drop);
    await page.until(`document.querySelector('#drop-pop [data-person]')`, 'what the dropped house brings');
    const said = await page.run(`document.getElementById('drop-pop').textContent`);
    assert.match(said, /in the process/, `who is in the house, in its world's words: ${said}`);
    assert.doesNotMatch(said, /People and places/, 'not the first town\'s words');
    assert.doesNotMatch(said, /big school/, 'a process has no big school, so its settings say none');
    assert.match(said, /v3: Inverse, Symmetric, Domain and range, Property chain, Disjoint, Subproperty, Subclass · relationships: \d+(?! ·)/, `the rules of each house: ${said}`);
  } finally { await page.close(); app.stop(); }
});
