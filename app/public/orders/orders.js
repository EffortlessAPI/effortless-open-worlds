// The Orders board (see index.html): every pizza of a world in the lane of its stage, drawn from the world's own answer (GET /api/world). What it draws is
// plan.js's, from the terms the catalog binds to its widgets (GET /api/visualizers/Orders); what a stage is and what a move states is stages.js's, shared
// with the Pizzeria. Nothing is decided here: a card is in a lane because the world says the pizza is of that class, and how long it has been there is the
// world's value, counted on between two looks on the world's clock. A change to the world (any page, the graph, the Pizzeria) is seen within a couple of
// seconds, at once from a page of the same browser.
//
// What it writes, each through POST /api/world/edit, one change a gesture:
//   a card dragged onto another lane, or a lane picked from its Move menu     the moments the stage is worked out from, said and taken back (stages.js
//                                                                            moveOps), and into the oven, the oven's "bakes" the pizza
//
// Shared, never copied: the drag that says what it would state before the drop and the list beside a button (../street/scene/dropfact.js), the world's bar
// (worldbar.js), one individual's card (card.js), the list of what is not drawn (unknowns.js), the world's clock and its counts (clock.js, countdown.js).
import { esc } from '../street/scene/svg.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { worldNowOf, steadyReadAt } from '../street/scene/clock.js';
import { passed, clockText } from '../street/scene/countdown.js';
import { clockTime } from '../time-words.js';
import { dropFact, choose, explainMarks, whyIcon } from '../street/scene/dropfact.js';
import { LANES, moveOps } from '../pizzeria/stages.js';
import { ordersPlan } from './plan.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const api = async (method, url, body) => {
  const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const answer = await res.json();
  if (!res.ok) throw new Error(answer.error || `${url} answered ${res.status}`);
  return answer;
};
// Which terms the board draws are the catalog's, asked before anything is drawn.
const BINDINGS = (await api('GET', '/api/visualizers/Orders')).widgets;

let view = null, plan = null, seen = '', readAt = Date.now();
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const worldNow = () => worldNowOf(view?.clock, readAt);
const why = (at) => whyIcon(at, words('explain-icon'));
const face = (image, label) => (image ? `<img src="${esc(image)}" alt="" draggable="false">` : `<span class="face">${esc(String(label).slice(0, 1))}</span>`);
const cardOf = (id) => plan.cards.find((c) => c.id === id);
const laneLabel = (stage) => plan.lanes.find((l) => l.stage === stage)?.label ?? stage;

// ------------------------------------------------------------------------------------------------ a move: the one change, and what it says first
// Into the oven, a pizza goes into one of the world's ovens: the first with room (an oven the world calls full takes none, and the move says why).
function moveOf(id, to) {
  const c = cardOf(id), T = plan.terms;
  if (!c) return null;
  if (c.order.stage === to) return { ops: [], says: words('orders-drop-here', { pizza: c.label, stage: laneLabel(to) }) };
  const intoOven = (to === 'baking' || to === 'baked') && !c.order.inOven && T.room.bakes && plan.ovens.length;
  const o = intoOven ? plan.ovens.find((x) => !x.full) ?? plan.ovens[0] : null;
  if (o?.full) return { ops: [], says: words('pizzeria-oven-full-title', { oven: o.label, holds: o.holds ?? '', count: o.count ?? '' }) };
  const stated = plan.ovens.filter((x) => x.bakes.some((b) => b.id === id && b.stated)).map((x) => x.id);
  const m = moveOps(id, c.order, to, T.stages, { now: worldNow(), ovens: { bakes: T.room.bakes, into: o?.id ?? null, stated } });
  if (m.refused) return { ops: [], says: words('pizzeria-no-bake-time', { pizza: c.label }) };
  return { ops: m.ops, says: words('orders-drop', { pizza: c.label, stage: laneLabel(to) }) };
}
async function edit(ops) {
  if (!ops?.length) return;
  try { await api('POST', '/api/world/edit', { ops }); say(''); } catch (e) { console.error(e); say(e.message); }
  await guard();
  worldChanged();
}
async function moveTo(id, to) {
  const m = moveOf(id, to);
  if (!m?.ops.length) { if (m?.says) say(m.says); return; }
  await edit(m.ops);
}

