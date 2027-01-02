// The Kitchen's plan: what of a world it draws, and where each thing belongs. Pure: the world's own answer (GET /api/world) and the catalog's bindings of the
// Kitchen's widgets (GET /api/visualizers/Kitchen: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of its
// widgets, as the catalog binds it (worlds/administration.world.json: `Stove binds cook=Cook`, ...). It concludes nothing either: who is of which class and
// which links hold are the world's answer (stated, or concluded by a rule that is on), read as they are. A link read from one end is never read back from the
// other: a stove's pots are what its cook cooks (cooks), a ticket's cook is who the dish is cooked by (cookedBy), so the two agree only where the world says
// both (the Inverse rule).
//
//   Stove         a cook (cook) at a stove of their own, drawn as a chef or a line cook when the world says so (chef, lineCook), with the station they work
//                 (station), a pot on the stove for each dish they cook (cooks), the ingredients they need on the rail over it (needsIngredient) and the
//                 suppliers they rely on (reliesOn)
//   Pass          a dish (dish), drawn as what it most specifically is (soup, main, dessert, or a plain dish), up on the pass under its cook's stove, with a
//                 ticket: its table (table), who it is cooked by (cookedBy), what it needs (needs) and the suppliers it depends on (dependsOn)
//   Pantry        an ingredient (ingredient) on the pantry's shelves, with the suppliers it comes from (comesFrom)
//   FreeStove     (not a widget: what the Stove binds as lineCook) an empty stove at the end of the line while somebody newly arrived waits in the list of what is not drawn
//   DeliveryDoor  a supplier (supplier), drawn as a farm's or a bakery's van when the world says so (farm, bakery), outside the delivery door with the
//                 crates of what it supplies (supplies)
//   DeliveryClock the delivery on the world's clock: when a supplier is due (due), whether it has arrived (arrived), how many seconds and minutes past its due
//                 time the world's clock is (secondsLate: below zero, still to come; minutesLate), and the classes the world works out from them: a supplier
//                 that is late (late), a dish that is at risk because it depends on one (atRisk), a cook who is worried because they rely on one (worried)
//   Tables        the tables of the restaurant, as things of the world (owner, 2026-12-31: "let's make tables a formal part of the model"): a table (table)
//                 of a restaurant (restaurant, hasTable), when it was seated (seatedAt), how many minutes after that the restaurant promises the food
//                 (serveWithin) and so when the table's food is due (foodDueAt); a dish is for one of them (servedAt, a link, where the Pass's own table is
//                 a text). The least time a dish can still take (least, of the Pass) is the world's own number: its cooking and the wait for a delivery.
//
// Each individual is drawn as ONE thing, the first of: dish, cook, ingredient, supplier, table, restaurant. Whatever is none of them is carried: kept in the world as it is,
// listed at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function kitchenPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const T = {
    cook: term('Stove', 'cook'), chef: term('Stove', 'chef'), lineCook: term('Stove', 'lineCook'), cooks: term('Stove', 'cooks'), station: term('Stove', 'station'),
    needsIngredient: term('Stove', 'needsIngredient'), reliesOn: term('Stove', 'reliesOn'),
    dish: term('Pass', 'dish'), soup: term('Pass', 'soup'), main: term('Pass', 'main'), dessert: term('Pass', 'dessert'), table: term('Pass', 'table'),
    cookedBy: term('Pass', 'cookedBy'), needs: term('Pass', 'needs'), dependsOn: term('Pass', 'dependsOn'),
    ingredient: term('Pantry', 'ingredient'), comesFrom: term('Pantry', 'comesFrom'), stock: term('Pantry', 'stock'), standsInFor: term('Pantry', 'standsInFor'),
    supplier: term('DeliveryDoor', 'supplier'), farm: term('DeliveryDoor', 'farm'), bakery: term('DeliveryDoor', 'bakery'), supplies: term('DeliveryDoor', 'supplies'),
    due: term('DeliveryClock', 'due'), arrived: term('DeliveryClock', 'arrived'), secondsLate: term('DeliveryClock', 'secondsLate'), minutesLate: term('DeliveryClock', 'minutesLate'),
    pastDue: term('DeliveryClock', 'pastDue'), window: term('DeliveryClock', 'window'), soon: term('DeliveryClock', 'soon'), departed: term('DeliveryClock', 'departed'), nearDue: term('DeliveryClock', 'nearDue'), hasLeft: term('DeliveryClock', 'hasLeft'), called: term('DeliveryClock', 'called'), late: term('DeliveryClock', 'late'), atRisk: term('DeliveryClock', 'atRisk'), worried: term('DeliveryClock', 'worried'),
    warned: term('DeliveryClock', 'warned'), asked: term('DeliveryClock', 'asked'), nervous: term('DeliveryClock', 'nervous'),
    tableClass: term('Tables', 'table'), restaurant: term('Tables', 'restaurant'), hasTable: term('Tables', 'hasTable'), seatedAt: term('Tables', 'seatedAt'),
    serveWithin: term('Tables', 'serveWithin'), foodDueAt: term('Tables', 'foodDueAt'), servedAt: term('Tables', 'servedAt'), least: term('Pass', 'least'),
    served: term('Pass', 'served'), done: term('Pass', 'done'), minutesPast: term('Pass', 'minutesPast'), takes: term('Pass', 'takes'), secondsPast: term('Pass', 'secondsPast'), pastServe: term('Pass', 'pastServe'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classes = new Map();
  for (const m of view.isA) { if (!classes.has(m.individual)) classes.set(m.individual, new Set()); classes.get(m.individual).add(m.class); }
  const is = (id, c) => classes.get(id)?.has(c) === true;
  const taken = new Set();
  const claim = (c) => view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; });
  const objects = (property, subject) => [...new Set(view.links.filter((l) => l.property === property && l.subject === subject).map((l) => l.object))];
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? String(v[v.length - 1].value) : null; };
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });

  const number = (property, id) => { const v = valueOf(property, id); return v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v); };
  const dishIds = claim(T.dish), cookIds = claim(T.cook), ingredientIds = claim(T.ingredient), supplierIds = claim(T.supplier);
  const tableIds = T.tableClass ? claim(T.tableClass) : [], restaurantIds = T.restaurant ? claim(T.restaurant) : [];
  // (a dish's table: the table of the world it is for, by its name; where the world has only the text of before, that text)
  const tableOf = (id) => (T.servedAt ? objects(T.servedAt, id).filter((x) => tableIds.includes(x))[0] ?? null : null);
  const among = (ids) => (x) => ids.includes(x);
  const dishes = dishIds.map((id) => ({ ...face(id), kind: is(id, T.soup) ? 'soup' : is(id, T.main) ? 'main' : is(id, T.dessert) ? 'dessert' : 'dish',
    table: tableOf(id) ? who.get(tableOf(id)).label ?? tableOf(id) : T.table ? valueOf(T.table, id) : null, tableId: tableOf(id), least: T.least ? number(T.least, id) : null, cookedBy: objects(T.cookedBy, id).filter(among(cookIds)), needs: objects(T.needs, id).filter(among(ingredientIds)),
    dependsOn: objects(T.dependsOn, id).filter(among(supplierIds)), atRisk: !!T.atRisk && is(id, T.atRisk), warned: !!T.warned && is(id, T.warned),
    // (whether the world's clock has something to say of every delivery the dish depends on: each has arrived or has a due time. Where one has neither, nothing
    // says the dish is on track, and a board says "not known" of it. The world has no class for this yet: a new one waits for the kitchen's own namespace.)
    timed: objects(T.dependsOn, id).filter(among(supplierIds)).length > 0 && objects(T.dependsOn, id).filter(among(supplierIds)).every((x) => (!!T.arrived && valueOf(T.arrived, x) === 'true') || (!!T.secondsLate && number(T.secondsLate, x) != null)),
    // (the table's time, on the world's clock: when it is to be served, how many minutes it takes to make, how far past that it is (negative: time left))
    servedBy: T.served ? valueOf(T.served, id) : null, takes: T.takes ? number(T.takes, id) : null, secondsPast: T.secondsPast ? number(T.secondsPast, id) : null, minutesPast: T.minutesPast ? number(T.minutesPast, id) : null, pastServe: !!T.pastServe && valueOf(T.pastServe, id) === 'true', served: !!T.done && valueOf(T.done, id) === 'true' }));
  const cooks = cookIds.map((id) => ({ ...face(id), kind: is(id, T.chef) ? 'chef' : is(id, T.lineCook) ? 'lineCook' : 'cook', station: valueOf(T.station, id),
    cooks: objects(T.cooks, id).filter(among(dishIds)), needs: objects(T.needsIngredient, id).filter(among(ingredientIds)),
    reliesOn: objects(T.reliesOn, id).filter(among(supplierIds)), worried: !!T.worried && is(id, T.worried), nervous: !!T.nervous && is(id, T.nervous) }));
  // (stock: what the pantry already holds, in the world's own class; stands in for: the delivered ingredient it can take the place of; taken: a ticket already needs it, so it is no longer on the shelf)
  const ingredients = ingredientIds.map((id) => ({ ...face(id), from: objects(T.comesFrom, id).filter(among(supplierIds)), stock: !!T.stock && is(id, T.stock),
    standsInFor: T.standsInFor ? objects(T.standsInFor, id).filter(among(ingredientIds)) : [], taken: dishes.some((d) => d.needs.includes(id)) }));
  const shelf = ingredients.filter((i) => !(i.stock && i.taken));
  const suppliers = supplierIds.map((id) => ({ ...face(id), kind: is(id, T.farm) ? 'farm' : is(id, T.bakery) ? 'bakery' : 'supplier',
    supplies: objects(T.supplies, id).filter(among(ingredientIds)),
    // (the delivery on the world's clock: the world's own values and classes, read as they are; null where the world says nothing)
    due: T.due ? valueOf(T.due, id) : null, arrived: !!T.arrived && valueOf(T.arrived, id) === 'true', secondsLate: T.secondsLate ? number(T.secondsLate, id) : null,
    minutesLate: T.minutesLate ? number(T.minutesLate, id) : null, late: !!T.late && is(id, T.late),
    // (the delivery's state, as the world's classes say it: due soon inside its warning window, past due, arrived, left; the window is the world's own value, in minutes)
    window: T.window ? number(T.window, id) : null, soon: !!T.soon && is(id, T.soon), left: !!T.departed && is(id, T.departed), called: !!T.called && valueOf(T.called, id) === 'true', asked: !!T.asked && valueOf(T.asked, id) === 'true' }));

  // The tables, each with the restaurant it is a table of, when it was seated and when its food is due (the world's own values), and the dishes for it.
  const tables = tableIds.map((id) => ({ ...face(id), seatedAt: T.seatedAt ? valueOf(T.seatedAt, id) : null, foodDueAt: T.foodDueAt ? valueOf(T.foodDueAt, id) : null,
    of: restaurantIds.filter((r) => T.hasTable && objects(T.hasTable, r).includes(id)), dishes: dishes.filter((d) => d.tableId === id).map((d) => d.id) }));
  const restaurants = restaurantIds.map((id) => ({ ...face(id), serveWithin: T.serveWithin ? number(T.serveWithin, id) : null }));

  // Where a dish is up on the pass: under the stove of the first cook its ticket names, or at the end of the pass when no drawn cook is named.
  const stoveOf = new Map(dishes.map((d) => [d.id, d.cookedBy[0] ?? null]));
  // What a supplier the world says is late puts at risk: the dishes the world says are at risk that depend on it, the cooks it says are worried who rely on it,
  // the ingredients that come from it. A supplier the world does not say is late puts nothing at risk.
  const atRisk = (supplier) => ({
    dishes: dishes.filter((d) => d.atRisk && d.dependsOn.includes(supplier)).map((d) => d.id),
    cooks: cooks.filter((c) => c.worried && c.reliesOn.includes(supplier)).map((c) => c.id),
    ingredients: ingredients.filter((i) => i.from.includes(supplier)).map((i) => i.id),
  });
  const risks = Object.fromEntries(suppliers.filter((s) => s.late).map((s) => [s.id, atRisk(s.id)]));
  // The same for a supplier inside its warning window (yellow): the dishes the world says are at risk (not late yet) that depend on it, the cooks it says are nervous.
  const warnOf = (supplier) => ({
    dishes: dishes.filter((d) => d.warned && d.dependsOn.includes(supplier)).map((d) => d.id),
    cooks: cooks.filter((c) => c.nervous && c.reliesOn.includes(supplier)).map((c) => c.id),
    ingredients: ingredients.filter((i) => i.from.includes(supplier)).map((i) => i.id),
  });
  const warns = Object.fromEntries(suppliers.filter((s) => s.soon && !s.late).map((s) => [s.id, warnOf(s.id)]));

  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  // A newcomer is carried and nothing at all is said of them: no class, no link, no value. The kitchen offers them a free stove (drop them on it: they are a line cook).
  const touched = new Set([...view.links.flatMap((l) => [l.subject, l.object]), ...view.values.map((v) => v.individual)]);
  const newcomers = carried.filter((c) => !classes.has(c.id) && !touched.has(c.id)).map((c) => c.id);
  // A delivery waiting is carried too, with a due time and nothing else that makes it a supplier: dropped on what a dish needs, it brings that (it is a bakery that supplies it).
  // (the delivery clock's own classes (due soon, late, left) do not make it something else: a delivery near its time still waits to be dropped on what it brings)
  const clockClass = new Set([T.soon, T.late, T.departed].filter(Boolean));
  const waiting = carried.filter((c) => T.due && [...(classes.get(c.id) ?? [])].every((k) => clockClass.has(k)) && valueOf(T.due, c.id)).map((c) => c.id);
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { clock: view.clock ?? null, terms: T, cooks, dishes, tables, restaurants, ingredients, shelf, suppliers, stoveOf: Object.fromEntries(stoveOf), risks, warns, carried, newcomers, waiting, carriedKinds: [...kinds.values()],
    none: !dishes.length && !cooks.length && !ingredients.length && !suppliers.length, drawn: [...taken] };
}
