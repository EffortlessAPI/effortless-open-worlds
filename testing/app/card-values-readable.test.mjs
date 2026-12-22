// A card's value boxes show a whole date and time (Small Worlds film 10, second cut, owner 2026-12-21: the car's "dropped off at" showed "2026-12-21T11:00:00Z" in a
// box half the card wide that cut off a third of it). The box is as wide as its text needs (graph.js), never wider than the card.
// Run: node --test testing/app/card-values-readable.test.mjs        (ports 43476-43477)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('card-values-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
// Opens the card of `thing` through its pencil and answers each datetime box: its text and whether all of it shows.
const readBoxes = (page, thing, selector) => page.run(`(async () => {
  const p = document.querySelector('${selector}'); p.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }));
  const f = document.querySelector('#card-pop iframe');
  const t0 = Date.now(); let boxes = [];
  while (Date.now() - t0 < 15000) {
    boxes = [...(f.contentDocument?.querySelectorAll('input[data-value]:not([type=checkbox]):not([type=number])') || [])].filter((i) => /^\\d{4}-\\d\\d-\\d\\dT/.test(i.value));
    if (boxes.length) break; await new Promise((r) => setTimeout(r, 200));
  }
  return boxes.map((i) => ({ value: i.value, scrollWidth: i.scrollWidth, clientWidth: i.clientWidth, cardWidth: f.contentDocument.documentElement.clientWidth, right: i.getBoundingClientRect().right }));
})()`);

test('the Garage\'s card for Ann\'s car shows "dropped off at" whole', { timeout: 300000 }, async () => {
  const port = 43476, app = await startApp({ port, env: { RULEBOOK_PATH: world('anns-brakes.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.size(1800, 979);
    await page.until('window.garage?.plan() && document.querySelector(".vehicle .pencil, [data-thing=AnnsCar] .pencil")', 'the car and its pencil');
    await new Promise((r) => setTimeout(r, 1500));
    const boxes = await readBoxes(page, 'AnnsCar', '[data-thing=AnnsCar] .pencil, .vehicle[data-vehicle=AnnsCar] .pencil');
    assert.ok(boxes.length >= 1, 'the car has a datetime box');
    for (const b of boxes) { assert.ok(b.scrollWidth <= b.clientWidth, `${b.value} is cut off: ${JSON.stringify(b)}`); assert.ok(b.right <= b.cardWidth, `${b.value} runs off the card: ${JSON.stringify(b)}`); }
  } finally { await page.close(); app.stop(); }
});

test('a Fair card shows "started riding at" whole', { timeout: 300000 }, async () => {
  // (the Fair as it was, the timed-rides fixture, whose riders state when they started: a card with a datetime box of a person)
  const port = 43477, app = await startApp({ port, env: { RULEBOOK_PATH: world('../testing/fixtures/timed-rides.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Max', property: 'startedRidingAt', value: '2026-12-20T10:00:00Z' }] });
    await page.until('window.fair?.plan() && document.querySelector(".person[data-person=Max] .pencil")', 'Max and his pencil');
    await new Promise((r) => setTimeout(r, 1500));
    const boxes = await readBoxes(page, 'Max', '.person[data-person=Max] .pencil');
    assert.ok(boxes.length >= 1, 'Max has a datetime box');
    for (const b of boxes) { assert.ok(b.scrollWidth <= b.clientWidth, `${b.value} is cut off: ${JSON.stringify(b)}`); assert.ok(b.right <= b.cardWidth, `${b.value} runs off the card: ${JSON.stringify(b)}`); }
  } finally { await page.close(); app.stop(); }
});

test('the Garage\'s clock ring holds its whole word ("+30:00" ran past the ring)', { timeout: 300000 }, async () => {
  const port = 43476, app = await startApp({ port, env: { RULEBOOK_PATH: world('anns-brakes.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.size(1800, 979);
    await page.until('window.garage?.plan() && document.querySelector(".countdown.job .left")?.textContent', 'the ring and its word');
    await new Promise((r) => setTimeout(r, 1000));
    const r = await page.run(`(() => { const g = document.querySelector('.countdown.job'), t = g.querySelector('.left'), c = g.querySelector('.track'); return { text: t.textContent, text_w: t.getBBox().width, inner: 2 * Number(c.getAttribute('r')) - 6 }; })()`);
    assert.ok(r.text_w <= r.inner, `the ring's word is wider than the ring: ${JSON.stringify(r)}`);
  } finally { await page.close(); app.stop(); }
});
