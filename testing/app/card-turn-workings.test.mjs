// A turn's card shows what a person reads, and folds the world's helper values behind the one "another kind of fact" row (owner, 2026-12-22, the Max film):
// "seconds since joining, if first in its line", "1 if turned away" and the like are worked out for the world's own arithmetic (Properties.IsAWorking, a world file's
// `working: true`), and a moment on the world's day reads as a time of day (14:59:55), as the Fair's Dashboard shows it. The values are still the world's: GET /api/world
// carries every one, and the Dashboard reads them.
// Run: node --test testing/app/card-turn-workings.test.mjs        (port 44217)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { ridingAt } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('card-turn-workings-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAME = 'document.querySelector("#card-pop iframe")';


test('a turn\'s card folds the world\'s helper values behind one row and shows its moments as times of day', { timeout: 300000 }, async () => {
  const port = 44217, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1920, 1080);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const now = '2026-12-20T15:00:00Z';
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: now, running: false }, ...ridingAt('Nora', 'BigWheel', now)] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().people.find((p) => p.id === "Nora").where === "riding" && document.querySelector(\'.countdown[data-countdown="Nora"] .pencil\')', 'Nora riding');
    const turn = await page.run('window.fair.plan().people.find((p) => p.id === "Nora").turn.id');
    await page.run('document.querySelector(\'.countdown[data-countdown="Nora"] .pencil\').dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true }))');
    await page.until(`!!${FRAME}.contentDocument?.querySelector('#person-pop[open] .person[data-id=${JSON.stringify(turn)}]')`, 'the turn\'s card');
    await new Promise((r) => setTimeout(r, 2500));
    const got = await page.run(`(() => {
      const f = ${FRAME}, d = f.contentDocument, dlg = d.getElementById('person-pop');
      const shown = [...dlg.querySelectorAll('.facts li')].filter((li) => li.checkVisibility({ contentVisibilityAuto: true }) && li.querySelector('.chip, input')).map((li) => ({ w: li.querySelector('.wording')?.textContent.trim(), v: [...li.querySelectorAll('.chip')].map((c) => c.firstChild?.textContent ?? c.textContent).join('|'), text: li.textContent }));
      const folded = [...dlg.querySelectorAll('.kinds-more li')].map((li) => li.querySelector('.wording')?.textContent.trim());
      return { scale: Number(f.dataset.scale || 1), shown, folded, scaleAttr: f.dataset.scale };
    })()`);
    console.log(JSON.stringify({ scale: got.scale, shown: got.shown.map((r) => r.w), folded: got.folded }));
    const words = got.shown.map((r) => r.w);
    for (const helper of ['seconds since joining, if first in its line', 'seconds since its line began', '1 if turned away', '1 if ridden and through', 'the height check takes (seconds)', 'the ride takes (seconds)', 'the way out takes (seconds)'])
      assert.ok(!words.includes(helper) && got.folded.includes(helper), `${helper}: a helper value waits behind the one row ${JSON.stringify(got)}`);
    for (const wanted of ['joined the line at', 'reaches the front at', 'height check done at', 'ride ends at', 'through the exit at', "the rider's height (cm)", "the ride's minimum height (cm)", 'stage', 'seconds left in its stage', 'the whole turn (seconds)'])
      assert.ok(words.includes(wanted), `${wanted} stays on the card ${JSON.stringify(words)}`);
    const moments = got.shown.filter((r) => ['reaches the front at', 'height check done at', 'ride ends at', 'through the exit at', 'its stage ends at'].includes(r.w));
    assert.ok(moments.length >= 4 && moments.every((r) => /\d\d:\d\d:\d\d/.test(r.text) && !/\d{4}-\d\d-\d\d/.test(r.text)), `a moment of the world's day is a time of day ${JSON.stringify(moments)}`);
    // the world still holds every one of them, for the Dashboard and the tables
    const world = await app.api('GET', '/api/world');
    assert.ok(world.values.some((v) => v.individual === turn && v.property === 'waitedIfFirst') && world.values.some((v) => v.individual === turn && v.property === 'doneUnit'), 'the world still has the helper values');
    await page.shot('/private/tmp/claude-502/s/661955676885/scratchpad/turn-card-after.png', { width: 1920, height: 1080 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
