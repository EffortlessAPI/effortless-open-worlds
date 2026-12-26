// Pizza Bites and Rocco's Rope Crust on every engine, and held to HermiT. What the Pizzeria draws is what the world's tables conclude, so the three engines
// that compute the tables (the generated TypeScript, the Postgres views, the OWL and SHACL rules) must say the same of both worlds: who is in which class
// (Rocco's by its rope crust, vegetarian with its closure, wrong for its guest, on time, late, cannot make its time), which links hold, each value a
// formula works out. And HermiT, a description-logic reasoner handed the world's own OWL, must conclude the same facts. Pizza Bites is held as it opens,
// with Priya's crust closed, with pepperoni stated on the closed pizza, and after the clock has passed the last moment Leo's pizza could go in.
// Run: node --test testing/app/pizza-bites-engines-and-hermit.test.mjs        (port 44761; HermiT through ROBOT in Docker: skipped with the reason when it is not there)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { pizzaHub, membersOf } from './pizza-world.mjs';

const PORT = 44761, ENGINES = ['typescript', 'postgres', 'owl'];
const ask = async (engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': engine }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine}: ${j.error}`);
  return j;
};
const edit = (...ops) => ask('typescript', 'POST', '/api/world/edit', { ops });
// What a world says, in a form two engines' answers are compared in: a time by its instant, a number by its value.
const value = (v) => { const t = String(v); const at = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:/.test(t) ? Date.parse(t.replace(' ', 'T')) : NaN; return Number.isFinite(at) ? `@${at}` : t !== '' && !Number.isNaN(Number(t)) ? String(Number(t)) : t; };
const said = (w) => ({
  classes: w.isA.map((m) => `${m.individual} is a ${m.class}`).sort(),
  links: w.links.map((l) => `${l.subject} ${l.property} ${l.object}`).sort(),
  values: w.values.map((v) => `${v.individual} ${v.property} ${value(v.value)}`).sort(),
  checks: w.checks.map((c) => `${c.subject}: ${c.terms}`).sort(),
  impossible: w.unsatisfiable.map((u) => u.class).sort(),
  closed: w.closed.map((c) => `${c.individual} ${c.property}`).sort(),
});
async function agree(what) {
  const [first, ...rest] = await Promise.all(ENGINES.map((e) => ask(e, 'GET', '/api/world')));
  for (const [i, w] of rest.entries()) assert.deepEqual(said(w), said(first), `${what}: ${ENGINES[i + 1]} says what ${ENGINES[0]} says`);
  return first;
}
async function hermit(t, what) {
  const r = await ask('typescript', 'POST', '/api/owl/check', {});
  if (!r.ran) { t.diagnostic(`HermiT was not asked (${what}): ${r.reason}`); return; }
  assert.equal(r.consistent, true, `${what}: HermiT finds the world consistent`);
  assert.equal(r.agree, true, `${what}: HermiT concludes what the tables conclude (only HermiT: ${r.onlyReasoner?.slice(0, 5).join('; ')}; only here: ${r.onlyHere?.slice(0, 5).join('; ')})`);
  assert.deepEqual([r.onlyHere, r.onlyReasoner, r.pending], [[], [], []], what);
  t.diagnostic(`${what}: HermiT and the tables hold the same ${r.facts} facts`);
}

