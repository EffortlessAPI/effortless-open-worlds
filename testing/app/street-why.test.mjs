// Every indicator on the street says WHY it is there when it is pointed at (owner, 2026-12-18: "a hover popup for each behavior that explains WHY the UI is doing that ...
// like the fighting symbol, and the balls being juggled, or the BIG sign, etc. The address of the house - explaining why those people live there ... each hover should be
// over a relatively small, very specific INDICATOR of the behavior, rather than the house itself"), and not as a tooltip: "a bespoke popup (like the user popup, but on hover) with an
// arrow pointing to the thing itself, and an explanation", and the big school's lets its size be changed there. The words are the indicator's own data, built from the town's facts.
//
//   node --test testing/app/street-why.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43897;

test('the address plate, the juggler\'s hat and balls, the student\'s cap, the BIG sign and the grade labels each have their own reason', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && document.querySelector('.address-indicator')`, 'the street');
    const texts = (sel) => page.run(`[...document.querySelectorAll(${JSON.stringify(sel)})].map((t) => t.dataset.whyText)`);
    // the household: on the plate, saying why each of them lives there; and not on the house as a whole
    const plates = await texts('.address-indicator');
    assert.ok(plates.length > 0 && plates.every((t) => /live[s]? here/.test(t) && t.includes('\n')), `each plate describes its household: ${plates}`);
    assert.equal(await page.run(`document.querySelectorAll('.house > title').length`), 0, 'the house itself has no hover');
    // the juggler: the hat and the balls, each its own
    const jug = [...await texts('.person .clown'), ...await texts('.person .balls')];
    assert.ok(jug.length >= 2 && jug.every((t) => /juggles: is juggler is true/.test(t)), `the hat and the balls say why: ${jug}`);
    // a juggler wears the balls at the bottom left of the picture, a bus badge's other side
    const side = await page.run(`(() => { const b = document.querySelector('.person .juggle-badge'); if (!b) return null; const r = b.getBoundingClientRect(), ring = b.closest('.person').querySelector('.ring').getBoundingClientRect(); return { left: r.x + r.width / 2 < ring.x + ring.width / 2, below: r.y + r.height / 2 > ring.y + ring.height / 2 }; })()`);
    assert.deepEqual(side, { left: true, below: true }, 'the juggler wears the balls at the bottom left');
    // a student's cap
    const caps = await texts('.person .student-badge');
    assert.ok(caps.length > 0 && caps.every((t) => /is a Student: the town says so/.test(t)), `the cap says why: ${caps}`);
    assert.equal(await page.run(`document.querySelectorAll('.why-target title, .address-indicator title, .neon title, .fight title').length`), 0, 'none of them is a tooltip');
    // pointed at, the plate opens a popup of its own with an arrow to it, above or below it, and it goes when the pointer leaves
    const at = (sel, n = 0) => page.run(`(() => { const r = document.querySelectorAll(${JSON.stringify(sel)})[${n}].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const [px, py] = await at('.address-indicator');
    await page.hover(px, py);
    await page.until(`!document.getElementById('why-pop').hidden`, 'the popup');
    assert.equal(await page.run(`document.querySelector('#why-pop .why-head').textContent`), 'Why they live here');
    assert.match(await page.run(`document.querySelector('#why-pop .why-text').textContent`), /live[s]? here/);
    const geo = await page.run(`(() => { const p = document.getElementById('why-pop').getBoundingClientRect(), a = document.querySelector('.address-indicator').getBoundingClientRect(); return { above: p.bottom <= a.top + 1, below: p.top >= a.bottom - 1, arrow: parseFloat(getComputedStyle(document.getElementById('why-pop')).getPropertyValue('--arrow-x')), width: p.width, ax: a.x + a.width / 2 - p.x }; })()`);
    assert.ok(geo.above || geo.below, 'the popup is beside the plate, not over it');
    assert.ok(Math.abs(geo.arrow - geo.ax) < 16 || geo.arrow === 14 || geo.arrow === geo.width - 14, `its arrow points at the plate (${geo.arrow} vs ${geo.ax})`);
    // moving away less than half an inch keeps it; further closes it
    const nearby = geo.above ? await page.run(`(() => { const p = document.getElementById('why-pop').getBoundingClientRect(); return [p.x + 10, p.y - 25]; })()`) : await page.run(`(() => { const p = document.getElementById('why-pop').getBoundingClientRect(); return [p.x + 10, p.bottom + 25]; })()`);
    await page.hover(nearby[0], nearby[1]);
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await page.run(`document.getElementById('why-pop').hidden`), false, 'still open 25 px from it');
    await page.hover(5, 400);
    await page.until(`document.getElementById('why-pop').hidden`, 'the popup goes');
    // the BIG sign, once the town says a school is big (one student is enough): its popup has the size, and changing it there makes the school small and big again
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 1 } }] });
    await page.until(`document.querySelector('.neon')`, 'the BIG sign');
    const [nx, ny] = await at('.neon');
    await page.hover(nx, ny);
    await page.until(`!document.getElementById('why-pop').hidden && document.querySelector('#why-pop .why-head').textContent === 'Bremen Elementary: BIG school'`, 'the BIG popup');
    assert.match(await page.run(`document.querySelector('#why-pop .why-text').textContent`), /This school is big because it has \d+ students?, and the town says a school with at least 1 is big/);
    const size = () => page.run(`document.querySelector('#why-pop .why-size b').textContent`);
    assert.equal(await size(), '1');
    const press = async (step) => { const [x, y] = await at(`#why-pop [data-why-step="${step}"]`); await page.click(x, y); };
    await press(1);
    await page.until(`document.querySelector('#why-pop .why-head').textContent === 'Bremen Elementary: small school' && !document.querySelector('.neon')`, 'the school is small, the sign gone, the popup still open');
    assert.equal(await size(), '2');
    assert.equal((await app.api('GET', '/api/town')).world.BigSchoolMinSize, 2, 'the town has it');
    await press(-1);
    await page.until(`document.querySelector('#why-pop .why-head').textContent === 'Bremen Elementary: BIG school'`, 'big again');
    assert.equal(await size(), '1');
    // and the grade levels are above the lower windows of a big school (the bus parks below them)
    const place = await page.run(`(() => { const label = document.querySelector('.grade-label'); if (!label) return null; const school = label.closest('g'); const lows = [...school.querySelectorAll('.window')].map((w) => Number(w.getAttribute('y'))); return { label: Number(label.getAttribute('y')), lowest: Math.max(...lows) }; })()`);
    if (place) assert.ok(place.label < place.lowest, `the grade is above the lower windows (${place.label} < ${place.lowest})`);
  } finally { await page.close(); app.stop(); }
});
