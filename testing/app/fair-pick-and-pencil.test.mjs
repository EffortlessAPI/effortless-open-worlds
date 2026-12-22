// A click on the Fair picks what it is on, and each person, ride and stand has an edit pencil that opens its card, as on the world's graph (owner,
// 2026-12-19: "The click in the fair should select that thing - and it should have an edit pencil just like the main world graph?"). Until this date a
// click opened the card at once. The pencil is the one every visualizer draws (street/scene/pencil.js).
// Run: node --test testing/app/fair-pick-and-pencil.test.mjs        (port 44044)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-pick-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const centre = (sel) => `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const cardOpen = `!!document.getElementById('card-pop') && !document.getElementById('card-pop').hidden`;
const picked = `[...document.querySelectorAll('.thing.picked')].map((el) => el.dataset.thing)`;

test('a click picks a person, a ride or a stand; its pencil opens its card', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44044, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44044/v2/fair/');
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the fair');
    // Every person, ride and stand has a pencil.
    const pencils = await page.run(`[...document.querySelectorAll('.thing')].map((el) => [el.dataset.thing, !!el.querySelector('.pencil')])`);
    assert.deepEqual(pencils.filter(([, has]) => !has), [], 'each has a pencil');

    // A click on a ride picks it, and opens no card.
    const ride = await page.run(centre('.ride[data-ride="BigWheel"] .drop-zone'));
    await page.click(ride[0], ride[1] + 60);
    await page.until(`${picked}.join() === 'BigWheel'`, 'the wheel picked');
    await sleep(400);
    assert.equal(await page.run(cardOpen), false, 'a click picks; it opens no card');
    // A click on a person picks them instead.
    await page.until('window.fair.at("Max")', 'Max on the green');
    const max = await page.run(centre('.person[data-person="Max"] .ring'));
    await page.click(max[0], max[1]);
    await page.until(`${picked}.join() === 'Max'`, 'Max picked');
    assert.equal(await page.run(cardOpen), false, 'and no card');
    // The pencil of the one picked shows, and pressing it opens the card.
    await page.until(`getComputedStyle(document.querySelector('.person[data-person="Max"] .pencil')).opacity === '1'`, 'the pencil of the one picked, showing');
    const pen = await page.run(centre('.person[data-person="Max"] .pencil'));
    await page.click(pen[0], pen[1]);
    await page.until(cardOpen, 'the card, from the pencil');
    // A click on the sky over the fair lets go.
    // (a point of the sky the card does not cover: the card goes where it covers least, which can be the corner)
    const ground = await page.run(`(() => { const r = document.getElementById('fair').getBoundingClientRect(), c = document.getElementById('card-pop').getBoundingClientRect(); return [[12, 12], [r.width - 12, 12], [r.width / 2, 12]].map(([x, y]) => [r.x + x, r.y + y]).find(([x, y]) => x < c.x || x > c.right || y < c.y || y > c.bottom); })()`);
    await page.click(ground[0], ground[1]);
    await page.until(`${picked}.length === 0`, 'nothing picked');
  } finally { await page.close(); app.stop(); }
});