test('pizza-bites: the three engines say the same world, and HermiT concludes the same facts, through the vegetarian lesson and past the last moment a pizza could go in', { timeout: 40 * 60 * 1000 }, async (t) => {
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  try {
    // (the world's clock is stopped at a moment of its own, so every engine is asked about the same instant)
    await edit({ op: 'clock', running: false, at: '2026-12-26T11:30:00Z' });
    let w = await agree('as the world opens');
    assert.deepEqual(membersOf(w, 'RoccosPizza'), ['LeosPizza', 'PriyasPizza', 'SalsPizza']);
    assert.ok(!membersOf(w, 'VegetarianPizza').includes('PriyasPizza') && !membersOf(w, 'NonVegetarianPizza').includes('PriyasPizza'));
    assert.deepEqual(membersOf(w, 'OnTimePizza'), ['SalsPizza']);
    await hermit(t, 'as the world opens');
    await edit({ op: 'close', subject: 'PriyasPizza', property: 'hasTopping', on: true });
    w = await agree("with Priya's crust closed");
    assert.ok(membersOf(w, 'VegetarianPizza').includes('PriyasPizza'));
    await hermit(t, "with Priya's crust closed");
    // A topping stated on the closed pizza: it stays closed, and every engine and HermiT call it not vegetarian and wrong for its guest.
    await edit({ op: 'state', subject: 'PriyasPizza', property: 'hasTopping', object: 'Pepperoni' });
    w = await agree('with pepperoni on the closed pizza');
    assert.ok(!membersOf(w, 'VegetarianPizza').includes('PriyasPizza') && membersOf(w, 'NonVegetarianPizza').includes('PriyasPizza'));
    assert.deepEqual(membersOf(w, 'WrongForItsGuest'), ['PriyasPizza']);
    await hermit(t, 'with pepperoni on the closed pizza');
    await edit({ op: 'unstate', subject: 'PriyasPizza', property: 'hasTopping', object: 'Pepperoni' });
    // The clock, with nothing else touched: Sal's is baked, and Leo's deep pan cannot make noon.
    await edit({ op: 'clock', running: false, at: '2026-12-26T11:48:30Z' });
    w = await agree('half a minute past the last moment Leo\'s pizza could go in');
    assert.deepEqual(membersOf(w, 'TooLatePizza'), ['LeosPizza']);
    assert.deepEqual(membersOf(w, 'BakedPizza'), ['SalsPizza']);
    // A thinner base in its place, and into the oven at 11:53: on time on every engine.
    await edit({ op: 'state', subject: 'LeosPizza', property: 'hasBase', object: 'ThinCrust' });
    await edit({ op: 'clock', running: false, at: '2026-12-26T11:53:00Z' });
    await edit({ op: 'state', subject: 'LeosPizza', property: 'wentInAt', value: '2026-12-26T11:53:00Z' });
    w = await agree("with a thin base under Leo's pizza, in the oven at 11:53");
    assert.deepEqual(membersOf(w, 'TooLatePizza'), []);
    assert.ok(membersOf(w, 'OnTimePizza').includes('LeosPizza'));
    await hermit(t, "with a thin base under Leo's pizza");
  } finally { app.stop(); }
});

test('roccos-rope-crust: the three engines say the same world, and HermiT concludes the same facts, as the shop opens and with a pizza in its oven', { timeout: 40 * 60 * 1000 }, async (t) => {
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('roccos-rope-crust') } });
  try {
    let w = await agree('as the shop opens');
    assert.equal(membersOf(w, 'Pizza').length, 8);
    assert.equal(membersOf(w, 'RoccosPizza').length, 8, 'every pizza of the shop has the rope crust');
    assert.deepEqual(membersOf(w, 'VegetarianPizza'), ['BareRope', 'FourCheeseTwist', 'Margherita']);
    assert.deepEqual(w.unsatisfiable.map((u) => u.class), ['CheesyVegetableTopping']);
    await hermit(t, 'as the shop opens');
    // A pizza for a guest, promised for a time, in the deck oven: the oven counts it, and it is on time.
    await edit({ op: 'join', label: 'Dana' }, { op: 'state', subject: 'Lasso', property: 'isFor', objectNamed: 'Dana' }, { op: 'state', subject: 'Lasso', property: 'promisedBy', value: '2026-12-26T11:00:00Z' },
      { op: 'state', subject: 'Lasso', property: 'wentInAt', value: '2026-12-26T10:25:00Z' }, { op: 'state', subject: 'DeckOven', property: 'bakes', object: 'Lasso' }, { op: 'state', subject: 'DeckOven', property: 'holds', value: 1 });
    w = await agree('with the Lasso in the deck oven');
    assert.deepEqual(membersOf(w, 'FullOven'), ['DeckOven'], 'an oven that holds one, with one baking');
    assert.deepEqual(membersOf(w, 'OnTimePizza'), ['Lasso']);
    assert.ok(membersOf(w, 'Guest').includes('Dana'));
  } finally { app.stop(); }
});
