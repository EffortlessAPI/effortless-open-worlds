// HermiT vouches for a defined class wherever OWL 2 DL can state its definition (notes/the-validator.md, "Defined classes").
//
// Pizza Bites, Priya's pizza: tomato, mozzarella and mushroom. Before Rocco closes its toppings (the closure, Things.ClosedProperties) the world cannot say
// it is vegetarian; once he closes them, Vegetarian follows ("a pizza whose toppings are only vegetarian toppings"). That is the lesson an OWL reasoner
// exists to give, and HermiT, handed the world's OWL with its definitions and its closures, gives it: the line wears HermiT's mark after the closure, and
// HermiT holds no such fact before it. Rocco's (a value stated), Cheesy (some cheese topping) and Interesting (at least three toppings, with the toppings
// declared distinct) are HermiT's to vouch for as well. A definition OWL 2 DL cannot state (Preparing: no "went in" said, counted over the facts in hand)
// stays the engines', and the line says why in the tool's words. The check of the whole world (POST /api/owl/check) holds the defined classes too.
// Until 2026-12-28 the file HermiT reads carried no definition and no closure, and every defined class was "by the engines alone".
// Run: node --test testing/app/validator-defined-classes.test.mjs        (port 44311; HermiT through ROBOT: skipped with the reason when it is not there)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { pizzaHub } from './pizza-world.mjs';

const PORT = 44311, ENGINES = ['typescript', 'postgres', 'owl'];
const hermitMissing = (() => {
  try {
    const out = execFileSync('python3', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import owl_reasoner; print(json.dumps(owl_reasoner.available()))', path.join(PROJECT, 'app/platform/orchestration')], { encoding: 'utf8' });
    const [ok, why] = JSON.parse(out);
    return ok ? false : why;
  } catch (e) { return e.message; }
})();
const skip = hermitMissing ? `HermiT is not here: ${hermitMissing}` : false;

const get = async (url, engine = 'typescript') => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { headers: { 'X-ERB-Backend': engine } });
  const j = await r.json();
  if (!r.ok) throw new Error(`${url} on ${engine}: ${j.error}`);
  return j;
};
const lineOf = (a, id) => a.lines.find((x) => x.id === id) ?? null;
const markOf = (a, id) => { const l = lineOf(a, id); assert.ok(l, `the answer has a line ${id}; it has ${a.lines.map((x) => x.id).join(', ')}`); return l.vouch; };
const hermitSays = (a, cls) => (a.reasonerOnly ?? []).filter((l) => l.object === cls).map((l) => `${l.subject} ${l.why}`);

