// The world's clock box offers speeds in small steps: 1, 2, 5 and 10 times (owner, 2026-12-21, of the Family Fair film: "2x to 10x is too big. It should go
// 2x, 5x, and then maybe 10x as well"); 60 stays for the worlds whose day is hours (The Valley Line, Town Hall). Each is the clock op's speed.
// Run: node --test testing/app/world-clock-speeds.test.mjs        (port 44037)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the clock box offers 1, 2, 5, 10 (and 60), each setting the world\'s speed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44037 });
  const page = await openPage('http://127.0.0.1:44037/v2/?stop=street');
  try {
    await page.size(1500, 800);
    await page.until(`!!window.worldClock && !!document.querySelector('.world-clock .clock-open')`, 'the band\'s clock');
    await page.run(`document.querySelector('.world-clock .clock-open').click()`);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.world-clock [data-speed]')].map((b) => b.dataset.speed)`), ['1', '2', '5', '10', '60']);
    await page.until(`!document.querySelector('.world-clock [data-speed="5"]').disabled`, 'the 5 times button ready');
    await page.run(`document.querySelector('.world-clock [data-speed="5"]').click()`);
    await page.until(`document.querySelector('.world-clock [data-speed="5"]').classList.contains('on')`, '5 times on');
    assert.equal(Number((await app.api('GET', '/api/world')).clock.speed), 5);
  } finally { await page.close(); app.stop(); }
});
