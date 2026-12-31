// The world's clock box, laid out calmly (owner, 2026-12-27, of a screenshot of it: "The time window needs to be better designed. We need to be able to set
// the time. But also copy/paste that time. The speed should be a slider rather than a series of buttons. And all of the wrapping is kind of distracting at
// this point."). The time can be copied as an ISO instant and a time pasted to set it; the speed is a slider over the world's speeds; the wind steps, the
// speed and the set line each stay on one line, at the band's usual width and on a phone 360 px wide.
// Run: node --test testing/app/world-clock-panel.test.mjs        (port 44391)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44391;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const POP = `document.querySelector('.world-clock .clock-pop')`;
const clockOf = async (app) => (await app.api('GET', '/api/world')).clock;

async function openBox(page) {
  await page.until(`!!window.worldClock && !!document.querySelector('.world-clock .clock-open')`, 'the band\'s clock');
  await page.until(`!!window.worldClock.state()`, 'the clock read from the world');
  if (await page.run(`${POP}.hidden`)) await page.run(`document.querySelector('.world-clock .clock-open').click()`);
  await page.until(`!${POP}.hidden`, 'the clock\'s box open');
}

test('the speed is a slider over 1, 2, 5, 10 and 60 times, said as it moves, and set when it is let go', { timeout: 120000 }, async () => {
  const app = await startApp({ port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`);
  try {
    await page.size(1500, 800);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-25T18:05:18Z', running: true, speed: 1 }] });
    await openBox(page);
    const SLIDER = `document.querySelector('.world-clock input[type="range"].clock-speed')`;
    assert.ok(await page.run(`!!${SLIDER}`), 'the speed is a slider (a range input), not a row of buttons');
    assert.equal(await page.run(`document.querySelectorAll('.world-clock button[data-speed]').length`), 0, 'no row of speed buttons');
    assert.equal(await page.run(`${SLIDER}.dataset.speeds`), '1,2,5,10,60');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.world-clock .clock-marks span')].map((s) => s.textContent)`), ['1×', '2×', '5×', '10×', '60×'], 'its stops are marked under it');
    await page.until(`!${SLIDER}.disabled && ${SLIDER}.value === '0'`, 'the slider at 1×');
    // moved to the third stop: the label says 5× at once, before anything is sent
    await page.run(`(() => { const s = ${SLIDER}; s.value = '2'; s.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
    assert.equal(await page.run(`document.querySelector('.world-clock .clock-speed-now').textContent`), '5×', 'the speed is said while the slider moves');
    assert.equal(Number((await clockOf(app)).speed), 1, 'moving is not setting');
    await sleep(600);      // (the box draws itself four times a second: a slider being moved is not put back)
    assert.equal(await page.run(`${SLIDER}.value`), '2', 'the slider stays where it was moved to');
    await page.run(`(() => { ${SLIDER}.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    for (let i = 0; i < 40 && Number((await clockOf(app)).speed) !== 5; i++) await sleep(150);
    assert.equal(Number((await clockOf(app)).speed), 5, 'let go at the third stop, the world\'s clock runs 5 times as fast');
    // the last stop: 60
    await page.until(`!${SLIDER}.disabled`, 'the slider ready again');
    await page.run(`(() => { const s = ${SLIDER}; s.value = '4'; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    for (let i = 0; i < 40 && Number((await clockOf(app)).speed) !== 60; i++) await sleep(150);
    assert.equal(Number((await clockOf(app)).speed), 60);
    // Stop and Run stay a button beside it
    await page.until(`!document.querySelector('.world-clock .clock-run').disabled`, 'the run button ready');
    await page.run(`document.querySelector('.world-clock .clock-run').click()`);
    for (let i = 0; i < 40 && (await clockOf(app)).running; i++) await sleep(150);
    assert.equal((await clockOf(app)).running, false, 'Stop stops the clock');
    // a speed set from outside (3.188...) puts the slider at the nearest stop and is said with one decimal
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 3.1882671767894153 }] });
    await page.run(`window.worldClock.read()`);
    await page.until(`document.querySelector('.world-clock .clock-speed-now').textContent === '3.2×'`, 'the odd speed said as 3.2×');
    assert.equal(await page.run(`${SLIDER}.value`), '2', 'and the slider at the nearest stop by ratio, 5×');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});

test('the time is copied as an ISO instant, and a pasted time sets the clock (ISO, or the date and time as the box shows them)', { timeout: 120000 }, async () => {
  const app = await startApp({ port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`);
  try {
    await page.size(1500, 800);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-25T18:05:18Z', running: false }] });
    await openBox(page);
    await page.run(`window.worldClock.read()`);
    await page.until(`document.querySelector('.world-clock .clock-big').textContent === '6:05:18 PM'`, 'the box showing 6:05:18 PM');
    // the time and the day are text a person can select
    assert.notEqual(await page.run(`getComputedStyle(document.querySelector('.world-clock .clock-big')).userSelect`), 'none');
    assert.equal(await page.run(`document.querySelector('.world-clock .clock-day').textContent`), '2026-12-25');
    // Copy gives the whole instant (the page's clipboard is the test's here: a headless browser has none to read back)
    await page.run(`(() => { window.__copied = []; navigator.clipboard.writeText = (t) => { window.__copied.push(t); return Promise.resolve(); }; return true; })()`);
    await page.run(`document.querySelector('.world-clock .clock-copy').click()`);
    await page.until(`window.__copied.length === 1`, 'something copied');
    assert.deepEqual(await page.run(`window.__copied`), ['2026-12-25T18:05:18Z']);
    await page.until(`document.querySelector('.world-clock .clock-copy').textContent.includes('Copied')`, 'the button saying it copied');
    // a pasted ISO instant, Enter: the clock is set to it
    const PASTE = `document.querySelector('.world-clock .clock-set input[name="paste"]')`;
    const paste = (text) => page.run(`(() => { const i = ${PASTE}; i.focus(); i.value = ${JSON.stringify(text)}; i.dispatchEvent(new Event('input', { bubbles: true })); i.form.requestSubmit(); return true; })()`);
    await paste('2026-12-24T07:30:00Z');
    for (let i = 0; i < 40 && (await clockOf(app)).now !== '2026-12-24T07:30:00.000Z'; i++) await sleep(150);
    assert.equal(new Date((await clockOf(app)).now).toISOString(), '2026-12-24T07:30:00.000Z', 'the pasted instant set the clock');
    // what a person selects and copies off the box itself ("6:05:18 PM 2026-12-25") is read too
    await paste('6:05:18 PM 2026-12-25');
    for (let i = 0; i < 40 && new Date((await clockOf(app)).now).toISOString() !== '2026-12-25T18:05:18.000Z'; i++) await sleep(150);
    assert.equal(new Date((await clockOf(app)).now).toISOString(), '2026-12-25T18:05:18.000Z', 'the time as the box shows it set the clock');
    // something that is no time: said plainly, and the clock is left as it was
    await paste('next tuesday');
    await page.until(`!document.querySelector('.world-clock .clock-error').hidden`, 'a message under the box');
    assert.match(await page.run(`document.querySelector('.world-clock .clock-error').textContent`), /cannot read “next tuesday” as a time/);
    assert.equal(new Date((await clockOf(app)).now).toISOString(), '2026-12-25T18:05:18.000Z', 'nothing was set');
    // the browser's own date and time chooser is still there, beside the field: what it chooses is put in the field, set by Set
    const PICKER = `document.querySelector('.world-clock .clock-set input[type="datetime-local"]')`;
    assert.ok(await page.run(`!!${PICKER} && !!document.querySelector('.world-clock .clock-set .clock-pick')`), 'a calendar button and its date and time chooser');
    // (a press on the calendar lands on the chooser itself: a button asking for it is refused in a frame of another site, where a published world is)
    assert.ok(await page.run(`(() => { const r = document.querySelector('.world-clock .clock-set .clock-pick').getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === ${PICKER}; })()`), 'the press on the calendar lands on the chooser');
    await page.run(`(() => { const p = ${PICKER}; p.value = '2026-12-26T09:15:30'; p.dispatchEvent(new Event('input', { bubbles: true })); p.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    assert.equal(await page.run(`${PASTE}.value`), '2026-12-26T09:15:30Z', 'the chosen time is written in the field as an instant');
    assert.equal(await page.run(`document.querySelector('.world-clock .clock-error').hidden`), true, 'the message went when a time was chosen');
    await page.run(`document.querySelector('.world-clock .clock-set button[type="submit"]').click()`);
    for (let i = 0; i < 40 && new Date((await clockOf(app)).now).toISOString() !== '2026-12-26T09:15:30.000Z'; i++) await sleep(150);
    assert.equal(new Date((await clockOf(app)).now).toISOString(), '2026-12-26T09:15:30.000Z', 'Set set the chosen time');
    // the wind steps still wind it
    await page.until(`!document.querySelector('.world-clock [data-by="600"]').disabled`, 'the wind steps ready');
    await page.run(`document.querySelector('.world-clock [data-by="600"]').click()`);
    for (let i = 0; i < 40 && new Date((await clockOf(app)).now).toISOString() !== '2026-12-26T09:25:30.000Z'; i++) await sleep(150);
    assert.equal(new Date((await clockOf(app)).now).toISOString(), '2026-12-26T09:25:30.000Z', '+10 min wound it on ten minutes');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});

test('nothing in the clock\'s box wraps, at the band\'s usual width and 360 px wide, and the box is whole on the screen', { timeout: 120000 }, async () => {
  const app = await startApp({ port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`);
  try {
    for (const [w, h] of [[1500, 800], [360, 740]]) {
      await page.size(w, h);
      await page.reload();
      await openBox(page);
      await sleep(300);
      const rows = await page.run(`(() => {
        const box = (el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top), mid: Math.round(r.top + r.height / 2), left: r.left, right: r.right }; };
        const all = (sel) => [...document.querySelectorAll(sel)].filter((el) => el.offsetParent !== null).map(box);
        const clipped = [...document.querySelectorAll('.world-clock .clock-pop button, .world-clock .clock-pop output')].filter((el) => el.offsetParent !== null && el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent);
        return { clipped, wind: all('.world-clock .clock-steps button'), speed: all('.world-clock .clock-run, .world-clock .clock-speed, .world-clock .clock-speed-now'),
          set: all('.world-clock .clock-set input[name="paste"], .world-clock .clock-set .clock-pick, .world-clock .clock-set button[type="submit"]'),
          face: all('.world-clock .clock-big, .world-clock .clock-copy'), pop: box(document.querySelector('.world-clock .clock-pop')), width: innerWidth };
      })()`);
      assert.deepEqual(rows.clipped, [], `${w}: no button's words are cut off`);
      assert.equal(rows.wind.length, 6, `${w}: six wind steps`);
      assert.equal(new Set(rows.wind.map((b) => b.top)).size, 1, `${w}: the wind steps are on one line (tops ${rows.wind.map((b) => b.top)})`);
      assert.equal(rows.speed.length, 3, `${w}: Stop, the slider and its label`);
      assert.ok(Math.max(...rows.speed.map((b) => b.mid)) - Math.min(...rows.speed.map((b) => b.mid)) <= 4, `${w}: Stop, the slider and its label are on one line (middles ${rows.speed.map((b) => b.mid)})`);
      assert.equal(rows.set.length, 3, `${w}: the paste field, the calendar and Set`);
      assert.ok(Math.max(...rows.set.map((b) => b.mid)) - Math.min(...rows.set.map((b) => b.mid)) <= 4, `${w}: the paste field, the calendar and Set are on one line (middles ${rows.set.map((b) => b.mid)})`);
      assert.ok(Math.max(...rows.face.map((b) => b.mid)) - Math.min(...rows.face.map((b) => b.mid)) <= 14, `${w}: the time and Copy are on one line`);
      assert.ok(rows.pop.left >= 0 && rows.pop.right <= rows.width, `${w}: the box is whole on the screen (${Math.round(rows.pop.left)}..${Math.round(rows.pop.right)} of ${rows.width})`);
    }
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-31: "Clicking outside of the timewindow should close it like all of the other ones. And there needs to be a today/now link that will
// set the current time to now." The pictures of a world are frames inside the page, whose presses the page hears only as their 'erb-pointer'.
test('a press outside the box closes it, on the page or in a picture beside it, and Now sets the clock to the time it is', { timeout: 120000 }, async () => {
  const app = await startApp({ port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`);
  try {
    await page.size(1500, 800);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-25T18:05:18Z', running: false }] });
    await openBox(page);
    // a real press, low on the left, where a picture's frame is
    await page.until(`document.elementFromPoint(200, 700)?.tagName === 'IFRAME' && !!document.elementFromPoint(200, 700).contentDocument?.querySelector('script')`, 'a picture under the press');
    await sleep(1500);
    await page.click(200, 700);
    await page.until(`${POP}.hidden`, 'the box closed by a press in the picture');
    await openBox(page);
    await page.run(`(() => { document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return true; })()`);
    assert.equal(await page.run(`${POP}.hidden`), true, 'the box closed by a press elsewhere on the page');
    await openBox(page);
    await page.until(`!document.querySelector('.world-clock .clock-today').disabled`, 'Now ready');
    assert.equal(await page.run(`document.querySelector('.world-clock .clock-today').textContent`), 'Now');
    const before = Date.now();
    await page.run(`document.querySelector('.world-clock .clock-today').click()`);
    const off = async () => Math.abs(Date.parse((await clockOf(app)).now) - before);
    for (let i = 0; i < 40 && await off() > 15000; i++) await sleep(150);
    assert.ok(await off() <= 15000, `the clock is at the time it is (${(await clockOf(app)).now})`);
    assert.equal((await clockOf(app)).running, false, 'a stopped clock stays stopped');
    assert.equal(await page.run(`${POP}.hidden`), false, 'the box stays open');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
