// The Orders board's plan: every pizza of a world in the lane of the stage the world works out for it. Pure: the world's own answer (GET /api/world) and the
// catalog's bindings of the board's widgets (GET /api/visualizers/Orders) in, the plan out. It names no class and no property: each term is a role of a
// widget, as the catalog binds it (worlds/administration.world.json), and what a stage is, is the world's (stages.js, shared with the Pizzeria).
//
//   OrderStages   the four stages as lanes, in their order (preparing, baking, in a box once it is baked, delivered: each a class the world works
//                 out), each pizza a card in the lane of the class the world puts it in, with how long it has been there (the world's value)
//   PizzaOven     how long a pizza in the oven has left (secondsLeft), for the card in the Baking lane
//   OvenRoom      the ovens (oven), how many each holds (holds) and has baking in it now (count), whether the world calls it full (full) and the pizzas it bakes
//                 (bakes): a move into the oven goes into one of them
//   Clashes       a pizza the world puts in two stages at once: its card stands apart, with the world's own check
//
// A pizza the world puts in no stage (in the oven with no base, so no bake time) or in two stands apart, under the lanes. Whatever is in no stage class at
// all (a topping, a base, a guest, an oven) is carried: listed at the side, never drawn as something it is not.
import { LANES, stageTerms, stageOf } from '../pizzeria/stages.js';

export function ordersPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;            // (a widget the catalog does not say this picture implements: not drawn)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const T = stageTerms(bindings);
  const oven = { secondsLeft: term('PizzaOven', 'secondsLeft') };
  const room = Object.fromEntries(['oven', 'bakes', 'holds', 'count', 'full'].map((r) => [r, term('OvenRoom', r)]));
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const face = (id) => ({ id, label: who.get(id)?.label ?? id, image: who.get(id)?.image ?? null });
  const classLabel = (c) => (view.classes ?? []).find((x) => x.id === c)?.label ?? (view.definitions ?? []).find((d) => d.ClassDefinitionId === c)?.Label ?? c;
  const is = (id, c) => !!c && view.isA.some((m) => m.individual === id && m.class === c);
  const number = (property, id) => { if (!property) return null; const v = view.values.filter((x) => x.property === property && x.individual === id).at(-1)?.value; return v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v); };

  // The contradictions the world found, by whom they are about (the Clashes widget).
  const clashesOf = new Map();
  if (bindings?.Clashes) for (const c of view.checks ?? []) {
    const terms = String(c.terms ?? '').split(/,\s*/).filter(Boolean);
    const clash = { kind: c.kind, terms, labels: terms.map(classLabel), subject: c.subject, at: c.at?.table && c.at?.field ? { table: c.at.table, field: c.at.field, key: c.at.key } : null };
    for (const id of [c.subject, c.object].filter(Boolean)) { if (!clashesOf.has(id)) clashesOf.set(id, []); clashesOf.get(id).push(clash); }
  }

  const classes = T ? Object.values(T).filter((t) => (view.definitions ?? []).some((d) => d.ClassDefinitionId === t) || (view.classes ?? []).some((c) => c.id === t)) : [];
  const drawn = T ? view.individuals.filter((i) => classes.some((c) => is(i.id, c))).map((i) => i.id) : [];
  const cards = drawn.map((id) => ({ ...face(id), order: stageOf(view, T, id), secondsLeft: number(oven.secondsLeft, id), clashes: clashesOf.get(id) ?? [] }));
  const lanes = T ? LANES.map((l) => ({ stage: l.stage, class: T[l.stage], label: classLabel(T[l.stage]), cards: cards.filter((c) => c.order.stage === l.stage) })) : [];
  const apart = cards.filter((c) => !c.order.stage);
  // The ovens (OvenRoom): each with how many it holds, has in it now, whether the world calls it full, and which pizzas it is stated to bake.
  const ovens = room.oven ? view.individuals.filter((i) => is(i.id, room.oven)).map((i) => ({ ...face(i.id), holds: number(room.holds, i.id), count: number(room.count, i.id), full: is(i.id, room.full),
    bakes: view.links.filter((l) => l.property === room.bakes && l.subject === i.id).map((l) => ({ id: l.object, stated: l.stated === true })) })) : [];
  const carried = view.individuals.filter((i) => !drawn.includes(i.id) && !ovens.some((o) => o.id === i.id)).map((i) => face(i.id));
  return { clock: view.clock ?? null, terms: { stages: T, oven, room }, lanes, apart, cards, ovens, carried, none: !cards.length, drawn: [...drawn, ...ovens.map((o) => o.id)] };
}