// ------------------------------------------------------------------------------------------------ the board
// How long a card has been in its stage, as the world said it at the look and moved on with its clock since (Preparing has no moment that begins it).
const sinceOf = (c) => (c.order.since == null ? null : Math.max(0, c.order.since + passed(view.clock, readAt)));
function timeWords(c) {
  const s = c.order.stage, since = sinceOf(c);
  if (since == null || !s || s === 'preparing') return '';
  if (s === 'baking') return words('orders-time-baking', { time: clockText(since), left: clockText(Math.max(0, (c.order.toReady ?? 0) - passed(view.clock, readAt))) });
  return words(`orders-time-${s}`, { time: clockText(since) });
}
function card(c) {
  const lane = LANES.find((l) => l.stage === c.order.stage);
  return `<article class="order thing${c.clashes.length ? ' clash' : ''}${c.order.stage ? ` stage-${c.order.stage}` : ''}" data-thing="${esc(c.id)}" data-order="${esc(c.id)}" data-drag="order">`
    + `<span class="portrait">${face(c.image, c.label)}</span><span class="what"><b>${esc(c.label)}</b>`
    + `<small class="since" data-since="${esc(c.id)}">${esc(timeWords(c))}</small>`
    + (c.order.stage ? '' : `<small class="stages">${esc(c.order.lanes.map(laneLabel).join(' + ') || '')}</small>`)
    + `${c.clashes.map((x) => `<small class="clash-says">${esc(x.labels.join(' / '))}</small>${why(x.at)}`).join('')}</span>`
    + `<span class="acts">${lane && c.order.at ? why(c.order.at) : ''}`
    + `<button type="button" class="move" data-move-menu="${esc(c.id)}" title="${esc(words('orders-move-title', { pizza: c.label }))}" aria-label="${esc(words('orders-move-title', { pizza: c.label }))}">${esc(words('orders-move'))} ▾</button></span></article>`;
}
function ovenTag(stage) {
  if (stage !== 'baking' || !plan.ovens.length) return '';
  return plan.ovens.map((o) => `<span class="oven-tag${o.full ? ' full' : ''}" title="${esc(o.label)}">${face(o.image, o.label)}${esc(words('pizzeria-oven-room', { count: o.count ?? '', holds: o.holds ?? '' }))}</span>`).join('');
}
function draw() {
  $('title').textContent = words('orders-title');
  $('world-name').textContent = view.world?.Label ?? '';
  $('lede').textContent = words('orders-lede');
  document.title = `${words('orders-title')}: ${view.world?.Label ?? ''}`;
  $('note').hidden = !plan.none;
  $('note').textContent = plan.none ? words('orders-none', { world: view.world?.Label ?? '' }) : '';
  $('lanes').innerHTML = plan.lanes.map((l) => `<section class="lane lane-${l.stage}" data-drop="lane" data-stage="${l.stage}" data-lane="${esc(l.class)}">`
    + `<h2><span>${esc(l.label)}</span><b class="count">${l.cards.length}</b></h2>${ovenTag(l.stage)}`
    + `<div class="cards">${l.cards.map(card).join('') || `<p class="empty">${esc(words('orders-lane-empty'))}</p>`}</div></section>`).join('');
  $('apart').hidden = !plan.apart.length;
  $('apart').innerHTML = plan.apart.length ? `<h2 title="${esc(words('orders-apart-title'))}">${esc(words('orders-apart'))}</h2><div class="cards">${plan.apart.map(card).join('')}</div>` : '';
  unknownsInto($('carried-things'), plan.carried, { heading: words('pizzeria-carried'), headingTitle: words('pizzeria-carried-title'), itemTitle: (p) => words('pizzeria-carried-item', { name: p.label }), onPress: (b) => Card.show(b.dataset.unknown, b) });
  $('carried').hidden = !plan.carried.length;
  paint();
  explainMarks(api).catch((e) => console.error(e));
}
// What moves with the clock is painted every second: how long each card has been in its stage.
function paint() {
  if (!plan) return;
  for (const c of plan.cards) {
    const el = document.querySelector(`[data-since="${CSS.escape(c.id)}"]`), t = timeWords(c);
    if (el && el.textContent !== t) el.textContent = t;
  }
  const clock = $('clock'), now = worldNow();
  if (clock && now) clock.textContent = clockTime(now, { seconds: !!view.clock?.running });
}

