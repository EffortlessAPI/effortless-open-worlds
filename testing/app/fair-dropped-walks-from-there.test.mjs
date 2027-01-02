// Whoever is let go in the Fair walks from where they were let go (2027-01-01, met filming: somebody let go high on the wheel was back on the green at once, and walked to
// the height board from there, or was at it at once). They come down onto the ground under that place, stand there until the world has answered, and walk to where its
// answer puts them, in the whole fair and in the square of one ride. Every frame of the drawing is read: nobody goes sideways faster than they walk.
// Run: node --test testing/app/fair-dropped-walks-from-there.test.mjs        (port 45128)
import test from 'node:test';
import assert from 'node:assert/strict';
import { fairByHand } from './fair-by-hand.mjs';

const centre = (page, sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const record = (page, id) => page.run(`(() => { window.__frames = []; window.__rec = (window.__rec || 0) + 1; const me = window.__rec;
  const tick = () => { if (window.__rec !== me) return; const a = window.fair.at('${id}'), p = window.fair.plan().people.find((q) => q.id === '${id}'), g = document.querySelector('.person[data-person="${id}"]');
    window.__frames.push({ t: performance.now(), x: a.x, y: a.y, where: p.where, held: g.classList.contains('dragging') }); requestAnimationFrame(tick); }; requestAnimationFrame(tick); return 1; })()`);
const settled = (page, id) => page.until(`(() => { const a = window.fair.at('${id}'); return Math.hypot(a.x - a.tx, a.y - a.ty) < 3; })()`, `${id} where the world puts them`);

test('let go high on the wheel, Nora walks to its height board from under that place; let go on the green she walks from there', { timeout: 10 * 60 * 1000 }, async () => {
  const fair = await fairByHand(45128, { clock: { running: true, speed: 1 } }), { page } = fair;
  const follow = async (why, to, after) => {
    await page.hover(3, 3);
    const from = await centre(page, '.person[data-person="Nora"] .ring');
    await record(page, 'Nora');
    await page.drag(...from, ...to, { steps: 10 });
    await page.until(after, `${why}: the world has answered`);
    await settled(page, 'Nora');
    const frames = await page.run('(window.__rec += 1, window.__frames)'), last = frames.findLastIndex((f) => f.held), let_go = frames[last], then = frames.slice(last + 1);
    const jumps = then.slice(1).map((f, i) => [Math.hypot(f.x - then[i].x), (f.t - then[i].t) / 1000, then[i], f]).filter(([d, s]) => d > 115 * Math.max(s, 0.1) + 4);
    assert.deepEqual(jumps, [], `${why}: nobody goes sideways faster than they walk (let go at ${Math.round(let_go.x)}, ${Math.round(let_go.y)})`);
    assert.ok(Math.abs(then[0].x - let_go.x) < 15, `${why}: she starts from where she was let go (${let_go.x} then ${then[0].x})`);
    const ground = then.findIndex((f) => f.y > 412);
    assert.ok(ground >= 0 && then[ground].t - let_go.t < 600, `${why}: on the ground within a moment, never floating down`);
    assert.ok(then.slice(ground).every((f) => f.y > 405), `${why}: and she stays on it`);
  };
  try {
    for (const view of ['the whole fair', 'the ride alone']) {
      if (view === 'the ride alone') { await page.run(`window.fair.zoom('Ferry')`); await new Promise((r) => setTimeout(r, 600)); }
      const wheel = await page.run(`(() => { const r = document.querySelector('.ride .drop-zone').getBoundingClientRect(); return [r.x + r.width * 0.75, r.y + r.height * 0.3]; })()`);
      await follow(`${view}, high on the wheel`, wheel, `window.fair.plan().people.find((p) => p.id === 'Nora').where === 'check'`);
      const green = await page.run(`(() => { const r = document.querySelector('.ride .drop-zone').getBoundingClientRect(), s = document.getElementById('fair').getBoundingClientRect(); return [r.x + r.width * 0.9, s.bottom - s.height * 0.12]; })()`);
      await follow(`${view}, on the green`, green, `window.fair.plan().people.find((p) => p.id === 'Nora').where === 'green'`);
    }
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await fair.stop(); }
});
