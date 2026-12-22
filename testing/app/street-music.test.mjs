// The street has music, a tune for each part of its day (owner, 2026-12-19: "Let's give the UI music. A track for each part of the day."), and its
// picture ends at the road down its right side (the same day, of the strip of ground to the right of that road: "This right margin can be clipped").
//
// The tunes are notes written in app/public/v2/street/scene/music.js and played by the browser's own synthesiser: nothing is loaded. A browser plays
// nothing unasked, so the music is off until the note button is pressed. What is held here: every part of the day has a track of four bars, the part
// follows the clock, the button switches the music and says which tune plays in the world's own page words, and the choice is the person's (the
// browser's), no row of the world.
//
// Run: node --test testing/app/street-music.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldOf } from './world.mjs';
import { openPage } from './browser.mjs';
import { PARTS, TRACKS, partOf } from '../../app/public/v2/street/scene/music.js';

test('every part of the day has a track of four bars of eight steps, and the day goes through every part', () => {
  assert.deepEqual(Object.keys(TRACKS).sort(), [...PARTS].sort(), 'a track for each part, and no other');
  for (const part of PARTS) {
    assert.equal(TRACKS[part].chords.length, 4, `${part}: a chord for each bar`);
    assert.equal(TRACKS[part].tune.length, 32, `${part}: four bars of eight steps`);
    assert.ok(TRACKS[part].tune.some((d) => d !== null), `${part}: it has a tune`);
  }
  const day = [];
  for (let u = 0; u < 1; u += 0.001) { const p = partOf(u); if (day.at(-1) !== p) day.push(p); }
  assert.deepEqual(day, ['waking', 'toSchool', 'atSchool', 'headingHome', 'evening', 'night', 'waking'], 'the parts in the order of the day; the hour before it begins again is the morning\'s');
});

test('the street: the note button switches the music, the tune follows the clock, and the picture ends at the road down its right side', async () => {
  const app = await startApp({ engine: 'typescript', port: 43896 });
  const page = await openPage('http://127.0.0.1:43896/v2/street/');
  try {
    const texts = (await worldOf(app)).texts;
    const button = `document.getElementById('street-music')`;
    await page.until(`window.street && street.plan() && street.layout() && !${button}.hidden`, 'the street, with its music button');

    // The right margin is gone: the picture is as wide as the road down its right side reaches.
    const [width, rx, road] = await page.run(`(() => { const L = street.layout(), right = Math.max(...[...document.querySelectorAll('#layer-ground .road')].filter((r) => r.tagName === 'rect').map((r) => Number(r.getAttribute('x')) + Number(r.getAttribute('width')))); return [document.getElementById('street').viewBox.baseVal.width, L.RX, right]; })()`);
    assert.equal(width, rx + 26, 'the picture ends where the road down the right side ends');
    assert.equal(road, width, 'no ground is drawn to the right of that road');

    // Off to begin with, and it says so in the world's words.
    assert.deepEqual(await page.run(`[street.music().on, ${button}.getAttribute('aria-pressed'), ${button}.title]`), [false, 'false', texts['music-off']]);

    // The part of the day is the clock's.
    for (const [at, part] of [[0.05, 'waking'], [0.2, 'toSchool'], [0.4, 'atSchool'], [0.6, 'headingHome'], [0.78, 'evening'], [0.9, 'night']]) {
      await page.run(`street.setTime(${at})`);
      await page.until(`street.music().part === '${part}' && ${button}.dataset.part === '${part}'`, `${part} at ${at}`);
    }

    // Pressed (a real press: a browser lets nothing sound otherwise), it is on, says the tune that plays, and plays it.
    const [x, y] = await page.run(`(() => { const r = ${button}.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(x, y);
    await page.until(`street.music().on && ${button}.getAttribute('aria-pressed') === 'true'`, 'the music on');
    assert.equal(await page.run(`${button}.title`), texts['music-on'].replace('{track}', texts['music-track-night']));
    assert.equal(await page.run(`localStorage.getItem('worlds.music')`), 'on', 'the choice is kept in this browser');
    await page.until(`street.music().sounding && street.music().steps > 8 && street.music().playing === 'night'`, 'the night\'s tune playing');
    // The day moves on and the tune follows it, in time (at the next half bar).
    await page.run(`street.setTime(0.4)`);
    await page.until(`street.music().playing === 'atSchool'`, 'the school day\'s tune');
    assert.equal(await page.run(`${button}.title`), texts['music-on'].replace('{track}', texts['music-track-atSchool']));

    // Pressed again it is off, and stays off for the next visit.
    await page.click(x, y);
    await page.until(`!street.music().on && ${button}.getAttribute('aria-pressed') === 'false'`, 'the music off');
    assert.equal(await page.run(`localStorage.getItem('worlds.music')`), 'off');
    const steps = await page.run(`street.music().steps`);
    await new Promise((r) => setTimeout(r, 900));
    assert.equal(await page.run(`street.music().steps`), steps, 'nothing more is played');
    assert.deepEqual(page.errors().filter((e) => /music|audio/i.test(e)), [], 'the music threw nothing');
  } finally { await page.close(); app.stop(); }
});
