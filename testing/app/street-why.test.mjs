// Every indicator on the street says WHY it is there when it is pointed at (owner, 2026-12-18: "a hover popup for each behavior that explains WHY the UI is doing that ...
// like the fighting symbol, and the balls being juggled, or the BIG sign, etc. The address of the house - explaining why those people live there ... each hover should be
// over a relatively small, very specific INDICATOR of the behavior, rather than the house itself"). The hover is the indicator's own title, built from the town's facts.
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
    const texts = (sel) => page.run(`[...document.querySelectorAll(${JSON.stringify(sel)})].map((t) => t.textContent)`);
    // the household: on the plate, saying why each of them lives there; and not on the house as a whole
    const plates = await texts('.address-indicator > title');
    assert.ok(plates.length > 0 && plates.every((t) => /live[s]? here/.test(t) && t.includes('\n')), `each plate describes its household: ${plates}`);
    assert.equal(await page.run(`document.querySelectorAll('.house > title').length`), 0, 'the house itself has no hover');
    // the juggler: the hat and the balls, each its own
    const jug = [...await texts('.person .clown > title'), ...await texts('.person .balls > title')];
    assert.ok(jug.length >= 2 && jug.every((t) => /juggles: is juggler is true/.test(t)), `the hat and the balls say why: ${jug}`);
    // a student's cap
    const caps = await texts('.person .student-badge > title');
    assert.ok(caps.length > 0 && caps.every((t) => /is a Student: the town says so/.test(t)), `the cap says why: ${caps}`);
    // the BIG sign, once the town says a school is big (one student is enough)
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 1 } }] });
    await page.until(`document.querySelector('.neon > title')`, 'the BIG sign');
    assert.match((await texts('.neon > title'))[0], /is a big school: it has \d+ students?, and the town says a school with at least 1 is big/);
    // and the grade levels are above the lower windows of a big school (the bus parks below them)
    const place = await page.run(`(() => { const label = document.querySelector('.grade-label'); if (!label) return null; const school = label.closest('g'); const lows = [...school.querySelectorAll('.window')].map((w) => Number(w.getAttribute('y'))); return { label: Number(label.getAttribute('y')), lowest: Math.max(...lows) }; })()`);
    if (place) assert.ok(place.label < place.lowest, `the grade is above the lower windows (${place.label} < ${place.lowest})`);
  } finally { await page.close(); app.stop(); }
});
