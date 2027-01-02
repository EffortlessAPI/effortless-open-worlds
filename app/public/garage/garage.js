// The Garage (see index.html): a repair shop drawn from the world's own answer (GET /api/world). What it draws is plan.js's, from the terms the catalog binds to
// its widgets (GET /api/visualizers/Garage); this file draws the plan and keeps it moving: the mechanics work, a lift rises, the customers drink their coffee,
// a vehicle that is parked somewhere else drives there, and a job on the world's clock wears a ring that counts down to its promise and then, in red,
// how late it is. Nothing is stored here and nothing about the facts is decided here. A change to the world (any
// page, the graph beside a stop) is picked up within a couple of seconds.
//
// Shared with the Street, never copied: the drawing helpers (../street/scene/svg.js), a person's body (../street/scene/person.js), one individual's card
// (../street/scene/card.js), the links drawn on hover (the LinksOnHover widget, ../street/widgets/links.js) and the list of what is not drawn (the Unknowns
// widget's unknownsInto, ../street/widgets/unknowns.js).
import { mk, esc, clear } from '../street/scene/svg.js';
import { bodyOf } from '../street/scene/person.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { factsBar, lightFacts, loadTools } from '../street/scene/factsbar.js';
import { notesInto } from '../street/widgets/notes.js';
import Links from '../street/widgets/links.js';
import { picking, pencils } from '../street/scene/pick.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { countdownRing, passed } from '../street/scene/countdown.js';
import { worldNowOf, clockFace, paintClockFace } from '../street/scene/clock.js';
import { clockTime as clockTimeOf, instantMs } from '../time-words.js';
import { garagePlan } from './plan.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the Garage draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn. A catalog that does not
// answer is an error, never a garage with words of its own.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/Garage'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/Garage answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
const FLOOR = 392, H = 548, WALL_TOP = 150, OPEN_TOP = 196, P = 24, BAY_W = 230, BENCH_W = 150, OFFICE_W = 200, LOT_W = 200, VENDOR_W = 230, LOT_Y = 486, FRONT_Y = 530;
const WALK = 220, PERSON = 1.15, HEAD_ABOVE_FEET = 45 * PERSON + 2, LIFT_UP = 72;
const PAINT = ['#e84a3b', '#2f7fd6', '#f0b429', '#3aa776', '#7a5bd6', '#e07b39', '#2fb5b0'];
const paintOf = (id) => PAINT[[...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0) % PAINT.length];

const svg = $('garage');
const layers = {};
for (const name of ['back', 'building', 'bays', 'vehicles', 'front', 'people', 'timers', 'links', 'link-words']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
mk('circle', { r: 16 }, mk('clipPath', { id: 'face' }, defs));
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const sky = mk('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#7ec3ff' }, sky); mk('stop', { offset: '1', 'stop-color': '#dff1ff' }, sky);
  const bricks = mk('pattern', { id: 'bricks', width: 36, height: 18, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 36, height: 18, fill: '#c8553d' }, bricks);
  mk('path', { d: 'M0 0.5H36M0 9.5H36M18 0V9M0 9V18M36 9V18', stroke: '#a8432f', 'stroke-width': 1.2, fill: 'none' }, bricks);
  const peg = mk('pattern', { id: 'pegboard', width: 12, height: 12, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 12, height: 12, fill: '#b98b5e' }, peg); mk('circle', { cx: 6, cy: 6, r: 1.3, fill: '#7a5636' }, peg);
  const hazard = mk('pattern', { id: 'hazard', width: 16, height: 16, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  mk('rect', { width: 16, height: 16, fill: '#f4c430' }, hazard); mk('rect', { width: 8, height: 16, fill: '#1c2a3a' }, hazard);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, L = null, seen = '', lookedAt = 0, clockEls = null;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? view.definitions?.find((d) => d.ClassDefinitionId === id)?.Label ?? id;   // (a defined class is a definition's row, not one of the world's classes)

// Where everything stands: the garages from the left (each a bench, its bays and its waiting room), then the bays no garage has, then the lot.
function layout() {
  let x = 40;
  const garages = plan.garages.map((g) => {
    const out = { id: g.id, label: g.label, closed: g.closed, x0: x };
    x += P; out.bench = { x, w: BENCH_W }; x += BENCH_W + P;
    out.bays = g.bays.map((b) => { const r = { id: b, x, w: BAY_W, cx: x + BAY_W / 2 }; x += BAY_W + P; return r; });
    out.office = { x, w: OFFICE_W }; x += OFFICE_W + P;
    out.x1 = x; out.cx = (out.x0 + out.x1) / 2;
    x += 50;
    return out;
  });
  const outside = plan.bays.filter((b) => !b.garage).map((b) => { const r = { id: b.id, x: x + P, w: BAY_W, cx: x + P + BAY_W / 2, outside: true }; x += BAY_W + 2 * P + 20; return r; });
  const lotPeople = [...plan.mechanics.filter((m) => !m.repairs && !m.garage && !m.fetching), ...plan.customers.filter((c) => !c.bay)];
  const spaces = Math.max(2, plan.lot.length, Math.ceil(lotPeople.length / 4));
  const lot = { x: x + 20, w: spaces * LOT_W, spaces };
  x = lot.x + lot.w + 40;
  // (a parts supplier stands to the right of the lot: where a mechanic the world says is fetching parts is)
  const vendors = plan.vendors.map((v) => { const r = { id: v.id, label: v.label, x, w: VENDOR_W, cx: x + VENDOR_W / 2 }; x += VENDOR_W + 20; return r; });
  // (the list of what is not drawn lies over the right of the picture, about 170 px of the page wide: the picture leaves that much room, so it covers sky and never the supplier)
  const aside = plan.carried.length || plan.carriedKinds.length ? Math.round(185 * x / Math.max(300, (svg.parentElement.clientWidth || 1900) - 185)) : 0;
  const W = Math.max(960, x + aside);
  const bays = new Map([...garages.flatMap((g) => g.bays), ...outside].map((b) => [b.id, b]));
  L = { W, garages, outside, lot, vendors, bays, lotPeople: lotPeople.map((p) => p.id) };
  // Where each thing is meant to be: a vehicle's ground point, a person's feet.
  const target = new Map();
  plan.vehicles.forEach((v) => {
    if (v.bay) target.set(v.id, { x: bays.get(v.bay).cx, y: FLOOR - 4 });
    else { const i = plan.lot.indexOf(v.id); target.set(v.id, { x: lot.x + i * LOT_W + LOT_W / 2, y: LOT_Y }); }
  });
  const vehicleOf = new Map(plan.vehicles.map((v) => [v.id, v]));
  for (const m of plan.mechanics) {
    if (m.repairs) {
      const v = vehicleOf.get(m.repairs), at = target.get(v.id), k = v.mechanics.indexOf(m.id);
      const under = v.lift?.by === m.id;
      target.set(m.id, { x: at.x + (under ? 18 : k === 0 ? 62 : -64 - (k - 1) * 40), y: at.y + (v.bay ? 0 : 14) });
    } else if (m.garage) {
      const g = garages.find((x) => x.id === m.garage), k = plan.mechanics.filter((o) => !o.repairs && o.garage === m.garage).indexOf(m);
      target.set(m.id, { x: g.bench.x + 34 + k * 40, y: FLOOR - 4 });
    }
  }
  for (const m of plan.mechanics) if (m.fetching && !m.repairs) {
    const v = vendors.find((q) => q.id === m.fetching), k = plan.mechanics.filter((o) => o.fetching === m.fetching && !o.repairs).indexOf(m);
    target.set(m.id, { x: v.cx - 30 + k * 44, y: FLOOR + 58 });
  }
  for (const c of plan.customers) if (c.bay) {
    const b = bays.get(c.bay), k = plan.bays.find((x) => x.id === c.bay).waiting.indexOf(c.id);
    target.set(c.id, { x: b.x + 34 + k * 46, y: FRONT_Y - 10 });
  }
  L.lotPeople.forEach((id, i) => target.set(id, { x: lot.x + 34 + (i % 8) * 46, y: FRONT_Y }));
  L.target = target;
}

// ------------------------------------------------------------------------------------------------ the static scene
function drawStatic() {
  clockEls = null;
  for (const n of ['back', 'building', 'bays', 'front']) clear(layers[n]);
  svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
  const back = layers.back;
  mk('rect', { x: 0, y: 0, width: L.W, height: FLOOR, fill: 'url(#sky)' }, back);
  mk('circle', { cx: L.W - 90, cy: 70, r: 26, fill: '#ffe27a' }, back);
  for (let i = 0; i < 3; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(6 + i * 3), 'data-x': String(((i * 0.37 + 0.1) % 1) * L.W), 'data-y': String(36 + i * 26) }, back);
    for (const [dx, dy, r] of [[0, 0, 18], [20, -8, 22], [42, 0, 17], [20, 6, 18]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.92 }, c);
  }
  // Hills and trees behind the shop.
  const hills = (colour, base, height, step, phase) => {
    const pts = [`0,${FLOOR}`];
    for (let x = -step; x <= L.W + step; x += step / 2) pts.push(`${x},${base - height * (0.5 + 0.5 * Math.sin(x / step * 2.1 + phase))}`);
    pts.push(`${L.W},${FLOOR}`);
    mk('polygon', { points: pts.join(' '), fill: colour }, back);
  };
  hills('#a8d5a2', 330, 60, 260, 0.3); hills('#86c17f', 360, 36, 180, 1.7);
  for (let x = 30; x < L.W; x += 140) {
    const t = mk('g', { transform: `translate(${x + (x % 3) * 17} ${FLOOR - 6})` }, back);
    mk('rect', { x: -3, y: -26, width: 6, height: 26, fill: '#6b4a2b' }, t);
    mk('circle', { cx: 0, cy: -38, r: 18, fill: '#4f9a58' }, t); mk('circle', { cx: 8, cy: -46, r: 12, fill: '#5fae66' }, t);
  }
  // The forecourt: asphalt from the shop to the curb, the sidewalk at the front.
  mk('rect', { x: 0, y: FLOOR, width: L.W, height: H - FLOOR, fill: '#59616b' }, back);
  mk('rect', { x: 0, y: FLOOR, width: L.W, height: 6, fill: '#8a929b' }, back);
  mk('rect', { x: 0, y: H - 14, width: L.W, height: 14, fill: '#c9d1d9' }, back);
  for (let x = 0; x < L.W; x += 48) mk('line', { x1: x, x2: x, y1: H - 14, y2: H, stroke: '#aeb7c0', 'stroke-width': 1.5 }, back);
  forecourt();
  for (const g of L.garages) drawGarage(g);
  for (const b of L.outside) drawBay(b, layers.bays);
  drawLot();
  for (const v of L.vendors) drawVendor(v);
  if (plan.none) {
    // (high enough that the lot's parking sign, which it can stand in front of, is whole under it)
    const cx = L.W / 2, sign = mk('g', { class: 'no-garage', transform: `translate(${cx} 160)` }, layers.building);
    mk('rect', { x: -4, y: 30, width: 8, height: FLOOR - 190, fill: '#6b4a2b' }, sign);
    mk('rect', { x: -210, y: -40, width: 420, height: 76, rx: 10, fill: '#fffdf5', stroke: '#1c2a3a', 'stroke-width': 2.5 }, sign);
    const t = mk('text', { class: 'no-garage-words', y: -10 }, sign); t.textContent = view.world?.Label ?? '';
    const u = mk('text', { class: 'no-garage-sub', y: 16 }, sign); u.textContent = words('garage-none', { world: view.world?.Label ?? '', garage: classLabel(plan.terms.garage) }).split(':')[0];
  }
}

