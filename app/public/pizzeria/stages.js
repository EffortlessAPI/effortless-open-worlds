// A pizza's stages, read from the world and moved by a person: shared by the Pizzeria and the Orders board, never copied. Pure: the world's own answer
// (GET /api/world) and the catalog's bindings of the OrderStages widget in, what a page draws or states out. It names no class and no property: each is a
// role of the widget, as the catalog binds it (worlds/administration.world.json: `OrderStages binds preparing=PreparingPizza`, ...).
//
// The state machine is the world's, not this file's (notes/the-pizzeria.md, "A pizza's stages"). A stage is a class the world works out from the moments
// somebody stated (went into the oven at, came out at, went into a box at, was delivered at) and from the world's clock, the six classes share no member,
// and a pizza is in the stage the world says, or in none it says (no base, so no bake time: in the oven, the time not known), or in two (the world's checks
// then name the contradiction). This file reads which, and says what a move states and takes back:
//
//   to Preparing     every moment taken back (and the oven's "bakes" this pizza, where it is stated)
//   to Baking        went in at the world's now (said again unless it is baking now), every later moment taken back; into an oven where the world has ovens
//   to Baked         went in at the moment the world says it would be baked by now (`bakedIfInAt`), unless the world says its time is up already; every later
//                    moment taken back. A pizza with no bake time (no base) cannot be moved there: the world could not say it is baked
//   to Out, Boxed, Delivered   every moment up to that stage said (one already stated is kept; one missing is the world's now, and a missing "went in" the
//                    moment it would be baked by now), every later one taken back
//
// So the facts of a pizza moved here are always a beginning of the four moments, in their order, and the world puts it in exactly one stage.
export const LANES = [
  { stage: 'preparing', moment: null, since: null },
  { stage: 'baking', moment: 'wentIn', since: 'sinceIn' },
  { stage: 'baked', moment: 'wentIn', since: 'sinceReady' },
  { stage: 'out', moment: 'cameOut', since: 'sinceOut' },
  { stage: 'boxed', moment: 'boxedAt', since: 'sinceBoxed' },
  { stage: 'delivered', moment: 'deliveredAt', since: 'sinceDelivered' },
];
const MOMENTS = [['wentIn', 1], ['cameOut', 3], ['boxedAt', 4], ['deliveredAt', 5]];        // each moment, and the first lane it is said in
export const ROLES = ['preparing', 'baking', 'baked', 'out', 'boxed', 'delivered', 'inOven', 'notOut', 'notBoxed', 'notDelivered',
  'wentIn', 'cameOut', 'boxedAt', 'deliveredAt', 'sinceIn', 'toReady', 'sinceReady', 'sinceOut', 'sinceBoxed', 'sinceDelivered', 'isBaked', 'bakedIfInAt'];

// The terms of the OrderStages widget, as the catalog binds them; null when the catalog does not say the picture implements it (nothing is then drawn of the
// stages, and what they would have drawn is carried). A role the catalog does not bind is an error that says so.
export function stageTerms(bindings) {
  const w = bindings?.OrderStages;
  if (!w) return null;
  return Object.fromEntries(ROLES.map((r) => {
    const t = w.roles?.[r];
    if (!t) throw new Error(`The catalog says nothing of the role ${r} of the widget OrderStages, which it says this picture implements`);
    return [r, t];
  }));
}

