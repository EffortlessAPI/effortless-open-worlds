// The Fair carries the three counts every visualizer carries (street/scene/factsbar.js): with the Comet picked, the lists hold the facts that name the Comet and
// nothing about Dot's Dogs; let go, the whole world's.
// Run: node --test testing/app/fair-facts-bar.test.mjs        (port 44100)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-facts-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('fair: the stated, follows and defined counts follow what is picked: with the Comet picked, its facts and none of Dot\'s Dogs', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44100, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44100/fair/');
  try {
    await page.size(1500, 900);
    await page.until(`document.querySelectorAll('#world-facts .fact-count').length === 3`, 'the three counts');
    await page.run(`window.fair.facts.open('stated'); true`);
    await page.until(`document.querySelectorAll('#facts-pop li.fact').length > 0`, 'the stated list open');
    const whole = await page.run(`document.querySelectorAll('#facts-pop li.fact').length`);
    assert.equal(await page.run('window.fair.facts.all().stated.length'), whole, 'the whole world\'s facts while nothing is picked');
    await page.run(`window.fair.pick('Comet'); true`);
    await page.until(`document.querySelectorAll('#facts-pop li.fact').length < ${whole}`, 'the list follows the one picked');
    const mine = await page.run(`[...document.querySelectorAll('#facts-pop li.fact')].map((li) => li.dataset.fact)`);
    assert.ok(mine.length, 'the Comet has facts');
    assert.ok(mine.every((k) => k.split('|').includes('Comet')), 'every fact names the Comet');
    assert.ok(!mine.some((k) => k.split('|').includes('DotsDogs')), 'nothing about Dot\'s Dogs');
  } finally { await page.close(); await app.stop(); }
});
