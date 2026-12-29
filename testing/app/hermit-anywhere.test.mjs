// HermiT can be asked at any point (owner, 2026-12-19: "Hermit should be included at ANY point (not just the owl page)"): every stop's band has the
// button, in plain sight. Until then the question was only inside More. Since 2026-12-20 the stops are the world's views (GET /api/views) and the
// address names the view by its id (?stop=street becomes ?stop=Street), so the test walks the views.
//
// What the button does (owner, 2026-12-24: "hermit is currently REALLY underrepresented ... from any page we can click that - and it will validate the
// conformance details ... with hermit audit trail, and integrated explainability down to ground truth"): it opens the HermiT validator
// (notes/the-validator.md) as a window over the page, on whoever is picked on that page, or on the thing the server names when nobody is. Until that day
// it printed one line of text in the tray under the band; the tray stays empty now. The window is shut by its cross, and a page that is no stop has it too.
//
// Run: node --test testing/app/hermit-anywhere.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43894;

test('every stop has Ask HermiT on its band, and it opens the validator over the page, on whoever is picked there', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`, { timeoutMs: 60000 });
  const W = `document.querySelector('#validator-window iframe')?.contentWindow`;
  try {
    await page.size(1400, 900);
    await page.until(`document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, 'the first stop, with its band');
    const stops = (await app.api('GET', '/api/views')).views.map((v) => v.id);
    assert.ok(stops.length >= 5, `the line of views: ${stops}`);
    // The page starts on the first stop, so the walk's first step asks for the address the page is already at, and the page being left has everything that
    // step waits for. A browser that is slow to start on the way there lets the old page answer the wait, and the next question reads the new page before
    // its header is drawn: "Cannot read properties of null (reading 'getBoundingClientRect')", the quick run of 484447c (2-core runner). Here that first
    // navigation starts 400 ms late, so the page being left answers on every run.
    assert.equal(await page.run(`new URLSearchParams(location.search).get('stop')`), stops[0], 'the page is on the first stop of the line');
    await page.run(`navigation.addEventListener('navigate', (e) => { e.preventDefault(); setTimeout(() => location.assign(e.destination.url), 400); }, { once: true })`);
    for (const stop of stops) {
      const left = await page.run(`performance.timeOrigin`);         // (when the page being left was opened: no two pages share it)
      await page.goto(`http://127.0.0.1:${PORT}/?stop=${stop}`);        // (goto waits for the new page itself)
      await page.until(`new URLSearchParams(location.search).get('stop') === ${JSON.stringify(stop)} && document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, `Ask HermiT on the band of ${stop}`);
      const seen = await page.run(`(() => { const b = document.getElementById('ask-hermit'), r = b.getBoundingClientRect(); return { w: r.width, h: r.height, top: r.top, inMore: !!b.closest('#more-menu'), page: performance.timeOrigin }; })()`);
      assert.notEqual(seen.page, left, `${stop}: read on the page asked for, never on the one being left`);
      assert.ok(seen.w > 40 && seen.h > 10 && seen.top < 80 && !seen.inMore, `${stop}: in plain sight on the band: ${JSON.stringify(seen)}`);
    }
    await page.goto(`http://127.0.0.1:${PORT}/?stop=street`);
    await page.until(`new URLSearchParams(location.search).get('stop') === 'Street' && document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, 'the street stop');
    // nobody picked: the window opens on the thing the server names (the first of the world's own order)
    const first = (await app.api('GET', '/api/world')).individuals[0];
    await page.run(`document.getElementById('ask-hermit').click()`);
    await page.until(`!document.getElementById('validator-window')?.hidden && ${W}?.validator?.thing() === ${JSON.stringify(first.id)}`, `the validator over the page, on ${first.label}`);
    const box = await page.run(`(() => { const r = document.querySelector('#validator-window .vw').getBoundingClientRect(); return { w: r.width, h: r.height, left: r.left, top: r.top }; })()`);
    assert.ok(box.w >= 1200 && box.h >= 700 && box.left >= 0 && box.top >= 0, `a window over the page, big enough to read: ${JSON.stringify(box)}`);
    assert.equal(await page.run(`document.querySelector('#validator-window .vw-head b').textContent`), 'HermiT validator');
    assert.equal(await page.run(`document.getElementById('conformance').textContent`), '', 'the one line of text in the tray is gone');
    if (!(await page.run(`${W}.validator.checked()`))) await page.until(`${W}.validator.checked() || /HermiT gave no answer/.test(${W}.document.getElementById('says').textContent)`, 'the check, back');
    assert.match(await page.run(`${W}.document.getElementById('headline').textContent`), new RegExp(`^(\\d+ of \\d+ lines about ${first.label} are vouched for|The one line about ${first.label} is vouched for)`));
    // its cross shuts it
    await page.run(`document.querySelector('#validator-window .vw-close').click()`);
    await page.until(`document.getElementById('validator-window').hidden`, 'the window, shut');
    // somebody picked on the page (the world's graph beside the street says so to the stop's page, as every picture does): the window opens on them
    await page.until(`!!document.getElementById('stop-world')?.contentWindow?.document.querySelector('#graph')`, 'the world\'s graph beside the street');
    await page.run(`document.getElementById('stop-world').contentWindow.eval("parent.postMessage({ type: 'erb-select', id: 'Donny', label: 'Donny' }, location.origin)")`);
    await new Promise((r) => setTimeout(r, 300));
    await page.run(`document.getElementById('ask-hermit').click()`);
    await page.until(`!document.getElementById('validator-window').hidden && ${W}?.validator?.thing() === 'Donny'`, 'the validator over the page, on Donny, who was picked');
    assert.equal(new URLSearchParams(await page.run(`${W}.location.search`)).get('frame'), 'window');
    // the engines' Compare is still where it was, in More
    assert.ok(await page.run(`!!document.querySelector('#more-menu #compare')`), 'Compare is still in More');
    await page.run(`document.querySelector('#validator-window .vw-close').click()`);
    // a page that is no stop wears the same header, and the same window
    await page.goto(`http://127.0.0.1:${PORT}/versions.html`);
    await page.until(`location.pathname === '/versions.html' && document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, 'the versions page, with its band');
    await page.run(`document.getElementById('ask-hermit').click()`);
    await page.until(`!document.getElementById('validator-window')?.hidden && ${W}?.validator?.thing() === ${JSON.stringify(first.id)}`, 'the validator over the versions page');
    assert.match(await page.run(`${W}.document.getElementById('headline').textContent`), new RegExp(`lines? about ${first.label}`));
  } finally { await page.close(); app.stop(); }
});