// What the world says of one pizza's stages: { lanes: the stages the world puts it in, stage: the one when it is exactly one, inOven, moments: the four as
// stated (the value as the page read it, or null), since: the seconds it has been in its stage (the world's value, null for Preparing, which no moment
// begins), toReady, bakedIfInAt, timeUp, at: the cell of the world's tables that says the stage (for the explainer) }.
export function stageOf(view, T, id) {
  const classes = new Map(view.isA.filter((m) => m.individual === id).map((m) => [m.class, m]));
  const values = (term) => view.values.filter((v) => v.individual === id && v.property === term);
  const last = (term) => { const v = values(term); return v.length ? v[v.length - 1] : null; };
  const said = (term) => { const v = values(term).filter((x) => x.stated !== false && x.derived !== true); return v.length ? v[v.length - 1].value : null; };
  const number = (term) => { const v = last(term)?.value; return v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v); };
  const lanes = LANES.filter((l) => classes.has(T[l.stage])).map((l) => l.stage);
  const stage = lanes.length === 1 ? lanes[0] : null;
  const lane = LANES.find((l) => l.stage === stage);
  const line = stage ? classes.get(T[stage]) : null;
  const yes = (v) => v === true || v === 'true' || v === 1 || v === '1';
  return {
    lanes, stage, inOven: classes.has(T.inOven),
    moments: Object.fromEntries(MOMENTS.map(([m]) => [m, said(T[m])])),
    since: lane?.since ? number(T[lane.since]) : null,
    toReady: number(T.toReady), bakedIfInAt: last(T.bakedIfInAt)?.value || null, timeUp: yes(last(T.isBaked)?.value),
    at: line?.at?.table && (line.at.holds || line.at.field) ? { table: line.at.table, field: line.at.holds ?? line.at.field, key: line.at.key } : null,
  };
}

// The world's now to the whole second, as a moment is stated (each engine then computes the same seconds from it whatever fraction its own now carries).
export const toTheSecond = (instant) => new Date(Math.floor(Date.parse(instant) / 1000) * 1000).toISOString().replace('.000Z', 'Z');

// The one change that moves a pizza to a stage: { ops } (none when it is there already), or { ops: [], refused } with why it cannot be ('no-bake-time').
//   order   stageOf(...) of the pizza, and its id
//   now     the world's now
//   ovens   { bakes: the kind of fact an oven bakes a pizza by, or null; into: the oven it goes into when it goes into one (the page's choice), or null;
//             stated: the ovens stated to bake it }
export function moveOps(id, order, to, T, { now, ovens = { bakes: null, into: null, stated: [] } } = {}) {
  const k = LANES.findIndex((l) => l.stage === to);
  if (k < 0) throw new Error(`There is no stage ${to}: the stages are ${LANES.map((l) => l.stage).join(', ')}`);
  if (order.stage === to) return { ops: [] };
  const at = toTheSecond(now), ops = [];
  const put = (term, was, value) => {                // a moment said, said again, or taken back: the value taken back is the one the page read
    if (value === undefined) return;
    if (was != null) ops.push({ op: 'unstate', subject: id, property: term, value: was });
    if (value !== null) ops.push({ op: 'state', subject: id, property: term, value });
  };
  for (const [m, from] of MOMENTS) {
    const was = order.moments[m];
    let value;                                         // undefined: leave it as it is; null: take it back; a moment: say it
    if (k < from) value = was == null ? undefined : null;
    else if (m !== 'wentIn') value = was == null ? at : undefined;
    else if (to === 'baking') value = was != null && order.stage === 'baking' ? undefined : at;
    else if (to === 'baked') {
      if (was != null && order.timeUp) value = undefined;
      else if (!order.bakedIfInAt) return { ops: [], refused: 'no-bake-time' };
      else value = toTheSecond(order.bakedIfInAt);
    } else value = was == null ? (order.bakedIfInAt ? toTheSecond(order.bakedIfInAt) : at) : undefined;
    put(T[m], was, value);
  }
  // The oven: a pizza going into the oven goes into one of the world's (the page says which), and one sent back to the counter leaves the one it was in.
  if (ovens.bakes && k === 0) for (const o of ovens.stated ?? []) ops.push({ op: 'unstate', subject: o, property: ovens.bakes, object: id });
  if (ovens.bakes && ovens.into && (k === 1 || k === 2) && !(ovens.stated ?? []).length) ops.push({ op: 'state', subject: ovens.into, property: ovens.bakes, object: id });
  return { ops };
}