// The forecourt's own things: an arrow painted in front of each bay, oil stains, a stack of tyres and a cone. Placed from the street's width, never by chance.
function forecourt() {
  const g = mk('g', { class: 'forecourt' }, layers.back);
  for (const b of L.bays.values()) {
    mk('path', { d: `M${b.cx - 14} ${FLOOR + 62}h28v-26h12l-26 -24l-26 24h12z`, fill: '#f4c430', opacity: 0.85 }, g);
    mk('ellipse', { cx: b.cx - 40, cy: FLOOR + 24, rx: 26, ry: 6, fill: '#3e444b', opacity: 0.55 }, g);
  }
  for (const x of L.garages.map((x) => x.x1 + 12)) {
    const t = mk('g', { transform: `translate(${x} ${FLOOR + 2})` }, layers.front);
    for (let k = 0; k < 4; k++) { mk('ellipse', { cx: 14, cy: -8 - k * 13, rx: 17, ry: 7, fill: '#22272e', stroke: '#111', 'stroke-width': 1.2 }, t); mk('ellipse', { cx: 14, cy: -8 - k * 13, rx: 7, ry: 2.6, fill: '#59616b' }, t); }
  }
  const cone = mk('g', { transform: `translate(${L.lot.x - 14} ${LOT_Y + 20})` }, g);
  mk('path', { d: 'M-12 0h24l-8 -30h-8z', fill: '#f26b1d', stroke: '#8a3a0a', 'stroke-width': 1.2 }, cone);
  mk('rect', { x: -7.5, y: -18, width: 15, height: 5, fill: '#fff' }, cone);
  mk('rect', { x: -15, y: -1, width: 30, height: 4, rx: 1.5, fill: '#f26b1d' }, cone);
}

function plate(parent, x, y, text, cls = 'plate-sign') {
  const g = mk('g', { class: cls, transform: `translate(${x} ${y})` }, parent);
  const w = Math.max(56, String(text).length * 8.4 + 22);
  mk('rect', { x: -w / 2, y: -14, width: w, height: 28, rx: 7 }, g);
  const t = mk('text', { y: 5 }, g); t.textContent = text;
  return g;
}

