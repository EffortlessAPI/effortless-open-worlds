// The Pizzeria's plan: what of a world it draws, and what each thing is drawn with. Pure: the world's own answer (GET /api/world) and the catalog's bindings
// of the Pizzeria's widgets (GET /api/visualizers/Pizzeria: widgets) in, the plan out. It names no class and no property: every term it reads is a role of
// one of its widgets, as the catalog binds it (worlds/administration.world.json: `PizzaPie binds pizza=Pizza`, ...). It concludes nothing: who is of which
// class, which links hold and which classes clash are the world's answer (stated, or concluded by a rule that is on), read as they are. A pizza that the
// world does not say is vegetarian is not vegetarian here, whatever is on it: an open world says only what it knows.
//
//   PizzaPie      a pizza (pizza), seen from above: the toppings on it (topping; a topping is of the class toppingKind), each drawn as a layer when it spreads (spread: its colour; sauce: the
//                 class whose members cover the whole base) or as scattered pieces of its own picture, and its price on the menu (price)
//   PizzaCrust    what the pizza stands on (base), drawn thin (thin) or deep (deep); a kind of base (baseKind) waits on the shelf of bases, with the
//                 pizzas it is the base of (baseOf)
//   ClosedCrust   the closure: the kind of link a crust closes (closes: has topping), whether the world holds that closure of a pizza (the toppings stated
//                 are all it has), the two classes that turn on it (vegetarian, nonVegetarian) and the toppings the world counts as vegetarian (vegetarianTopping)
//   ToppingTray   every topping (topping), in the tub of each most specific class the world puts it in, the classes laid out as the tree they are
//                 (the classes under `topping`), with what one costs (price) and the pizzas it is a topping of (toppingOf: read from the topping's own end)
//   MenuBadges    the classes the world works out that a pizza is in, each a badge; the ones the catalog names get a mark of their own
//                 (cheesy, meaty, spicy, interesting, italian)
//   SpiceRack     the levels of spiciness (level), in order of their heat (heat), the level each topping has (spiciness) and the toppings the world
//                 works out to be spicy (spicy)
//   CountryOfOrigin  the countries (country) and where a pizza comes from (origin)
//   PizzaOven     baking on the world's clock: when a pizza went in (wentIn), how long its base takes (minutes), when it is ready (readyAt), the seconds
//                 left (secondsLeft), the two values that say where it is (isBaking, isBaked) and the two classes the world works out from them (baking, baked).
//                 A pizza the world says is of the class `baking` is drawn inside an oven, one it says is of the class `baked` in an open box, any other in
//                 neither (`frame`): the class is the world's, so a count that has run down between two looks never puts a pizza in a box
//   IngredientList  everything in a pizza (ingredient): its base and its toppings, and whatever those are made of; and from the other end, what a
//                 topping or a base is an ingredient of (ingredientOf)
//   ColdCase      whatever is ice cream (dessert): it stands in the cold case, and a topping can be dropped on it
//   RopeCrust     the crust's edge twisted like a rope: drawn on a pizza the world says is of the class `rope` (a class the world works out, over the value
//                 `edge`); what a person states to make a pizza one is that class's own definition (its property and its value), read from the world
//   TableGuests   who a pizza is for (for), the guests (guest) at the table with the pizza that is theirs, the ones who are vegetarian (vegetarian), and
//                 the class of a pizza that is wrong for its guest (wrong)
//   PromisedTime  the time a pizza is promised by (promised), the seconds it is ready after it (secondsLate) and the two classes that say which side of
//                 it the pizza comes out (onTime, late, over the two values isOnTime and isLate); and, of a pizza not in the oven, the last moment it can
//                 go in (goInBy), the seconds past it (secondsPastStart), the value that says the moment has gone (missedStart) and the classes the world
//                 works out from it (pastStart, tooLate)
//   OvenRoom      the ovens (oven), the pizzas each bakes (bakes), how many it holds at once (holds), how many are in it now (count) and the
//                 class of an oven that is full (full)
//   OrderStages   a pizza's stages (stages.js, shared with the Orders board): the class the world puts it in (preparing, baking, in a box once it is
//                 baked, delivered), the moments they are worked out from and how long it has been in its stage. Where the world has them, a pizza
//                 stands in the oven while the world says it is in it (baking, or in it with no bake time), in a box while it says it is baked, and a
//                 delivered one is drawn apart (`delivered`), below the counter. A world without them (no class of a pizza baking or baked defined: one
//                 saved before 2026-12-28) is drawn as before them: an oven while baking, a box once baked
//   Clashes       the contradictions the world found (its checks): drawn on whoever they are about; and the classes the world says nothing can be
//
// Each individual is drawn as ONE thing, the first of: pizza, base, topping, spiciness level, country, dessert, guest, oven. Whatever is none of them is carried: kept
// in the world as it is, listed at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
import { stageTerms, stageOf } from './stages.js';

