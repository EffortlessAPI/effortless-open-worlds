// The pantry's own tomatoes dropped on the soup's ticket: Mara is asked whether they replace the delivered ones; on yes the ticket needs the pantry's and no longer
// the delivery's (so the soup no longer depends on Green Acre), and the jar has left the shelf because a ticket has it now (owner, 2026-12-27: the tomatoes
// "just disappear from the ticket, and stay in the pantry, which is intuitively off-putting"). On no, nothing changes.
// Run: node --test testing/app/kitchen-pantry-swap.test.mjs        (port 44057)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-swap-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const plan = (page) => page.run('window.kitchen.plan()');
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);

test('the pantry tomatoes dropped on the soup ask, replace the delivered ones on yes, and leave the shelf', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44057, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44057/kitchen/');
  await page.size(1500, 1200);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    const soup = async () => (await plan(page)).dishes.find((d) => d.id === 'TomatoSoup');
    assert.deepEqual((await soup()).needs, ['Tomatoes']);
    assert.ok((await soup()).dependsOn.includes('GreenAcre'));
    assert.equal(await page.run('document.querySelectorAll(".ingredient[data-ingredient=PantryTomatoes]").length'), 1, 'the pantry holds its own tomatoes');
    const drop = async () => {
      const jar = await centre(page, '.ingredient[data-ingredient=PantryTomatoes] .jar'), at = await centre(page, '.dish[data-dish=TomatoSoup] .ticket');
      await page.drag(jar[0], jar[1], at[0], at[1], { steps: 16 });
      await page.until('document.querySelector(".swap-ask")', 'the question');
    };
    // no: nothing changes
    await drop();
    assert.match(await page.run('document.querySelector(".swap-ask p").textContent'), /Tomatoes.*Tomato soup.*Pantry tomatoes/);
    await page.run('document.querySelector(".swap-ask [data-swap-no]").click()');
    assert.deepEqual((await soup()).needs, ['Tomatoes']);
    assert.equal(await page.run('document.querySelectorAll(".ingredient[data-ingredient=PantryTomatoes]").length'), 1);
    // yes: the ticket needs the pantry's tomatoes in place of the delivery's, the soup depends on nobody, the jar is off the shelf
    await drop();
    await page.run('document.querySelector(".swap-ask [data-swap-yes]").click()');
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "TomatoSoup").needs.includes("PantryTomatoes")', 'the pantry tomatoes on the ticket');
    assert.deepEqual((await soup()).needs, ['PantryTomatoes']);
    assert.ok(!(await soup()).dependsOn.includes('GreenAcre'), 'the soup no longer depends on Green Acre');
    await page.until('!document.querySelector(".ingredient[data-ingredient=PantryTomatoes]")', 'the jar gone from the shelf');
    assert.ok(await page.run('!!document.querySelector(".dish[data-dish=TomatoSoup] [data-chip=PantryTomatoes]")'), 'the chip on the ticket');
  } finally { await page.close(); app.stop(); }
});
