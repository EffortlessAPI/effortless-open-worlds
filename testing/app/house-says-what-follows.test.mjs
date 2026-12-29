// A house at home says how many conclusions follow in its own version: the number the comparison of two versions says for the same version (found by a
// critic of the films, 2026-12-25, on A Brake Job: June's and Today's cards both read "10 more follow" where the comparison says 33 and 25). The card's
// number was the stored rulebook's count, which concludes nothing for a kind of fact a world brings, so two versions with different rules read alike.
// The number is now the world's tables' own, as every page of the world counts it: asked for each house after home is drawn (GET /api/houses/follows) and
// kept by the hash of the version's rows. Until its answer is there a card says nothing of what follows, never another count.
// Run: node --test testing/app/house-says-what-follows.test.mjs        (port 44209)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44209;

test('June\'s and Today\'s cards of A Brake Job each say what follows in their own version, as the comparison of the two says it', { timeout: 15 * 60 * 1000 }, async () => {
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
    // A Brake Job: June (v2: Transitive off) and Today (v3: Transitive on), the same ticks in both
    await page.run(ask('POST', '/api/worlds', { from: 'world:brake-job', label: 'A Brake Job' }));
    await page.run(ask('POST', '/api/houses/open', { at: { world: 'a-brake-job', number: 1 } }));
    await edit({ op: 'state', subject: 'OrderPads', property: 'isDone', value: true }, { op: 'state', subject: 'TestDrive', property: 'isDone', value: true }, { op: 'rule', rule: 'transitive', on: false });
    await save('June');
    await edit({ op: 'rule', rule: 'transitive', on: true });
    await save('Today');
    await page.run(ask('POST', '/api/copies/site/pull'));
    // what the comparison says follows in each of the two
    const job = await page.run(ask('GET', '/api/houses/compare?a=a-brake-job/v2&b=a-brake-job/v3'));
    const [june, today] = [job.worlds.aa.concluded, job.worlds.bb.concluded];
    assert.ok(Number.isInteger(june) && Number.isInteger(today) && today > june, `the comparison: ${june} follow in June, ${today} today (more with Transitive on)`);
    // home: each of the two cards says its own
    await page.goto(`http://localhost:${PORT}/worlds`);
    const card = (n) => `[...document.querySelectorAll('.world')].find((w) => /A Brake Job/.test(w.querySelector('.world-name').textContent))?.querySelector('.house-card[data-version="${n}"]')`;
    await page.until(`!!${card(3)} && !!${card(2)}`, 'the two houses');
    await page.until(`/follow/.test(${card(2)}.querySelector('.says').textContent) && /follow/.test(${card(3)}.querySelector('.says').textContent)`, 'each card saying what follows', 120000);
    const says = async (n) => Number(/(\d+) more follow/.exec(await page.run(`${card(n)}.querySelector('.says').textContent`))?.[1]);
    assert.deepEqual([await says(2), await says(3)], [june, today], 'each card says what follows in its own version, the comparison\'s numbers');
    // the answer itself, for a house: the tables' counts of that version
    const one = await page.run(ask('GET', '/api/houses/follows?house=a-brake-job/v2'));
    assert.deepEqual([one.concluded, one.stated], [june, job.worlds.aa.stated]);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
