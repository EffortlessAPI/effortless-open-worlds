// A page that asked for quiet (window.townHall.lightLinks([], true): a hover or a pick draws no links, for a film that lights only the facts it explains)
// stays quiet after a line of a facts list is pointed at and let go, whether that line is a link or a value (a value lights no link; letting go of it
// used to bring the whole hover of the pick back, thirty arrows nobody can follow: the Town Hall film, REDO #5, 2026-12-22).
// Run: node --test testing/app/facts-bar-quiet.test.mjs        (port 44095)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

test('town hall: after quiet, picking a person and pointing at a value line and a link line and letting go draws no links', { timeout: 240000 }, async () => {
  const hubPath = path.join(tempDir('facts-quiet-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44095, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage('http://127.0.0.1:44095/town-hall/');
  try {
    await page.size(1500, 900);
    await page.until(`document.querySelectorAll('#world-facts .fact-count').length === 3`, 'the three counts');
    await page.run(`window.townHall.lightLinks([], true); window.townHall.pick('Odile'); true`);
    await page.run(`document.querySelector('#world-facts [data-facts="follows"]').click(); true`);
    await page.until(`document.querySelectorAll('#facts-pop li.fact').length > 0`, 'the list');
    assert.equal(await page.run(`window.townHall.related().length`), 0, 'a pick draws nothing while quiet');
    const hover = (key) => page.run(`document.querySelector('#facts-pop li.fact[data-fact=${JSON.stringify(key)}]').dispatchEvent(new PointerEvent('pointerover', { bubbles: true })); true`);
    const leave = () => page.run(`document.getElementById('facts-pop').dispatchEvent(new PointerEvent('pointerleave')); true`);
    const keys = await page.run(`[...document.querySelectorAll('#facts-pop li.fact')].map((li) => li.dataset.fact)`);
    const value = keys.find((k) => /\|voteCount\|/.test(k)), link = keys.find((k) => /\|isVotedForBy\|/.test(k));
    assert.ok(value && link, `a value line and a link line among ${keys.join(', ')}`);
    await hover(value); await leave();
    assert.equal(await page.run(`window.townHall.related().length`), 0, 'a value line pointed at and let go leaves the picture quiet');
    await hover(link);
    await page.until(`window.townHall.related().length === 1`, 'the one link lit');
    await leave();
    await page.until(`window.townHall.related().length === 0`, 'quiet again');
    // the list can stand on the left of the page, so the results board it covers on the right can be read beside it
    const side = () => page.run(`(() => { const r = document.getElementById('facts-pop').getBoundingClientRect(); return r.left + r.width / 2 < innerWidth / 2 ? 'left' : 'right'; })()`);
    assert.equal(await side(), 'right', 'the list is on the right by default');
    await page.run(`window.townHall.facts.place('left'); true`);
    assert.equal(await side(), 'left', 'placed on the left');
    await page.run(`window.townHall.facts.place('right'); true`);
    assert.equal(await side(), 'right', 'and back');
  } finally { await page.close(); await app.stop(); }
});
