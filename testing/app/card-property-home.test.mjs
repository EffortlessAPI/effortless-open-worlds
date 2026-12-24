// A property added from a card is at home in the class the thing is stated to be, taken up its subclass line (2026-12-23). It was a Person's, or a
// School's, whatever world it was added in: in the Corner Kitchen a property added from the Plum tart's card was given the domain Person, and Domain
// and range concluded that the tart, a Dessert, is a Person. Now the home comes from what the world says of the thing (its stated classes and their
// subClassOf), with no class named in the page.
// Run: node --test testing/app/card-property-home.test.mjs        (ports 44190-44191)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { worldOf, CARD, showCard, change } from './world.mjs';

function kitchen() {
  const hubPath = path.join(tempDir('card-property-home-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Adds a text property from somebody's card, as a person does: Add a property, its name, the first choice (text), submit.
async function addFromCard(page, app, id, label, name) {
  await showCard(page, id);
  await page.run(`(() => { const f = document.querySelector('#person-pop [data-add-property]');
    f.closest('details').open = true; f.closest('.person-more').open = true;
    f.querySelector('input[type="text"]').value = ${JSON.stringify(label)}; f.requestSubmit(); return 1; })()`);
  for (let i = 0; i < 100; i++) { const w = await worldOf(app); const p = w.properties.find((x) => x.PropertyId === name); if (p) return w; await new Promise((r) => setTimeout(r, 200)); }
  throw new Error(`The property ${name} was never added`);
}
const domainOf = (w, name) => w.properties.find((p) => p.PropertyId === name).DomainClass;

test('a property added from a dish\'s card is a Dish\'s, so stating it does not make the tart a Person; a cook\'s card still gives a Person property', { timeout: 300000 }, async () => {
  const port = 44190, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: kitchen() } });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`);
  try {
    await page.size(420, 900);
    let w = await addFromCard(page, app, 'PlumTart', 'contains allergen', 'containsAllergen');
    assert.equal(domainOf(w, 'containsAllergen'), 'Dish', 'the tart is a Dessert, a kind of Dish: the property is a Dish\'s');
    await change(app, { op: 'state', subject: 'PlumTart', property: 'containsAllergen', value: 'almonds' });
    w = await worldOf(app);
    assert.ok(!w.isA.some((m) => m.individual === 'PlumTart' && m.class === 'Person'), 'stating it does not conclude that the Plum tart is a Person');
    w = await addFromCard(page, app, 'Mara', 'favourite knife', 'favouriteKnife');
    assert.equal(domainOf(w, 'favouriteKnife'), 'Person', 'Mara is a Chef, a Cook, a Person: the property is a Person\'s');
  } finally { await page.close(); await app.stop(); }
});

test('in a town a student\'s card still gives a Person property', { timeout: 300000 }, async () => {
  const port = 44191, app = await startApp({ engine: 'typescript', port });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`);
  try {
    await page.size(420, 900);
    // Donny is stated a Person (the world works out he is a Student: attends BremenHigh).
    const w = await addFromCard(page, app, 'Donny', 'nickname', 'nickname');
    assert.equal(domainOf(w, 'nickname'), 'Person');
  } finally { await page.close(); await app.stop(); }
});
