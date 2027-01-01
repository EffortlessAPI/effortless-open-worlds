// Owner, 2026-12-31, with a picture of the panel under the header's version button (Pick rules, Avatars and Versions, one under the other): "These are either
// 3 separate buttons - or there is a button and the dropdown picks one of these 3. They are very different things. And clicking a button that says versions,
// and is then a VERY detailed list of domain level properties and OWL relationships, and then more information about avatars is very confusing. If we click
// versions it needs to go to the versions." And: "we don't need to be able to start with those 3 restarter worlds".
//
// The panel shows one part at a time, picked by three tabs at its top: Versions first, and Versions is what it opens on, every time it is opened. The other
// two are a press away. The versions list the world's saved versions and no world to start again from.
// Run: node --test testing/app/world-panel-one-part.test.mjs        (port 44908)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the panel under the version button opens on the versions alone; the picks and the avatars are tabs beside it', { timeout: 300000 }, async () => {
  const port = 44908, app = await startApp({ port, engine: 'typescript' });
  const page = await openPage(`http://127.0.0.1:${port}/graph.html?frame=world&backend=typescript`, { timeoutMs: 60000 });
  const shown = `[...document.querySelectorAll('#world-pop .world-sec')].filter((s) => s.getBoundingClientRect().height > 0).map((s) => s.dataset.sec)`;
  try {
    await page.until(`document.querySelector('#world-pop .vrow[data-version]')`, 'the panel, with a version');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#world-pop .world-tabs [data-sec-tab]')].map((b) => b.dataset.secTab)`), ['versions', 'rules', 'avatars'], 'three tabs, the versions first');
    assert.deepEqual(await page.run(shown), ['versions'], 'it opens on the versions, and nothing else is on show');
    assert.equal(await page.run(`document.querySelector('#world-pop .world-tabs [aria-selected="true"]').dataset.secTab`), 'versions');
    assert.equal(await page.run(`document.querySelectorAll('#world-pop [data-reset], #world-pop .vrow.template').length`), 0, 'no world to start again from');

    await page.run(`document.querySelector('#world-pop [data-sec-tab="rules"]').click()`);
    await page.until(`JSON.stringify(${shown}) === '["rules"]'`, 'the picks alone');
    assert.ok(await page.run(`document.querySelector('#world-pop .pick-group').getBoundingClientRect().height > 0`), 'with their groups');
    await page.run(`document.querySelector('#world-pop [data-sec-tab="avatars"]').click()`);
    await page.until(`JSON.stringify(${shown}) === '["avatars"]'`, 'the avatars alone');

    // opened again by the version button (the stop's page says so with this message), it is on the versions again
    await page.run(`window.postMessage({ type: 'erb-world-open', section: null, from: null }, location.origin); true`);
    await page.until(`JSON.stringify(${shown}) === '["versions"]'`, 'opened again: the versions');
    // a change made in another part leaves the part on show where it is
    await page.run(`document.querySelector('#world-pop [data-sec-tab="rules"]').click()`);
    await page.until(`JSON.stringify(${shown}) === '["rules"]'`, 'the picks');
    await page.run(`document.querySelector('#world-pop input[data-rule]:not([disabled])').click()`);
    await page.until(`document.querySelector('#world-pop .world-tabs [data-sec-tab="versions"] .dirty')`, 'the versions tab says there is something unsaved');
    assert.deepEqual(await page.run(shown), ['rules'], 'and the picks are still what is on show');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
