// From filming the School view in a world built by hand (2027-01-01): the page was opened with the pointer resting where the empty lot would be, and the popup "Where
// they live is not known" opened by itself and stayed. A browser says `pointerover` when a thing is drawn under a pointer that lies still; the popup was opened by
// that. It opens now when the pointer moves onto the thing (as a pencil opens a card: street/scene/pencil.js), and it goes when the pointer leaves, out of the
// page's frame too: a pointer that leaves a frame says nothing more in it, so the popup was never told.
// Run: node --test testing/app/street-hover-needs-a-move.test.mjs        (port 45080)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const PORT = 45080, pause = (ms) => new Promise((r) => setTimeout(r, ms));
// The world's answer held back in every page from here on, until the test lets it go: the page is open, and nothing of the scene is drawn.
const HELD = `(() => { const real = window.fetch, waiting = []; window.fetch = (url, o) => (String(url) === '/api/world' && !window.__answered ? new Promise((r) => waiting.push(r)).then(() => real(url, o)) : real(url, o));
  window.__answer = () => { window.__answered = true; waiting.splice(0).forEach((r) => r()); return waiting.length; }; })()`;

for (const [where, url, frame] of [['in a stop', '/?stop=Street&backend=typescript', `document.getElementById('stop-editor')`], ['by its own address', '/street/?backend=typescript', null]]) {
  test(`the School view ${where}: a thing drawn under a resting pointer opens no popup; a move onto it does, and it goes when the pointer leaves`, { timeout: 180000 }, async () => {
    const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
    const page = await openPage(`http://127.0.0.1:${PORT}${url}`, { timeoutMs: 60000 }).catch((e) => { app.stop(); throw e; });
    const doc = frame ? `${frame}.contentDocument` : 'document', win = frame ? `${frame}.contentWindow` : 'window';
    const open = () => page.run(`!${doc}.getElementById('why-pop').hidden`);
    try {
      await change(app, { op: 'view', id: 'Street', on: true }, { op: 'join', label: 'Ada', portrait: 'Ada' });
      await page.size(1400, 900);
      await page.reload();
      await page.until(`${doc}?.querySelector('.lot-board') && ${win}.street`, 'the street');
      await pause(800);
      const off = frame ? await page.run(`(() => { const r = ${frame}.getBoundingClientRect(); return [r.x, r.y]; })()`) : [0, 0];
      const lot = (await page.run(`(() => { const r = ${doc}.querySelector('.lot-board').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`)).map((v, i) => v + off[i]);
      const reaches = `${doc}.elementFromPoint(${lot[0] - off[0]}, ${lot[1] - off[1]})?.closest('.lot')`;

      // The page opens again; the pointer comes to rest on it before anything is drawn.
      await page.hover(5, 5);
      await page.inEveryPage(HELD);
      await page.reload();
      await page.until(`${win}?.__answer && ${win}.worldStreet && ${doc}.getElementById('street')`, 'the page, open and empty');
      assert.ok(!await page.run(`!!${doc}.querySelector('.lot')`), 'nothing is drawn yet');
      await page.hover(...lot);
      await pause(300);
      await page.run(`${win}.__answer()`);
      await page.until(reaches, 'the lot, under the pointer');
      await pause(1200);
      assert.equal(await open(), false, 'the lot came to the pointer: no popup');
      // and every time the world is drawn again under it
      await page.run(`(() => { ${win}.street.redraw(); return 1; })()`);
      await pause(700);
      assert.equal(await open(), false, 'drawn again under it: no popup');

      await page.hover(lot[0] + 4, lot[1] + 1);
      await page.until(`!${doc}.getElementById('why-pop').hidden`, 'the popup, once the pointer moves on it');
      assert.equal(await page.run(`${doc}.querySelector('#why-pop .why-head').textContent`), 'Where they live is not known');
      await pause(500);
      assert.equal(await open(), true, 'it stays while the pointer is on it');
      if (frame) { assert.ok(off[1] > 20, 'the frame lies under the header'); await page.hover(lot[0], 5); } else await page.hover(5, 890);
      await pause(600);
      assert.equal(await open(), false, 'the pointer left: it is gone');
      assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
    } finally { await page.close(); app.stop(); }
  });
}
