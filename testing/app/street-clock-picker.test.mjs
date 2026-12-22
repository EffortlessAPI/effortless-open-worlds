// World Street: the clock opens a picker (owner, 2026-12-19): Pause, 0.5x, 1x, 2x, 5x, 10x, and Morning, Day, Evening, Night.
// A film pauses the day to talk about this moment (while still clicking and explaining), lets the night play at half speed, and jumps
// to a time of day instead of looping the world to cover a cut. Pause is a way of watching, never the world's: only a speed is saved.
//
// Run: node --test testing/app/street-clock-picker.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the clock picks a speed, pauses the day, and goes to a time of day', async () => {
  const app = await startApp({ engine: 'typescript', port: 43288 });
  const page = await openPage('http://127.0.0.1:43288/v2/street/');
  try {
    await page.until(`window.street && street.plan()`, 'the street');
    const click = (sel) => page.run(`document.querySelector(${JSON.stringify(sel)}).click()`);
    assert.equal(await page.run(`document.getElementById('clock-pop').hidden`), true, 'the picker is closed until the clock is pressed');
    await click('#wall-clock');
    assert.equal(await page.run(`document.getElementById('clock-pop').hidden`), false, 'a press of the clock opens it');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#clock-pop [data-speed]')].map((b) => b.dataset.speed)`), ['pause', '0.5', '1', '2', '5', '10']);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#clock-pop [data-when]')].map((b) => b.dataset.when)`), ['morning', 'day', 'evening', 'night']);
    for (const s of [0.5, 5, 1]) { await click(`#clock-pop [data-speed="${s}"]`); assert.equal(await page.run(`street.speed()`), s, `${s}x`); }
    // half speed is a way of watching, like a pause: the world's StreetSpeed is a whole number, and asking it to say 0.5 was refused (a 400 and an error on the street)
    await click('#clock-pop [data-speed="0.5"]'); await new Promise((r) => setTimeout(r, 1500));
    assert.deepEqual(page.errors(), [], 'nothing the page threw');
    assert.equal(await page.run(`street.speed()`), 0.5);
    await click('#clock-pop [data-speed="1"]');
    // pause: the time stands still, and nothing else of the world is saved for it
    await click('#clock-pop [data-speed="pause"]');
    assert.equal(await page.run(`street.paused()`), true);
    const t = await page.run(`street.time()`);
    await new Promise((r) => setTimeout(r, 800));
    assert.equal(await page.run(`street.time()`), t, 'a paused day does not move');
    assert.equal(await page.run(`street.speed()`), 1, 'the speed it will go at again is kept');
    // a time of day is a jump, and the day goes on from there (or stays paused)
    for (const [w, lo, hi] of [['morning', 0.04, 0.12], ['day', 0.3, 0.55], ['evening', 0.55, 0.75], ['night', 0.78, 0.99]]) {
      await click(`#clock-pop [data-when="${w}"]`);
      const u = await page.run(`street.time()`);
      assert.ok(u >= lo && u <= hi, `${w}: ${u}`);
      assert.equal(await page.run(`street.paused()`), true, 'a jump leaves the day paused');
    }
    await click('#clock-pop [data-speed="2"]');
    assert.equal(await page.run(`street.paused()`), false, 'a speed lets the day go on');
    // half speed really is half
    const rate = async (sp) => { await page.run(`(() => { street.setPace(${sp}); street.jump(0.4); street.resume(); window.__t0 = performance.now(); })()`); await new Promise((r) => setTimeout(r, 1500)); return page.run(`(street.time() - 0.4) / ((performance.now() - window.__t0) / 1000)`); };
    const one = await rate(1), half = await rate(0.5);
    const odd = await rate(0.8);
    assert.ok(odd / one > 0.7 && odd / one < 0.9, `a pace the clock does not offer, set by hand (a film timing the day to its words): ${odd / one}`);
    assert.ok(half / one > 0.4 && half / one < 0.6, `half speed: ${half / one}`);
  } finally { await page.close(); app.stop(); }
});