test('pizza-bites: HermiT vouches for Vegetarian once Priya\'s toppings are closed, and for every defined class OWL 2 DL can state', { skip, timeout: 20 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  try {
    await edit({ op: 'clock', running: false, at: '2026-12-26T11:30:00Z' });

    // Before the closure: nobody can say Priya's pizza is vegetarian, HermiT included.
    let a = await get('/api/validator?thing=PriyasPizza&check=1');
    assert.equal(a.audit.hermit.ran, true, `HermiT answered: ${a.audit.hermit.reason}`);
    assert.equal(lineOf(a, 'is:PriyasPizza|VegetarianPizza'), null, 'the world does not say Priya\'s pizza is vegetarian while its toppings are open');
    assert.deepEqual(hermitSays(a, 'VegetarianPizza'), [], 'and HermiT does not conclude it either');
    for (const cls of ['RoccosPizza', 'CheesyPizza', 'InterestingPizza']) {
      assert.deepEqual([markOf(a, `is:PriyasPizza|${cls}`).by, markOf(a, `is:PriyasPizza|${cls}`).hermit], ['hermit', true], `${cls}: OWL 2 DL states its definition, and HermiT reaches it`);
    }
    // A definition OWL 2 DL cannot state: the engines alone, and the line says why.
    const preparing = markOf(a, 'is:PriyasPizza|PreparingPizza');
    assert.deepEqual([preparing.by, preparing.hermit, preparing.engines], ['engines', null, true]);
    assert.match(preparing.notInOwl ?? '', /closed-world count/, 'what keeps the definition out of the OWL, in the tool\'s words');
    assert.equal(preparing.why, 'definition', 'the page says the definition is not in the file HermiT reads (validator-mark-engines-definition)');
    const texts = (await get('/api/world')).texts;
    assert.match(texts['validator-mark-engines-definition'].replace('{why}', preparing.notInOwl), /^The engines alone vouch for this one: each of them gives the same cell\. HermiT is not asked about it, because its definition is not in the file HermiT reads: at most 0 of the facts in hand, a closed-world count OWL cannot conclude\.$/);
    // The validator's words say a fact is stated, never who typed or stated it, and claim of no line that OWL 2 DL cannot state it (Vegetarian, it can).
    for (const [key, text] of Object.entries(texts).filter(([k]) => k.startsWith('validator-'))) {
      assert.doesNotMatch(text, /typed|somebody stated|OWL 2 DL cannot state it/, `${key}: ${text}`);
    }
    assert.equal(markOf(a, 'is:PriyasPizza|CheesyPizza').notInOwl ?? null, null);
    assert.equal(a.audit.state, 'good', a.audit.headline);

    // Rocco closes Priya's toppings: Vegetarian follows, on every engine, and HermiT reaches it.
    await edit({ op: 'close', subject: 'PriyasPizza', property: 'hasTopping', on: true });
    for (const engine of ENGINES) {
      a = await get('/api/validator?thing=PriyasPizza&check=1', engine);
      const veg = lineOf(a, 'is:PriyasPizza|VegetarianPizza');
      assert.ok(veg, `${engine}: the world says Priya's pizza is vegetarian once its toppings are closed`);
      assert.equal(veg.state, 'defined');
      assert.deepEqual([veg.vouch.by, veg.vouch.hermit, veg.vouch.engines], ['hermit', true, true], `${engine}: HermiT vouches for Vegetarian`);
      assert.equal(a.audit.state, 'good', `${engine}: ${a.audit.headline}`);
    }

    // A meat topping on the closed pizza: Not vegetarian (a complement, which the Disjoint axioms prove) and wrong for its guest, HermiT agreeing.
    await edit({ op: 'state', subject: 'PriyasPizza', property: 'hasTopping', object: 'Pepperoni' });
    a = await get('/api/validator?thing=PriyasPizza&check=1');
    assert.equal(lineOf(a, 'is:PriyasPizza|VegetarianPizza'), null);
    assert.deepEqual(hermitSays(a, 'VegetarianPizza'), []);
    for (const cls of ['NonVegetarianPizza', 'WrongForItsGuest', 'MeatyPizza']) assert.equal(markOf(a, `is:PriyasPizza|${cls}`).by, 'hermit', cls);
    assert.equal(a.audit.state, 'good', a.audit.headline);
  } finally { app.stop(); }
});

test('pizza-bites: the check of the whole world holds HermiT to the defined classes it can state, before and after the closure', { skip, timeout: 20 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  try {
    await edit({ op: 'clock', running: false, at: '2026-12-26T11:30:00Z' });
    for (const closed of [false, true]) {
      if (closed) await edit({ op: 'close', subject: 'PriyasPizza', property: 'hasTopping', on: true });
      const r = await app.api('POST', '/api/owl/check', {});
      assert.equal(r.ran, true, r.reason);
      assert.deepEqual([r.agree, r.onlyHere, r.onlyReasoner], [true, [], []], `closed ${closed}`);
      for (const cls of ['VegetarianPizza', 'CheesyPizza', 'InterestingPizza', 'RoccosPizza', 'VegetarianTopping']) assert.ok(r.definitions.written.includes(cls), `${cls} is in the file HermiT reads`);
      assert.match(r.definitions.leftOut.PreparingPizza ?? '', /closed-world count/);
      assert.equal(r.closures, closed ? 2 : 1, 'the closures in the file: Sal\'s pizza is closed as the world opens, and then Priya\'s');
    }
  } finally { app.stop(); }
});
