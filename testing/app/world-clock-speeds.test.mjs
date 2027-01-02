// A speed the world's clock is given: any number up to 19200 either way (backwards below 0; the box's slider: world-clock-panel.test.mjs), never 0 or more than
// that; and an odd one is printed as a person reads it.
// Run: node --test testing/app/world-clock-speeds.test.mjs        (port 44037)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the clock takes a speed up to 19200 either way, and refuses 0 and more', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44037 });
  try {
    const speed = (n) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: n }] });
    for (const n of [19200, -19200, -1]) { await speed(n); assert.equal(Number((await app.api('GET', '/api/world')).clock.speed), n); }
    for (const n of [0, 19201, -19201]) await assert.rejects(speed(n), /speed/, String(n));
  } finally { app.stop(); }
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
