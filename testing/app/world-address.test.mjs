// Every place in a world has an address of its own, and F5 comes back to it (owner, 2026-12-19: "the entire app needs to use /urls/like/this/
// {with_world_names for example}/and/other urls. F5 should always take us back to the same place we were. (including the active tab that we are on)").
// Home is /worlds; a house is /worlds/<world>/v<number>; a stop in it is /worlds/<world>/v<number>/<stop>, and the versions page /.../versions. The page at that
// address (v2/world.js) opens the house it names and frames the world; the world's pages say where they are (world-at), and the address follows them.
// Here the world runs in the site itself (no copy commands), so the frame is of this site and the test can move about inside it; front.test.mjs holds the
// same addresses for a world in a copy of its own.
//
// Run: node --test testing/app/world-address.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43891;

test('a house, a stop in it and the versions page each have an address, and a reload comes back to the same place', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const inside = (js) => `(() => { const w = document.getElementById('world')?.contentWindow; if (!w || !w.document) return null; ${js} })()`;
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    assert.equal(await page.run(`location.pathname`), '/worlds', 'home is /worlds');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelector('.world .house-card [data-open]')`, 'Donny\'s world');
    const home = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const house = `/worlds/${home.worlds[0].slug}/v${home.worlds[0].houses[0].number}`;
    // a click on a house goes to its address
    await page.run(`document.querySelector('.world .house-card [data-open]').click()`);
    // (and the view it opens on, since 2026-12-20: the address keeps the view shown)
    await page.until(`[${JSON.stringify(house)}, ${JSON.stringify(`${house}/Street`)}].includes(location.pathname) && !document.getElementById('world').hidden`, 'the house, at its own address');
    // a stop picked in the world (a tab of the line of stops) is in the address
    await page.until(inside(`return w.document.querySelector('a.step[data-stop="owl"]')`), 'the line of stops');
    await page.run(inside(`w.document.querySelector('a.step[data-stop="owl"]').click(); return true`));
    await page.until(`location.pathname === ${JSON.stringify(`${house}/OwlAndShacl`)}`, 'the view picked is in the address (the visualizer that wears the stop owl)');
    // F5: the same house, the same stop
    await page.run(`location.reload()`);
    await page.until(inside(`return w.location.pathname === '/v2/' && new URLSearchParams(w.location.search).get('stop') === 'OwlAndShacl'`), 'after a reload, the same view');
    assert.equal(await page.run(`location.pathname`), `${house}/OwlAndShacl`, 'and the same address');
    // a pasted address of a view opens it, and one of a stop of before (street) the view that wears it, at the view's own address
    await page.run(`location.href = ${JSON.stringify(`${house}/Docs`)}`);
    await page.until(inside(`return new URLSearchParams(w.location.search).get('stop') === 'Docs' && w.document.body.dataset.view === 'Docs'`), 'the view the address names');
    await page.run(`location.href = ${JSON.stringify(`${house}/street`)}`);
    await page.until(inside(`return new URLSearchParams(w.location.search).get('stop') === 'Street'`) + ` && location.pathname === ${JSON.stringify(`${house}/Street`)}`, 'the stop of before, as its view');
    // the versions page has an address too
    await page.run(inside(`w.location.href = '/versions.html'; return true`));
    await page.until(`location.pathname === ${JSON.stringify(`${house}/versions`)}`, 'the versions page is in the address');
    await page.run(`location.reload()`);
    await page.until(inside(`return w.location.pathname === '/versions.html'`), 'after a reload, the versions page');
    // an address that names no house of theirs goes home
    await page.run(`location.href = '/worlds/no-such-world/v1/street'`);
    await page.until(`location.pathname === '/worlds'`, 'home');
  } finally { await page.close(); app.stop(); }
});
