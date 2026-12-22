// The three counts every visualizer carries (app/public/street/scene/factsbar.js; owner, 2026-12-22: "a Statements, Conclusions drop down like the town tab
// has, so that if something is 'active' on the screen (either from the graph or the visualizer itself) we can hover over those and see those facts
// highlighted"): what is stated, what follows, what is defined. Each count opens its list; while something is picked each list is the facts that name it; a line
// of a list pointed at is lit on the picture (and nothing else), and let go the picture is as it was.
// Run: node --test testing/app/visualizers-facts-bar.test.mjs        (ports 44091-44099)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const hubOf = (file) => {
  const hubPath = path.join(tempDir('facts-bar-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};
// [page, the world it shows, its window.<name>, port]
const VISUALIZERS = [['garage', 'rosas-garage.world.json', 'garage', 44091], ['kitchen', 'corner-kitchen.world.json', 'kitchen', 44092], ['railway', 'valley-line.world.json', 'railway', 44093], ['town-hall', 'town-hall.world.json', 'townHall', 44094], ['family-tree', 'linden-family.world.json', 'familyTree', 44095]];

for (const [dir, file, name, port] of VISUALIZERS) {
  test(`${dir}: the stated, follows and defined counts open their lists, follow what is picked, and a line pointed at is lit on the picture`, { timeout: 240000 }, async () => {
    const app = await startApp({ port, env: { RULEBOOK_PATH: hubOf(file) } });
    const page = await openPage(`http://127.0.0.1:${port}/${dir}/`);
    try {
      await page.size(1500, 900);
      await page.until(`document.querySelectorAll('#world-facts .fact-count').length === 3`, 'the three counts');
      const world = await app.api('GET', '/api/world');
      const counts = await page.run(`[...document.querySelectorAll('#world-facts .fact-count')].map((b) => [b.dataset.facts, Number(b.querySelector('b').textContent)])`);
      assert.deepEqual(counts.map(([k]) => k), ['stated', 'follows', 'defined']);
      const stated = world.links.filter((l) => l.stated).length + world.isA.filter((m) => m.stated).length + world.values.filter((v) => !v.derived).length;
      assert.equal(counts[0][1], stated, 'the count of what is stated is the world\'s own');
      assert.ok(counts[1][1] > 0, 'something follows');

      // Pointed at (here, clicked), a count opens its list: one line for each fact it counts.
      await page.run(`document.querySelector('#world-facts [data-facts="follows"]').click(); true`);
      await page.until(`!document.getElementById('facts-pop').hidden`, 'the list opens');
      const all = await page.run(`document.querySelectorAll('#facts-pop li.fact').length`);
      assert.equal(all, counts[1][1], 'the list has a line for each conclusion');

      // Picked (on the picture, as the graph beside a stop picks too): the list is the facts that name it, and fewer than the whole world's.
      const who = world.links.find((l) => l.concluded && !l.stated)?.subject;
      assert.ok(who, 'a conclusion to follow');
      await page.run(`window.${name}.pick(${JSON.stringify(who)}); true`);
      await page.until(`document.querySelectorAll('#facts-pop li.fact').length < ${all}`, 'the list follows the one picked');
      const mine = await page.run(`[...document.querySelectorAll('#facts-pop li.fact')].map((li) => li.dataset.fact)`);
      assert.ok(mine.length && mine.every((k) => k.split('|').some((x) => x === who)), `every line names ${who}`);

      // A line pointed at is lit: only its link is drawn, with its words; let go, nothing is (nobody is picked).
      const link = mine.find((k) => { const [s, p, o] = k.split('|'); return world.links.some((l) => l.subject === s && l.property === p && l.object === o); });
      assert.ok(link, 'a link among them');
      await page.run(`window.${name}.pick(null); true`);                 // (let go of the pick: the whole world's list again)
      await page.until(`document.querySelectorAll('#facts-pop li.fact').length === ${all}`, 'the whole list again');
      assert.equal(await page.run(`window.${name}.related().length`), 0, 'nothing is drawn while nothing is picked or pointed at');
      await page.run(`document.querySelector('#facts-pop li.fact[data-fact=${JSON.stringify(link)}]').dispatchEvent(new PointerEvent('pointerover', { bubbles: true })); true`);
      await page.until(`window.${name}.related().length === 1`, 'the one fact lit');
      const [s, , o] = link.split('|'), lit = (await page.run(`window.${name}.related()`))[0];
      assert.deepEqual([lit.s, lit.o], [s, o], 'the lit line joins the fact\'s two ends');
      await page.run(`document.getElementById('facts-pop').dispatchEvent(new PointerEvent('pointerleave')); true`);
      await page.until(`window.${name}.related().length === 0`, 'let go');
    } finally { await page.close(); await app.stop(); }
  });
}
