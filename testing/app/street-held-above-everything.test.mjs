// From filming the School view (2027-01-01): somebody dragged onto a school was drawn behind its wall while they were held, seen through its windows and its door alone. Whoever
// stands where a school's wall is was taken to be inside it, the one in the hand too; and a child on the bus stayed at its window while they were dragged.
// Whoever is held is where the pointer is, whole, above everything the street draws, until the world has answered the drop.
// Run: node --test testing/app/street-held-above-everything.test.mjs        (port 45082; SHOTS_DIR=<folder> keeps a picture)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf, worldOf, holds, worldSays } from './world.mjs';

const PORT = 45082, pause = (ms) => new Promise((r) => setTimeout(r, ms));

test('somebody held over a school, and somebody taken off the bus, is whole, at the pointer, and above all else the street draws', { timeout: 180000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, { op: 'view', id: 'Street', on: true }, ...['Dev', 'Elsie', 'Ada'].map((label) => ({ op: 'join', label, portrait: label })), { op: 'join', label: 'Hill School' });
  await change(app, { op: 'bring', terms: ['attends', 'School', 'Student', 'BigSchool', 'BigSchoolStudent', 'Person'] });
  const school = (await worldOf(app)).individuals.find((i) => i.label === 'Hill School').id;
  await change(app, { op: 'state', subject: 'Ada', property: 'isA', object: 'Person' }, ...['Dev', 'Elsie'].map((who) => ({ op: 'state', subject: who, property: 'attends', object: school })), { op: 'set', values: { BigSchoolMinSize: 2 } });
  const page = await openPage(`http://127.0.0.1:${PORT}/street/?backend=typescript`, { timeoutMs: 60000 });
  // Of somebody: how far from a point they are drawn, whether only a part of them shows, and what the street draws after them (so, over them).
  const seen = (who, [x, y]) => page.run(`(() => { const g = document.querySelector('.person[data-person="${who}"]'), wrap = g.parentElement, r = g.querySelector('.ring').getBoundingClientRect(), svg = document.getElementById('street');
    const over = [...svg.querySelectorAll('rect, circle, path, polygon, image, text')].filter((el) => !wrap.contains(el) && !el.closest('defs') && wrap.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    return { away: Math.round(Math.hypot(r.x + r.width / 2 - ${x}, r.y + r.height / 2 - ${y})), clipped: wrap.hasAttribute('clip-path'), over: over.length }; })()`);
  const middle = (sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const whole = async (who, at) => { await pause(300); const s = await seen(who, at); assert.deepEqual({ ...s, away: s.away < 20 }, { away: true, clipped: false, over: 0 }, `${who}, held: ${JSON.stringify(s)}`); };
  try {
    await page.size(1400, 900);
    await page.until(`document.querySelector('.school.big') && document.querySelector('.person[data-person="Ada"]')`, 'the street');
    await page.run('window.street.setTime(0.02)');
    await pause(600);
    // Ada, held over the wall of the school, between two windows
    const wall = await page.run(`(() => { const w = [...document.querySelectorAll('.school .window')].map((x) => x.getBoundingClientRect()); return [(w[0].right + w[1].left) / 2, w[0].bottom + 8]; })()`);
    await page.drag(...await middle('.person[data-person="Ada"] .ring'), ...wall, { hold: true });
    if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'street-held.png'), { width: 1400, height: 900 });
    await whole('Ada', wall);
    await page.click(...wall);                           // (the button let go there)
    await worldSays(app, (w) => holds(w, 'Ada', 'attends', school), 'Ada attends the school');
    await page.until(`document.querySelector('.person[data-person="Ada"]').closest('#layer-people') && !document.querySelector('.person.dragging')`, 'let go, she is among the others');

    // Dev, on the bus, taken off it
    const riding = await page.run(`(() => { for (let u = 0; u < 1; u += 0.002) if (window.street.where('Dev', u).mode === 'ride') return u + 0.02; return null; })()`);
    assert.ok(riding, 'Dev rides the bus');
    await page.run(`window.street.setTime(${riding})`);
    await page.until(`document.querySelector('.person[data-person="Dev"]').dataset.mode === 'ride'`, 'Dev on the bus');
    await pause(900);
    const grass = [700, 60];
    await page.drag(...await middle('.person[data-person="Dev"] .ring'), ...grass, { hold: true });
    await whole('Dev', grass);
    await page.click(...grass);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
