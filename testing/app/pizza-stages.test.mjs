// A pizza's stages are a state machine of the world's own. Owner, 2026-12-27: "it goes from preparing to in the oven to being baked, then coming out of the
// oven, going in a box and being delivered ... we need to be able to manage the thing at any state". Owner, 2026-12-28: "the pizza now shows in an oven when
// it is baking, and in a box when it is baked. The 'take it out of the oven' step is not necessary anymore", and yes to the world putting a baked pizza
// straight into a box. So there are four stages: Preparing, Baking, In a box (baked: went in and its time is up, by the world's clock) and Delivered. Each is
// a class the world works out from the moments somebody stated and from its clock; the four classes share no member. Held here, on the world's answer
// (GET /api/world):
//   - Rocco's shop opens with a pizza in every stage, and the clock moves them (baking to in a box) and back; the oven counts a pizza only while it bakes,
//     so a pizza leaves it by itself when its time is up;
//   - a move to any stage, from any stage, in either direction, is one change (stages.js moveOps, what the Pizzeria and the Orders board send), and the world
//     then puts the pizza in that stage and no other, with nothing to object to; a move into the oven puts it in the shop's oven, a move back to the counter
//     takes it out of it;
//   - a moment stated out of order (delivered, never in the oven) puts a pizza in two stages, and the world's checks name the contradiction;
//   - the three engines (TypeScript, Postgres, the OWL rules) say the same stages and the same count in the oven;
//   - Pizza Bites, whose story is the film's: Sal's pizza bakes and is in its box once its time is up; Leo's still cannot make noon once it is too late.
// Run: node --test testing/app/pizza-stages.test.mjs        (ports 44781-44784)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, SPEED_FACTOR } from '../her-app/lib.mjs';
import { pizzaHub, membersOf, valueOf } from './pizza-world.mjs';
import { widgetBindings } from '../../app/lib/catalog.mjs';
import { LANES, stageTerms, stageOf, moveOps } from '../../app/public/pizzeria/stages.js';

const CATALOG = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'));
const T = stageTerms(widgetBindings(CATALOG));
const STAGES = LANES.map((l) => l.stage);
// Rocco's shop at 10:30, as its file has it: a pizza in each stage.
const SHOP = { preparing: 'Lasso', baking: 'Margherita', boxed: 'FourCheeseTwist', delivered: 'TugOfWar' };
const lanesOf = (w) => Object.fromEntries(STAGES.map((s) => [s, membersOf(w, T[s])]));
const stageOfEach = (w, ids) => Object.fromEntries(ids.map((id) => [id, stageOf(w, T, id).lanes.join('+') || 'none']));
const inTheOven = (w) => membersOf(w, 'Pizza').filter((id) => stageOf(w, T, id).inOven);
const at = (time) => `2026-12-26T${time}Z`;

async function shop(port, engine = 'typescript', world = 'roccos-rope-crust') {
  const app = await startApp({ port, engine, env: { RULEBOOK_PATH: pizzaHub(world) } });
  const edit = async (...ops) => (await app.api('POST', '/api/world/edit', { ops })).view;
  return { app, edit, look: () => app.api('GET', '/api/world') };
}
// The one change that moves a pizza, made as a page makes it: from the world's answer, at the world's now (its clock is stopped here), into the shop's oven.
async function move(s, w, id, to, now) {
  const order = stageOf(w, T, id);
  const stated = w.links.filter((l) => l.property === 'bakes' && l.object === id && l.stated).map((l) => l.subject);
  const ovens = w.individuals.some((i) => i.id === 'DeckOven') ? { bakes: 'bakes', into: 'DeckOven', stated } : undefined;      // (Pizza Bites has no oven of its own)
  const { ops, refused } = moveOps(id, order, to, T, { now, ovens });
  assert.equal(refused, undefined, `${id} to ${to}: refused (${refused})`);
  return ops.length ? s.edit(...ops) : w;
}

