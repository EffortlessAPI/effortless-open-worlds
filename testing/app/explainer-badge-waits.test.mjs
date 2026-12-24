// The explainer's badge does not pop up while the pointer only passes over it (owner, 2026-12-19, of the lists beside a stop: "There are too many
// popups in the facts list ... Get rid of the tooltip explaining how to click. It's intuitive ... make the (f) help a click - not just a hover. Or
// maybe a hover with a 1 second delay? Right now you can't really move your mouse across that page without things popping up and blocking the
// view."). The card opens a second after the pointer rests on the badge, or at once on a click, and no value carries a tooltip on how to use it.
// It is the catalog tool's behaviour (rulebook-to-explainer-dag, attachHoverToGlyph), held here on the page that showed it.
//
// Run: node --test testing/app/explainer-badge-waits.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43868;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ICON = '#inferences li:not(.none) .why-icon';
const centre = (n) => `(() => { const el = document.querySelectorAll(${JSON.stringify(ICON)})[${n}]; el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;
const card = `!!document.querySelector('.dag-hovercard-shell .dag-hovercard')`;

test('the badge\'s card waits a second under the pointer, opens at once on a click, and no value says how to use it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelectorAll(${JSON.stringify(ICON)}).length > 3 && window.EffortlessExplainer && document.querySelector(${JSON.stringify(ICON)} + '.dag-cell, ' + ${JSON.stringify(ICON)}.replace('.why-icon', '.why-icon.dag-cell'))`, 'what follows, with the explainer\'s marks');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.dag-cell[title]')].map((el) => el.title).slice(0, 3)`), [], 'no value carries a tooltip on how to use its badge');

    // Passing over a badge: nothing pops up.
    const [x, y] = await page.run(centre(1));
    await page.hover(2, 2);
    await page.hover(x, y);
    await sleep(400);
    assert.equal(await page.run(card), false, 'the pointer on the badge for under a second opens nothing');
    await page.hover(2, 2);
    await sleep(1000);
    assert.equal(await page.run(card), false, 'and when it moves on, nothing opens later');

    // Resting on it: the card, after a second.
    await page.hover(x, y);
    await page.until(card, 'the card, a second after the pointer rests on the badge');
    await page.hover(2, 2);
    await page.until(`!${card}`, 'the card goes when the pointer leaves').catch(async (e) => {
      // (what the page was in when it did not: the shell, what is at the point the pointer went to, and where the page is scrolled)
      throw new Error(`${e.message}\n${await page.run(`JSON.stringify({ shell: document.querySelector('.dag-hovercard-shell')?.outerHTML.slice(0, 300), at: document.elementFromPoint(2, 2)?.outerHTML.slice(0, 160), scroll: [scrollX, scrollY], size: [innerWidth, innerHeight], icon: ${JSON.stringify([x, y])}, hover: [...document.querySelectorAll(':hover')].map((n) => n.tagName + '.' + n.className).slice(-4) })`)}`);
    });

    // A click: the card at once, and the page stays where it is.
    const [cx, cy] = await page.run(centre(2));
    const where = await page.run('location.href');
    await page.click(cx, cy);
    await sleep(250);
    assert.equal(await page.run(card), true, 'a click opens the card at once');
    assert.equal(await page.run('location.href'), where, 'and goes nowhere');
  } finally { await page.close(); app.stop(); }
});
