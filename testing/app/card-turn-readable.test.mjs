// A turn's card is readable in a 1920 x 1080 film (Max film, 2026-12-22): it listed every kind of fact of the world, most of them empty rows with a "+", so the card's
// fit shrank it to about 40-45% and its values (joined the line at, the stage, seconds left) could not be read. A kind of fact with no value on the individual whose
// domain is not one of its classes (or none is stated) sits behind ONE row that opens them; kinds whose domain is one of its classes stay listed. (The 0.78: the turn's own
// 28 derived values are real rows; 0.80 measured, against 0.63 with every kind listed.)
// Run: node --test testing/app/card-turn-readable.test.mjs        (port 44215)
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
  const hubPath = path.join(tempDir('card-turn-readable-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAME = 'document.querySelector("#card-pop iframe")';

test('a turn\'s card at 1920 x 1080 is at full size, with its stage and seconds left in view', { timeout: 300000 }, async () => {
  const port = 44215, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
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
    await new Promise((r) => setTimeout(r, 2500));      // (many ticks of the card's fit)
    const got = await page.run(`(() => {
      const f = ${FRAME}, d = f.contentDocument, dlg = d.getElementById('person-pop'), fr = f.getBoundingClientRect(), vh = innerHeight;
      const rows = [...dlg.querySelectorAll('.facts li')].filter((li) => li.checkVisibility({ contentVisibilityAuto: true })).map((li) => ({ w: li.querySelector('.wording')?.textContent.trim(), plus: !!li.querySelector('.fact-plus'), chips: li.querySelectorAll('.chip, input').length, bottom: li.getBoundingClientRect().bottom * Number(f.dataset.scale || 1) + fr.top }));
      return { scale: Number(f.dataset.scale || 1), rows: rows.length, empty: rows.filter((r) => !r.chips).length, vh, wordings: rows.map((r) => r.w), shown: Object.fromEntries(rows.filter((r) => r.chips).map((r) => [r.w, true])), more: !!dlg.querySelector('.kinds-more'), inView: rows.filter((r) => r.chips).every((r) => r.bottom <= vh) };
    })()`);
    console.log(JSON.stringify(got));
    await page.shot('/private/tmp/claude-502/s/661955676885/scratchpad/turn-card.png', { width: 1920, height: 1080 });
    assert.ok(got.scale >= 0.78, `the turn's card is readable (not shrunk to half) ${JSON.stringify(got)}`);
    assert.ok(got.shown['stage'] && got.shown['seconds left in its stage'] && got.shown['joined the line at'] && got.shown['reaches the front at'], `the turn's own values are listed ${JSON.stringify(got)}`);
    assert.ok(got.more, `the kinds that do not fit a turn wait behind one row ${JSON.stringify(got)}`);
    assert.ok(got.inView, `every value of the turn is in view ${JSON.stringify(got)}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