function drawGarage(g) {
  const B = layers.building;
  const front = mk('g', { class: 'thing garage-front', 'data-thing': g.id }, B);
  // The roof's sign, with bulbs round it that chase each other.
  const name = String(g.label).toUpperCase(), sw = Math.min(g.x1 - g.x0 - 40, name.length * 19 + 70);
  const sign = mk('g', { class: 'roof-sign', transform: `translate(${g.cx} 110)` }, front);
  for (const dx of [-sw / 2 + 24, sw / 2 - 24]) mk('rect', { x: dx - 3, y: 22, width: 6, height: 20, fill: '#3b3f46' }, sign);
  mk('rect', { x: -sw / 2, y: -28, width: sw, height: 52, rx: 10, fill: '#fff4d6', stroke: '#9b2f1f', 'stroke-width': 4 }, sign);
  const t = mk('text', { class: 'roof-words', y: 9 }, sign); t.textContent = name;
  // (a name longer than the widest sign its building takes is drawn narrower, so it stays on the sign)
  if (t.getComputedTextLength() > sw - 30) { t.setAttribute('textLength', String(sw - 30)); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
  const bulbs = Math.floor(sw / 22);
  for (let i = 0; i < bulbs; i++) for (const y of [-28, 24]) mk('circle', { class: `bulb ${i % 2 ? 'odd' : 'even'}`, cx: -sw / 2 + 11 + i * ((sw - 22) / Math.max(1, bulbs - 1)), cy: y, r: 3.2 }, sign);
  // The shop's wall clock over the first garage's left corner: the world's own now, which a job's quote, promise and lateness are all read against.
  // It hangs wholly above the roof sign (face and digits end over the sign's top bulbs), so a sign as wide as its building never runs under it.
  if (!clockEls) {
    const c = mk('g', { class: 'wall-clock', id: 'wall-clock', transform: `translate(${g.x0 + 52} 28)` }, front);
    clockEls = clockFace(mk, c, { r: 26, digitsClass: 'wall-clock-digits' });
    mk('title', {}, c).textContent = words('garage-clock-title');
  }
  // The insides first (the bench, each bay), then the wall over them with the openings cut out.
  const inside = (x, w) => {
    mk('rect', { x, y: OPEN_TOP, width: w, height: FLOOR - OPEN_TOP, fill: '#3a3f47' }, B);
    mk('rect', { x: x + 14, y: OPEN_TOP + 28, width: w - 28, height: 70, fill: 'url(#pegboard)', stroke: '#7a5636', 'stroke-width': 2 }, B);
    mk('rect', { x, y: FLOOR - 16, width: w, height: 16, fill: '#8f979f' }, B);
    mk('rect', { x, y: FLOOR - 4, width: w, height: 4, fill: 'url(#hazard)' }, B);
    // a few tools hanging on the pegboard
    for (let k = 0; k < Math.floor((w - 40) / 34); k++) {
      const tx = x + 30 + k * 34, ty = OPEN_TOP + 44, kind = k % 3;
      if (kind === 0) mk('path', { d: `M${tx} ${ty} v30 M${tx - 5} ${ty} h10`, stroke: '#d6dbe0', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, B);
      else if (kind === 1) { mk('rect', { x: tx - 8, y: ty - 2, width: 16, height: 8, rx: 2, fill: '#d6dbe0' }, B); mk('rect', { x: tx - 1.6, y: ty + 6, width: 3.2, height: 26, fill: '#a0703f' }, B); }
      else mk('path', { d: `M${tx} ${ty + 34} L${tx} ${ty + 6} M${tx - 6} ${ty + 4} a6 6 0 1 1 12 0`, stroke: '#d6dbe0', 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, B);
    }
  };
  inside(g.bench.x, g.bench.w);
  for (const b of g.bays) inside(b.x, b.w);
  const holes = [g.bench, ...g.bays].map((o) => `M${o.x} ${OPEN_TOP}H${o.x + o.w}V${FLOOR}H${o.x}Z`).join('');
  mk('path', { d: `M${g.x0} ${WALL_TOP}H${g.x1}V${FLOOR}H${g.x0}Z${holes}`, 'fill-rule': 'evenodd', fill: 'url(#bricks)', stroke: '#7d2e20', 'stroke-width': 2 }, front);
  mk('rect', { x: g.x0 - 8, y: WALL_TOP - 12, width: g.x1 - g.x0 + 16, height: 14, rx: 3, fill: '#3b3f46' }, front);
  mk('title', {}, front).textContent = g.label;
  // The bench, with a vice and a red tool chest.
  {
    const x = g.bench.x, w = g.bench.w;
    plate(front, x + w / 2, OPEN_TOP - 24, words('garage-workbench'), 'plate-sign small');
    // (a mechanic dropped here is at the bench: on no job, working at this garage)
    mk('rect', { class: 'drop-zone bench-zone', 'data-bench': g.id, x, y: OPEN_TOP + 18, width: w, height: FLOOR - OPEN_TOP - 18, fill: 'transparent' }, layers.bays);
    mk('rect', { x: x + 12, y: FLOOR - 58, width: w - 60, height: 8, fill: '#a0703f', stroke: '#6b4a2b', 'stroke-width': 1.5 }, B);
    for (const lx of [x + 16, x + w - 54]) mk('rect', { x: lx, y: FLOOR - 50, width: 5, height: 40, fill: '#6b4a2b' }, B);
    mk('rect', { x: x + 22, y: FLOOR - 70, width: 18, height: 12, fill: '#5d6874' }, B);
    mk('rect', { x: x + w - 40, y: FLOOR - 74, width: 30, height: 60, rx: 3, fill: '#d23b2f', stroke: '#7d1d16', 'stroke-width': 1.5 }, B);
    for (let k = 0; k < 4; k++) mk('rect', { x: x + w - 36, y: FLOOR - 68 + k * 14, width: 22, height: 3, fill: '#f0c0b8' }, B);
  }
  // The waiting room: a window with the lights on, an OPEN sign that flickers, chairs, a door.
  {
    const x = g.office.x, w = g.office.w;
    plate(front, x + w / 2, OPEN_TOP - 24, words('garage-waiting'), 'plate-sign small');
    mk('rect', { x: x + 14, y: OPEN_TOP + 20, width: w - 82, height: 110, rx: 4, fill: '#ffe7b0', stroke: '#5a3a22', 'stroke-width': 4 }, front);
    for (let k = 0; k < 3; k++) { const cx = x + 38 + k * 34; mk('rect', { x: cx - 10, y: OPEN_TOP + 96, width: 20, height: 18, rx: 3, fill: '#4b6c8f' }, front); mk('rect', { x: cx - 10, y: OPEN_TOP + 80, width: 4, height: 18, fill: '#4b6c8f' }, front); }
    mk('rect', { x: x + w - 50, y: OPEN_TOP + 50, width: 6, height: 36, fill: '#3b3f46' }, front);       // the coffee machine
    // (CLOSED, dark, while the world concludes nobody works at the garage: the class the Workshop binds as closed)
    const open = mk('text', { class: `open-sign${g.closed ? ' closed' : ''}`, x: x + 14 + (w - 82) / 2, y: OPEN_TOP + 58, 'data-sign': g.closed ? 'closed' : 'open' }, front);
    open.textContent = words(g.closed ? 'garage-closed' : 'garage-open');
    if (g.closed) mk('title', {}, open).textContent = words('garage-closed-title', { garage: g.label });
    mk('rect', { x: x + w - 58, y: OPEN_TOP + 30, width: 44, height: FLOOR - OPEN_TOP - 30, rx: 3, fill: '#6b4a2b', stroke: '#3e2a17', 'stroke-width': 2 }, front);
    mk('circle', { cx: x + w - 22, cy: FLOOR - 70, r: 3, fill: '#f4c430' }, front);
  }
  for (const b of g.bays) drawBay(b, layers.bays);
}

// A bay: a number over its door, the door rolled up, the floor it is parked on (a drop target), and the lift when a vehicle in it is up on one.
function drawBay(b, parent) {
  const g = mk('g', { class: `thing bay${b.outside ? ' outside' : ''}`, 'data-thing': b.id, 'data-bay': b.id }, parent);
  if (b.outside) {
    mk('rect', { x: b.x - 12, y: OPEN_TOP - 10, width: b.w + 24, height: 14, rx: 3, fill: '#7a838c' }, g);
    for (const px of [b.x - 6, b.x + b.w - 2]) mk('rect', { x: px, y: OPEN_TOP, width: 8, height: FLOOR - OPEN_TOP, fill: '#8f979f' }, g);
    mk('rect', { x: b.x, y: FLOOR - 12, width: b.w, height: 12, fill: '#a6aeb6' }, g);
    const sub = mk('text', { class: 'bay-note', x: b.cx, y: OPEN_TOP + 22 }, g); sub.textContent = words('garage-no-garage');
  } else {
    // the rolled-up door at the top of the opening
    mk('rect', { x: b.x, y: OPEN_TOP, width: b.w, height: 18, fill: '#c3cad1' }, g);
    for (let k = 1; k < 4; k++) mk('line', { x1: b.x, x2: b.x + b.w, y1: OPEN_TOP + k * 4.5, y2: OPEN_TOP + k * 4.5, stroke: '#9aa3ac', 'stroke-width': 1 }, g);
  }
  mk('rect', { class: 'drop-zone', x: b.x, y: OPEN_TOP + 18, width: b.w, height: FLOOR - OPEN_TOP - 18, fill: 'transparent' }, g);
  plate(g, b.cx, OPEN_TOP - 24, labelOf(b.id), 'plate-sign bay-plate');
  mk('title', {}, g).textContent = labelOf(b.id);
  // The lift, when a vehicle here is up on one: two posts, and arms that rise with the vehicle (moved each frame).
  // (a lift the world says the bay has is drawn with or without a vehicle; its arms ride only a vehicle that is up on it)
  const v = plan.vehicles.find((x) => x.bay === b.id);
  const own = plan.bays.find((x) => x.id === b.id)?.lift ?? null;
  const tool = own ?? v?.lift?.tool ?? null, up = v?.lift && v.lift.tool === tool ? v : null;
  if (tool) {
    const lift = mk('g', { class: 'lift', 'data-lift': tool, ...(up ? { 'data-lift-of': up.id } : {}) }, layers.front);
    for (const px of [b.x + 1, b.x + b.w - 11]) { mk('rect', { x: px, y: FLOOR - 170, width: 10, height: 166, rx: 2, fill: '#f4c430', stroke: '#8a6d1b', 'stroke-width': 1.5 }, lift); mk('rect', { x: px - 3, y: FLOOR - 8, width: 16, height: 6, fill: '#3b3f46' }, lift); }
    const arms = mk('g', { class: 'lift-arms' }, lift);
    mk('rect', { x: b.x + 6, y: FLOOR - 12, width: b.w - 12, height: 6, rx: 2, fill: '#e0a81c', stroke: '#8a6d1b', 'stroke-width': 1.2 }, arms);
    for (const px of [b.x + 40, b.x + b.w - 52]) mk('rect', { x: px, y: FLOOR - 16, width: 14, height: 5, rx: 1.5, fill: '#1c2a3a' }, arms);
    mk('title', {}, lift).textContent = up ? `${labelOf(tool)}: ${words('garage-on-lift', { lift: labelOf(tool) })}` : labelOf(tool);
  }
  // A bench in front of the bay for whoever waits by it.
  if (plan.bays.find((x) => x.id === b.id)?.waiting.length) {
    const bench = mk('g', { class: 'bench' }, layers.back);
    mk('rect', { x: b.x + 10, y: FRONT_Y - 30, width: 110, height: 7, rx: 2, fill: '#a0703f', stroke: '#6b4a2b', 'stroke-width': 1.2 }, bench);
    mk('rect', { x: b.x + 10, y: FRONT_Y - 52, width: 110, height: 6, rx: 2, fill: '#a0703f', stroke: '#6b4a2b', 'stroke-width': 1.2 }, bench);
    for (const lx of [b.x + 16, b.x + 108]) mk('rect', { x: lx, y: FRONT_Y - 52, width: 4, height: 40, fill: '#5a3d22' }, bench);
  }
}

function drawLot() {
  const { lot } = L, g = mk('g', { class: 'lot', 'data-lot': '1' }, layers.back);
  mk('rect', { class: 'drop-zone', x: lot.x, y: FLOOR + 20, width: lot.w, height: LOT_Y - FLOOR + 10, fill: '#525a63', rx: 6 }, g);
  for (let i = 0; i <= lot.spaces; i++) mk('line', { x1: lot.x + i * LOT_W, x2: lot.x + i * LOT_W, y1: FLOOR + 26, y2: LOT_Y + 24, stroke: '#f4f6f8', 'stroke-width': 3 }, g);
  mk('line', { x1: lot.x, x2: lot.x + lot.w, y1: LOT_Y + 24, y2: LOT_Y + 24, stroke: '#f4f6f8', 'stroke-width': 3 }, g);
  const pole = mk('g', { transform: `translate(${lot.x + lot.w - 16} ${FLOOR - 4})` }, g);
  mk('rect', { x: -3, y: -110, width: 6, height: 110, fill: '#7a838c' }, pole);
  mk('rect', { x: -26, y: -150, width: 52, height: 46, rx: 6, fill: '#2f6fd6', stroke: '#fff', 'stroke-width': 3 }, pole);
  const p = mk('text', { class: 'lot-p', y: -116 }, pole); p.textContent = 'P';
  const w = mk('text', { class: 'lot-word', x: lot.x + lot.w / 2, y: LOT_Y + 44 }, g); w.textContent = words('garage-lot');
}

// A parts supplier: a small shop with a striped awning over its counter, its name on the sign and brake pads in the window. A mechanic dropped on it is
// fetching parts from it (the world's fact); the world says nothing more of what they fetch, and neither does this.
function drawVendor(v) {
  const B = layers.building, top = FLOOR - 190;
  const g = mk('g', { class: 'thing vendor-front', 'data-thing': v.id, 'data-vendor': v.id }, B);
  mk('rect', { x: v.x, y: top, width: v.w, height: FLOOR - top, fill: '#e9eef3', stroke: '#2b4f7a', 'stroke-width': 3 }, g);
  mk('rect', { x: v.x - 8, y: top - 12, width: v.w + 16, height: 14, rx: 3, fill: '#3b3f46' }, g);
  const name = String(v.label).toUpperCase();
  mk('rect', { x: v.x + 14, y: top + 12, width: v.w - 28, height: 40, rx: 8, fill: '#2f6fb0', stroke: '#fff', 'stroke-width': 3 }, g);
  const t = mk('text', { class: 'vendor-words', x: v.cx, y: top + 39 }, g); t.textContent = name;
  // the counter window, with a row of brake-pad boxes and a disc on the shelf
  mk('rect', { x: v.x + 18, y: top + 92, width: v.w - 96, height: 66, rx: 4, fill: '#ffe7b0', stroke: '#5a3a22', 'stroke-width': 4 }, g);
  for (let k = 0; k < 3; k++) { mk('rect', { x: v.x + 28 + k * 38, y: top + 112, width: 30, height: 26, rx: 2, fill: '#d23b2f', stroke: '#7d1d16', 'stroke-width': 1.5 }, g); mk('rect', { x: v.x + 34 + k * 38, y: top + 120, width: 18, height: 5, fill: '#f0c0b8' }, g); }
  mk('rect', { x: v.x + 18, y: top + 138, width: v.w - 96, height: 4, fill: '#a0703f' }, g);
  mk('rect', { x: v.x + v.w - 66, y: top + 92, width: 48, height: FLOOR - top - 92, rx: 3, fill: '#6b4a2b', stroke: '#3e2a17', 'stroke-width': 2 }, g);
  mk('circle', { cx: v.x + v.w - 28, cy: top + 150, r: 3, fill: '#f4c430' }, g);
  // the awning
  for (let k = 0; k < 8; k++) mk('rect', { x: v.x + 12 + k * ((v.w - 24) / 8), y: top + 62, width: (v.w - 24) / 8, height: 22, fill: k % 2 ? '#fff' : '#d23b2f', stroke: '#7d1d16', 'stroke-width': 1 }, g);
  mk('rect', { x: v.x, y: FLOOR - 4, width: v.w, height: 4, fill: 'url(#hazard)' }, g);
  mk('title', {}, g).textContent = v.label;
  // (a mechanic dropped at its counter is fetching parts from it)
  mk('rect', { class: 'drop-zone vendor-zone', 'data-vendor': v.id, x: v.x - 10, y: top, width: v.w + 20, height: H - top - 20, fill: 'transparent' }, layers.bays);
}

// ------------------------------------------------------------------------------------------------ the things that move: vehicles and people
const things = new Map();         // id -> { g, kind, x, y, tx, ty, lift, wheels, arm, ... }
const people = new Map();         // what the links widget lights and steps back: every drawn thing that moves (id -> { g })

function vehicleShape(g, kind, paint) {
  mk('ellipse', { cx: 0, cy: -2, rx: kind === 'truck' ? 100 : 90, ry: 7, fill: '#000', opacity: 0.22 }, g);
  const body = mk('g', { class: 'vehicle-body' }, g);
  const ink = { stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linejoin': 'round' };
  let wheels, back;
  if (kind === 'truck') {
    mk('path', { d: 'M-100 -22L-100 -62L-12 -62L-12 -92Q-10 -97 -2 -97L44 -97Q53 -97 59 -88L74 -64L94 -60Q102 -58 102 -46L100 -22Z', fill: paint, ...ink }, body);
    mk('path', { d: 'M-94 -62L-94 -56L-16 -56', stroke: '#1c2a3a', 'stroke-width': 1.5, fill: 'none', opacity: 0.5 }, body);
    mk('path', { d: 'M0 -64L0 -88L44 -88L60 -64Z', fill: '#cfe8ff', ...ink, 'stroke-width': 1.6 }, body);
    mk('line', { x1: 8, x2: 8, y1: -62, y2: -26, stroke: '#1c2a3a', 'stroke-width': 1.4, opacity: 0.6 }, body);
    mk('rect', { x: 20, y: -56, width: 12, height: 4, rx: 2, fill: '#1c2a3a', opacity: 0.6 }, body);
    wheels = [[-64, -20, 19], [64, -20, 19]]; back = -100;
  } else if (kind === 'car') {
    mk('path', { d: 'M-86 -20L-88 -42Q-86 -52 -72 -54L-42 -56L-24 -80Q-20 -85 -10 -85L34 -85Q44 -85 51 -79L72 -58L82 -56Q90 -54 90 -42L88 -20Z', fill: paint, ...ink }, body);
    mk('path', { d: 'M-36 -58L-20 -78L8 -78L8 -58Z M14 -58L14 -78L36 -78L56 -58Z', fill: '#cfe8ff', ...ink, 'stroke-width': 1.6 }, body);
    mk('line', { x1: 11, x2: 11, y1: -58, y2: -24, stroke: '#1c2a3a', 'stroke-width': 1.4, opacity: 0.6 }, body);
    for (const hx of [-6, 30]) mk('rect', { x: hx, y: -50, width: 11, height: 3.5, rx: 1.7, fill: '#1c2a3a', opacity: 0.6 }, body);
    wheels = [[-52, -18, 16], [56, -18, 16]]; back = -88;
  } else {
    mk('path', { d: 'M-92 -20L-92 -88Q-92 -96 -84 -96L46 -96Q56 -96 62 -86L84 -60Q94 -56 94 -44L92 -20Z', fill: paint, ...ink }, body);
    mk('path', { d: 'M8 -62L8 -88L46 -88L70 -62Z', fill: '#cfe8ff', ...ink, 'stroke-width': 1.6 }, body);
    mk('rect', { x: -80, y: -84, width: 70, height: 26, rx: 4, fill: '#cfe8ff', ...ink, 'stroke-width': 1.6 }, body);
    wheels = [[-58, -18, 17], [60, -18, 17]]; back = -92;
  }
  const front = kind === 'truck' ? 102 : kind === 'car' ? 90 : 94;
  mk('rect', { x: front - 8, y: -46, width: 9, height: 8, rx: 3, fill: '#fff6b0', stroke: '#1c2a3a', 'stroke-width': 1.2 }, body);      // headlight
  mk('rect', { x: back - 1, y: -46, width: 7, height: 9, rx: 2, fill: '#e53935', stroke: '#1c2a3a', 'stroke-width': 1.2 }, body);       // tail light
  mk('rect', { x: back - 4, y: -28, width: 26, height: 7, rx: 3, fill: '#5d6874' }, body); mk('rect', { x: front - 20, y: -28, width: 24, height: 7, rx: 3, fill: '#5d6874' }, body);
  const spin = wheels.map(([x, y, r]) => {
    const w = mk('g', { class: 'wheel', transform: `translate(${x} ${y})` }, g);
    mk('circle', { r, fill: '#22272e', stroke: '#111', 'stroke-width': 1.5 }, w);
    mk('circle', { r: r * 0.5, fill: '#c3cad1' }, w);
    const spokes = mk('g', { class: 'spokes' }, w);
    for (let k = 0; k < 3; k++) mk('rect', { x: -1.2, y: -r * 0.48, width: 2.4, height: r * 0.96, fill: '#7a838c', transform: `rotate(${k * 60})` }, spokes);
    return { spokes, r };
  });
  return { body, wheels: spin, back, front };
}

function makeVehicle(v) {
  const g = mk('g', { class: `thing vehicle ${v.kind}`, 'data-thing': v.id, 'data-vehicle': v.id, 'data-kind': v.kind }, layers.vehicles);
  const shape = vehicleShape(g, v.kind, paintOf(v.id));
  // The plate, on the back, and the problem on a paper tag hanging from the mirror (it sways).
  const tags = mk('g', { class: 'tags' }, shape.body);
  if (v.plate) {
    const pl = mk('g', { class: 'plate', transform: `translate(${shape.back + 26} ${v.kind === 'truck' ? -50 : v.kind === 'car' ? -40 : -44})` }, tags);
    const w = Math.max(40, v.plate.length * 6.4 + 10);
    mk('rect', { x: -w / 2, y: -8, width: w, height: 15, rx: 3 }, pl);
    const t = mk('text', { y: 3.6 }, pl); t.textContent = v.plate;
  }
  // The problem is a work order taped to the door (it lifts a little at its free corner).
  if (v.problem) {
    const at = v.kind === 'car' ? [-4, -41] : v.kind === 'truck' ? [28, -43] : [-40, -44];
    const hang = mk('g', { class: 'problem-tag', transform: `translate(${at[0]} ${at[1]}) rotate(-4)` }, tags);
    const sway = mk('g', { class: 'sway' }, hang);
    const lines = wrap(v.problem, 14), w = Math.max(...lines.map((l) => l.length)) * 4.9 + 12, h = 7 + lines.length * 9;
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 1.5, fill: '#fff3a8', stroke: '#c9a227', 'stroke-width': 1 }, sway);
    mk('rect', { x: -9, y: -h / 2 - 3, width: 18, height: 6, fill: '#f4f1e8', opacity: 0.85, transform: 'rotate(3)' }, sway);
    lines.forEach((l, i) => { const t = mk('text', { y: -h / 2 + 11 + i * 9 }, sway); t.textContent = l; });
  }
  mk('title', {}, g);
  return { g, kind: v.kind, wheels: shape.wheels, lift: 0 };
}

function wrap(text, n) {
  const out = [];
  let line = '';
  for (const w of String(text).split(/\s+/)) { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  if (line) out.push(line);
  return out.slice(0, 3);
}

function makePerson(q, role) {
  const g = mk('g', { class: `thing person ${role}`, 'data-thing': q.id, 'data-person': q.id }, layers.people);
  const inner = mk('g', { class: 'figure', transform: `scale(${PERSON})` }, g);
  const parts = bodyOf(inner, q.id);
  // A mechanic wears the shop's blue coveralls; everybody else their own coat.
  if (role === 'mechanic') for (const el of [parts.torso.querySelector('.coat'), ...[parts.armL, parts.armR].map((a) => a.querySelector('rect'))]) el.setAttribute('fill', '#2d5a8c');
  const head = mk('g', { class: 'head' }, inner);
  mk('circle', { class: 'ring', r: 17 }, head);
  const initial = mk('text', { class: 'initial', y: 5 }, head); initial.textContent = String(q.label).slice(0, 1);
  if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, head); img.setAttribute('referrerpolicy', 'no-referrer'); }
  const name = mk('text', { class: 'name', y: 54 }, inner); name.textContent = q.label;
  mk('title', {}, g);
  return { g, parts, role };
}

// A mechanic's tool in their right hand (a wrench; a lift's user holds a work light up to the vehicle), and a customer's coffee in their left.
function holdTool(p, kind) {
  p.parts.armR.querySelector('.held')?.remove();
  if (!kind) return;
  const held = mk('g', { class: 'held', transform: 'translate(0.5 14)' }, p.parts.armR);
  if (kind === 'lift') { mk('rect', { x: -2, y: 0, width: 4, height: 9, fill: '#3b3f46' }, held); mk('rect', { x: -4, y: 8, width: 8, height: 7, rx: 2, fill: '#fff6b0', stroke: '#1c2a3a', 'stroke-width': 1 }, held); }
  else mk('path', { d: 'M0 0V12M-3.5 12a3.5 3.5 0 1 0 7 0', stroke: '#9aa3ac', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, held);
}
function holdCoffee(p) {
  const cup = mk('g', { class: 'coffee', transform: 'translate(-0.5 12)' }, p.parts.armL);
  mk('path', { d: 'M-4 0H4L3 8H-3Z', fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1 }, cup);
  const steam = mk('g', { class: 'steam' }, cup);
  for (const dx of [-1.5, 1.5]) mk('path', { d: `M${dx} -2q-2 -4 0 -7t0 -7`, stroke: '#ffffff', 'stroke-width': 1.3, fill: 'none', 'stroke-linecap': 'round', opacity: 0.8 }, steam);
}

// A vehicle the world says is brand new sparkles (owner, 2026-12-20: "New cars should sparkle"; "Anna's car 'is brand new' - but it doesn't
// sparkle"): twinkling stars round it for as long as the world says so (the ParkedVehicle's role brandNew, as the catalog binds it). The page decides
// nothing: the fact is the world's; this is only how it is drawn.
function sparkles(t, on) {
  const had = t.g.querySelector(':scope > .sparkles');
  if (!on) { had?.remove(); delete t.g.dataset.sparkling; return; }
  if (had) return;
  let box;
  try { box = t.g.getBBox(); } catch { return; }
  const g = mk('g', { class: 'sparkles', 'aria-hidden': 'true' }, t.g);
  const star = 'M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z';
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2, rx = box.width / 2 + 10, ry = box.height / 2 + 8;
    const x = box.x + box.width / 2 + Math.cos(a) * rx * (0.75 + (k % 3) * 0.15), y = box.y + box.height / 2 + Math.sin(a) * ry * (0.75 + ((k + 1) % 3) * 0.15);
    const s = mk('path', { class: 'spark', d: star, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, g);
    s.style.animationDelay = `${(k % 5) * 0.23}s`;
  }
  t.g.dataset.sparkling = 'true';
}
// A sign on a vehicle for what the world concludes of its job: not safe to drive (a step of it ticked too early), ready to go but with no plate (the first of
// these the world concludes wins, in that order), or ready to go (its bill is ready to pay and nothing says it is not safe). The words are the classes' own labels, as the world names them (JobClock's notSafe, readyToGo).
function jobSign(t, v) {
  const want = v.job.notSafe ? 'not-safe' : v.job.plateHold ? 'missing-plate' : v.job.readyToGo ? 'ready' : null;
  const had = t.g.querySelector(':scope > .job-sign');
  if (had?.dataset.sign === want) return;
  had?.remove();
  if (!want) return;
  const text = classLabel({ 'not-safe': plan.terms.notSafe, 'missing-plate': plan.terms.plateHold, ready: plan.terms.readyToGo }[want]).toUpperCase();
  const g = mk('g', { class: `job-sign ${want}`, 'data-sign': want, transform: `translate(-48 ${v.kind === 'truck' ? -118 : -106})` }, t.g);   // (left of the car's middle: the job's ring stands to its right)
  const w = text.length * 8.6 + 22;
  mk('rect', { x: -w / 2, y: -13, width: w, height: 24, rx: 5 }, g);
  const tx = mk('text', { y: 4 }, g); tx.textContent = text;
}
// A customer the world concludes is stressed (owns an overdue vehicle) or fuming (nobody is repairing it) wears it over their head, and shows it: steam, or a
// shake. The words are the classes' own labels (WaitingRoom's stressed, fuming).
function mood(t, which) {
  t.g.classList.toggle('stressed', which === 'stressed');
  t.g.classList.toggle('fuming', which === 'fuming');
  const had = t.g.querySelector('.mood');
  if (had?.dataset.mood === (which ?? '')) return;
  had?.remove();
  if (!which) { delete t.g.dataset.mood; return; }
  t.g.dataset.mood = which;
  const text = classLabel(which === 'fuming' ? plan.terms.fuming : plan.terms.stressed).toUpperCase();
  const g = mk('g', { class: `mood ${which}`, 'data-mood': which, transform: 'translate(0 -40)' }, t.g.querySelector('.figure'));
  for (const dx of [-12, 0, 12]) mk('path', { class: 'puff', d: `M${dx} -14q-3 -5 0 -9t0 -9`, style: `animation-delay:${(dx + 12) * 0.05}s` }, g);
  const w = text.length * 6.6 + 14;
  mk('rect', { x: -w / 2, y: -9, width: w, height: 16, rx: 8 }, g);
  const tx = mk('text', { y: 3.5 }, g); tx.textContent = text;
}
function syncThings() {
  const want = new Map();
  for (const v of plan.vehicles) want.set(v.id, { kind: `vehicle:${v.kind}:${v.plate}:${v.problem}`, make: () => makeVehicle(v) });
  for (const m of plan.mechanics) if (L.target.has(m.id)) want.set(m.id, { kind: `mechanic:${labelOf(m.id)}`, make: () => makePerson(m, 'mechanic') });
  for (const c of plan.customers) if (L.target.has(c.id)) want.set(c.id, { kind: `customer:${labelOf(c.id)}`, make: () => { const p = makePerson(c, 'customer'); holdCoffee(p); return p; } });
  for (const [id, t] of things) if (!want.has(id) || want.get(id).kind !== t.sig) { t.g.remove(); things.delete(id); people.delete(id); }
  for (const [id, w] of want) {
    let t = things.get(id);
    const to = L.target.get(id);
    if (!t) { const from = startedFrom(id, to); t = { ...w.make(), sig: w.kind, x: from.x, y: from.y }; things.set(id, t); people.set(id, t); wire(id, t); }
    t.tx = to.x; t.ty = to.y;
  }
  for (const m of plan.mechanics) { const t = things.get(m.id); if (t) { holdTool(t, m.tool ? m.toolKind : null); t.working = !!m.repairs; t.under = !!m.repairs && plan.vehicles.find((v) => v.id === m.repairs)?.lift?.by === m.id; } }
  for (const v of plan.vehicles) { const t = things.get(v.id); t.lifted = !!v.lift && !v.job.readyToGo; t.g.querySelector(':scope > title').textContent = describe(v.id); t.g.parentNode.append(t.g); }
  for (const v of plan.vehicles) { sparkles(things.get(v.id), v.brandNew); jobSign(things.get(v.id), v); }
  for (const c of plan.customers) { const t = things.get(c.id); if (t) mood(t, c.mood); }
  for (const id of [...plan.mechanics, ...plan.customers].map((q) => q.id)) { const t = things.get(id); if (t) t.g.querySelector(':scope > title').textContent = describe(id); }
}
// What a thing's hover says: every fact about it that holds, in the world's words.
function describe(id) {
  const lines = [labelOf(id)];
  for (const m of view.isA.filter((x) => x.individual === id)) lines.push(`is a ${m.words || classLabel(m.class)}${m.stated ? '' : ' (concluded)'}`);
  for (const l of view.links.filter((x) => x.subject === id)) lines.push(`${l.words || l.property} ${labelOf(l.object)}${l.stated ? '' : ' (concluded)'}`);
  for (const v of view.values.filter((x) => x.individual === id)) lines.push(`${v.words || v.property}: ${v.value}`);
  return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------ pointing, clicking, dragging
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { look(); tellParent(); } });
// The world's own + ⚙ ? in the corner (the graph's bar, framed: ../street/scene/worldbar.js, the same on every visualizer).
const Bar = worldBar({ engine, onChanged: () => { look(); tellParent(); } });
// What is stated, what follows and what is defined (scene/factsbar.js): while something is picked, the facts that name it; a line pointed at is lit on the picture.
const Facts = factsBar({ tools: await loadTools(), words, view: () => view, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), watch: true });
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
const linksOf = (id) => view.links.filter((l) => l.subject === id || l.object === id).map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded' }));
// What the pointer is on has its links drawn, else the one picked; a click picks, the graph beside the stop picks the same one, and the card is the
// thing's pencil's (../street/scene/pick.js, the same in every visualizer).
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (id) => {
  if (!id) return Links.show([], null);
  const lines = linksOf(id);
  Links.show(lines, [id, ...lines.flatMap((l) => [l.s, l.o])]);
} });
const point = (id) => Pick.point(id);
const drawn = (id) => things.has(id) || L.bays.has(id) || plan.garages.some((g) => g.id === id) || L.vendors.some((v) => v.id === id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
function wire(id, t) {
  t.g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  t.g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
  t.g.addEventListener('pointerdown', (e) => startDrag(id, t, e));
}
// The static things (a garage, a bay) are pointed at and opened too.
svg.addEventListener('pointerover', (e) => { if (drag) return; const el = e.target.closest?.('.garage-front, .bay, .vendor-front'); if (el && Pick.hovered() !== el.dataset.thing) point(el.dataset.thing); });
svg.addEventListener('pointerout', (e) => { if (drag) return; const el = e.target.closest?.('.garage-front, .bay, .vendor-front'); if (el && !el.contains(e.relatedTarget)) point(null); });
// (a press on a person or a vehicle is the scene's until it ends, so the click after it is the scene's own: that press picked, or was a drag)
svg.addEventListener('click', (e) => {
  if (e.target === svg || e.target.closest?.('.pencil, .vehicle, .person')) return;
  const el = e.target.closest?.('.garage-front, .bay, .vendor-front');
  if (el) Pick.pick(el.dataset.thing); else if (Pick.picked()) Pick.pick(null);
});

let drag = null;
function startDrag(id, t, e) {
  if (e.button !== 0 || drag) return;
  e.preventDefault(); e.stopPropagation();
  drag = { id, t, pointer: e.pointerId, start: toSvg(e), from: { x: t.x, y: t.y }, moved: false, vehicle: !!plan.vehicles.find((v) => v.id === id), mechanic: !!plan.mechanics.find((m) => m.id === id) };
  svg.setPointerCapture(e.pointerId);
}
svg.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  const at = toSvg(e), dx = at.x - drag.start.x, dy = at.y - drag.start.y;
  if (!drag.moved && Math.hypot(dx, dy) > 5 && (drag.vehicle || drag.mechanic)) { drag.moved = true; drag.t.g.classList.add('dragging'); point(null); }
  if (!drag.moved) return;
  drag.t.x = drag.from.x + dx; drag.t.y = drag.from.y + dy;
  const spot = target(e);
  for (const el of svg.querySelectorAll('[data-bay]')) el.classList.toggle('drop', spot.bay !== null && el.dataset.bay === spot.bay);
  for (const el of svg.querySelectorAll('[data-bench]')) el.classList.toggle('drop', spot.bench !== null && el.dataset.bench === spot.bench);
  for (const el of svg.querySelectorAll('[data-vehicle]')) el.classList.toggle('drop', spot.vehicle !== null && el.dataset.vehicle === spot.vehicle);
  for (const el of svg.querySelectorAll('.vendor-zone')) el.classList.toggle('drop', spot.vendor !== null && el.dataset.vendor === spot.vendor);
  svg.querySelector('[data-lot]')?.classList.toggle('drop', spot.lot);
});
// Where a drag would drop: a vehicle is dropped in a bay or the lot; a mechanic on a vehicle (its job), a garage's bench (no job) or the lot (gone).
function target(e) {
  const none = { bay: null, bench: null, vehicle: null, vendor: null, lot: false };
  if (!drag) return none;
  if (drag.vehicle) { const bay = under(e, '[data-bay]')?.dataset.bay ?? null; return { ...none, bay, lot: !bay && !!under(e, '[data-lot]') }; }
  const vehicle = under(e, '[data-vehicle]')?.dataset.vehicle ?? null;
  if (vehicle) return { ...none, vehicle };
  const vendor = under(e, '.vendor-zone')?.dataset.vendor ?? null;
  if (vendor) return { ...none, vendor };
  const bench = under(e, '[data-bench]')?.dataset.bench ?? null;
  return { ...none, bench, lot: !bench && !!under(e, '[data-lot]') };
}
async function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { id, t, moved } = drag, at = e.type === 'pointerup' ? target(e) : null, mechanic = drag.mechanic;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
  t.g.classList.remove('dragging');
  drag = null;
  if (!moved) { if (e.type === 'pointerup') Pick.pick(id); return; }
  try {
    if (mechanic && at && (at.vehicle || at.bench || at.vendor || at.lot)) await putMechanic(id, at.vehicle ? { vehicle: at.vehicle } : at.bench ? { bench: at.bench } : at.vendor ? { vendor: at.vendor } : { lot: true });
    else if (!mechanic && at && (at.bay || at.lot)) await park(id, at.bay);
  } catch (err) { console.error(err); say(err.message); }
}
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

