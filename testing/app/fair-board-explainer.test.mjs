// The Fair's Dashboard opens the explainer on what the world worked out, as the other views do (found by a frame-by-frame review of the films, 2026-12-24:
// the Dashboard marked its values for the explainer and loaded no explainer, so a value had nothing to press). A worked-out value wears the small i of its
// own after it (dropfact.js whyIcon, never a mark on the value itself: the explainer writes its glyph into what is marked), and the i opens the rule and that
// row's values down to what was stated.
// And the world's counts, fixed at the top right of the page, lay over the Dashboard's values once it was scrolled: on the Dashboard they scroll away with
// the page's head.
// Run: node --test testing/app/fair-board-explainer.test.mjs        (port 44202)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';

const AT = (hms) => `2026-12-20T${hms}Z`;
function familyFair() {
  const hubPath = path.join(tempDir('fair-board-explainer-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a worked-out value on the Dashboard has an i that opens its rule and its row\'s values; the counts do not lie over the Dashboard when it is scrolled', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44202, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  await edit({ op: 'clock', at: AT('15:00:00'), running: false }, ...turnOps('Leo', 'Comet', AT('15:00:00')),
    ...turnOps('Ivy', 'Comet', AT('15:00:00'), turnLabel('Leo', 'Comet', AT('15:00:00'))), ...turnOps('Max', 'Comet', AT('15:00:05'), turnLabel('Ivy', 'Comet', AT('15:00:00'))));
  await edit({ op: 'clock', at: AT('15:00:35'), running: false });
  const world = await app.api('GET', '/api/world');
  const page = await openPage(`http://127.0.0.1:${port}/fair/?face=board`, { timeoutMs: 30000 });
  try {
    await page.size(1920, 848);
    await page.until('window.fair?.plan() && !document.getElementById("board").hidden && document.querySelector(".board .park")', 'the Dashboard');
    // Every value the world worked out has its i after it, on the cell of the world's tables that holds it; the value itself is not marked.
    const cells = await page.run(`[...document.querySelectorAll('.board [data-value]')].map((e) => { const i = e.nextElementSibling?.classList.contains('why-icon') ? e.nextElementSibling : null; return [e.dataset.value, e.dataset.erDag || null, i ? i.dataset.erDag : null, i ? i.dataset.erRow : null]; })`);
    assert.ok(cells.length > 40, `the Dashboard shows the world's values (${cells.length})`);
    const derived = cells.filter(([key]) => { const [id, property] = key.split('|'); return world.values.filter((x) => x.individual === id && x.property === property).pop()?.derived; });
    assert.ok(derived.length > 20, `and many of them are worked out (${derived.length})`);
    assert.deepEqual(derived.filter(([, , dag, row]) => !dag || !row).map(([key]) => key), [], 'each worked-out value has an i of its own after it');
    assert.deepEqual(cells.filter(([, own]) => own).map(([key]) => key), [], 'and no value is itself the mark (the explainer writes its glyph into what is marked)');
    // The explainer has taken the marks, and a press on the i of the Comet's turns given opens the rule and the row's values.
    await page.until('[...document.querySelectorAll(".board .why-icon[data-er-dag]")].every((c) => c.dataset.erEnhanced)', 'the explainer has the Dashboard\'s marks', 30000);
    const glyph = `document.querySelector('.board [data-value="Comet|turnsGiven"]').nextElementSibling.querySelector('.dag-cell-fx')`;
    await page.until(`!!${glyph}`, 'the i of the Comet\'s turns given');
    const at = await page.run(`(() => { const r = ${glyph}.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await page.hover(at.x, at.y);
    await page.until(`!!document.querySelector('.dag-hovercard')`, 'the explainer\'s card', 8000);
    // (the row's values are the witness's, which the card computes the first time it opens and draws when it answers: "Computing this row..." until then)
    await page.until(`!!document.querySelector('.dag-hovercard .dag-w-tree')`, 'the row\'s values, once the card\'s witness has answered', 30000);
    const card = await page.run(`document.querySelector('.dag-hovercard').textContent`);
    assert.match(card, /turns/i, 'it is about the turns the ride has given');
    assert.match(card, /3/, 'and holds the value the Dashboard shows');
    assert.equal(await page.run(`document.querySelector('.board [data-value="Comet|turnsGiven"]').textContent`), '3', 'the value reads as the value alone');
    // Scrolled, the world's counts are not over the Dashboard.
    await page.hover(5, 5);
    await page.run('window.scrollTo(0, 500)');
    await new Promise((r) => setTimeout(r, 400));
    const over = await page.run(`(() => { const out = []; const board = document.getElementById('board').getBoundingClientRect();
      for (const s of ['#world-bar', '.world-facts']) { const el = document.querySelector(s); if (!el) continue; const r = el.getBoundingClientRect();
        if (r.width && r.height && r.bottom > Math.max(0, board.top) && r.top < Math.min(innerHeight, board.bottom) && r.bottom > 0) out.push(s + ' at ' + Math.round(r.top) + ' to ' + Math.round(r.bottom)); }
      return { scrolled: scrollY, out }; })()`);
    assert.ok(over.scrolled > 100, `the Dashboard scrolls (${over.scrolled})`);
    assert.deepEqual(over.out, [], 'the counts lie over the Dashboard');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
