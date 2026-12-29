// A building on the real model (owner, 2026-12-19): said to be a Building it is drawn as a hall with columns and its name on a plaque, a different shape from a school; only a school
// has a student count, a playground and a bus; its EMPTY sign is the world's (isA EmptyBuilding).
//
//   node --test testing/app/street-buildings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change } from './world.mjs';
import { shotsDir } from '../her-app/lib.mjs';
import path from 'node:path';

const PORT = 43931;

test('a Building is drawn as a hall with a plaque and no school things; EMPTY follows the world\'s EmptyBuilding', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' });
    await page.until(`document.querySelector('.building[data-building="Annex"] .plaque')`, 'the building, with its name on a plaque');
    const b = `.building[data-building="Annex"]`;
    assert.equal(await page.run(`document.querySelectorAll('${b} .column').length`), 4, 'a hall with four columns');
    assert.equal(await page.run(`!!document.querySelector('${b} .student-count, ${b} .playground, ${b} .grade-label')`), false, 'no student count, playground or grades: only a school has them');
    assert.equal(await page.run(`document.querySelectorAll('.school .student-count').length > 0`), true, 'a school has its count');
    assert.equal(await page.run(`street.plan().structures.find((s) => s.id === 'Annex').empty`), true, 'nobody attends it: the world says it is an EmptyBuilding');
    assert.equal(await page.run(`!!document.querySelector('${b} .empty-neon')`), true, 'and the EMPTY sign is drawn, the same neon as a school\'s');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "Let's make empty board up the windows too." A school or a building the world says is an EmptyBuilding has planks across every window; one in use has none.
test('an empty school or building has its windows boarded up; one in use has none', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' });
    await page.until(`document.querySelector('.building[data-building="Annex"] .plaque') && street.plan().schools.some((s) => s.empty)`, 'an empty school and an empty building');
    const boarded = (sel) => page.run(`(() => { const g = document.querySelector(${JSON.stringify(sel)}); return g ? [g.querySelectorAll('.window').length, g.querySelectorAll('.board').length] : null; })()`);
    const emptySchool = await page.run(`street.plan().schools.find((s) => s.empty).id`), used = await page.run(`street.plan().schools.find((s) => !s.empty).id`);
    for (const sel of [`.school[data-school="${emptySchool}"]`, `.building[data-building="Annex"]`]) {
      const [windows, boards] = await boarded(sel);
      assert.ok(windows > 0 && boards >= windows * 3, `${sel}: every window boarded (${boards} planks over ${windows} windows)`);
    }
    assert.equal((await boarded(`.school[data-school="${used}"]`))[1], 0, 'a school in use has its windows open');
    // Light (owner: "The boards should be a lighter color") and not the house's colour (owner: "the boards on the building need to be a different color than the house"): every plank is a
    // light, neutral silver-grey, and none is the colour of a wall.
    const planks = await page.run(`[...document.querySelectorAll('.board line:not([opacity])')].map((l) => getComputedStyle(l).stroke)`);
    const walls = await page.run(`[...document.querySelectorAll('.school > rect:first-of-type, .building > rect')].map((r) => getComputedStyle(r).fill)`);
    const rgb = (c) => c.match(/\d+/g).slice(0, 3).map(Number);
    assert.ok(planks.length > 0 && planks.every((c) => { const [r, g, b] = rgb(c); return 0.299 * r + 0.587 * g + 0.114 * b > 140 && Math.max(r, g, b) - Math.min(r, g, b) < 30; }), 'the planks are light and grey: ' + planks);
    assert.ok(planks.every((c) => !walls.includes(c)), 'and not the colour of any wall');
    // Haphazard (owner: "not an exact X, it should be more haphazard and not even so that it looks like they were hammered up"): in a window the planks slope at different angles, are
    // different lengths and thicknesses, and some slope each way.
    const per = await page.run(`(() => { const g = document.querySelector('.building[data-building="Annex"]'); const rows = [...g.querySelectorAll('.board')].map((b) => { const l = b.querySelectorAll('line')[1]; const dx = l.x2.baseVal.value - l.x1.baseVal.value, dy = l.y2.baseVal.value - l.y1.baseVal.value; return { angle: Math.round(Math.atan2(dy, dx) * 180 / Math.PI), len: Math.round(Math.hypot(dx, dy)), width: +(+l.getAttribute('stroke-width')).toFixed(1) }; }); return rows; })()`);
    assert.ok(new Set(per.map((r) => r.angle)).size >= 4, 'the planks slant differently: ' + JSON.stringify(per));
    assert.ok(new Set(per.map((r) => r.len)).size >= 3 && new Set(per.map((r) => r.width)).size >= 3, 'and are not of one length and thickness: ' + JSON.stringify(per));
    assert.ok(per.some((r) => r.angle > 0) && per.some((r) => r.angle < 0), 'some slope each way');
  } finally { await page.close(); app.stop(); }
});

