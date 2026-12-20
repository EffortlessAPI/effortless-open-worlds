// A town opens in the visualizer it was last shown in (owner, 2026-12-19: "It also needs to remember which visualizer is active - per town"). The
// address of the stop says the visualizer (?visualizer=, so F5 comes back to it); when it says none (a stop picked on the line, a house opened from
// home) the page the town is shown in (v2/town.js) says which one this town was last shown in, kept in the browser by the town's name. Another town
// is not changed by it.
//
// Run: node --test testing/app/visualizer-per-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43872;

test('each town opens in the visualizer it was last shown in', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const inside = (js) => `(() => { const w = document.getElementById('town')?.contentWindow; if (!w || !w.document) return null; ${js} })()`;
  const shown = inside(`return w.document.querySelector('#visualizer-tabs button[aria-selected=true]')?.dataset.visualizer ?? null`);
  const go = async (stop) => { await page.until(inside(`return w.document.querySelector('a.step[data-stop="${stop}"]')`), 'the line of stops'); await page.run(inside(`w.document.querySelector('a.step[data-stop="${stop}"]').click(); return true`)); };
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelector('.town .house-card [data-open]')`, 'Donny\'s town');
    await page.run(`fetch('/api/towns', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ from: 'file', label: 'Second town' }) }).then((r) => r.json())`);
    const home = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const [one, two] = home.towns.map((t) => `/towns/${t.slug}/v${t.houses[0].number}`);
    assert.ok(one && two && one !== two, `two towns: ${JSON.stringify(home.towns.map((t) => t.slug))}`);

    // The first town, on its street, shown in the Board.
    await page.run(`location.href = ${JSON.stringify(`${one}/street`)}`);
    await page.until(`${shown} === 'Street'`, 'the street stop, in the Street at first');
    await page.run(inside(`w.document.querySelector('#visualizer-tabs button[data-visualizer="Board"]').click(); return true`));
    await page.until(`${shown} === 'Board' && location.search.includes('visualizer=Board')`, 'the Board, and the address says it');
    // Another stop, and back by the line (an address that names no visualizer): the Board again.
    await go('owl');
    await page.until(`location.pathname === ${JSON.stringify(`${one}/owl`)}`, 'the OWL stop');
    await go('street');
    await page.until(`${shown} !== null`, 'the street stop again');
    assert.equal(await page.run(shown), 'Board', 'back on the street by the line: the Board');
    // Home, and the house opened again at its bare address: the Board again.
    await page.run(`location.href = ${JSON.stringify(one)}`);
    await page.until(`${shown} !== null`, 'the house opened again, on its first stop: the street');
    assert.equal(await page.run(shown), 'Board', 'the town opened again: the Board');
    // The other town is not changed by it.
    await page.run(`location.href = ${JSON.stringify(`${two}/street`)}`);
    await page.until(`${shown} !== null && location.pathname.startsWith(${JSON.stringify(two)})`, 'the other town\'s street');
    assert.equal(await page.run(shown), 'Street', 'the other town: the Street, as it was');
  } finally { await page.close(); app.stop(); }
});
