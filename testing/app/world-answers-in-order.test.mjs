// An answer of GET /api/world older than what the page has drawn is never drawn (found 2026-12-24 in portraits.test.mjs, red now and then on the runner:
// the page looked again (the header's look, the clock's, an edit's own), the world changed, the page looked again, and the FIRST answer arrived last and was
// drawn over the newer world: a person saw an older world than the app holds until the next look). The world's answer says the rows it was computed
// from (rowsAt, with boot: which run of the app counted them); the page draws an answer only if it is not older than the one it drew.
// Run: node --test testing/app/world-answers-in-order.test.mjs        (port 44171)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, worldHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the world as it answers late and out of order is drawn only as far as it is not older than what the page drew', { timeout: 120000 }, async () => {
  const hub = path.join(tempDir('world-answers-order-'), path.basename(worldHub()));
  fs.copyFileSync(worldHub(), hub);
  const port = 44171, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`!!document.querySelector('#graph [data-node="Dax"]')`, 'the graph');
    const first = await app.api('GET', '/api/world');
    assert.ok(Number.isInteger(first.rowsAt) && typeof first.boot === 'string', 'the world says which rows it was computed from (rowsAt) and in which run of the app (boot)');
    // The page's next look to ask is held back after the world has answered it (the answer is old when it is let go).
    await page.run(`(() => {
      const real = window.fetch.bind(window); let release; window.__held = 0; window.__let = new Promise((r) => { release = r; }); window.__release = release;
      window.fetch = async (url, opts) => {
        const answer = await real(url, opts);
        if (String(url) === '/api/world' && (opts?.method ?? 'GET') === 'GET' && window.__hold) { window.__hold = false; window.__held++; await window.__let; }
        return answer;
      };
      window.__hold = true; window.postMessage({ type: 'erb-look', force: true }, location.origin); return 1;
    })()`);
    await page.until('window.__held === 1', 'the first look asked, its answer held');
    await new Promise((r) => setTimeout(r, 1500));                      // (the world answered it long ago: the answer is the world before the rename)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rename', id: 'Dax', label: 'Daxter' }] });
    await page.run(`(() => { window.postMessage({ type: 'erb-look', force: true }, location.origin); return 1; })()`);
    const shows = (label) => `document.querySelector('#graph [data-node="Dax"]')?.textContent.includes(${JSON.stringify(label)})`;
    await page.until(shows('Daxter'), 'the newer look is drawn: Dax is Daxter');
    await page.run('window.__release()');
    await new Promise((r) => setTimeout(r, 1500));                      // (the older answer is let go: it is not drawn over the newer)
    assert.ok(await page.run(shows('Daxter')), 'the older answer, arriving last, did not take Daxter back to Dax');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
