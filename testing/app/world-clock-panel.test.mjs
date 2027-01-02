// The world's clock box, laid out calmly (owner, 2026-12-27, of a screenshot of it: "The time window needs to be better designed. We need to be able to set
// the time. But also copy/paste that time. The speed should be a slider rather than a series of buttons. And all of the wrapping is kind of distracting at
// this point."). The time can be copied as an ISO instant and a time pasted to set it; how time goes is one slider (owner, 2027-01-01: paused in the middle,
// seven clicks forwards and seven backwards, and Pause); the speed and the set line each stay on one line, at the band's usual width and on a phone 360 px wide.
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

test('one slider: paused in the middle, faster to the right, backwards to the left, set when it is let go; no other speed buttons', { timeout: 120000 }, async () => {
  const app = await startApp({ port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`);
  try {
    await page.size(1500, 800);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-25T18:05:18Z', running: true, speed: 1 }] });
    await openBox(page);
    const SLIDER = `document.querySelector('.world-clock input[type="range"].clock-speed')`, SAID = `document.querySelector('.world-clock .clock-speed-now').textContent`;
    assert.ok(await page.run(`!!${SLIDER}`), 'the speed is a slider (a range input)');
    assert.equal(await page.run(`document.querySelectorAll('.world-clock button[data-speed], .world-clock button[data-by], .world-clock .clock-run').length`), 0, 'no speed, wind or Run buttons');
    assert.deepEqual(await page.run(`[${SLIDER}.min, ${SLIDER}.max, ${SLIDER}.step]`), ['-7', '7', '1'], 'seven clicks on each side');
    await page.until(`!${SLIDER}.disabled && ${SLIDER}.value === '1'`, 'the slider one click right of the middle: 1×');
    const move = (v, type) => page.run(`(() => { const s = ${SLIDER}; s.value = '${v}'; s.dispatchEvent(new Event('${type}', { bubbles: true })); return true; })()`);
    // every click, as the box says it
    const said = [];
    for (let v = -7; v <= 7; v++) { await move(v, 'input'); said.push(await page.run(SAID)); }
    assert.deepEqual(said, ['−19200×', '−4800×', '−1200×', '−300×', '−60×', '−10×', '−1×', '0×', '1×', '10×', '60×', '300×', '1200×', '4800×', '19200×']);
    assert.equal(Number((await clockOf(app)).speed), 1, 'moving is not setting');
    await sleep(600);      // (the box draws itself four times a second: a slider being moved is not put back)
    assert.equal(await page.run(`${SLIDER}.value`), '7', 'the slider stays where it was moved to');
    const set = async (v, ok, what) => { await move(v, 'input'); await move(v, 'change'); let c; for (let i = 0; i < 40 && !ok((c = await clockOf(app))); i++) await sleep(150); assert.ok(ok(c), `${what}: ${JSON.stringify(c)}`); };
    await set(3, (c) => c.running && Number(c.speed) === 60, 'three clicks right runs 60 times as fast');
    await set(-3, (c) => c.running && Number(c.speed) === -60, 'three clicks left runs 60 times as fast backwards');
    await page.until(`document.querySelector('.world-clock .clock-state').textContent === '−60×'`, 'the chip saying it runs backwards');
    assert.match(await page.run(`document.querySelector('.world-clock .clock-says').textContent`), /^Running backwards, 60×/);
    const before = Date.parse((await clockOf(app)).now); await sleep(1500);
    assert.ok(Date.parse((await clockOf(app)).now) < before, 'the world\'s time goes back');
    await page.run(`document.querySelector('.world-clock .clock-pause').click()`);
    await page.until(`${SLIDER}.value === '0' && ${SAID} === '0×'`, 'Pause puts the slider in the middle');
    assert.equal((await clockOf(app)).running, false);
    await set(1, (c) => c.running && Number(c.speed) === 1, 'one click right is 1×');
    await set(0, (c) => !c.running, 'the middle is paused');
    await page.until(`!document.querySelector('.world-clock .clock-today').disabled`, 'ready');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-25T18:05:18Z' }] });
    await page.run(`window.worldClock.read()`);
    await page.until(`document.querySelector('.world-clock .clock-day').textContent === '2026-12-25' && document.querySelector('.world-clock .clock-big').textContent.startsWith('6:05:18')`, 'stopped at the set time');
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
        return { clipped, speed: all('.world-clock .clock-pause, .world-clock .clock-speed, .world-clock .clock-speed-now'),
          set: all('.world-clock .clock-set input[name="paste"], .world-clock .clock-set .clock-pick, .world-clock .clock-set button[type="submit"]'),
          face: all('.world-clock .clock-big, .world-clock .clock-copy'), pop: box(document.querySelector('.world-clock .clock-pop')), width: innerWidth };
      })()`);
      assert.deepEqual(rows.clipped, [], `${w}: no button's words are cut off`);
      assert.equal(rows.speed.length, 3, `${w}: Pause, the slider and its label`);
      assert.ok(Math.max(...rows.speed.map((b) => b.mid)) - Math.min(...rows.speed.map((b) => b.mid)) <= 4, `${w}: Pause, the slider and its label are on one line (middles ${rows.speed.map((b) => b.mid)})`);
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