// The main road is named for the first house's street; a lane up from it only where a house is on another street (owner, 2026-12-19: "make the main road the main street
// name, and then add the up streets only when a house has a street name that is different than the first").
test('the main road has the first house\'s street name, and a lane only for a house on another street', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/street/?backend=typescript`);
  const signs = `[...document.querySelectorAll('.lane-sign')].map((g) => [g.dataset.lane, g.querySelector('text').textContent])`;
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan().households.length > 1 && document.querySelectorAll('.lane-sign').length >= 1`, 'the street, with its main sign');
    const plan = await page.run(`window.street.plan()`);
    // (the street a house is on is what the world states of it: is on street)
    const main = (plan.households.find((h) => h.street) || {}).street || 'Main St';
    let found = await page.run(signs);
    assert.deepEqual(found.filter(([who]) => who === 'main'), [['main', main]], 'the main road is named for the first house\'s street');
    assert.equal(found.length, 1 + plan.households.filter((h) => h.street && h.street !== main).length, `a lane only for a house on another street: ${JSON.stringify(found)}`);
    // A sign's board is the word and a little margin: the owner found the left and right margins too big (2026-12-19).
    const margins = await page.run(`[...document.querySelectorAll('.lane-sign')].map((g) => g.querySelector('rect:not(.lane-post)').getBBox().width - g.querySelector('text').getBBox().width)`);
    assert.ok(margins.every((m) => m >= 0 && m <= 9), `each sign's two side margins together are small: ${JSON.stringify(margins)}`);
    // A house on another street gets a lane named for it: Dax's house is on Oak Lane.
    await change(app, { op: 'unstate', subject: 'Home103MainSt', property: 'onStreet', value: 'Main St' }, { op: 'state', subject: 'Home103MainSt', property: 'onStreet', value: 'Oak Lane' });
    await page.until(`[...document.querySelectorAll('.lane-sign text')].some((t) => t.textContent === 'Oak Lane')`, 'a lane named Oak Lane');
    found = await page.run(signs);
    assert.equal(found.filter(([, name]) => name === 'Oak Lane').length, 1, 'one lane, named Oak Lane');
    assert.equal(found.filter(([who]) => who === 'main')[0][1], main, 'the main street keeps its name');
    await page.shot(path.join(shotsDir('g4'), 'lanes.png'), { width: 1300, height: 900 });
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "People linked to any building should walk there during the day" ("Why are you working on the streets before asterisk is walking to work?").
test('somebody linked to a building walks there by day, on foot, and is home at night', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' }, { op: 'state', subject: 'Otto', property: 'isFriendOf', object: 'Annex' });
    await page.until(`street.plan().structures.find((s) => s.id === 'Annex')?.workers?.includes('Otto')`, 'Otto is linked to the Annex');
    const at = (t) => page.run(`(() => { street.jump(${t}); const w = street.where('Otto', ${t}); return [w.mode, Math.round(w.x), Math.round(w.y)]; })()`);
    assert.equal((await at(0.02))[0], 'home', 'at night he is at home');
    const day = await page.run(`(() => { const out = []; for (let t = 0.2; t < 0.7; t += 0.02) out.push(street.where('Otto', t).mode); return out; })()`);
    assert.ok(day.includes('walk') && day.includes('school'), 'by day he walks, and is at the building: ' + day.join());
    assert.ok(!day.includes('ride'), 'on foot, never on a bus');
    const there = await page.run(`(() => { for (let t = 0.2; t < 0.7; t += 0.02) { const w = street.where('Otto', t); if (w.mode === 'school') return [w.x, street.layout().buildings.find((b) => b.id === 'Annex').cx]; } })()`);
    assert.ok(Math.abs(there[0] - there[1]) < 120, 'at the Annex: ' + JSON.stringify(there));
    // ... and goes INSIDE for the day, as a student goes into school (owner, 2026-12-19: "People who go to the building need to go inside during the day"): behind the wall, shown at a window.
    const clip = await page.run(`(async () => { let at = 0.45; for (let t = 0.2; t < 0.7; t += 0.01) if (street.where('Otto', t).mode === 'school') { at = t; break; } street.setTime(at + 0.01); await new Promise((r) => setTimeout(r, 3000)); const g = document.querySelector('[data-person="Otto"]'); const wrap = g && g.parentElement; return wrap ? wrap.getAttribute('clip-path') : null; })()`);
    assert.match(String(clip), /url\(#in-/, 'he is inside the building, clipped to its windows and door: ' + clip);
  } finally { await page.close(); app.stop(); }
});

// The mountain ranges run past both ends of the street; a small world is fitted to the page with room beside it, where they stood in the air beside the
// street (owner, 2026-12-19: "the mountains overflow the world when the world is empty"). They are clipped to the street's own width.
test('the mountains end where the street ends, in an empty world too', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/street/?backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && document.querySelector('#mountains polygon')`, 'the street');
    const people = (await page.run(`fetch('/api/world?backend=typescript').then((r) => r.json())`)).individuals.map((i) => i.id);
    await change(app, ...people.map((id) => ({ op: 'leave', id })));
    await page.until(`window.street.plan().households.length === 0 && window.street.plan().structures.length === 0`, 'an empty world');
    const seen = await page.run(`(() => { const s = document.getElementById('street'), w = s.viewBox.baseVal.width, g = document.getElementById('mountains'), r = document.querySelector(g.getAttribute('clip-path').slice(4, -1) + ' rect');
      return { w, clip: Number(r.getAttribute('width')), x: Number(r.getAttribute('x')), clips: document.querySelectorAll('[id="mountains-clip"]').length }; })()`);
    assert.deepEqual([seen.clip, seen.x, seen.clips], [seen.w, 0, 1], `one clip, the street's width: ${JSON.stringify(seen)}`);
  } finally { await page.close(); app.stop(); }
});
