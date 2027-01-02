// Nothing of a sign is cut off in the Fair, the whole fair or one ride alone in its square (2027-01-01, met filming a fair built by hand: a ride pressed to zoom in, somebody
// turned away, and the left end of the red sign was outside the picture; so was the height board's −, BUSY over a wheel, and the board of the ride next door). Every sign of a ride is whole inside the
// picture, no sign covers another, and its words fit on it.
// Run: node --test testing/app/fair-signs-are-whole.test.mjs        (ports 45122-45124; SHOTS_DIR=<folder> keeps a picture of each)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fairByHand, ride, person, says } from './fair-by-hand.mjs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const NAME = 'The Grand Old Ride', ID = `window.fair.plan().rides.find((r) => r.label === '${NAME}').id`;
const KINDS = [['RollerCoaster', 45122], ['FerrisWheel', 45123], ['Carousel', 45124]];
// The signs with what is wrong with each: out of the picture, over another, or words wider than the sign.
const wrong = (page) => page.run(`(() => { const b = (e) => e.getBoundingClientRect(), svg = document.getElementById('fair'), p = b(svg), bad = [];
  const signs = [...svg.querySelectorAll('.turned-sign, .height-board .step, .height-board > rect, .ride .plate-sign, .busy-sign, .exit-sign, .ride-timer')].filter((e) => e.getBoundingClientRect().width > 0), name = (e) => e.getAttribute('class') + ' "' + e.textContent.slice(0, 30) + '"';
  for (const s of signs) { const r = b(s); if (r.left < p.left || r.right > p.right || r.top < p.top || r.bottom > p.bottom) bad.push('cut off: ' + name(s) + ' ' + [r.left - p.left, p.right - r.right, r.top - p.top, p.bottom - r.bottom].map(Math.round)); }
  const turned = signs.filter((s) => s.matches('.turned-sign'));
  turned.forEach((s, i) => { const r = b(s.querySelector('rect')); for (const t of s.querySelectorAll('text')) { const w = b(t); if (w.left < r.left + 2 || w.right > r.right - 2 || w.top < r.top - 1 || w.bottom > r.bottom + 1) bad.push('too long for its sign: ' + t.textContent); }
    for (const o of turned.slice(i + 1)) { const q = b(o); if (q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top) bad.push('over another: ' + name(s) + ', ' + name(o)); } });
  return { bad, turned: turned.length, busy: !!svg.querySelector('.busy-sign'), boards: signs.filter((s) => s.matches('.height-board > rect')).length / 2 }; })()`);

KINDS.forEach(([kind, port]) => test(`${kind}: every sign is whole with one ride alone and with the whole fair, somebody too short and somebody too tall turned away`, { timeout: 10 * 60 * 1000 }, async () => {
  const name = NAME, fair = await fairByHand(port, { kind, also: ['BusyRide', 'maxHeight', 'maxHeightNow'], rides: [...ride(name, kind, { lasts: 200 }), ...ride('Next door', kind)],
    people: [...person('Nora', 168), ...person('Leo', 130), ...person('Max', 104), ...person('Gus', 210), ...person('Ivy', 124), ...person('Ann', 150), ...person('Bea', 151), ...person('Cy', 152), ...person('Di', 153)] }), { page } = fair;
  try {
    await page.run(`window.fair.pick('${await page.run(ID)}')`);
    await fair.set(says(`${name} board`, 'maxHeight', 190));
    for (const [n, who] of ['Nora', 'Leo', 'Max'].entries()) { await page.run(`window.fair.moveTo('${who}', { ride: ${ID} })`); await page.until(`window.fair.plan().turns.length === ${n + 1}`, `${who} in line`); }
    await fair.at('12:00:16');
    await page.until(`document.querySelectorAll('.turned-sign').length === 1 && document.querySelector('.busy-sign')`, 'Max turned away from a busy ride');
    const look = async (what, signs) => {
      for (const [view, go, boards] of [['alone', `window.fair.zoom(${ID})`, 1], ['whole', 'window.fair.zoom(null)', 2]]) {
        await page.run(go); await wait(700);
        const is = await wrong(page);
        if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, `signs-${kind}-${what}-${view}.png`), { width: 1400, height: 1000 });
        assert.deepEqual([is.bad, is.turned, is.busy, is.boards], [[], signs, true, boards], `${kind}, ${what}, ${view}`);
      }
    };
    await look('one', 1);
    await page.run(`window.fair.moveTo('Gus', { ride: ${ID} })`);
    await fair.at('12:00:24');
    await page.until(`document.querySelectorAll('.turned-sign').length === 2`, 'Gus turned away too');
    await look('two', 2);
    // whoever stands along the bottom of the square stands on no sign
    await page.run(`window.fair.zoom(${ID})`); await wait(500);
    const over = await page.run(`(() => { const b = (e) => e.getBoundingClientRect(), signs = [...document.querySelectorAll('.turned-sign')].map(b), here = window.fair.plan().people.filter((p) => p.where === 'green').map((p) => p.id);
      return here.filter((id) => { const r = b(document.querySelector('.person[data-person="' + id + '"] .hit')); return signs.some((s) => s.left < r.right && s.right > r.left && s.top < r.bottom && s.bottom > r.top); }); })()`);
    assert.deepEqual(over, [], 'nobody stands over a sign');
    const near = await page.run(`(() => { const ps = window.fair.plan().people.filter((p) => p.where !== 'riding').map((p) => ({ id: p.id, ...window.fair.at(p.id) })); return ps.flatMap((p, i) => ps.slice(i + 1).filter((q) => Math.hypot(p.x - q.x, p.y - q.y) < 34).map((q) => p.id + ' and ' + q.id)); })()`);
    assert.deepEqual(near, [], 'nor over anybody');
    assert.ok(await page.run(`window.fair.plan().people.every((p) => window.fair.at(p.id).y > 300 || p.where === 'riding')`), 'and they stand in rows along the bottom, not one over the other up into the sky');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await fair.stop(); }
}));
