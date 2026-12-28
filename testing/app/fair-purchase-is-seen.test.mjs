// A purchase you can see happen (owner, 2026-12-22: "the vending needs better animation. There need to be vendors, and the time it takes to go get the hotdog (for
// gran for example) should happen visually"): each stand has its vendor behind the counter; somebody who newly holds something from a stand walks to its counter,
// waits there while the vendor hands it over, and walks on to their place; somebody newly drawn at all comes in from the right of the green first (the side
// the list of what is not drawn is on; owner, 2026-12-23: Gran "walks in from the left side, and it takes about 10 seconds"); a page that opens on
// people already holding things has nobody walk; and an individual dragged out of the "not drawn here" list onto a stand is stated to have bought from it.
// Run: node --test testing/app/fair-purchase-is-seen.test.mjs        (ports 44101-44102)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf, holds } from './world.mjs';
import { openPage, openListFor } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-purchase-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const centre0 = (page, sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const centre = async (page, selector) => { await openListFor(page, selector); return centre0(page, selector); };

test('each stand has its vendor; a page that opens on people already holding things has nobody walk; a purchase newly stated is walked to the counter, handed over, and walked away from', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44101, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44101/fair/');
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the fair');
    // Nobody comes in through the gate on first load: everybody is where the plan puts them from the first frame.
    const first = await page.run(`['Nora', 'Theo', 'Leo', 'Ivy', 'Max'].map((id) => { const a = window.fair.at(id); return a && Math.hypot(a.x - a.tx, a.y - a.ty); })`);
    assert.ok(first.every((d) => d !== null && d < 60), `everybody starts in place: ${first}`);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.vendor-figure')].map((f) => f.dataset.vendorFigure).sort()`), ['CloudNine', 'DotsDogs'], 'a vendor behind each counter');
    // Nora, Theo and Max already hold something at the first look: nobody walks for it (no parade on page load), then or while the page looks again.
    const ids = ['Nora', 'Theo', 'Leo', 'Ivy', 'Max'];
    await new Promise((r) => setTimeout(r, 3500));
    assert.deepEqual(await page.run(`${JSON.stringify(ids)}.map((id) => window.fair.errand(id))`), [null, null, null, null, null], 'nobody is on an errand at the first look');

    // Leo buys a hot dog: stated now, so he walks to Dot's Dogs' counter and the vendor hands it over, then he goes back to the Comet's line.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Leo', property: 'boughtFrom', object: 'DotsDogs' }] });
    await page.until(`window.fair.errand('Leo')?.phase === 'hand'`, 'Leo at the counter, being handed it');
    const stand = await page.run(`window.fair.rideAt('DotsDogs')`), at = await page.run(`window.fair.at('Leo')`);
    assert.ok(Math.abs(at.x - stand.cx) < 70 && Math.hypot(at.x - at.tx, at.y - at.ty) < 5, `Leo stands at the counter of Dot's Dogs (x ${at.x}, the stand's middle ${stand.cx})`);
    assert.equal(await page.run(`document.querySelector('[data-vendor-figure="DotsDogs"] .offer').getAttribute('display')`), 'inline', 'the vendor holds it out');
    assert.equal(await page.run(`document.querySelector('[data-vendor-figure="CloudNine"] .offer').getAttribute('display')`), 'none', 'the other vendor does not');
    await page.until(`window.fair.errand('Leo') === null`, 'the hand-over done');
    await page.until(`(() => { const a = window.fair.at('Leo'); return a && Math.hypot(a.x - a.tx, a.y - a.ty) < 3; })()`, 'Leo in his place again');
    const back = await page.run(`window.fair.at('Leo')`);
    assert.ok(Math.abs(back.x - stand.cx) > 150, 'and he has walked on, away from the counter');
    assert.equal(await page.run(`window.fair.plan().people.find((p) => p.id === 'Leo').holds.length`), 1, 'holding what he bought');
  } finally { await page.close(); await app.stop(); }
});

test('Gran, in the world with her name and face and nothing else, is in the "not drawn here" list; dragged onto a stand she bought from it, and once the world says she is a person she comes in from the right, walks the short way to the counter and is handed it', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44102, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44102/fair/');
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".person").length === 5', 'the fair');
    const gran = (await worldOf(app)).individuals.find((i) => i.label === 'Gran')?.id;
    assert.equal(gran, 'Gran', 'Gran is in the Family Fair from the start');
    await page.until(`!!document.querySelector('.unknown[data-unknown=${JSON.stringify(gran)}]')`, 'Gran in the list of what is not drawn');
    const from = await centre(page, `.unknown[data-unknown=${JSON.stringify(gran)}]`), to = await centre(page, '.vendor[data-vendor="DotsDogs"] .drop-zone');
    await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
    await page.until(`window.fair.at(${JSON.stringify(gran)}) !== null`, 'Gran drawn');
    const first = await page.run(`window.fair.at(${JSON.stringify(gran)})`);
    assert.ok(holds(await worldOf(app), gran, 'boughtFrom', 'DotsDogs'), 'bought from, stated');
    const candy = await page.run(`window.fair.rideAt('CloudNine')`);
    assert.ok(first.x > candy.x + candy.w, `she comes in from the right, past the last stand (x ${first.x}; Cloud Nine ends at ${candy.x + candy.w})`);
    await page.until(`window.fair.errand(${JSON.stringify(gran)})?.phase === 'hand'`, 'Gran at the counter, being handed it');
    const stand = await page.run(`window.fair.rideAt('DotsDogs')`), at = await page.run(`window.fair.at(${JSON.stringify(gran)})`);
    assert.ok(Math.abs(at.x - stand.cx) < 70, 'at Dot\'s Dogs');
    await page.until(`window.fair.errand(${JSON.stringify(gran)}) === null`, 'handed over');
  } finally { await page.close(); await app.stop(); }
});