// A vehicle dropped in a bay is parked there and nowhere else; dropped in the lot it is parked in no bay. Each is the world's own fact, stated or taken back.
async function park(id, bay) {
  const term = plan.terms.parkedIn;
  const mine = view.links.filter((l) => l.property === term && l.subject === id);
  const ops = mine.filter((l) => l.stated && l.object !== bay).map((l) => ({ op: 'unstate', subject: id, property: term, object: l.object }));
  if (bay && !mine.some((l) => l.object === bay)) ops.push({ op: 'state', subject: id, property: term, object: bay });
  if (!ops.length) return;
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}

// A mechanic dropped on a vehicle is repairing it (and no other vehicle); dropped on a garage's bench they are on no job and work at that garage; dropped
// in the lot they work at no garage and repair nothing. Each is the world's own facts, stated or taken back (a fact the world only concludes cannot be
// taken back here: it is said, and nothing changes). The page decides no fact: what follows (who is served, who is fuming, a garage closed) is the world's.
async function putMechanic(id, where) {
  const T = plan.terms, mine = (property) => view.links.filter((l) => l.property === property && l.subject === id && l.stated);
  const holds = (property, object) => view.links.some((l) => l.property === property && l.subject === id && l.object === object);
  const ops = [];
  const leave = (property, except) => { if (property) for (const l of mine(property)) if (l.object !== except) ops.push({ op: 'unstate', subject: id, property, object: l.object }); };
  const stateIt = (property, object) => { if (property && !holds(property, object)) ops.push({ op: 'state', subject: id, property, object }); };
  // (wherever a mechanic is put, they are off the job they were on, and no longer fetching parts, unless that is where they are put)
  leave(T.repairs, where.vehicle);
  leave(T.fetchesFrom, where.vendor);
  if (where.vehicle) stateIt(T.repairs, where.vehicle);
  if (where.bench) stateIt(T.worksAt, where.bench);
  if (where.vendor) { leave(T.worksAt); stateIt(T.fetchesFrom, where.vendor); }
  if (where.lot) leave(T.worksAt);
  if (!ops.length) return;
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('garage-carried'), headingTitle: words('garage-carried-title'),
    itemTitle: (p) => words('garage-carried-item', { name: p.label }), onPress: (b, e) => { if (e.button === 0) Card.show(b.dataset.unknown, b); },
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('garage-carried-kinds-title'))}">${esc(words('garage-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
async function look() {
  const res = await fetch('/api/world', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/world answered ${res.status}`);
  view = next; lookedAt = Date.now();
  const p = garagePlan(view, BINDINGS), key = JSON.stringify([p, view.links, view.isA, view.values, view.texts?.['garage-title']]);
  Card.lookAgain();
  Facts.render();
  if (key === seen) return pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el) });
  Bar.lookAgain();                                   // (the world changed: the bar's counts and who could join with it)
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });      // (what the world holds, in words, under the picture: widgets/notes.js)
  seen = key; plan = p;
  $('title').textContent = words('garage-title');
  $('lede').textContent = words('garage-lede');
  document.title = `${words('garage-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('garage-none', { world: view.world?.Label ?? '', garage: classLabel(plan.terms.garage) }) : '';
  layout(); drawStatic(); syncThings(); carriedList();
  paintJobs();      // (the rings with the signs: a car the world now says is ready loses its ring in this look, not in a frame of the scene's later)
  Pick.sync(drawn);
  pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el) });
  say('');
}
// Where each thing was drawn is kept per world (about once a second, and when the page goes), so a change made on another page is seen on return as the thing
// walking or driving there: a thing drawn for the first time on this visit starts where the last visit left it, when that was under half an hour ago and the
// world's clock has not been set again since, and eases to its target as any move does. A thing not drawn before starts at its target.
const DRAWN = 'worlds.garage.drawn', DRAWN_FRESH_MS = 30 * 60 * 1000;
const worldKey = () => String(view?.world?.WorldId ?? view?.world?.Label ?? '');
const clockSetAt = () => String(view?.world?.ClockSetAt ?? '');
const keptAll = () => { try { return JSON.parse(localStorage.getItem(DRAWN) || '{}'); } catch { return {}; } };
const before = new Map();      // (this world's kept positions, read once, for the things this visit draws for the first time)
let beforeRead = false;
function startedFrom(id, to) {
  if (!beforeRead && view) {
    beforeRead = true;
    const k = keptAll()[worldKey()];
    if (k && Date.now() - k.at < DRAWN_FRESH_MS && k.clock === clockSetAt()) for (const [thing, xy] of Object.entries(k.things ?? {})) before.set(thing, xy);
  }
  const xy = before.get(id);
  before.delete(id);
  return xy && Number.isFinite(xy[0]) && Number.isFinite(xy[1]) ? { x: xy[0], y: xy[1] } : { x: to.x, y: to.y };
}
function keepDrawn() {
  if (!view || !things.size || !beforeRead) return;
  try {
    const all = keptAll();
    all[worldKey()] = { at: Date.now(), clock: clockSetAt(), things: Object.fromEntries([...things].map(([id, t]) => [id, [Math.round(t.x * 10) / 10, Math.round(t.y * 10) / 10]])) };
    localStorage.setItem(DRAWN, JSON.stringify(all));
  } catch { /* a private window: not kept */ }
}
setInterval(keepDrawn, 1000);
addEventListener('pagehide', keepDrawn);
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
setInterval(guard, 2500);