export function pizzeriaPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const roles = (widget, names) => Object.fromEntries(names.map((n) => [n, term(widget, n)]));
  const W = {
    pie: roles('PizzaPie', ['pizza', 'topping', 'toppingKind', 'spread', 'sauce', 'price']),
    crust: roles('PizzaCrust', ['base', 'baseOf', 'baseKind', 'thin', 'deep']),
    closure: roles('ClosedCrust', ['closes', 'vegetarian', 'nonVegetarian', 'vegetarianTopping']),
    tray: roles('ToppingTray', ['topping', 'toppingOf', 'price']),
    badges: roles('MenuBadges', ['pizza', 'cheesy', 'meaty', 'spicy', 'interesting', 'italian']),
    spice: roles('SpiceRack', ['level', 'heat', 'spiciness', 'spicy']),
    origin: roles('CountryOfOrigin', ['country', 'origin']),
    oven: roles('PizzaOven', ['wentIn', 'minutes', 'readyAt', 'secondsLeft', 'isBaking', 'isBaked', 'baking', 'baked']),
    ingredients: roles('IngredientList', ['ingredient', 'ingredientOf']),
    cold: roles('ColdCase', ['dessert']),
    rope: roles('RopeCrust', ['rope', 'edge']),
    guests: roles('TableGuests', ['guest', 'for', 'vegetarian', 'wrong']),
    promise: roles('PromisedTime', ['promised', 'secondsLate', 'isOnTime', 'isLate', 'onTime', 'late', 'goInBy', 'secondsPastStart', 'missedStart', 'pastStart', 'tooLate']),
    room: roles('OvenRoom', ['oven', 'bakes', 'holds', 'count', 'full']),
    clashes: bindings?.Clashes ? {} : null,
    stages: stageTerms(bindings),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classRows = new Map((view.classes ?? []).map((c) => [c.id, c]));
  const definitions = new Map((view.definitions ?? []).map((d) => [d.ClassDefinitionId, d]));
  const memberships = new Map();                               // individual -> Map(class -> the world's line about it)
  for (const m of view.isA) { if (!memberships.has(m.individual)) memberships.set(m.individual, new Map()); memberships.get(m.individual).set(m.class, m); }
  const is = (id, c) => !!c && memberships.get(id)?.has(c) === true;
  const lineOf = (id, c) => memberships.get(id)?.get(c) ?? null;
  const taken = new Set();
  const claim = (c) => (c ? view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; }) : []);
  const linksOf = (property, subject) => (property ? view.links.filter((l) => l.property === property && l.subject === subject) : []);
  const valueOf = (property, id) => { if (!property) return null; const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? v[v.length - 1] : null; };
  const text = (property, id) => { const v = valueOf(property, id); return v == null || v.value == null || v.value === '' ? null : String(v.value); };
  const number = (property, id) => { const t = text(property, id); return t == null || Number.isNaN(Number(t)) ? null : Number(t); };
  const face = (id) => ({ id, label: who.get(id)?.label ?? id, image: who.get(id)?.image ?? null });
  const classLabel = (c) => classRows.get(c)?.label ?? definitions.get(c)?.Label ?? c;
  // The world's own place for a fact, for the explainer: the cell that says it holds.
  const cellOf = (line) => (line?.at?.table && (line.at.holds || line.at.field) ? { table: line.at.table, field: line.at.holds ?? line.at.field, key: line.at.key } : null);

  // The classes under a class, as the tree they are (each class once, under the class it is a kind of).
  const kidsOf = (c) => (view.classes ?? []).filter((k) => k.subClassOf === c && k.in !== false).map((k) => k.id);
  const under = (root) => { const out = []; const walk = (c, depth) => { out.push({ id: c, depth }); for (const k of kidsOf(c)) walk(k, depth + 1); }; if (root && classRows.has(root)) walk(root, 0); return out; };
  // Which classes share no member, as the world's own checks name them (a pair said from either end is one check).
  const disjoint = new Map();
  for (const k of view.checkKinds ?? []) {
    if (k.kind !== 'disjoint-classes') continue;
    const [a, b] = String(k.terms).split(/,\s*/);
    for (const [x, y] of [[a, b], [b, a]]) { if (!disjoint.has(x)) disjoint.set(x, new Set()); disjoint.get(x).add(y); }
  }

  // What the world found that cannot be (its checks), by whom it is about.
  const clashesOf = new Map();
  if (W.clashes) for (const c of view.checks ?? []) {
    const terms = String(c.terms ?? '').split(/,\s*/).filter(Boolean);
    const clash = { kind: c.kind, terms, labels: terms.map((t) => classLabel(t)), subject: c.subject, object: c.object ?? null, at: c.at?.table && c.at?.field ? { table: c.at.table, field: c.at.field, key: c.at.key } : null };
    for (const id of [c.subject, c.object].filter(Boolean)) { if (!clashesOf.has(id)) clashesOf.set(id, []); clashesOf.get(id).push(clash); }
  }
  const clashes = [...new Set([...clashesOf.values()].flat())];

  const pizzaIds = claim(W.pie.pizza), baseIds = claim(W.crust.baseKind), toppingIds = [...claim(W.pie.toppingKind), ...claim(W.tray.topping)], levelIds = claim(W.spice.level), countryIds = claim(W.origin.country), dessertIds = claim(W.cold.dessert);
  const guestIds = claim(W.guests.guest), ovenIds = claim(W.room.oven);
  const among = (ids) => (x) => ids.includes(x);

  // A spiciness level, and the levels in order of their heat (a level with no heat stated comes last, in the world's own order).
  const levels = levelIds.map((id) => ({ ...face(id), heat: number(W.spice.heat, id) })).sort((a, b) => (a.heat ?? Infinity) - (b.heat ?? Infinity));
  const levelOf = (id) => { const l = linksOf(W.spice.spiciness, id).map((x) => x.object).filter(among(levelIds)); return l.length ? levels.find((x) => x.id === l[l.length - 1]) : null; };

  // The topping classes, as their tree, and each topping in the tub of every most specific class the world puts it in.
  const tree = under(W.tray.topping);
  const treeIds = new Set(tree.map((t) => t.id));
  const narrowest = (id) => { const mine = [...(memberships.get(id)?.keys() ?? [])].filter((c) => treeIds.has(c)); return mine.filter((c) => !mine.some((o) => o !== c && isUnder(o, c))); };
  const isUnder = (c, ancestor) => { for (let at = classRows.get(c)?.subClassOf; at; at = classRows.get(at)?.subClassOf) if (at === ancestor) return true; return false; };
  const toppings = toppingIds.map((id) => {
    const kinds = narrowest(id), level = levelOf(id), spicyLine = lineOf(id, W.spice.spicy), vegLine = lineOf(id, W.closure.vegetarianTopping);
    return { ...face(id), kinds: kinds.map((c) => ({ class: c, label: classLabel(c), stated: lineOf(id, c)?.stated === true, at: cellOf(lineOf(id, c)) })),
      spread: text(W.pie.spread, id), sauce: is(id, W.pie.sauce), level: level ? { id: level.id, label: level.label, heat: level.heat } : null,
      spicy: !!spicyLine, spicyAt: cellOf(spicyLine), vegetarian: !!vegLine, vegetarianAt: cellOf(vegLine), price: number(W.tray.price, id),
      // (which pizzas it is a topping of, read from the topping's own end: the world's inverse of has topping, never the pizzas' links turned round here)
      on: linksOf(W.tray.toppingOf, id).map((l) => l.object), partOf: linksOf(W.ingredients.ingredientOf, id).map((l) => l.object), clashes: clashesOf.get(id) ?? [] };
  });
  const toppingById = new Map(toppings.map((t) => [t.id, t]));
  const tubs = tree.map((t) => ({ class: t.id, label: classLabel(t.id), depth: t.depth, members: toppings.filter((x) => x.kinds.some((k) => k.class === t.id)).map((x) => x.id),
    disjointWith: [...(disjoint.get(t.id) ?? [])].filter((c) => treeIds.has(c)) }));

  const bases = baseIds.map((id) => ({ ...face(id), kind: is(id, W.crust.thin) ? 'thin' : is(id, W.crust.deep) ? 'deep' : 'base', minutes: number(W.oven.minutes, id), price: number(W.tray.price, id), under: linksOf(W.crust.baseOf, id).map((l) => l.object), partOf: linksOf(W.ingredients.ingredientOf, id).map((l) => l.object), clashes: clashesOf.get(id) ?? [] }));
  const baseById = new Map(bases.map((b) => [b.id, b]));
  const countries = countryIds.map((id) => ({ ...face(id), of: [] }));

  // The classes the world works out, each a badge on whoever is in it: the ones another widget draws in its own way (the oven's, the closure's) are that widget's.
  const drawnElsewhere = new Set([W.oven.baking, W.oven.baked, W.closure.vegetarian, W.closure.nonVegetarian, W.closure.vegetarianTopping, W.spice.spicy,
    W.guests.wrong, W.promise.onTime, W.promise.late, W.promise.pastStart, W.promise.tooLate, W.room.full,
    ...(W.stages ? ['preparing', 'baking', 'boxed', 'delivered', 'bakingOrBaked', 'notDelivered'].map((r) => W.stages[r]) : [])].filter(Boolean));
  // (the world has the stages when it defines the class of a pizza that went in and is not delivered: a world saved before them is drawn as it was)
  const staged = !!W.stages && definitions.has(W.stages.bakingOrBaked);
  // (the rope crust's class is a badge like any other, with the mark of the rope: the crust is drawn from the same line of the world's answer)
  const markOf = new Map([...['cheesy', 'meaty', 'spicy', 'interesting', 'italian'].map((r) => [W.badges[r], r]), [W.rope.rope, 'rope']].filter(([c]) => c));
  const badgesOf = (id) => (W.badges.pizza ? [...(memberships.get(id)?.values() ?? [])].filter((m) => definitions.has(m.class) && !drawnElsewhere.has(m.class))
    .sort((a, b) => (definitions.get(a.class).SortOrder ?? 0) - (definitions.get(b.class).SortOrder ?? 0))
    .map((m) => ({ class: m.class, label: m.words || classLabel(m.class), mark: markOf.get(m.class) ?? null, meaning: definitions.get(m.class).Meaning ?? '', at: cellOf(m) })) : []);

  // The closures the world holds of the kind of link a crust closes: of whom the links stated are all there are.
  const closedOf = new Set((view.closed ?? []).filter((c) => c.property === W.closure.closes).map((c) => c.individual));
  // The classes nothing can be (a kind of two classes that share no member): the world's own finding, with the pairs that make it so.
  const impossible = W.clashes ? (view.unsatisfiable ?? []).map((u) => ({ class: u.class, label: classLabel(u.class), because: (u.because ?? []).map((pair) => pair.map((c) => ({ id: c, label: classLabel(c) }))),
    at: u.at?.table && u.at?.field ? { table: u.at.table, field: u.at.field, key: u.at.key } : null })) : [];
  // What makes a pizza one with a rope crust is the definition of the class the catalog binds: the value it names of the property it names. A world whose
  // definition says anything else (or none) has no such gesture, and the rope is still drawn on whoever the world says is of the class.
  const ropeSays = (() => { const d = definitions.get(W.rope.rope); return d && d.OnProperty && d.OnProperty === W.rope.edge && d.HasValue != null && d.HasValue !== '' ? { property: d.OnProperty, value: String(d.HasValue) } : null; })();
  const said = (line) => (line ? { label: line.words || classLabel(line.class), meaning: definitions.get(line.class)?.Meaning ?? '', at: cellOf(line) } : null);
  const atOf = (v) => (v?.at?.field ? { table: v.at.table, field: v.at.field, key: v.at.key } : null);
  // The ovens: what each holds at once, how many are baking in it now and whether it is full, each the world's own value or class; and the pizzas it bakes.
  const ovens = ovenIds.map((id) => ({ ...face(id), holds: number(W.room.holds, id), count: number(W.room.count, id), countAt: atOf(valueOf(W.room.count, id)), full: said(lineOf(id, W.room.full)),
    bakes: linksOf(W.room.bakes, id).filter((l) => pizzaIds.includes(l.object)).map((l) => ({ id: l.object, stated: l.stated === true })), clashes: clashesOf.get(id) ?? [] }));
  const guests = guestIds.map((id) => ({ ...face(id), vegetarian: said(lineOf(id, W.guests.vegetarian)), pizzas: [], clashes: clashesOf.get(id) ?? [] }));
  const pizzas = pizzaIds.map((id) => {
    const on = linksOf(W.pie.topping, id).filter((l) => toppingById.has(l.object)).map((l) => ({ id: l.object, stated: l.stated === true }));
    const stands = linksOf(W.crust.base, id).filter((l) => baseById.has(l.object)).map((l) => ({ id: l.object, stated: l.stated === true }));
    const from = linksOf(W.origin.origin, id).filter((l) => countryIds.includes(l.object)).map((l) => ({ id: l.object, stated: l.stated === true }));
    for (const c of from) countries.find((x) => x.id === c.id).of.push(id);
    const veg = lineOf(id, W.closure.vegetarian), nonVeg = lineOf(id, W.closure.nonVegetarian);
    const wentIn = text(W.oven.wentIn, id);
    const stage = staged ? stageOf(view, W.stages, id) : null;
    const forWhom = linksOf(W.guests.for, id).filter((l) => guestIds.includes(l.object)).map((l) => ({ id: l.object, stated: l.stated === true }));
    for (const g of forWhom) guests.find((x) => x.id === g.id).pizzas.push(id);
    const ropeLine = lineOf(id, W.rope.rope), promisedBy = text(W.promise.promised, id);
    return { ...face(id), toppings: on, bases: stands, base: stands.length ? baseById.get(stands[stands.length - 1].id).kind : null, from,
      // (the closure, as the world says it: its toppings are all stated or they are not; and the two classes that turn on it, each only when the world says so)
      closed: W.closure.closes ? closedOf.has(id) : null,
      vegetarian: veg ? { label: veg.words || classLabel(veg.class), meaning: definitions.get(veg.class)?.Meaning ?? '', at: cellOf(veg) } : null,
      nonVegetarian: nonVeg ? { label: nonVeg.words || classLabel(nonVeg.class), meaning: definitions.get(nonVeg.class)?.Meaning ?? '', at: cellOf(nonVeg) } : null,
      badges: badgesOf(id), price: number(W.pie.price, id), priceAt: (() => { const v = valueOf(W.pie.price, id); return v?.at?.field ? { table: v.at.table, field: v.at.field, key: v.at.key } : null; })(),
      // (baking, on the world's clock: the world's own values and classes; null where the world says nothing)
      oven: W.oven.wentIn ? { wentIn, readyAt: text(W.oven.readyAt, id), secondsLeft: number(W.oven.secondsLeft, id), baking: is(id, W.oven.baking), baked: is(id, W.oven.baked) } : null,
      // (what stands round the pizza's picture: an oven while the world says it is in one, a box while it says it is baked and in its box, nothing
      // otherwise; in a world without the stages, an oven while it says baking and a box once it says baked)
      frame: stage ? (stage.inOven ? 'oven' : stage.stage === 'boxed' ? 'box' : null) : W.oven.wentIn && is(id, W.oven.baking) ? 'oven' : W.oven.wentIn && is(id, W.oven.baked) ? 'box' : null,
      // (its stage, as the world says it: stages.js stageOf; null in a world without them)
      stage, inOven: stage ? stage.inOven : !!(W.oven.wentIn && wentIn), delivered: stage?.stage === 'delivered',
      ingredients: W.ingredients.ingredient ? linksOf(W.ingredients.ingredient, id).map((l) => ({ id: l.object, label: who.get(l.object)?.label ?? l.object, stated: l.stated === true })) : [],
      // (the rope crust: the world says the pizza is of the class, and whether the fact that makes it one is stated of it)
      rope: !!ropeLine, ropeStated: !!ropeSays && view.values.some((v) => v.property === ropeSays.property && v.individual === id && String(v.value) === ropeSays.value),
      // (whose it is, and whether the world calls it wrong for them)
      for: forWhom, wrong: said(lineOf(id, W.guests.wrong)),
      // (the time it is promised by, and where it stands against it: every part the world's own value or class, null where the world says nothing)
      promise: W.promise.promised && promisedBy ? { by: promisedBy, secondsLate: number(W.promise.secondsLate, id), lateAt: atOf(valueOf(W.promise.secondsLate, id)), onTime: said(lineOf(id, W.promise.onTime)), late: said(lineOf(id, W.promise.late)),
        goInBy: text(W.promise.goInBy, id), secondsPastStart: number(W.promise.secondsPastStart, id), tooLate: said(lineOf(id, W.promise.tooLate)) } : null,
      bakedIn: ovens.filter((o) => o.bakes.some((b) => b.id === id)).map((o) => o.id),
      alsoDessert: is(id, W.cold.dessert), clashes: clashesOf.get(id) ?? [] };
  });
  const desserts = dessertIds.map((id) => ({ ...face(id), clashes: clashesOf.get(id) ?? [] }));

  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(W).flatMap((w) => Object.values(w ?? {})).filter(Boolean));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { clock: view.clock ?? null, terms: W, pizzas, bases, toppings, tubs, levels, countries, desserts, guests, ovens, ropeSays, clashes, impossible, carried, carriedKinds: [...kinds.values()],
    none: !pizzas.length && !bases.length && !toppings.length && !levels.length && !countries.length && !desserts.length && !guests.length && !ovens.length, drawn: [...taken] };
}

