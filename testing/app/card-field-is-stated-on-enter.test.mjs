// What a reader types into a field of a card is stated when they say so (Enter, or leaving the field), never because the card drew itself again under
// them. In a world whose clock runs, an open card is drawn again at every look (its worked-out seconds change), and the field being typed in is taken out
// of the page as that happens: the browser sent the field's change as it went, so the app stated whatever stood in the field at that moment. A due time
// typed a key at a time (the third cut of "Mara Is About to Take the Blame", 2026-12-26: 45 over the 30 of 5:30) was stated as "17:4:00" and refused
// ("not a valid xsd:dateTime"), and then stated as 5:45 the moment its second key was typed, before anybody pressed Enter.
// Run: node --test testing/app/card-field-is-stated-on-enter.test.mjs        (port 44371)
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
  const hubPath = path.join(tempDir('card-field-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const FIELD = `document.querySelector('#person-pop .person[data-id="GreenAcre"] input[data-value="dueAt"]')`;
const due = async (app) => new Date(valueOf(await worldOf(app), 'GreenAcre', 'dueAt')).toISOString();

test('a value typed on a card while the clock runs is stated on Enter, not when the card draws again', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44371, engine: 'typescript', env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage(`http://127.0.0.1:44371${CARD}`);
  try {
    await page.size(420, 900);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:40:00Z', running: true, speed: 1 }] });
    await page.reload();
    await sleep(1000);
    await showCard(page, 'GreenAcre');
    await page.until(`!!${FIELD}`, 'the due time on Green Acre\'s card');
    assert.equal(await due(app), '2026-12-21T17:30:00.000Z');
    // the card does draw again while it is open (the test is about that): the field is another element a few seconds later
    await page.run(`(() => { ${FIELD}.dataset.mark = 'first'; return true; })()`);
    await page.until(`${FIELD} && ${FIELD}.dataset.mark !== 'first'`, 'the card drawn again by a look of the running clock');
    // the 30 of 5:30 is selected and 4 is typed over it; then nothing for six seconds (three looks)
    await page.run(`(() => { const i = ${FIELD}; i.focus(); const p = i.value.indexOf(':30:'); i.setSelectionRange(p + 1, p + 3); return true; })()`);
    await page.type('4');
    await sleep(6000);
    assert.match(await page.run(`${FIELD}.value`), /T17:4:00/, 'what was typed is still in the field');
    assert.equal(await page.run(`document.activeElement === ${FIELD}`), true, 'and the field still has the caret');
    assert.equal(await page.run(`(() => { const s = document.querySelector('#person-pop .card-said'); return s && !s.hidden ? s.textContent : ''; })()`), '', 'the card says nothing: half a time was not stated');
    assert.equal(await due(app), '2026-12-21T17:30:00.000Z', 'the world still has half past five');
    // the 5 is typed: still nothing is stated, however many times the card draws again
    await page.type('5');
    await sleep(6000);
    assert.match(await page.run(`${FIELD}.value`), /T17:45:00/, 'the field reads a quarter to six');
    assert.equal(await due(app), '2026-12-21T17:30:00.000Z', 'typed and not entered: the world still has half past five');
    // Enter states it (the browser no longer counts a field the card drew again as changed, so the card listens for the key itself)
    await page.run(`(() => { ${FIELD}.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return true; })()`);
    for (let i = 0; i < 40 && await due(app) !== '2026-12-21T17:45:00.000Z'; i++) await sleep(250);
    assert.equal(await due(app), '2026-12-21T17:45:00.000Z', 'Enter states a quarter to six');
    // leaving a field states what was typed in it too, also after the card drew again
    await page.until(`${FIELD} && ${FIELD}.dataset.was.includes('17:45')`, 'the card with the new due time');
    await page.run(`(() => { const i = ${FIELD}; i.focus(); const p = i.value.indexOf(':45:'); i.setSelectionRange(p + 1, p + 3); return true; })()`);
    await page.type('50');
    await sleep(5000);
    assert.equal(await due(app), '2026-12-21T17:45:00.000Z', 'typed and not left: still a quarter to six');
    await page.run(`(() => { ${FIELD}.blur(); return true; })()`);
    for (let i = 0; i < 40 && await due(app) !== '2026-12-21T17:50:00.000Z'; i++) await sleep(250);
    assert.equal(await due(app), '2026-12-21T17:50:00.000Z', 'leaving the field states ten to six');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), [], 'nothing threw and nothing was refused');
  } finally { await page.close(); await app.stop(); }
});
