// The explainer's card is a window over the whole page (owner, 2026-12-23, of the Valley Flyer film: the card that opens from the i beside a
// value on a train's profile "needs to be bigger so we can read it ... the popup for the explainer needs to be a floating window that can be
// moved and resized so that the whole help window can be visualized"). The profile is a frame inside the Railway, itself a frame of the stop's
// page, and the card was drawn inside the profile's frame: 360 wide, its rule and its witnessed values never on screen together. Now it is
// drawn on the stop's page, at desktop size; dragged by its head it moves and stays open; its × shuts it.
// Run: node --test testing/app/explainer-window.test.mjs        (port 44160)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function dayOne(prefix) {
  const hubPath = path.join(tempDir(prefix), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('the card of a value on a profile inside the Railway opens on the whole page, big enough to read, moves by its head, stays, and shuts with its ×', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44160, env: { RULEBOOK_PATH: dayOne('explainer-window-') } });
  const page = await openPage('http://127.0.0.1:44160/?stop=Railway', { timeoutMs: 30000 });
  const RAIL = `document.getElementById('stop-editor')?.contentWindow`;
  const CARD = `${RAIL}?.document.querySelector('#card-pop iframe')?.contentWindow`;
  try {
    await page.size(1800, 979);
    // (the clock is after the Flyer's 9:00 departure, so its has left holds: since e1fc9a3 a card in a frame folds a yes/no the world works out as no behind the workings row, and at 8:45 the mark was not on the card)
    await app.api('POST', '/api/world/edit', { ops: [...['subclass', 'symmetric', 'domain', 'subproperty', 'transitive', 'chain', 'inverse'].map((rule) => ({ op: 'rule', rule, on: true })), { op: 'clock', at: '2026-12-21T09:45:00Z', running: false, speed: 10 }] });
    await page.until(`!!${RAIL}?.document.querySelector('.train[data-train="ValleyFlyer"] .pencil')`, 'the Flyer drawn, with its pencil');
    await page.run(`(() => { const p = ${RAIL}.document.querySelector('.train[data-train="ValleyFlyer"] .pencil'); p.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); p.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; })()`);
    await page.until(`!!${CARD}?.document.querySelector('.chip[data-derived="hasLeft"] .why-icon .dag-cell-fx-glyph')`, "the Flyer's profile, its has left with the explainer's i");
    // the i, in the stop page's coordinates (two frames down)
    const at = await page.run(`(() => { const a = document.getElementById('stop-editor').getBoundingClientRect(), f = ${RAIL}.document.querySelector('#card-pop iframe').getBoundingClientRect(),
      g = ${CARD}.document.querySelector('.chip[data-derived="hasLeft"] .why-icon .dag-cell-fx-glyph').getBoundingClientRect(); return { x: a.left + f.left + g.left + g.width / 2, y: a.top + f.top + g.top + g.height / 2 }; })()`);
    await page.hover(at.x, at.y);
    await page.until(`!!document.querySelector('.dag-hovercard-shell .dag-hovercard')`, 'the card, drawn on the stop page (not inside the profile)', 8000);
    assert.equal(await page.run(`${CARD}.document.querySelectorAll('.dag-hovercard').length`), 0, 'nothing of it is drawn inside the profile');
    const box = await page.run(`(() => { const r = document.querySelector('.dag-hovercard').getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; })()`);
    assert.ok(box.width >= 500, `the card is a desktop's, at least 500 wide (it is ${Math.round(box.width)})`);
    assert.ok(await page.run(`/hasLeft, derived/.test(document.querySelector('.dag-hovercard').textContent) && /departs at/.test(document.querySelector('.dag-hovercard').textContent)`), 'it holds the rule and the witnessed values');
    // dragged by its head, it moves with the pointer, and then stays though the pointer goes away
    const head = await page.run(`(() => { const r = document.querySelector('.dag-hovercard-head').getBoundingClientRect(); return { x: r.left + 30, y: r.top + r.height / 2 }; })()`);
    await page.drag(head.x, head.y, head.x + 300, head.y - 100);
    const moved = await page.run(`(() => { const r = document.querySelector('.dag-hovercard').getBoundingClientRect(); return { left: r.left, top: r.top }; })()`);
    assert.ok(Math.abs(moved.left - (box.left + 300)) <= 3 && Math.abs(moved.top - (box.top - 100)) <= 3, `it moved with its head (from ${Math.round(box.left)},${Math.round(box.top)} to ${Math.round(moved.left)},${Math.round(moved.top)})`);
    await page.hover(20, 960); await sleep(1200);
    assert.ok(await page.run(`!!document.querySelector('.dag-hovercard')`), 'moved, it is a window: it stays when the pointer leaves');
    const x = await page.run(`(() => { const r = document.querySelector('.dag-hovercard-x').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await page.click(x.x, x.y); await sleep(300);
    assert.ok(await page.run(`!document.querySelector('.dag-hovercard')`), 'its × shuts it');
  } finally { await page.close(); await app.stop(); }
});
