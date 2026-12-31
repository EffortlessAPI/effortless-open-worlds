// A date and time on a card has a date and time helper (owner, 2026-12-27, of a pizza's "went into the oven at" box: "That date time entry clearly knows
// it's a date - but has no date helper capabilities"). Under the box, before the time as a person reads it, a calendar button opens the browser's own date and time chooser; what it chooses is
// written in the box in the shape the box held (ISO, with the zone it had) and stated once, when the chooser is left, as one change of the world. The box
// itself still takes a typed or pasted ISO value (card-field-is-stated-on-enter.test.mjs), and the time is still said under it as a person reads it.
// Run: node --test testing/app/card-moment-picker.test.mjs        (port 44392)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf, valueOf, CARD, showCard } from './world.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('card-moment-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CARD_OF = `document.querySelector('#person-pop .person[data-id="GreenAcre"]')`;
const FIELD = `${CARD_OF}.querySelector('input[data-value="dueAt"]')`;
const PICK = `${CARD_OF}.querySelector('button.moment-pick[data-pick-for="dueAt"]')`;
const PICKER = `${CARD_OF}.querySelector('input[type="datetime-local"][data-moment-for="dueAt"]')`;
const due = async (app) => new Date(valueOf(await worldOf(app), 'GreenAcre', 'dueAt')).toISOString();

test('a date and time on a card has a calendar under its box: what it chooses is written in the box\'s shape and stated once, when it is left', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44392, engine: 'typescript', env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage(`http://127.0.0.1:44392${CARD}`);
  try {
    await page.size(420, 900);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:20:00Z', running: true, speed: 1 }] });
    await page.reload();
    // every change the page sends, as it sends it
    await page.run(`(() => { window.__sent = []; const f = window.fetch; window.fetch = (url, o) => { if (String(url).includes('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return f(url, o); }; return true; })()`);
    await showCard(page, 'GreenAcre');
    await page.until(`!!${FIELD}`, 'the due time on Green Acre\'s card');
    assert.equal(await due(app), '2026-12-21T17:30:00.000Z');
    assert.ok(await page.run(`!!${PICK}`), 'a calendar button with the due time');
    assert.ok(await page.run(`!!${PICKER}`), 'and the browser\'s date and time chooser it opens');
    const was = await page.run(`${FIELD}.value`);
    assert.match(was, /^2026-12-21[T ]17:30:00/, 'the box holds the due time as the world spells it');
    assert.match(await page.run(`${CARD_OF}.querySelector('[data-as-time="dueAt"]').textContent`), /^5:30 PM/, 'said under it as a person reads it');
    // the calendar, pressed as a person presses it. The press must land on the browser's chooser itself, so the browser opens it: a button that asks for
    // it (showPicker) is refused in a frame of another site, which is where a published world is shown (owner, 2026-12-31: the calendar "only works
    // about 10% of the time"). The chooser's window is one a test cannot drive, and one left open answers the test's choices with its own when it
    // closes: here the press is seen to arrive and is stopped from opening it, and it is chosen in directly.
    const at = await page.run(`(() => { const r = ${PICK}.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    assert.ok(await page.run(`document.elementFromPoint(${at[0]}, ${at[1]}) === ${PICKER}`), 'the press on the calendar lands on the chooser');
    await page.run(`(() => { document.addEventListener('click', (e) => { if (e.target.matches('input[data-moment-for]')) e.preventDefault(); }); return true; })()`);
    await page.click(at[0], at[1]);
    await page.until(`document.activeElement === ${PICKER}`, 'the chooser has the caret');
    assert.match(await page.run(`${PICKER}.value`), /^2026-12-21T17:30(:00)?$/, 'the chooser opens at the box\'s time (the world\'s, UTC; the browser leaves out seconds that are 0)');
    await page.run(`(() => { ${PICKER}.dataset.mark = 'open'; return true; })()`);
    // a time chosen (a day, then the minutes, as a person picks them in the chooser): written in the box at once, stated not yet
    await page.run(`(() => { const p = ${PICKER}; p.value = '2026-12-22T17:30:00'; p.dispatchEvent(new Event('input', { bubbles: true })); p.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    await page.run(`(() => { const p = ${PICKER}; p.value = '2026-12-22T17:50:00'; p.dispatchEvent(new Event('input', { bubbles: true })); p.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    const zone = was.match(/(Z|[+-]\d{2}:?\d{2})$/)?.[0] ?? '';
    assert.equal(await page.run(`${FIELD}.value`), `2026-12-22T17:50:00${zone}`, 'the box reads the chosen time, in the shape it had');
    // the clock runs, and the card would draw itself again at every look: it waits while the chooser is open, so the chooser stays open
    await sleep(5000);
    assert.equal(await page.run(`${PICKER}?.dataset.mark`), 'open', 'the chooser was not taken out of the page while it was open');
    assert.equal(await due(app), '2026-12-21T17:30:00.000Z', 'nothing is stated while the chooser is open');
    assert.deepEqual(await page.run(`window.__sent`), [], 'nothing sent');
    // left: stated once, the chosen time in the box's shape
    // (left as a person leaves it, with a press elsewhere on the card: blur() does nothing while the chooser's own indicator has the caret)
    const off = await page.run(`(() => { const r = ${CARD_OF}.querySelector('.wording').getBoundingClientRect(); return [r.left + 2, r.top + r.height / 2]; })()`);
    await page.click(off[0], off[1]);
    for (let i = 0; i < 40 && await due(app) !== '2026-12-22T17:50:00.000Z'; i++) await sleep(250);
    assert.equal(await due(app), '2026-12-22T17:50:00.000Z', `leaving the chooser states the chosen time (sent ${await page.run(`JSON.stringify(window.__sent)`)}, the box ${await page.run(`${FIELD}?.value`)}, the card says ${await page.run(`document.querySelector('#person-pop .card-said')?.textContent`)})`);
    await sleep(1500);
    const sent = await page.run(`window.__sent`);
    assert.equal(sent.length, 1, `one change of the world (${JSON.stringify(sent)})`);
    assert.deepEqual(sent[0], [{ op: 'state', subject: 'GreenAcre', property: 'dueAt', value: `2026-12-22T17:50:00${zone}` }]);
    await page.until(`${FIELD} && /^5:50 PM/.test(${CARD_OF}.querySelector('[data-as-time="dueAt"]').textContent)`, 'the time said under the box as a person reads it');
    // the box still takes a pasted ISO value, Enter states it
    await page.run(`(() => { const i = ${FIELD}; i.focus(); i.value = '2026-12-21T18:05:00Z'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return true; })()`);
    for (let i = 0; i < 40 && await due(app) !== '2026-12-21T18:05:00.000Z'; i++) await sleep(250);
    assert.equal(await due(app), '2026-12-21T18:05:00.000Z', 'a pasted ISO value is stated as before');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), [], 'nothing threw and nothing was refused');
  } finally { await page.close(); await app.stop(); }
});