// A number from a word, so a pizza's pieces lie where they lay the last time it was drawn, and differently from its neighbour's.
export function seedOf(text) { let h = 2166136261; for (const c of String(text)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export function seeded(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

// Where the pieces of a pizza's toppings lie, inside a disc of radius `r`: each topping that does not spread has `per` pieces, no two of any topping
// nearer than `gap`, placed by chance from the pizza's and the topping's own names (the same every time). Pure, so a test can hold it.
export function scatter(pizza, toppings, { r = 70, gap = 21, per = (n) => (n <= 2 ? 8 : n <= 4 ? 6 : n <= 6 ? 5 : 4) } = {}) {
  const placed = [], out = [];
  const each = per(toppings.length);
  toppings.forEach((t, k) => {
    const rnd = seeded(seedOf(`${pizza}/${t}`));
    for (let i = 0; i < each; i++) {
      let best = null;
      for (let tries = 0; tries < 24; tries++) {
        const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r, p = { x: Math.cos(a) * d, y: Math.sin(a) * d };
        const near = Math.min(Infinity, ...placed.map((q) => Math.hypot(q.x - p.x, q.y - p.y)));
        if (!best || near > best.near) best = { ...p, near };
        if (near >= gap) break;
      }
      placed.push(best);
      out.push({ topping: t, x: Math.round(best.x * 10) / 10, y: Math.round(best.y * 10) / 10, turn: Math.round(rnd() * 360), order: k });
    }
  });
  return out;
}

// The crust's edge twisted like a rope, as the strands a drawing lays round a pizza: `mid` the middle of the crust, `width` its width. Each strand is short
// and slanted and lies over the one before it: { x, y, turn, length, thick }, in the order they are laid. The rope has two ends: it starts on one side of a
// gap (`gapAt`, its middle, and `gap`, how wide, in degrees) and goes once round to the other side, evenly. Pure, so a test can hold it.
export function ropeStrands(mid, width, { gapAt = 0, gap = 0, slant = 42 } = {}) {
  const sweep = 360 - gap, step = width * 0.8, n = Math.max(12, Math.round(((2 * Math.PI * mid) * (sweep / 360)) / step)), sin = Math.sin((slant * Math.PI) / 180);
  const length = width / sin, thick = (((2 * Math.PI * mid) * (sweep / 360)) / n) * sin * 1.34, out = [];
  for (let k = 0; k < n; k++) {
    const deg = gapAt + gap / 2 + ((k + 0.5) / n) * sweep, a = (deg * Math.PI) / 180;
    out.push({ k, x: Math.round(Math.cos(a) * mid * 10) / 10, y: Math.round(Math.sin(a) * mid * 10) / 10, turn: Math.round(deg + 90 - slant), length: Math.round(length * 10) / 10, thick: Math.round(thick * 10) / 10 });
  }
  return out;
}