// ------------------------------------------------------------------------------------------------ gestures
const tellParent = () => worldChanged();
const Card = cardPopup({ engine, keepOpenOn: '.unknown', onChanged: () => { guard(); tellParent(); } });
const Bar = worldBar({ engine, onChanged: () => { guard(); tellParent(); } });
const main = document.querySelector('main');
// A card dragged onto a lane: what the move states is said before the drop, and the drop is the one change.
const Drag = dropFact({ root: main, hint: $('drop-hint'), onDrop: (ops) => edit(ops),
  sourceOf: (el) => ({ kind: 'order', id: el.dataset.order }),
  dropOf: (src, target) => (target.dataset.drop === 'lane' && src.kind === 'order' ? moveOf(src.id, target.dataset.stage) : null),
  ghost: (src) => { const c = cardOf(src.id); return `${face(c.image, c.label)}<b>${esc(c.label)}</b>`; } });
// The Move menu of a card, for a hand with no room to drag: every stage, the one it is in greyed, each line saying the move first.
document.addEventListener('click', (e) => {
  if (Drag.justEnded() || !plan) return;
  const b = e.target.closest('button[data-move-menu]');
  if (b) {
    const c = cardOf(b.dataset.moveMenu);
    choose(b, words('orders-choose', { pizza: c.label }), plan.lanes.map((l) => ({ id: l.stage, label: l.label, image: null, says: moveOf(c.id, l.stage)?.says ?? '', already: c.order.stage === l.stage })))
      .then((picked) => { if (picked && !picked.already) moveTo(c.id, picked.id).catch((err) => { console.error(err); say(err.message); }); });
    return;
  }
  const t = e.target.closest('[data-thing]');
  if (t && !e.target.closest('button, .why-icon')) Card.show(t.dataset.thing, t);
});

// ------------------------------------------------------------------------------------------------ the world, looked at every second or two
async function look() {
  const next = await api('GET', '/api/world'), got = Date.now();
  readAt = steadyReadAt(view?.clock, readAt, next.clock, got);
  view = next;
  const p = ordersPlan(view, BINDINGS);
  // (how long each has been in its stage moves with the clock: it is painted every second and is no reason to draw the board again)
  const key = JSON.stringify([{ ...p, clock: null, cards: p.cards.map((c) => ({ ...c, secondsLeft: null, order: { ...c.order, since: null, toReady: null, bakedIfInAt: null } })),
    lanes: p.lanes.map((l) => ({ ...l, cards: l.cards.map((c) => c.id) })), apart: p.apart.map((c) => c.id) }, view.texts?.['orders-title'], engine()]);
  plan = p;
  Card.lookAgain();
  if (key === seen) { paint(); return; }
  seen = key;
  Bar.lookAgain();
  draw();
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());
(function again() { setTimeout(() => { guard().then(again); }, view?.clock?.running ? 1000 : 2500); })();
setInterval(paint, 1000);
await guard();

// For the tests and the films: the plan, what a drop would say, a move by name.
window.orders = {
  plan: () => plan, bindings: () => BINDINGS, look: guard,
  wouldSay: (pizza, stage) => moveOf(pizza, stage)?.says ?? null,
  move: (pizza, stage) => moveTo(pizza, stage),
};
