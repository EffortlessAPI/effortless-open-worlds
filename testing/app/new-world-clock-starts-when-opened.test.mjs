// Owner, 2026-12-29: "Time needs to be running when we open up the open worlds editor." A world whose clock runs begins at the time it says when it is first
// opened, not when it was made: between the two a person's engine starts (a minute on the published site), and the ride they came to see would be over.
// Opened a second time it is where its clock has got to, counted from that first opening: the version itself says when its clock started. (Until 2026-12-30 only
// the house did, so version 1 opened again counted from when it was made, and a Save of rows version 2 had already said made a version 4:
// catalog-is-what-was-saved-last.test.mjs.)
// Run: node --test testing/app/new-world-clock-starts-when-opened.test.mjs        (port 44892)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('a new world\'s running clock starts when the world is first opened', { timeout: 3 * 60 * 1000 }, async () => {
  const port = 44892, app = await startApp({ port, env: { RUN_AS: '' } });
  let page;
  try {
    page = await openPage(`http://localhost:${port}/worlds`);
    await page.until(`!document.getElementById('join').hidden`, 'the sign-in');
    await page.run(`document.getElementById('join-email').value = 'visitor@example.org'; document.getElementById('join-go').click()`);
    await page.until(`document.querySelector('ml-gate').shadowRoot.textContent.includes('visitor@example.org')`, 'the visitor, to pick');
    await page.run(`[...document.querySelector('ml-gate').shadowRoot.querySelectorAll('button')].find((b) => b.textContent.includes('visitor@example.org')).click()`);
    await page.until(`document.querySelectorAll('[data-open]').length > 0`, 'home');
    const post = (url, body) => page.run(`fetch(${JSON.stringify(url)}, { method: 'POST', headers: { 'content-type': 'application/json' }, body: ${JSON.stringify(JSON.stringify(body))} }).then((r) => r.json())`);
    const clock = async () => { const { clock: c } = await page.run(`fetch('/api/world').then((r) => r.json()).then((w) => ({ clock: w.clock }))`); return { running: c.running, seconds: (Date.parse(c.now) - Date.parse('2026-12-20T13:59:50Z')) / 1000 }; };
    const made = await post('/api/worlds/asked', { id: 'family-fair', asked: 'world.ClockInstant=2026-12-20T13:59:50Z&called=Later' });
    await new Promise((r) => setTimeout(r, 8000));                    // (the engine starting)
    let t = Date.now();
    await post('/api/houses/open', { at: made.at });
    const first = await clock();
    assert.equal(first.running, true);
    assert.ok(first.seconds >= 0 && first.seconds <= (Date.now() - t) / 1000 + 2, `its clock began as it opened: ${first.seconds} s have passed in it, ${(Date.now() - t) / 1000} s since`);
    // another world, then this one again: its clock is neither wound back nor counted from when the world was made
    await new Promise((r) => setTimeout(r, 2000));
    const other = await post('/api/worlds/asked', { id: 'family-fair', asked: 'called=Other' });
    await post('/api/houses/open', { at: other.at });
    await post('/api/houses/open', { at: made.at });
    const again = await clock(), since = (Date.now() - t) / 1000;
    assert.ok(again.seconds >= first.seconds + 1 && again.seconds <= since + 2, `opened again, its clock counts from the first opening: ${again.seconds} s have passed in it, ${since} s since`);
  } finally { await page?.close(); app.stop(); }
});
