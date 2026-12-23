// A line of the Follows list says why it follows (scene/factsbar.js, from the platform's rule rows), and the rule rows' own sentences are the first world's example ("A parent of a
// parent is a grandparent"). A fact concluded in the garage says what the garage's own axiom does (owner, 2026-12-22, the Garage film: the list under "Ann is served by Rosa" said
// grandparent): the chain as owns, then is repaired by; the inverse as the inverse of owns; the sub property as a kind of comes before.
// Run: node --test testing/app/facts-explain-by-world.test.mjs        (port 44096)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const hubPath = () => {
  const p = path.join(tempDir('facts-explain-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), p);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), p);
  layWorld({ hubPath: p, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return p;
};

test("the Garage's Follows lines explain themselves with the garage's own axioms, not the first world's grandparent", { timeout: 240000 }, async () => {
  const port = 44096, app = await startApp({ port, env: { RULEBOOK_PATH: hubPath() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.size(1500, 900);
    await page.until(`document.querySelectorAll('#world-facts .fact-count').length === 3`, 'the three counts');
    await page.run(`window.garage.put('Rosa', { bench: 'RosasGarage' })`);   // (the world opens with Rosa at the supplier: the chain needs her on the car)
    await page.run(`window.garage.put('Rosa', { vehicle: 'AnnsCar' })`);
    await page.until(`window.garage.facts.all().follows.some((f) => f.key === 'Ann|isServedBy|Rosa')`, 'Ann is served by Rosa');
    const why = async (key) => page.run(`(window.garage.facts.all().follows.find((f) => f.key === ${JSON.stringify(key)})?.rules ?? []).map((r) => r.explanation).join(' / ')`);
    assert.match(await why('Ann|isServedBy|Rosa'), /owns, then is repaired by, gives is served by/, 'the chain, in the garage\'s words');
    assert.match(await why('AnnsCar|isOwnedBy|Ann'), /is owned by is the inverse of owns/, 'the inverse, in the garage\'s words');
    for (const key of ['Ann|isServedBy|Rosa', 'AnnsCar|isOwnedBy|Ann']) assert.doesNotMatch(await why(key), /parent|grandparent|ancestor/i, `${key} says nothing of a family`);
  } finally { await page.close(); await app.stop(); }
});
