// The world's clock box offers speeds in small steps: 1, 2, 5 and 10 times (owner, 2026-12-21, of the Family Fair film: "2x to 10x is too big. It should go
// 2x, 5x, and then maybe 10x as well"); 60 stays for the worlds whose day is hours (The Valley Line, Town Hall). Each is the clock op's speed.
// Run: node --test testing/app/world-clock-speeds.test.mjs        (port 44037)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the clock box offers 1, 2, 5, 10 (and 60), each setting the world\'s speed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44037 });
  const page = await openPage('http://127.0.0.1:44037/?stop=street');
  try {
    await page.size(1500, 800);
    await page.until(`!!window.worldClock && !!document.querySelector('.world-clock .clock-open')`, 'the band\'s clock');
    await page.run(`document.querySelector('.world-clock .clock-open').click()`);
    // (since 2026-12-27 the speeds are the stops of a slider: world-clock-panel.test.mjs)
    const SLIDER = `document.querySelector('.world-clock input.clock-speed')`;
    assert.deepEqual(await page.run(`${SLIDER}.dataset.speeds.split(',')`), ['1', '2', '5', '10', '60']);
    await page.until(`!${SLIDER}.disabled`, 'the slider ready');
    await page.run(`(() => { const s = ${SLIDER}; s.value = '2'; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    await page.until(`document.querySelector('.world-clock .clock-speed-now').textContent === '5×' && !${SLIDER}.disabled`, '5 times on');
    assert.equal(Number((await app.api('GET', '/api/world')).clock.speed), 5);
  } finally { await page.close(); app.stop(); }
});

// A speed a caller sets is printed as a person reads it (owner's film, 2026-12-24: the header read "5:40:26 PM 3.1882671767894153×"): at most one decimal.
test('the clock chip prints an odd speed with at most one decimal', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44037 });
  const page = await openPage('http://127.0.0.1:44037/?stop=street');
  try {
    await page.size(1500, 800);
    await page.until(`!!window.worldClock && !!document.querySelector('.world-clock .clock-open')`, 'the band\'s clock');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:40:00Z', running: true, speed: 3.1882671767894153 }] });
    await page.until(`/3\\.2/.test(document.querySelector('.world-clock .clock-state').textContent)`, 'the chip showing the speed');
    const text = await page.run(`document.querySelector('.world-clock .clock-state').textContent`);
    assert.ok(!/\d\.\d\d/.test(text), `the chip says "${text}": more than one decimal`);
    await page.run(`document.querySelector('.world-clock .clock-open').click()`);
    const says = await page.run(`document.querySelector('.world-clock .clock-says').textContent`);
    assert.ok(!/\d\.\d\d/.test(says), `the box says "${says}": more than one decimal`);
  } finally { await page.close(); app.stop(); }
});
