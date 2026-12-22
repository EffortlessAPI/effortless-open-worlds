// A value worked out by a formula, added from a card (2026-12-20). Until this date only the conversation could add one (Discuss's add_derived_value:
// POST /api/world/edit { op: 'derive' }); a card's Add a property offered text, a number, yes / no and a link, and a derived value showed on a card as a
// box to type in, which the world then refused ("nobody states one"). Now:
//   * Add a property offers "worked out by a formula", with the formula and what it gives, and sends the world's own change for it (op derive);
//   * a derived value is shown on a card as computed: its value, "worked out", its formula on hover and the explainer's mark, never a box to type in,
//     and Add a fact does not offer it;
//   * a formula the platform cannot compute is refused, in its words, and nothing is added.
// Run: node --test testing/app/card-derived-value.test.mjs        (ports 44082-44083)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { worldOf, valueOf, CARD, showCard } from './world.mjs';
import { shotsDir } from '../her-app/lib.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

const SHOTS = shotsDir('leftover');
function familyFair() {
  const hubPath = path.join(tempDir('card-derived-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const shot = async (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); await page.shot(path.join(SHOTS, name), { width: 420, height: 900 }); };
// Fills the card's Add a property with a value worked out by a formula and submits it, as a person does: the name, the fifth choice, the formula, what it gives.
const addDerived = (page, label, formula, gives) => page.run(`(() => {
  const f = document.querySelector('#person-pop [data-add-property]');
  f.closest('details').open = true; f.closest('.person-more').open = true;
  f.querySelector('input[type="text"]').value = ${JSON.stringify(label)};
  f.querySelector('input[value="formula"]').click();
  f.querySelector('[data-formula]').value = ${JSON.stringify(formula)};
  f.querySelector('[data-gives]').value = ${JSON.stringify(gives)};
  return 1; })()`);
const submit = (page) => page.run(`(() => { document.querySelector('#person-pop [data-add-property]').requestSubmit(); return 1; })()`);

test('a card adds a value worked out by a formula, and shows it as computed: its formula on hover, the explainer\'s mark, never a box to type in', { timeout: 300000 }, async () => {
  const port = 44082, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`);
  try {
    await page.size(420, 900);
    await showCard(page, 'Max');
    assert.ok(await page.run(`!!document.querySelector('#person-pop [data-add-property] input[value="formula"]')`), 'Add a property offers a value worked out by a formula');
    // The formula box is there only while it is the choice.
    assert.equal(await page.run(`getComputedStyle(document.querySelector('#person-pop [data-add-property] .formula-row')).display`), 'none', 'no formula box until it is the choice');
    await addDerived(page, 'height on stilts', '{{heightCm}} + 30', 'number');
    assert.notEqual(await page.run(`getComputedStyle(document.querySelector('#person-pop [data-add-property] .formula-row')).display`), 'none', 'the formula box, once it is the choice');
    await shot(page, 'card-form-adding-a-derived-value.png');
    await submit(page);
    // The world's own change: a Properties row with the formula, and the value worked out for everybody who has a height.
    let world;
    for (let i = 0; i < 60; i++) { world = await worldOf(app); if (world.properties.some((p) => p.PropertyId === 'heightOnStilts')) break; await new Promise((r) => setTimeout(r, 200)); }
    const made = world.properties.find((p) => p.PropertyId === 'heightOnStilts');
    assert.ok(made, 'the property was added');
    assert.equal(made.ValueFormula, '={{heightCm}} + 30');
    assert.equal(Number(valueOf(world, 'Max', 'heightOnStilts')), 134, 'Max (104 cm) on stilts, worked out by the world');
    assert.ok(world.values.some((v) => v.individual === 'Max' && v.property === 'heightOnStilts' && v.derived === true), 'a derived value, never stated');
    // On the card: the computed value with its formula on hover and the explainer's mark, and no box to type it in.
    await showCard(page, 'Max');
    await page.until(`document.querySelector('#person-pop [data-derived="heightOnStilts"]')`, 'the derived value on the card');
    const chip = await page.run(`(() => { const c = document.querySelector('#person-pop [data-derived="heightOnStilts"]');
      return { text: c.textContent, title: c.getAttribute('title'), mark: c.querySelector('[data-er-dag]')?.getAttribute('data-er-dag') ?? null, row: c.querySelector('[data-er-dag]')?.getAttribute('data-er-row') ?? null }; })()`);
    assert.match(chip.text, /134/, 'the value the world worked out');
    assert.match(chip.title, /\{\{heightCm\}\} \+ 30/, `its formula on hover: ${chip.title}`);
    assert.ok(chip.mark && /^Individuals\./.test(chip.mark) && chip.row === 'Max', `the explainer's mark, on the tables' field and Max's row: ${JSON.stringify(chip)}`);
    assert.equal(await page.run(`document.querySelectorAll('#person-pop input[data-value="heightOnStilts"]').length`), 0, 'no box to type a derived value in');
    assert.equal(await page.run(`[...document.querySelectorAll('#person-pop [data-add] select option')].some((o) => o.value === 'heightOnStilts')`), false, 'Add a fact does not offer it');
    // A derived value of the Fair's own (worked out by its file's formula) is shown the same way: Leo's seconds left, once he has started.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: false }] });
    const now = (await worldOf(app)).clock.now;
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Leo', property: 'startedRidingAt', value: now }] });
    await page.run('location.reload()');       // (an open card is quiet: the page does not look at the world again while one is open)
    await new Promise((r) => setTimeout(r, 1000));
    await showCard(page, 'Leo');
    await page.until(`document.querySelector('#person-pop .person[data-id="Leo"] [data-derived="secondsLeft"]')`, 'Leo\'s seconds left on his card');
    assert.equal(await page.run(`document.querySelectorAll('#person-pop .person[data-id="Leo"] input[data-value="rideIsOn"], #person-pop .person[data-id="Leo"] input[data-value="secondsLeft"]').length`), 0, 'neither is a box to type in');
    await page.run(`(() => { document.querySelector('#person-pop .person[data-id="Leo"] [data-derived="secondsLeft"]').scrollIntoView({ block: 'center' }); return 1; })()`);
    await shot(page, 'card-showing-a-derived-value.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a formula the platform cannot compute is refused from the card in its words, and nothing is added', { timeout: 300000 }, async () => {
  const port = 44083, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`);
  try {
    await page.size(420, 900);
    await showCard(page, 'Max');
    const before = (await worldOf(app)).properties.length;
    await addDerived(page, 'shoe size', '{{noSuchValue}} + 1', 'number');
    await submit(page);
    await page.until(`/noSuchValue/.test(document.body.innerText)`, 'the refusal, in words');
    assert.ok(!/Traceback/.test(await page.run('document.body.innerText')), 'in words, never a traceback');
    const world = await worldOf(app);
    assert.equal(world.properties.length, before, 'nothing added');
    assert.ok(!world.properties.some((p) => p.PropertyId === 'shoeSize'));
  } finally { await page.close(); app.stop(); }
});
