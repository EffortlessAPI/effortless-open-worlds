// The Garage can light a CHOSEN set of links and nothing else (owner, 2026-12-21: to explain a conclusion a film lights only the facts it rests on, one after the
// other, never the hover that draws every link a thing has). Video 10 of Small Worlds explains "Ann is served by Rosa" this way: Rosa is repairing the car (stated),
// the car is repaired by Rosa (concluded, the inverse), Ann is served by Rosa (concluded, the chain). window.garage.lightLinks([[subject, property, object], ...]) is the
// shared links widget's light (street/widgets/links.js), as the Fair has it: only those links are drawn, each solid (stated) or dashed (concluded) as the world holds
// it, a thing pointed at does not draw its own over them, and lightLinks([]) lets go.
// Run: node --test testing/app/garage-lights-chosen-links.test.mjs        (port 44037)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function annsBrakes() {
  const hubPath = path.join(tempDir('garage-light-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const centre = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const drawn = (page) => page.run(`[...document.querySelectorAll('#layer-links .relation')].map((g) => [g.dataset.s, g.dataset.o, g.classList.contains('stated') ? 'stated' : 'concluded'].join('|')).sort()`);

test('the garage lights exactly the facts a conclusion rests on, and a hover does not draw the rest over them', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44037, env: { RULEBOOK_PATH: annsBrakes() } });
  const page = await openPage('http://127.0.0.1:44037/garage/');
  try {
    await page.size(1500, 900);
    await page.until(`window.garage?.plan() && window.garage.job('AnnsCar')?.ring`, 'the garage, with the car\'s ring');
    // (the world opens with Rosa at the supplier: put her on the car, as the facts below rest on it)
    await page.run(`window.garage.put('Rosa', { bench: 'RosasGarage' })`);
    await page.run(`window.garage.put('Rosa', { vehicle: 'AnnsCar' })`);
    await page.until(`window.garage.plan().mechanics.find((m) => m.id === 'Rosa').repairs === 'AnnsCar'`, 'Rosa on the car');
    const one = await page.run(`window.garage.lightLinks([['Rosa', 'isRepairing', 'AnnsCar']])`);
    assert.deepEqual(one, [{ s: 'Rosa', o: 'AnnsCar', words: 'is repairing', state: 'stated' }]);
    assert.deepEqual(await drawn(page), ['Rosa|AnnsCar|stated']);
    await page.run(`window.garage.lightLinks([['Rosa', 'isRepairing', 'AnnsCar'], ['AnnsCar', 'isRepairedBy', 'Rosa']])`);
    assert.deepEqual(await drawn(page), ['AnnsCar|Rosa|concluded', 'Rosa|AnnsCar|stated']);
    await page.run(`window.garage.lightLinks([['Rosa', 'isRepairing', 'AnnsCar'], ['AnnsCar', 'isRepairedBy', 'Rosa'], ['Ann', 'isServedBy', 'Rosa']])`);
    assert.deepEqual(await drawn(page), ['AnnsCar|Rosa|concluded', 'Ann|Rosa|concluded', 'Rosa|AnnsCar|stated']);

    // The car pointed at draws every link it has: held off while the chosen ones are lit.
    const car = await page.run(centre('.vehicle[data-vehicle="AnnsCar"] .vehicle-body'));
    await page.hover(car[0], car[1]);
    await new Promise((r) => setTimeout(r, 700));
    assert.equal((await drawn(page)).length, 3, `the car's hover adds nothing: ${await drawn(page)}`);

    // A fact the world does not hold is refused by name, and the lit set stays as it was.
    const refused = await page.run(`(() => { try { window.garage.lightLinks([['Ann', 'isRepairing', 'AnnsCar']]); return 'lit'; } catch (e) { return e.message; } })()`);
    assert.match(refused, /Ann isRepairing AnnsCar/);
    assert.equal((await drawn(page)).length, 3);

    // Let go: nothing is lit, and the hover draws the car's links again.
    await page.run(`window.garage.lightLinks([])`);
    await page.hover(2, 2);
    await page.until('window.garage.related().length === 0', 'nothing lit');
    await page.hover(car[0], car[1]);
    await page.until('window.garage.related().length > 0', 'the car\'s own hover again');
  } finally { await page.close(); app.stop(); }
});
