// A card's State a fact has no button: once the object or value is entered the fact is stated and the card closes (owner, 2026-12-20: "Remove the
// checkmark when adding a fact. As soon as they have entered the object or value, it should add that fact and close that window"). Entered is a name
// picked from the list of names, Enter, or leaving the box with something typed in it.
// Run: node --test testing/app/card-states-on-entry.test.mjs        (port 44113)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { CARD, showCard, worldSays } from './world.mjs';

const FORM = (id) => `#person-pop .person[data-id="${id}"] form[data-add]`;
const closed = `!document.getElementById('person-pop')?.open`;
const pick = (page, id, kind) => page.run(`(() => { const s = document.querySelector(${JSON.stringify(`${FORM(id)} select`)}); s.value = [...s.options].find((o) => o.value === ${JSON.stringify(kind)}).value; s.dispatchEvent(new Event('change', { bubbles: true })); return s.value; })()`);

test('a fact is stated as soon as its object is entered, with no button, and the card closes', { timeout: 180000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44113 });
  const page = await openPage(`http://127.0.0.1:44113${CARD}`);
  try {
    await page.size(900, 900);
    await showCard(page, 'Donny');
    assert.equal(await page.run(`document.querySelectorAll(${JSON.stringify(`${FORM('Donny')} button`)}).length`), 0, 'State a fact has no button');
    // A name picked from the list: the browser says it as an input that replaces the text.
    await pick(page, 'Donny', 'isFriendOf');
    await page.run(`(() => { const i = document.querySelector(${JSON.stringify(`${FORM('Donny')} input[type=text]`)}); i.focus(); i.value = 'Tessa'; i.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText' })); return 1; })()`);
    await page.until(closed, 'the card closes once the fact is stated');
    await worldSays(app, (t) => t.links.some((l) => l.subject === 'Donny' && l.property === 'isFriendOf' && l.object === 'Tessa' && l.stated), 'Donny is friend of Tessa, stated');
    // A name typed, letter by letter, is not stated while it is typed; leaving the box (or Enter) states it.
    await showCard(page, 'Clara');
    await pick(page, 'Clara', 'isFriendOf');
    await page.run(`document.querySelector(${JSON.stringify(`${FORM('Clara')} input[type=text]`)}).focus()`);
    await page.type('Dax');
    await new Promise((r) => setTimeout(r, 800));
    assert.equal(await page.run(`!!document.getElementById('person-pop')?.open`), true, 'typing alone states nothing');
    await page.run(`document.querySelector(${JSON.stringify(FORM('Clara'))}).requestSubmit()`);     // Enter
    await page.until(closed, 'Enter states it and the card closes');
    await worldSays(app, (t) => t.links.some((l) => l.subject === 'Clara' && l.property === 'isFriendOf' && l.object === 'Dax' && l.stated), 'Clara is friend of Dax, stated');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
