// A town opens in the view it was last shown in (owner, 2026-12-19: "It also needs to remember which visualizer is active - per town"). Since 2026-12-20
// every view is a tab of one row (the line of views) at its own address (/towns/<town>/v<n>/<view>, so F5 comes back to it); when the address names none
// (a house opened from home at its bare address) the page the town is shown in (v2/town.js) says which one this town was last shown in, kept in the
// browser by the town's name. Another town is not changed by it.
//
// Run: node --test testing/app/visualizer-per-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43872;

test('each town opens in the view it was last shown in', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const inside = (js) => `(() => { const w = document.getElementById('town')?.contentWindow; if (!w || !w.document) return null; ${js} })()`;
  const shown = inside(`return w.document.querySelector('#steps .step.here')?.dataset.view ?? null`);
  const go = async (view) => { await page.until(inside(`return w.document.querySelector('a.step[data-view="${view}"]')`), 'the line of views'); await page.run(inside(`w.document.querySelector('a.step[data-view="${view}"]').click(); return true`)); };
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelector('.town .house-card [data-open]')`, 'Donny\'s town');
    await page.run(`fetch('/api/towns', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ from: 'file', label: 'Second town' }) }).then((r) => r.json())`);
    const home = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const [one, two] = home.towns.map((t) => `/towns/${t.slug}/v${t.houses[0].number}`);
    assert.ok(one && two && one !== two, `two towns: ${JSON.stringify(home.towns.map((t) => t.slug))}`);

    // The first town, at its bare address: its first view, the Street. Then the Graph, by the line: the address says it. (A town that names no
    // views has those its type starts with: the Street, the Graph and the Ontology; the Board is not one of them since 2026-12-20.)
    await page.run(`location.href = ${JSON.stringify(one)}`);
    await page.until(`${shown} === 'Street'`, 'the first town, in the Street at first');
    await go('Graph');
    await page.until(`${shown} === 'Graph' && location.pathname === ${JSON.stringify(`${one}/Graph`)}`, 'the Graph, and the address says it');
    // Home, and the house opened again at its bare address: the Graph again.
    await page.run(`location.href = ${JSON.stringify(one)}`);
    await page.until(`${shown} !== null`, 'the house opened again');
    assert.equal(await page.run(shown), 'Graph', 'the town opened again: the Graph');
    // The other town is not changed by it.
    await page.run(`location.href = ${JSON.stringify(two)}`);
    await page.until(`${shown} !== null && location.pathname.startsWith(${JSON.stringify(two)})`, 'the other town');
    assert.equal(await page.run(shown), 'Street', 'the other town: the Street, as it was');
  } finally { await page.close(); app.stop(); }
});