// ------------------------------------------------------------------------------------------------ the scene's motion
// Things ease to where they are meant to be (a vehicle drives, its wheels turning), mechanics work, a vehicle on a lift rises, the clouds drift.
const scene = { svg, layers, defs, people, anchorOf, L: null };
function anchorOf(id) {
  const t = things.get(id);
  if (t?.wheels) return { x: t.x, y: t.y - 50 - t.lift, r: 44 };
  if (t) return { x: t.x, y: t.y - HEAD_ABOVE_FEET - 4, r: 17 * PERSON + 2 };
  const b = L?.bays.get(id);
  if (b) return { x: b.cx, y: OPEN_TOP - 24, r: 16 };
  const g = L?.garages.find((x) => x.id === id);
  if (g) return { x: g.cx, y: 110, r: 30 };
  const vend = L?.vendors.find((x) => x.id === id);
  if (vend) return { x: vend.cx, y: FLOOR - 190 + 32, r: 30 };
  const tool = plan?.tools.find((x) => x.id === id);
  if (tool?.bay && L?.bays.get(tool.bay)) {
    // a lift the world says a bay has stands in that bay (its arms rise with the vehicle up on it)
    const up = plan.vehicles.find((v) => v.lift?.tool === id), t = up && things.get(up.id);
    return { x: L.bays.get(tool.bay).cx, y: (t ? t.y - t.lift : FLOOR) - 8, r: 12 };
  }
  if (tool) {
    const user = tool.user && things.get(tool.user);
    if (user) return { x: user.x + 12, y: user.y - HEAD_ABOVE_FEET + 20, r: 6 };
    const up = plan.vehicles.find((v) => v.lift?.tool === id), t = up && things.get(up.id);
    if (t) return { x: t.x, y: t.y - t.lift + 6, r: 10 };
  }
  return null;
}
Links.install(scene);
// (the first frame moves nothing: the time since the page was loaded is not a frame's time, and counted as one, up to a tenth of a second, it moved a
// thing a third of the way at once, a car back from another page jumping off where it was left instead of driving from there)
let last = null;
function frame(now) {
  const dt = last === null ? 0 : Math.min(0.1, (now - last) / 1000); last = now;
  for (const c of svg.querySelectorAll('.cloud')) {
    const x = ((Number(c.dataset.x) + (now / 1000) * Number(c.dataset.speed)) % (L ? L.W + 160 : 1200)) - 80;
    c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
  }
  for (const [id, t] of things) {
    if (drag?.t !== t) {
      const k = Math.min(1, dt * 3.2), ox = t.x;
      if (t.wheels) { t.x += (t.tx - t.x) * k; t.y += (t.ty - t.y) * k; }
      else {
        // a person walks at a walking pace (about 220 px a second, brisk, slowing in the last few steps), so a walk across the lot is seen as one
        const dx = t.tx - t.x, dy = t.ty - t.y, d = Math.hypot(dx, dy);
        if (d > 0) { const step = Math.min(d, Math.max(WALK * dt * Math.min(1, d / 40), 28 * dt)); t.x += (dx / d) * step; t.y += (dy / d) * step; }
      }
      if (Math.abs(t.tx - t.x) < 0.3) t.x = t.tx;
      if (Math.abs(t.ty - t.y) < 0.3) t.y = t.ty;
      if (t.wheels) for (const w of t.wheels) { w.turn = (w.turn ?? 0) + ((t.x - ox) / w.r) * (180 / Math.PI); w.spokes.setAttribute('transform', `rotate(${w.turn.toFixed(1)})`); }
    }
    if (t.wheels) {
      // A lift rises slowly (about three seconds), once the vehicle is home in its bay.
      const want = t.lifted && Math.abs(t.tx - t.x) < 2 && drag?.t !== t ? LIFT_UP : 0;
      t.lift += Math.sign(want - t.lift) * Math.min(Math.abs(want - t.lift), dt * 26);
      t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y - t.lift).toFixed(1)})`);
      const arms = svg.querySelector(`.lift[data-lift-of="${CSS.escape(id)}"] .lift-arms`);
      if (arms) arms.setAttribute('transform', `translate(0 ${(-t.lift).toFixed(1)})`);
    } else {
      const walking = Math.hypot(t.tx - t.x, t.ty - t.y) > 1;
      const bob = walking ? Math.abs(Math.sin(now / 120)) * -2 : Math.sin(now / 700 + id.length) * 0.6;
      t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y - HEAD_ABOVE_FEET + bob).toFixed(1)})`);
      const swing = walking ? Math.sin(now / 120) * 24 : 0;
      t.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing.toFixed(1)})`);
      t.parts.legR.setAttribute('transform', `translate(4 33) rotate(${(-swing).toFixed(1)})`);
      let arm = walking ? -swing : 0;
      if (t.role === 'mechanic' && t.working && !walking) arm = t.under ? -158 + Math.sin(now / 260) * 8 : -70 + Math.sin(now / 170) * 26;     // working: turning the wrench, or the light held up under the lift
      t.parts.armR.setAttribute('transform', `translate(9 17) rotate(${arm.toFixed(1)})`);
      if (t.role === 'customer') t.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${(walking ? swing : 38 + Math.sin(now / 900) * 6).toFixed(1)})`);
    }
  }
  paintJobs();
  paintWallClock();
  Links.paint();
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------------------------------------------ the job on the world's clock
// The world's seconds past a vehicle's promise (its derived pastPromise: below zero, still to come), moved on between two looks at the clock's speed while it
// runs and standing still while it is stopped. A ring over the vehicle counts down to the promise (the arc is the share of the quote still to come) and then,
// red, counts how late it is. A vehicle the world says is ready to go has none: it comes down off the lift. When the promise is reached the page looks again
// (a reading, never a write): the world then says the vehicle is overdue, and who is stressed.
const rings = new Map();
let lookingAtTheEnd = 0;
// A job is counted in minutes (owner, 2026-12-22: "seconds was right for the fair, but it is the wrong order of magnitude for an auto repair job"): the world's
// seconds, rounded up to whole minutes, so a car a second late is one minute late.
const minutesOf = (seconds) => Math.max(0, Math.ceil(Math.abs(seconds) / 60));
// How late it is is whole minutes gone by, as the world's own minutesPastPromise and the lists say it (rounded up it said 32 where the list said 30 and the clock 30:49); the first
// minute after the promise is one minute late.
const minutesLate = (seconds) => Math.max(1, Math.floor(seconds / 60));
const pastNow = (v) => (v.job.pastPromise == null ? null : v.job.pastPromise + passed(view?.clock, lookedAt));
// The wall clock: the world's now, moved on at the clock's speed since it was read (a world with no clock has none to tell).
// (a time as a person reads it: the app's one way of writing one, a 12-hour clock, ../time-words.js)
const clockTime = (iso) => clockTimeOf(iso, { seconds: false });
function paintWallClock() {
  if (!clockEls || !view?.clock) return;
  const now = worldNowOf(view.clock, lookedAt);
  if (now) paintClockFace(clockEls, now, clockTime(now));
}
function paintJobs() {
  if (!plan) return;
  const want = new Set();
  for (const v of plan.vehicles) {
    const t = things.get(v.id), past = pastNow(v);
    if (!t || past === null || v.job.readyToGo) continue;
    want.add(v.id);
    let ring = rings.get(v.id);
    if (!ring) { ring = countdownRing(layers.timers, { cls: 'countdown job', data: { job: v.id } }); rings.set(v.id, ring); }
    const quote = (v.job.quoted ?? 0) * 60, late = past > 0;
    ring.paint({ x: t.x + 70, y: t.y - t.lift - 124, r: 26, frac: late ? 1 : quote ? -past / quote : 0, late, textInside: true,
      text: late ? `+${minutesLate(past)} min` : `${minutesOf(past)} min`,
      title: words('garage-job-title', { vehicle: v.label, quoted: v.job.quoted ?? '?', dropped: hhmm(v.job.droppedOff), promised: hhmm(v.job.promisedBy),
        state: words(late ? 'garage-job-late' : 'garage-job-left', { time: `${late ? minutesLate(past) : minutesOf(past)} min` }) }) });
    ring.g.dataset.past = String(Math.round(past));
    // (under the ring, in its group, so it goes where the ring goes and with it: what the world expects the job's ready time to be, when it says)
    let note = ring.g.querySelector(':scope > .job-ready');
    if (v.job.expectedReady && Number.isFinite(instantMs(v.job.expectedReady))) {
      if (!note) note = mk('text', { class: 'job-ready', 'data-job-ready': v.id, y: 26 + 20 }, ring.g);
      note.textContent = words('garage-job-ready', { time: hhmm(v.job.expectedReady) });
    } else note?.remove();
    if (past > 0 && !v.job.late && performance.now() - lookingAtTheEnd > 1000) { lookingAtTheEnd = performance.now(); guard(); }
  }
  for (const [id, ring] of rings) if (!want.has(id)) { ring.remove(); rings.delete(id); }
}
// A time of the world's as its clock reads it (the clock on the band shows the world's time in UTC, so this does too).
const hhmm = (iso) => (iso && Number.isFinite(instantMs(iso)) ? clockTimeOf(iso, { seconds: false }) : '?');

// For the tests: the plan, where each thing is drawn now, how high a vehicle is lifted, and what is drawn on hover.
window.garage = {
  plan: () => plan,
  clock: () => (view?.clock ? worldNowOf(view.clock, lookedAt) : null),
  at: (id) => { const t = things.get(id); return t ? { x: t.x, y: t.y, tx: t.tx, ty: t.ty, lift: t.lift ?? 0 } : null; },
  bayAt: (id) => { const b = L?.bays.get(id); return b ? { x: b.x, w: b.w, cx: b.cx } : null; },
  point, pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  // light exactly the chosen facts, [[subject, property, object], ...], and nothing else, until lightLinks([]) lets them go (street/widgets/links.js)
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  // the three counts' lists (street/scene/factsbar.js): open('stated' | 'follows' | 'defined') opens one, pin(key) keeps a line lit (a fact's key is 'subject|property|object'), facts() is what they hold
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  park: (id, bay) => park(id, bay), put: (id, where) => putMechanic(id, where),
  job: (id) => { const v = plan?.vehicles.find((x) => x.id === id); return v ? { ...v.job, pastNow: pastNow(v), ring: !!rings.get(id) } : null; },
};
guard().then(() => requestAnimationFrame(frame));
