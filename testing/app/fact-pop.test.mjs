// State a fact: one small popup wherever facts are looked at (owner, 2026-12-20: "click the plus - get a little popup with the state facts UI/UX ... So + next to
// all of the different lists of facts ... Consistent user experience anywhere that we are looking at facts"). fact-pop.js: the + after a card's line of links
// (who and what already said), the + beside the graph's What is stated (who and what picked in it), and the street's list (street-builds-a-world.test.mjs).
// The fact is stated once its object is entered, and the popup goes.
// Run: node --test testing/app/fact-pop.test.mjs        (ports 44118-44120)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, CARD, showCard } from './world.mjs';

const holds = async (app, s, p, o) => (await worldOf(app)).links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
const until = async (f, what) => { for (let i = 0; i < 60; i++) { if (await f()) return; await new Promise((r) => setTimeout(r, 200)); } throw new Error(`never: ${what}`); };
const enter = (page, text) => page.run(`(() => { const i = document.querySelector('.fact-pop [data-fp="whom"]'); i.focus(); i.value = ${JSON.stringify(text)}; i.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText' })); return 1; })()`);

test('a card\'s line of links ends with a +: the popup with who and what said; the name entered is stated and the card stays', { timeout: 120000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44118 });
  const page = await openPage(`http://127.0.0.1:44118${CARD}`);
  try {
    await page.size(900, 900);
    await showCard(page, 'Donny');
    const plus = `#person-pop .person[data-id="Donny"] [data-link-plus]`;
    await page.until(`!!document.querySelector('${plus}')`, 'a + after a line of links');
    const pattern = await page.run(`[...document.querySelectorAll('${plus}')].map((b) => b.dataset.linkPlus).find((k) => /friend/i.test(k))`);
    assert.ok(pattern, 'the friends line has one');
    await page.run(`document.querySelector('${plus}[data-link-plus="${pattern}"]').click()`);
    await page.until(`!!document.querySelector('.fact-pop')`, 'the popup');
    assert.equal(await page.run(`document.querySelector('.fact-pop .fp-who').textContent`), 'Donny', 'who is said');
    assert.equal(await page.run(`!!document.querySelector('.fact-pop [data-fp="what"]')`), false, 'what is said: no pick');
    await enter(page, 'Clara');
    await until(() => holds(app, 'Donny', 'isFriendOf', 'Clara'), 'Donny is friend of Clara');
    await page.until(`!document.querySelector('.fact-pop')`, 'the popup goes');
    assert.equal(await page.run(`!!document.getElementById('person-pop')?.open`), true, 'the card stays open');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the graph\'s What is stated has a + beside its name: who, what and whom in the one popup', { timeout: 120000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44119 });
  const page = await openPage('http://127.0.0.1:44119/graph.html?frame=graph&backend=typescript');
  try {
    await page.size(1300, 1000);
    await page.until(`!!document.querySelector('#stated-title [data-stated-plus]')`, 'the + beside What is stated');
    await page.run(`document.querySelector('#stated-title [data-stated-plus]').click()`);
    await page.until(`!!document.querySelector('.fact-pop [data-fp="who"]')`, 'the popup, with who to pick');
    await page.run(`(() => { const p = document.querySelector('.fact-pop'); p.querySelector('[data-fp="who"]').value = 'Otto'; p.querySelector('[data-fp="what"]').value = 'isFriendOf'; return 1; })()`);
    await enter(page, 'Dax');
    await until(() => holds(app, 'Otto', 'isFriendOf', 'Dax'), 'Otto is friend of Dax');
    await page.until(`!document.querySelector('.fact-pop')`, 'the popup goes');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

// A kind of link nobody has stated of a thing yet is a line of its card too, with just its +, when its domain fits (owner, 2026-12-20, of a car parked
// nowhere: "You can see that linda's car is not parked anywhere. And yet..."): Ann's car, taken out of its bay, has "is parked in" and its +.
test('a card shows the kinds of link that fit, empty ones with just their +: a car parked nowhere can be parked from its card', { timeout: 180000 }, async () => {
  const fs = await import('node:fs'), path = await import('node:path');
  const { PROJECT, committedHub, tempDir } = await import('../her-app/lib.mjs');
  const { worldRows } = await import('../../app/lib/worldfile.mjs');
  const { layWorld } = await import('../../app/lib/layworld.mjs');
  const hubPath = path.join(tempDir('card-open-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'rosas-garage.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ engine: 'typescript', port: 44120, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage(`http://127.0.0.1:44120${CARD}`);
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' }] });
    await page.size(900, 900);
    await showCard(page, 'AnnsCar');
    const line = `[...document.querySelectorAll('#person-pop .person[data-id="AnnsCar"] .facts li')].find((li) => li.querySelector('.wording')?.textContent === 'is parked in')`;
    await page.until(`!!${line}`, 'the line "is parked in", though the car is parked nowhere');
    assert.equal(await page.run(`${line}.querySelectorAll('.chip').length`), 0, 'nothing in it yet');
    assert.ok(await page.run(`!!${line}.querySelector('[data-link-plus]')`), 'only its +');
    // (a kind whose domain is somebody else's, works at: a Mechanic, is no line of a car; it waits behind the one row "another kind of fact", closed)
    assert.equal(await page.run(`[...document.querySelectorAll('#person-pop .person[data-id="AnnsCar"] .facts li .wording')].some((w) => w.textContent === 'works at' && w.checkVisibility({ contentVisibilityAuto: true }))`), false,
      'a kind whose domain is somebody else\'s (works at: a Mechanic) is no line of a car, until the row that holds it is opened');
    assert.ok(await page.run(`!!document.querySelector('#person-pop .person[data-id="AnnsCar"] details.kinds-more:not([open]) .wording')`), 'the kinds that do not fit wait behind one row');
    await page.run(`${line}.querySelector('[data-link-plus]').click()`);
    await page.until(`!!document.querySelector('.fact-pop')`, 'the popup, for the car and "is parked in"');
    await enter(page, 'Bay 2');
    await until(() => holds(app, 'AnnsCar', 'isParkedIn', 'Bay2'), 'Ann\'s car is parked in Bay 2');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