test('four stages: Preparing, Baking, In a box and Delivered, each a class of the catalog\'s OrderStages widget', () => {
  assert.deepEqual(STAGES, ['preparing', 'baking', 'boxed', 'delivered']);
  assert.deepEqual([T.preparing, T.baking, T.boxed, T.delivered], ['PreparingPizza', 'PizzaInTheOven', 'BakedPizza', 'DeliveredPizza']);
  for (const gone of ['cameOutAt', 'boxedAt', 'OutOfTheOvenPizza', 'BoxedPizza', 'NotOutYet', 'NotBoxedYet', 'InTheOven']) {
    assert.ok(!JSON.stringify(CATALOG.facts).includes(`#${gone}"`) && !Object.values(T).includes(gone), `the catalog no longer names ${gone}`);
    for (const id of ['pizza-bites', 'roccos-rope-crust', 'open-crust', 'open-crust-menu']) assert.ok(!fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8').includes(`"${gone}"`), `${id} no longer has ${gone}`);
  }
});

test("Rocco's shop opens with a pizza in every stage, each in exactly one, and the world's clock moves them", { timeout: 10 * 60 * 1000 * SPEED_FACTOR }, async () => {
  const s = await shop(44781);
  try {
    let w = await s.look();
    assert.deepEqual(lanesOf(w), { preparing: ['BareRope', 'GardenKnot', 'Lasso'], baking: ['Margherita'], boxed: ['FourCheeseTwist', 'Mooring', 'SundayGravy'], delivered: ['TugOfWar'] });
    const pizzas = membersOf(w, 'Pizza');
    for (const id of pizzas) assert.equal(stageOf(w, T, id).lanes.length, 1, `${id} is in exactly one stage`);
    assert.deepEqual(w.checks, [], 'nothing to object to');
    // Only a baking pizza is in the oven, and the oven counts it; a baked one is in its box.
    assert.deepEqual(inTheOven(w), ['Margherita']);
    assert.equal(Number(valueOf(w, 'DeckOven', 'piesBaking')), 1);
    // How long each has been in its stage is the world's: three minutes in the oven, four minutes in its box (since its time was up), nine delivered.
    assert.deepEqual(Object.fromEntries(Object.entries(SHOP).map(([st, id]) => [st, stageOf(w, T, id).since])), { preparing: null, baking: 180, boxed: 240, delivered: 540 });
    assert.deepEqual([stageOf(w, T, 'Mooring').since, stageOf(w, T, 'SundayGravy').since], [720, 780]);
    assert.equal(stageOf(w, T, 'Margherita').toReady, 180);
    // 10:34: the Margherita's six minutes are up, and it is in its box: it left the oven by itself, and the oven counts nothing.
    w = await s.edit({ op: 'clock', running: false, at: at('10:34:00') });
    assert.deepEqual(stageOfEach(w, ['Margherita', 'FourCheeseTwist']), { Margherita: 'boxed', FourCheeseTwist: 'boxed' });
    assert.deepEqual(inTheOven(w), []);
    assert.equal(Number(valueOf(w, 'DeckOven', 'piesBaking')), 0, 'a baked pizza is out of the oven');
    // Wound back to 10:22, the Four Cheese Twist is baking again (in the oven, counted), and the Margherita has not gone in.
    w = await s.edit({ op: 'clock', running: false, at: at('10:22:00') });
    assert.equal(stageOf(w, T, 'FourCheeseTwist').stage, 'baking');
    assert.equal(Number(valueOf(w, 'DeckOven', 'piesBaking')), 1);
  } finally { s.app.stop(); }
});

test('a move to any stage from any stage, either way, is one change, and the world then puts the pizza in that stage alone', { timeout: 20 * 60 * 1000 * SPEED_FACTOR }, async () => {
  const s = await shop(44782);
  const now = at('10:30:00');
  try {
    let w = await s.look();
    for (const from of STAGES) {
      const id = SHOP[from];
      for (const to of STAGES) {
        if (to === from) continue;
        w = await move(s, w, id, to, now);
        assert.deepEqual(stageOf(w, T, id).lanes, [to], `${id}, moved from ${from} to ${to}`);
        assert.deepEqual(w.checks, [], `${id} from ${from} to ${to}: nothing to object to`);
        w = await move(s, w, id, from, now);
        assert.deepEqual(stageOf(w, T, id).lanes, [from], `${id}, moved back from ${to} to ${from}`);
        assert.deepEqual(w.checks, [], `${id} back from ${to} to ${from}: nothing to object to`);
      }
    }
    // Into the oven, the pizza goes into the shop's oven (one change: the moment and the oven's link), and the oven counts it.
    w = await move(s, w, 'Lasso', 'baking', now);
    assert.ok(w.links.some((l) => l.subject === 'DeckOven' && l.property === 'bakes' && l.object === 'Lasso' && l.stated));
    assert.equal(Number(valueOf(w, 'DeckOven', 'piesBaking')), 2);
    // Into a box: it went in when it would be baked by now (twelve minutes for a deep pan), so its time is up and the oven no longer counts it.
    w = await move(s, w, 'Lasso', 'boxed', now);
    assert.equal(new Date(Date.parse(String(stageOf(w, T, 'Lasso').moments.wentIn).replace(' ', 'T'))).toISOString(), '2026-12-26T10:18:00.000Z');
    assert.equal(Number(valueOf(w, 'DeckOven', 'piesBaking')), 1, 'in its box, it no longer counts');
    w = await move(s, w, 'Lasso', 'preparing', now);
    assert.ok(!w.links.some((l) => l.property === 'bakes' && l.object === 'Lasso'));
    assert.deepEqual([stageOf(w, T, 'Lasso').moments, stageOf(w, T, 'Lasso').stage], [{ wentIn: null, deliveredAt: null }, 'preparing']);
    // Straight from the counter to delivered: both moments are said, and "went in" is the moment the world says it would be baked by now.
    w = await move(s, w, 'Lasso', 'delivered', now);
    const m = stageOf(w, T, 'Lasso').moments;
    assert.deepEqual([m.wentIn, m.deliveredAt].map((v) => new Date(Date.parse(String(v).replace(' ', 'T'))).toISOString()),
      ['2026-12-26T10:18:00.000Z', '2026-12-26T10:30:00.000Z'], 'deep pan: twelve minutes before now');
  } finally { s.app.stop(); }
});

test("a moment said out of order puts a pizza in two stages, the world's checks name it, and a move puts it right", { timeout: 10 * 60 * 1000 * SPEED_FACTOR }, async () => {
  const s = await shop(44783, 'typescript', 'pizza-bites');
  try {
    let w = await s.edit({ op: 'clock', running: false, at: at('11:30:00') });
    assert.deepEqual(stageOfEach(w, ['LeosPizza', 'PriyasPizza', 'SalsPizza']), { LeosPizza: 'preparing', PriyasPizza: 'preparing', SalsPizza: 'baking' });
    // Delivered, and never in the oven: preparing and delivered at once, which the world says cannot be.
    w = await s.edit({ op: 'state', subject: 'LeosPizza', property: 'deliveredAt', value: at('11:29:00') });
    assert.deepEqual(stageOf(w, T, 'LeosPizza').lanes, ['preparing', 'delivered']);
    assert.deepEqual(w.checks.map((c) => [c.kind, c.subject, c.terms]), [['disjoint-classes', 'LeosPizza', 'PreparingPizza, DeliveredPizza']]);
    // A move says every moment up to the stage and takes back every one after it: the contradiction is gone.
    w = await move(s, w, 'LeosPizza', 'boxed', at('11:30:00'));
    assert.deepEqual(stageOf(w, T, 'LeosPizza').lanes, ['boxed']);
    assert.deepEqual(w.checks, []);
    // Sal's pizza went in at 11:28 on a thin base (six minutes): at 11:40 its time is up, and it is in its box, out of the oven, with nothing touched.
    w = await s.edit({ op: 'clock', running: false, at: at('11:40:00') });
    assert.deepEqual([stageOf(w, T, 'SalsPizza').stage, inTheOven(w)], ['boxed', []]);
    // Leo's own story is unchanged: back on the counter, a deep pan cannot make noon after 11:48, and once it is in the oven it is no longer too late.
    w = await move(s, w, 'LeosPizza', 'preparing', at('11:40:00'));
    w = await s.edit({ op: 'clock', running: false, at: at('11:48:30') });
    assert.deepEqual(membersOf(w, 'TooLatePizza'), ['LeosPizza']);
    w = await move(s, w, 'LeosPizza', 'baking', at('11:48:30'));
    assert.deepEqual(membersOf(w, 'TooLatePizza'), []);
    assert.ok(membersOf(w, 'LatePizza').includes('LeosPizza'));
    // A pizza with no base has no bake time: when it is baked is an open question, so it cannot be moved into a box.
    w = await s.edit({ op: 'join', label: 'Plain dough' }, { op: 'state', subjectNamed: 'Plain dough', property: 'isA', object: 'Pizza' });
    const dough = w.individuals.find((i) => i.label === 'Plain dough').id;
    assert.deepEqual(moveOps(dough, stageOf(w, T, dough), 'boxed', T, { now: at('11:48:30') }), { ops: [], refused: 'no-bake-time' });
  } finally { s.app.stop(); }
});

test('the three engines say the same stages, as the shop opens and after a pizza is moved each way', { timeout: 30 * 60 * 1000 * SPEED_FACTOR }, async () => {
  const s = await shop(44784);
  const ask = async (engine) => (await fetch(`http://127.0.0.1:44784/api/world`, { headers: { 'X-ERB-Backend': engine } })).json();
  const agree = async (what) => {
    const [ts, pg, owl] = await Promise.all(['typescript', 'postgres', 'owl'].map(ask));
    for (const [name, other] of [['postgres', pg], ['owl', owl]]) {
      assert.deepEqual(lanesOf(other), lanesOf(ts), `${what}: ${name} puts the pizzas in the stages TypeScript does`);
      assert.deepEqual(membersOf(other, T.bakingOrBaked), membersOf(ts, T.bakingOrBaked), `${what}: ${name}, went in and not delivered`);
      assert.equal(Number(valueOf(other, 'DeckOven', 'piesBaking')), Number(valueOf(ts, 'DeckOven', 'piesBaking')), `${what}: ${name}, how many the oven counts`);
      assert.deepEqual(other.checks, ts.checks, `${what}: ${name}, the checks`);
      for (const id of membersOf(ts, 'Pizza')) assert.equal(stageOf(other, T, id).since, stageOf(ts, T, id).since, `${what}: ${name}, how long ${id} has been in its stage`);
    }
    return ts;
  };
  try {
    let w = await agree('as the shop opens');
    w = await move(s, w, 'Mooring', 'baking', at('10:30:00'));
    w = await move(s, w, 'TugOfWar', 'boxed', at('10:30:00'));
    w = await move(s, w, 'Lasso', 'boxed', at('10:30:00'));
    w = await agree('the Mooring sent back to the oven, the Tug of War back in its box, the Lasso baked');
    assert.deepEqual(stageOfEach(w, ['Mooring', 'TugOfWar', 'Lasso']), { Mooring: 'baking', TugOfWar: 'boxed', Lasso: 'boxed' });
    assert.equal(Number(valueOf(w, 'DeckOven', 'piesBaking')), 2, 'the Margherita and the Mooring');
    await s.edit({ op: 'state', subject: 'GardenKnot', property: 'deliveredAt', value: at('10:29:00') });
    w = await agree('a delivery said of a pizza that never went into the oven');
    assert.deepEqual(stageOf(w, T, 'GardenKnot').lanes, ['preparing', 'delivered']);
  } finally { s.app.stop(); }
});
