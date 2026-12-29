// The Pizza worlds on every engine, and held to HermiT. What the Pizzeria draws is what the world's tables conclude, so the three engines that compute the
// tables (the generated TypeScript, the Postgres views, the OWL and SHACL rules) must say the same of both worlds: who is in which class (the classes the
// world works out among them: vegetarian with its closure, not vegetarian as its complement, the union of vegetarian toppings), which links hold, each
// value a formula works out, the contradictions and the class nothing can be. And HermiT, a description-logic reasoner handed the world's own OWL, must
// conclude the same facts. Held before and after a crust is closed, and with a topping on the ice cream (a contradiction to all four).
// Run: node --test testing/app/pizza-engines-and-hermit.test.mjs        (port 44731; HermiT through ROBOT in Docker: skipped with the reason when it is not there)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { pizzaHub, membersOf } from './pizza-world.mjs';

const PORT = 44731, ENGINES = ['typescript', 'postgres', 'owl'];
const ask = async (engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': engine }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine}: ${j.error}`);
  return j;
};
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
async function hermit(t, what, expectConsistent = true) {
  const r = await ask('typescript', 'POST', '/api/owl/check', {});
  if (!r.ran) { t.diagnostic(`HermiT was not asked (${what}): ${r.reason}`); return; }
  assert.equal(r.consistent, expectConsistent, `${what}: HermiT finds the world ${expectConsistent ? 'consistent' : 'inconsistent'}`);
  assert.equal(r.agree, true, `${what}: HermiT concludes what the tables conclude (only HermiT: ${r.onlyReasoner?.slice(0, 5).join('; ')}; only here: ${r.onlyHere?.slice(0, 5).join('; ')})`);
  if (expectConsistent) { assert.deepEqual([r.onlyHere, r.onlyReasoner, r.pending], [[], [], []], what); t.diagnostic(`${what}: HermiT and the tables hold the same ${r.facts} facts`); }
}

for (const [id, pizzas] of [['open-crust', 2], ['open-crust-menu', 8]]) {
  test(`${id}: the three engines say the same world, and HermiT concludes the same facts, with a crust open, closed, and a topping on the ice cream`, { timeout: 30 * 60 * 1000 }, async (t) => {
    const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub(id) } });
    try {
      let w = await agree('as the world starts');
      assert.equal(membersOf(w, 'Pizza').length, pizzas);
      assert.deepEqual(w.unsatisfiable.map((u) => u.class), ['CheesyVegetableTopping']);
      assert.ok(!membersOf(w, 'VegetarianPizza').includes('Firecracker') && membersOf(w, 'NonVegetarianPizza').includes('Firecracker'));
      const open = id === 'open-crust' ? 'Margherita' : 'GardenParty';
      assert.ok(!membersOf(w, 'VegetarianPizza').includes(open) && !membersOf(w, 'NonVegetarianPizza').includes(open), `${open}: no meat stated, crust open, so neither vegetarian nor not`);
      await hermit(t, 'as the world starts');
      // The closure, one change: every engine and HermiT call it vegetarian from then on.
      await ask('typescript', 'POST', '/api/world/edit', { ops: [{ op: 'close', subject: open, property: 'hasTopping', on: true }] });
      w = await agree(`with ${open}'s crust closed`);
      assert.ok(membersOf(w, 'VegetarianPizza').includes(open));
      await hermit(t, `with ${open}'s crust closed`);
      // The domain trap: a contradiction to every engine and to HermiT.
      await ask('typescript', 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Sundae', property: 'hasTopping', object: 'Jalapeno' }] });
      w = await agree('with a topping on the sundae');
      assert.deepEqual(w.checks.map((c) => [c.subject, c.terms]), [['Sundae', 'Pizza, IceCream']]);
      await hermit(t, 'with a topping on the sundae', false);
    } finally { app.stop(); }
  });
}
