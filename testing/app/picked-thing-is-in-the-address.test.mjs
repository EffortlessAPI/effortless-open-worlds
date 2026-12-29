// Owner, 2026-12-28: "can we have the currently selected thing be represented in the url, so that if we switch between different views, it knows the view that we have
// selected, and the specific object ... if we select something in the graph, and then switch to the HermiT viewer, that would be the default thing we are looking at."
// A pick in one view is the stop's address (?thing=<id>); the next view opens on it: the validator in the middle of it, another picture with it picked.
// Run: node --test testing/app/picked-thing-is-in-the-address.test.mjs        (port 44878)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('picked-address-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const thingOf = (page) => page.run(`new URLSearchParams(location.search).get('thing')`);
test('what is picked in one view is in the address, and the next view opens on it', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44878, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44878/?stop=Fair', { timeoutMs: 60000 });
  try {
    await page.size(1600, 900);
    const inFrame = (expr) => page.run(`(() => { const w = document.getElementById('stop-editor').contentWindow; return ${expr}; })()`);
    await page.until(`document.getElementById('stop-editor').contentWindow.fair?.plan() && document.querySelectorAll('.step').length > 2`, 'the Fair, and the line of views');
    assert.equal(await thingOf(page), null, 'nothing picked: no thing in the address');
    // a pick in the Fair is in the stop's address
    await inFrame(`w.fair.pick('Max')`);
    await page.until(`new URLSearchParams(location.search).get('thing') === 'Max'`, 'Max in the address');
    // the HermiT validator is the second tab, and opens on Max
    assert.equal(await page.run(`[...document.querySelectorAll('.step')].map((a) => a.textContent.trim())[1]`).then((t) => /HermiT|validator/i.test(t)), true, 'the second tab is the validator');
    await page.run(`document.querySelectorAll('.step')[1].click()`);
    await page.until(`location.search.includes('stop=Validator') && document.getElementById('stop-editor')?.contentWindow?.validator?.thing?.() === 'Max'`, 'the validator opens on Max');
    assert.equal(await thingOf(page), 'Max', 'and the address still names him');
    // a walk in the validator is the next pick: the Fair opens with them picked
    await page.run(`document.getElementById('stop-editor').contentWindow.document.querySelector('.cast-one[data-walk="Nora"]').click()`);
    await page.until(`document.getElementById('stop-editor').contentWindow.validator.thing() === 'Nora' && new URLSearchParams(location.search).get('thing') === 'Nora'`, 'Nora walked to, and in the address');
    await page.run(`[...document.querySelectorAll('.step')].find((a) => /stop=Fair/.test(a.getAttribute('href'))).click()`);
    await page.until(`location.search.includes('stop=Fair') && document.getElementById('stop-editor')?.contentWindow?.fair?.picked?.() === 'Nora'`, 'the Fair opens with Nora picked');
    assert.equal(await thingOf(page), 'Nora');
    // letting go takes it out of the address
    await inFrame(`w.fair.pick(null)`);
    await page.until(`new URLSearchParams(location.search).get('thing') === null`, 'nothing in the address once nothing is picked');
  } finally { await page.close(); app.stop(); }
});
