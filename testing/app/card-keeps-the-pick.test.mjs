// A card's "State a fact" keeps the kind of fact picked and what is typed while the world is looked at again (owner, 2026-12-19: "The popups in the
// visualizers allow for adding a fact, but as soon as we've picked a predicate, the drop down goes away and it goes back to the default predicate.
// It's like there's a timing loop running in the background."). There is: a visualizer asks the card it shows to look at the world again on each
// of its own looks (Card.lookAgain, every couple of seconds), and the card (fillPop in v2/graph.js) was drawn again each time, which closed the
// list and put back the first kind of fact. Now it is drawn again only when
// what it says changed, never while its list is in use, and what was picked or typed stays.
//
// Run: node --test testing/app/card-keeps-the-pick.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { CARD, showCard, change, worldSays, holds } from './world.mjs';

const PORT = 43867;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const FORM = '#person-pop .person[data-id="Donny"] form[data-add]';

test('the kind of fact picked on a card, and what is typed there, stay while the world is looked at again', { timeout: 3 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}${CARD}`);
  try {
    await page.size(900, 900);
    await showCard(page, 'Donny');
    // As every visualizer does with the card it shows (Card.lookAgain on each of its looks, every couple of seconds): a forced look.
    await page.run(`setInterval(() => window.postMessage({ type: 'erb-look', force: true }, location.origin), 2500), true`);
    // The second kind of fact, picked, with the list still in use.
    const picked = await page.run(`(() => { const s = document.querySelector(${JSON.stringify(`${FORM} select`)}); s.__mine = true; s.focus(); s.value = s.options[2].value; s.dispatchEvent(new Event('change', { bubbles: true })); return s.value; })()`);
    await sleep(7000);                                                     // two looks at the world
    const still = await page.run(`(() => { const s = document.querySelector(${JSON.stringify(`${FORM} select`)}); return { same: s.__mine === true, value: s.value, focused: document.activeElement === s }; })()`);
    assert.deepEqual(still, { same: true, value: picked, focused: true }, 'the list is the same list, with the same pick, still in use');

    // A change to the world while the list is in use: the card waits, and says it once the list is left.
    await change(app, { op: 'state', subject: 'Donny', property: 'isFriendOf', object: 'Tessa' });
    await sleep(4000);
    assert.equal(await page.run(`document.querySelector(${JSON.stringify(`${FORM} select`)}).__mine === true`), true, 'not drawn again while the list is in use');
    await page.run(`document.querySelector(${JSON.stringify(`${FORM} input[type=text]`)}).focus()`);
    await page.until(`!!document.querySelector('#person-pop .person[data-id="Donny"] [data-unstate*="isFriendOf|Tessa"]')`, 'the card says the change once the list is left');
    assert.equal(await page.run(`document.querySelector(${JSON.stringify(`${FORM} select`)}).value`), picked, 'with the same kind of fact picked');

    // Typing: what is typed stays, and the field keeps the caret.
    await page.run(`(() => { const i = document.querySelector(${JSON.stringify(`${FORM} input[type=text]`)}); i.focus(); i.value = 'Maya'; })()`);
    await change(app, { op: 'state', subject: 'Donny', property: 'isFriendOf', object: 'Otto' });
    await page.until(`!!document.querySelector('#person-pop .person[data-id="Donny"] [data-unstate*="isFriendOf|Otto"]')`, 'the card says the next change');
    const typed = await page.run(`(() => { const i = document.querySelector(${JSON.stringify(`${FORM} input[type=text]`)}); return { value: i.value, focused: document.activeElement === i }; })()`);
    assert.deepEqual(typed, { value: 'Maya', focused: true }, 'what was typed is still there, and still being typed');

    // Said (Enter: there is no button): the fact is stated and the card closes.
    await page.run(`document.querySelector(${JSON.stringify(FORM)}).requestSubmit()`);
    await page.until(`!document.getElementById('person-pop')?.open`, 'the card closes once the fact is stated');
    await worldSays(app, (t) => JSON.stringify(t.links).includes('Maya') || JSON.stringify(t.values).includes('Maya'), 'what was stated');
  } finally { await page.close(); app.stop(); }
});
