// World Street beside the world's graph: the person the pointer is on is shown picked on the graph until the pointer leaves (owner, 2026-12-22: hovering
// a person "should also select them on the graph ... in every picture"). The street picks with its own code, not pick.js, so it says erb-hover itself.
// Run: node --test testing/app/street-hover-shows-on-graph.test.mjs        (port 43292)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('the person pointed at on the street is shown picked on the graph, and let go when the pointer leaves', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 43292 });
  const page = await openPage('http://127.0.0.1:43292/?stop=street');
  const street = (js) => page.run(`document.getElementById('stop-editor').contentWindow.eval(${JSON.stringify(js)})`);
  const selOnGraph = `[...document.getElementById('stop-world').contentDocument.querySelectorAll('.node.sel')].map((g) => g.dataset.node).join()`;
  try {
    await page.size(1700, 1000);
    await page.until(`(() => { const w = document.getElementById('stop-editor').contentWindow; return w.street && w.street.plan() && w.document.querySelector('[data-person="Donny"]'); })()`, 'the street in the left frame');
    await page.until(`!!document.getElementById('stop-world').contentDocument?.querySelector('.node[data-node="Donny"]')`, 'Donny on the graph');
    await street('street.setTime(0.05)');                // (everybody at home, standing still)
    await sleep(1500);
    const at = await page.run(`(() => { const f = document.getElementById('stop-editor'); const el = f.contentDocument.querySelector('[data-person="Donny"] .ring'); const a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return [a.x + r.x + r.width / 2, a.y + r.y + r.height / 2]; })()`);
    await page.hover(at[0], at[1]);
    await page.until(`${selOnGraph} === 'Donny'`, 'Donny, pointed at on the street, shown picked on the graph');
    await page.hover(4, 990);
    await page.until(`${selOnGraph} === ''`, 'nobody shown picked once the pointer left');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
