// On the comparison of two versions, "What decides it" names the two sides in the page's own order: what holds in the first version on the left, what holds
// in the second on the right (found by a critic of the films, 2026-12-25, on A Brake Job: the headline read "Invoice: Waiting, v3 only" on the left and
// "Invoice: Ready, v2 only" on the right, under a page whose columns are v2 then v3). The lines of one cause were in the order of the classes' definitions,
// whichever side each held in.
// Run: node --test testing/app/compare-decides-in-the-pages-order.test.mjs        (port 44210)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44210;

test('the headline of a comparison lists the first version\'s line left of the second\'s, as the page\'s columns stand', { timeout: 15 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`, { timeoutMs: 60000 });
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const ask = (method, url, body) => `fetch(${JSON.stringify(url)}, { method: ${JSON.stringify(method)}, headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: ${body ? JSON.stringify(JSON.stringify(body)) : 'undefined'} }).then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.message || j.error || r.status); return j; })`;
  const edit = (...ops) => page.run(ask('POST', '/api/world/edit', { ops }));
  const save = (name) => page.run(ask('POST', '/api/world-admin/save', { name }));
  try {
    await page.size(1920, 1080);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.world .house-card').length === 1`, 'Donny\'s starter world');
    await page.run(ask('POST', '/api/worlds', { from: 'world:brake-job', label: 'A Brake Job' }));
    await page.run(ask('POST', '/api/houses/open', { at: { world: 'a-brake-job', number: 1 } }));
    await edit({ op: 'state', subject: 'OrderPads', property: 'isDone', value: true }, { op: 'state', subject: 'TestDrive', property: 'isDone', value: true }, { op: 'rule', rule: 'transitive', on: false });
    await save('June');
    await edit({ op: 'rule', rule: 'transitive', on: true });
    await save('Today');
    await page.run(ask('POST', '/api/copies/site/pull'));
    for (const [first, second] of [[2, 3], [3, 2]]) {
      await page.goto(`http://localhost:${PORT}/compare/a-brake-job/v${first}/a-brake-job/v${second}`);
      await page.until(`location.pathname === '/compare/a-brake-job/v${first}/a-brake-job/v${second}' && document.querySelector('#worlds .cmp-world-cell') && !document.body.classList.contains('computing') && document.querySelectorAll('#headline .cmp-line.head').length === 2`, `v${first} against v${second}`, 120000);
      const seen = await page.run(`(() => { const x = (el) => Math.round(el.getBoundingClientRect().left);
        return { columns: ['version-a', 'version-b'].map((id) => [document.querySelector('#' + id + ' .cmp-tag').textContent, x(document.getElementById(id))]),
          heads: [...document.querySelectorAll('#headline .cmp-line.head')].map((li) => [li.querySelector('.cmp-what').textContent, li.querySelector('.cmp-chip').classList.contains('a') ? 'a' : 'b', li.querySelector('.cmp-chip').textContent, x(li)]) }; })()`);
      assert.deepEqual(seen.columns.map((c) => c[0]), [`v${first}`, `v${second}`], 'the page\'s columns');
      assert.ok(seen.columns[0][1] < seen.columns[1][1], 'the first version stands left of the second');
      assert.deepEqual(seen.heads.map((h) => h[1]), ['a', 'b'], `the headline lists what holds in v${first} first, then what holds in v${second}: ${seen.heads.map((h) => `${h[0]} (${h[2]})`).join(', ')}`);
      assert.ok(seen.heads[0][3] < seen.heads[1][3], 'and it stands left of it');
      assert.match(seen.heads[0][2], new RegExp(`v${first}`)); assert.match(seen.heads[1][2], new RegExp(`v${second}`));
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
