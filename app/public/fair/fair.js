// The Fair (see index.html): a fairground drawn from the world's own answer (GET /api/world). What it draws is plan.js's, from the terms the catalog binds
// to its widgets (GET /api/visualizers/Fair); this file draws the plan and keeps it moving: the wheel turns with its riders in the gondolas, the coaster's
// cars run the loop with theirs, the carousel spins, the lines shuffle, the onlookers wave, and the people who are together stroll the green. Nothing is
// stored here and nothing about the facts is decided here. A change to the world (any page, the graph beside a stop) is picked up within a couple of seconds.
//
// A go on a ride is a turn of the world's (notes/the-fair-turns-and-its-board.md): a drag onto a ride or its line states it (whose, which ride, joined at
// the world's now, whose turn it stood behind when there is a line) and the world works out the rest against its own clock: the line, the height check
// at the ride's board, the ride, the way out, or turned away (too short, too tall), with the seconds left in each stage. The page draws each rider where
// their turn's stage puts them, a ring over them with that stage's seconds left (drawn smoothly between two looks at the clock's speed: drawing only),
// the board's lamp amber while somebody is measured and green or red with the world's answer, and "Rode the Comet" when the world concludes they have
// ridden it. As the clock moves the page writes nothing: who is riding, watching and has ridden is the world's, by a Property chain through the turn's
// stage. Stop the world's clock and every ride stands still, speed it up and they run faster, wind it back and a rider is on again.
//
// Shared with the Street, never copied: the drawing helpers (../street/scene/svg.js), a person's body (../street/scene/person.js), one individual's card
// (../street/scene/card.js) and its edit pencil (../street/scene/pencil.js), the links drawn on hover (the LinksOnHover widget, ../street/widgets/links.js) and the list of what is not drawn (the Unknowns
// widget's unknownsInto, ../street/widgets/unknowns.js).
import { mk, esc, clear } from '../street/scene/svg.js';
import { bodyOf } from '../street/scene/person.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { factsBar, lightFacts, loadTools } from '../street/scene/factsbar.js';
import { notesInto } from '../street/widgets/notes.js';
import { pencil } from '../street/scene/pencil.js';
import Links from '../street/widgets/links.js';
import { picking } from '../street/scene/pick.js';
import { fitRoom } from '../street/scene/room.js';
import { unknownsInto, dragOutOfList } from '../street/widgets/unknowns.js';
import { worldNowOf, steadyReadAt } from '../street/scene/clock.js';
import { countdownRing, passed } from '../street/scene/countdown.js';
import { fairPlan, SEATS } from './plan.js';
import { makeBoard } from './board.js';
import { explainMarks, whyIcon } from '../street/scene/dropfact.js';
import { clockTime, momentWords, instantMs } from '../time-words.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the Fair draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn. A catalog that does not
// answer is an error, never a fair with words of its own.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/Fair'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/Fair answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
const H = 600, FLOOR = 432, PLATE_TOP = FLOOR + 22 - 13, QUEUE_Y = 510, TURNED_Y = 540, FENCE_Y = 488, GREEN_TOP = 548, GREEN_BOTTOM = 586, ARCH_W = 180, GAP = 22;
// Riders of one ride sit a ring's width and a bit apart (their countdown rings, RING_R of a rider's size, never overlap: owner's film, 2026-12-22).
const SEAT_GAP = 40, RING_PAD = 5;
const FULL_W = 1500, MIN_W = 700;
const SLOT_W = { wheel: 300, coaster: 470, carousel: 290, ride: 220, hotdog: 200, candy: 180, vendor: 180 };
const PERSON = 1.3, CM = (62 * PERSON) / 165;     // a person of 165 cm is drawn at size PERSON, the top of their head 62 * PERSON over their feet; the height boards use the same measure
const WHEEL_R = 132, HUB_UP = 196;
const COUNTER_Y = FLOOR + 40, HAND_MS = 1100;      // where a buyer's feet stand at a counter, and how long the vendor takes to hand it over (outside time)
const PAINT = ['#e84a3b', '#2f7fd6', '#f0b429', '#3aa776', '#7a5bd6', '#e07b39', '#2fb5b0', '#e86aa6'];
const sizeOf = (p) => (p?.height ? Math.max(0.72, Math.min(1.14, p.height / 165)) : 1) * PERSON;
const headAbove = (s) => 45 * s + 2;               // from a person's feet to the middle of their head

const svg = $('fair');
const layers = {};
for (const name of ['back', 'lights', 'rides', 'ride-mid', 'people', 'ride-front', 'front', 'timers', 'links', 'link-words', 'hint']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
mk('circle', { r: 16 }, mk('clipPath', { id: 'face' }, defs));
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const sky = mk('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#6ec0ff' }, sky); mk('stop', { offset: '0.75', 'stop-color': '#cfeaff' }, sky); mk('stop', { offset: '1', 'stop-color': '#ffe9c4' }, sky);
  const stripes = (id, a, b, w = 14) => { const p = mk('pattern', { id, width: w * 2, height: 10, patternUnits: 'userSpaceOnUse' }, defs); mk('rect', { width: w * 2, height: 10, fill: a }, p); mk('rect', { width: w, height: 10, fill: b }, p); };
  stripes('stripe-red', '#ffffff', '#e23b4b'); stripes('stripe-pink', '#ffffff', '#f27fb8', 12); stripes('stripe-blue', '#fff3c4', '#3b7fd9');
  const post = mk('pattern', { id: 'stripe-post', width: 12, height: 24, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(30)' }, defs);
  mk('rect', { width: 12, height: 24, fill: '#fff' }, post); mk('rect', { width: 12, height: 12, fill: '#e23b4b' }, post);
  const sand = mk('pattern', { id: 'sand', width: 40, height: 20, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 40, height: 20, fill: '#e9d29f' }, sand);
  for (const [x, y] of [[6, 5], [24, 12], [34, 3], [14, 16]]) mk('circle', { cx: x, cy: y, r: 1.2, fill: '#cdb47c' }, sand);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, L = null, seen = '', lookedAt = 0;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? view.definitions?.find((d) => d.ClassDefinitionId === id)?.Label ?? id;
const paintOf = (id) => PAINT[[...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0) % PAINT.length];

// Where everything stands: the gate on the left, then the rides, then the stands, then room on the green.
function layout() {
  let x = 20 + ARCH_W + GAP;
  const slot = (thing, kind) => { const w = SLOT_W[kind]; const s = { id: thing.id, kind, x, w, cx: x + w / 2 }; x += w + GAP; return s; };
  const rides = plan.rides.map((r) => slot(r, r.kind));
  const vendors = plan.vendors.map((v) => slot(v, v.kind));
  // (a fair of one or two rides and stands is drawn as wide as they need and no wider; owner, 2026-12-29: "make the visualizer get narrower if there are only 1 or 2
  // features. Right now it is always the same length". Three or more keep the whole width.)
  // (and as far as the last ride's own signs reach: nothing of a sign is cut off)
  const far = Math.max(x + 110, ...plan.rides.map((r, k) => signsOf(r, rides[k]).right + 12));
  const W = Math.max(rides.length + vendors.length >= 3 ? FULL_W : MIN_W, far);
  L = { W, rides: new Map(rides.map((s) => [s.id, s])), vendors: new Map(vendors.map((s) => [s.id, s])) };
  // Where each person is meant to stand when they are not in a ride: in a line, at a fence, or with their group on the green.
  const stand = new Map();
  for (const r of plan.rides) {
    const s = L.rides.get(r.id);
    // (the line starts beyond whoever the ride turned away, who stand beside it under their signs: nobody stands on another)
    const lines = turnedLines(r, s), kept = lines.length ? lines[lines.length - 1].xs.at(-1) - s.x + 45 : 0;
    r.queue.forEach((id, k) => stand.set(id, { x: s.x + Math.max(84, kept) + k * 34, y: QUEUE_Y }));
    // (whoever the world says is at the height check stands at the board, being measured)
    r.check.forEach((id, k) => stand.set(id, { x: s.x + 50 + k * 30, y: QUEUE_Y, checking: true }));
    r.watchers.forEach((id, k) => stand.set(id, { x: s.x + s.w - 36 - k * 40, y: FENCE_Y, watching: true }));
    for (const line of lines) line.who.forEach((id, k) => stand.set(id, { x: line.xs[k], y: TURNED_Y, turned: true }));
  }
  for (const v of plan.vendors) { const s = L.vendors.get(v.id); v.queue.forEach((id, k) => stand.set(id, { x: s.cx - 20 + k * 34, y: QUEUE_Y })); }
  L.stand = stand;
}

// ------------------------------------------------------------------------------------------------ the static scene
// (how large it is drawn is the page's room: street/scene/room.js. A fair of one or two rides is a narrower drawing, and is drawn as large as the page has room for; until
// 2027-01-01 it was given its part of a full fair's width, and stood 565 px wide in a pane of 1,190)
function drawStatic() {
  for (const n of ['back', 'lights', 'rides', 'ride-mid', 'ride-front', 'front']) clear(layers[n]);
  vendorArms.clear();
  rides.clear();
  svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
  const back = layers.back;
  mk('rect', { x: 0, y: 0, width: L.W, height: FLOOR, fill: 'url(#sky)' }, back);
  mk('circle', { cx: L.W - 120, cy: 78, r: 30, fill: '#ffe27a' }, back);
  mk('circle', { cx: L.W - 120, cy: 78, r: 42, fill: '#ffe27a', opacity: 0.25 }, back);
  for (let i = 0; i < 4; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(5 + i * 3), 'data-x': String(((i * 0.29 + 0.07) % 1) * L.W), 'data-y': String(40 + (i % 3) * 30) }, back);
    for (const [dx, dy, r] of [[0, 0, 18], [20, -8, 22], [42, 0, 17], [20, 6, 18]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.92 }, c);
  }
  // Hills, far tents and trees behind the fair.
  const hills = (colour, base, height, step, phase) => {
    const pts = [`0,${FLOOR}`];
    for (let x = -step; x <= L.W + step; x += step / 2) pts.push(`${x},${base - height * (0.5 + 0.5 * Math.sin(x / step * 2.1 + phase))}`);
    pts.push(`${L.W},${FLOOR}`);
    mk('polygon', { points: pts.join(' '), fill: colour }, back);
  };
  hills('#b6ddb0', 360, 70, 300, 0.8); hills('#93ca8a', 400, 40, 200, 2.2);
  for (let x = 60; x < L.W; x += 230) {
    const t = mk('g', { transform: `translate(${x + (x % 7) * 9} ${FLOOR - 2})`, opacity: 0.55 }, back);
    mk('path', { d: 'M-26 0L0 -40L26 0Z', fill: x % 2 ? '#f6b4c0' : '#fbe3a1' }, t); mk('line', { x1: 0, x2: 0, y1: -40, y2: -52, stroke: '#7a5a3a', 'stroke-width': 1.5 }, t);
    mk('path', { d: 'M0 -52l10 4l-10 4z', fill: '#e23b4b' }, t);
  }
  for (let x = 140; x < L.W; x += 190) {
    const t = mk('g', { transform: `translate(${x + (x % 5) * 13} ${FLOOR - 4})` }, back);
    mk('rect', { x: -3, y: -22, width: 6, height: 22, fill: '#6b4a2b' }, t);
    mk('circle', { cx: 0, cy: -34, r: 16, fill: '#4f9a58' }, t); mk('circle', { cx: 8, cy: -42, r: 11, fill: '#5fae66' }, t);
  }
  // The ground: grass at the back, the sandy midway, the green at the front with a few flowers.
  mk('rect', { x: 0, y: FLOOR, width: L.W, height: H - FLOOR, fill: '#7cc26b' }, back);
  mk('rect', { x: 0, y: FLOOR + 30, width: L.W, height: 92, fill: 'url(#sand)' }, back);
  mk('rect', { x: 0, y: FLOOR + 30, width: L.W, height: 4, fill: '#cdb47c' }, back);
  mk('rect', { x: 0, y: FLOOR + 118, width: L.W, height: 4, fill: '#cdb47c' }, back);
  for (let x = 18; x < L.W; x += 37) {
    const y = GREEN_TOP + 8 + ((x * 7) % 46), c = ['#ffffff', '#ffd84a', '#f27fb8'][x % 3];
    mk('circle', { cx: x, cy: y, r: 2.2, fill: c }, back); mk('circle', { cx: x, cy: y, r: 0.9, fill: '#e0a81c' }, back);
  }
  const green = mk('g', { class: 'green', 'data-green': '1' }, back);
  mk('rect', { class: 'drop-zone', x: 0, y: FLOOR + 30, width: L.W, height: H - FLOOR - 30 }, green);
  drawLights(); drawArch(); drawBalloons();
  for (const r of plan.rides) drawRide(r, L.rides.get(r.id));
  for (const v of plan.vendors) drawVendor(v, L.vendors.get(v.id));
  if (plan.none) {
    const sign = mk('g', { class: 'no-fair', transform: `translate(${L.W / 2} ${FLOOR - 70})` }, layers.rides);
    mk('rect', { x: -4, y: 20, width: 8, height: 70, fill: '#6b4a2b' }, sign);
    mk('rect', { x: -150, y: -30, width: 300, height: 56, rx: 10, fill: '#fffdf5', stroke: '#6b3a1a', 'stroke-width': 3 }, sign);
    const t = mk('text', { y: 5 }, sign); t.textContent = words('fair-no-rides');
  }
}

// Strings of coloured bulbs, sagging from pole to pole along the back of the fair.
function drawLights() {
  const g = layers.lights, step = 300, top = 34;
  const poles = [];
  for (let x = 10; x <= L.W; x += step) poles.push(x);
  for (const x of poles) { mk('rect', { x: x - 3, y: top, width: 6, height: FLOOR - top, fill: '#7a5a3a' }, g); mk('circle', { cx: x, cy: top, r: 5, fill: '#e0a81c' }, g); }
  const colours = ['#ff5a5f', '#ffd23f', '#3ec1d3', '#7bd389', '#f27fb8'];
  let n = 0;
  for (let i = 0; i + 1 < poles.length; i++) {
    const a = poles[i], b = poles[i + 1], sag = 46;
    mk('path', { d: `M${a} ${top}Q${(a + b) / 2} ${top + sag * 2} ${b} ${top}`, fill: 'none', stroke: '#3b3f46', 'stroke-width': 1.2 }, g);
    for (let k = 1; k < 12; k++) {
      const u = k / 12, x = a + (b - a) * u, y = top + 2 * (1 - u) * u * sag * 2;
      mk('circle', { class: `bulb b${n % 4}`, cx: x, cy: y + 4, r: 4.2, fill: colours[n % colours.length], stroke: '#3b3f46', 'stroke-width': 0.8 }, g);
      n++;
    }
  }
}

// A bunch of balloons tied to a post at the far end of the green, bobbing on their strings.
function drawBalloons() {
  const x = L.W - 60, y = FLOOR + 40, g = mk('g', { class: 'balloons' }, layers.front);
  mk('rect', { x: x - 2.5, y: y - 30, width: 5, height: 34, fill: '#7a5a3a' }, g);
  [[-30, -150, '#e23b4b'], [0, -172, '#3b7fd9'], [28, -146, '#f0b429'], [-12, -122, '#3aa776'], [16, -118, '#e86aa6']].forEach(([dx, dy, c], i) => {
    const b = mk('g', { class: `balloon b${i % 4}` }, g);
    mk('path', { d: `M${x} ${y - 30}Q${x + dx * 0.4} ${y - 60} ${x + dx} ${y + dy + 26}`, fill: 'none', stroke: '#5b6b7d', 'stroke-width': 1 }, b);
    mk('ellipse', { cx: x + dx, cy: y + dy, rx: 17, ry: 21, fill: c, stroke: '#1c2a3a', 'stroke-width': 1.2 }, b);
    mk('ellipse', { cx: x + dx - 6, cy: y + dy - 8, rx: 4, ry: 6, fill: '#fff', opacity: 0.5 }, b);
    mk('path', { d: `M${x + dx - 4} ${y + dy + 24}l4 -4l4 4z`, fill: c }, b);
  });
}

// The gate: two striped posts and an arched sign with the world's name, bulbs round it.
function drawArch() {
  const g = mk('g', { class: 'arch' }, layers.front), x0 = 26, x1 = 20 + ARCH_W, cx = (x0 + x1) / 2;
  for (const x of [x0, x1 - 18]) { mk('rect', { x, y: FLOOR - 190, width: 18, height: 220, fill: 'url(#stripe-post)', stroke: '#9b1f3a', 'stroke-width': 1.5 }, g); mk('circle', { cx: x + 9, cy: FLOOR - 196, r: 9, fill: '#ffd23f', stroke: '#9b1f3a', 'stroke-width': 1.5 }, g); }
  mk('path', { d: `M${x0 - 6} ${FLOOR - 150}Q${cx} ${FLOOR - 250} ${x1 + 6} ${FLOOR - 150}L${x1 + 6} ${FLOOR - 112}Q${cx} ${FLOOR - 212} ${x0 - 6} ${FLOOR - 112}Z`, fill: '#3b7fd9', stroke: '#1c2a5a', 'stroke-width': 2.5 }, g);
  // (the name on the gate is the fair's own, the fairground the world holds, which is the first thing a fair needs: owner, 2026-12-29, of a gate that said the world's
  // name, "Bobby's Fair", over a fair with nothing in it. A world with no fairground has a gate with no name.)
  const label = String(plan?.gate ?? '').toUpperCase();
  defs.querySelector('#arch-curve')?.remove();
  mk('path', { id: 'arch-curve', d: `M${x0 + 4} ${FLOOR - 128}Q${cx} ${FLOOR - 224} ${x1 - 4} ${FLOOR - 128}`, fill: 'none' }, defs);
  const t = mk('text', { class: 'arch-words', style: `font-size:${Math.max(12, Math.min(24, 300 / Math.max(1, label.length))).toFixed(1)}px` }, g);
  const tp = mk('textPath', { href: '#arch-curve', startOffset: '50%' }, t); tp.textContent = label;
  for (let k = 0; k <= 10; k++) { const u = k / 10, x = (1 - u) ** 2 * (x0 - 6) + 2 * (1 - u) * u * cx + u ** 2 * (x1 + 6), y = (1 - u) ** 2 * (FLOOR - 150) + 2 * (1 - u) * u * (FLOOR - 250) + u ** 2 * (FLOOR - 150); mk('circle', { class: `chase ${k % 2 ? 'odd' : ''}`, cx: x, cy: y, r: 3.4 }, g); }
  for (let k = 0; k < 6; k++) mk('path', { class: 'flag', d: `M${x0 + 10 + k * 26} ${FLOOR - 104}l12 0l-6 14z`, fill: PAINT[k % PAINT.length] }, g);
}

function plate(parent, x, y, text, cls = 'plate-sign') {
  const g = mk('g', { class: cls, transform: `translate(${x} ${y})` }, parent);
  const w = Math.max(56, String(text).length * 7.6 + 20);
  mk('rect', { x: -w / 2, y: -13, width: w, height: 26, rx: 7 }, g);
  const t = mk('text', { y: 4.5 }, g); t.textContent = text;
  return g;
}

// ------------------------------------------------------------------------------------------------ the rides
const rides = new Map();      // id -> what moves in it: { kind, slot, rot, gondolas, path, cars, horses, ... }

function drawRide(r, s) {
  const g = mk('g', { class: `thing ride ${r.kind}`, 'data-thing': r.id, 'data-ride': r.id, 'data-kind': r.kind }, layers.rides);
  mk('rect', { class: 'drop-zone', x: s.x, y: 40, width: s.w, height: FLOOR - 40 + 24 }, g);
  const state = { kind: r.kind, slot: s, g, seats: [] };
  rides.set(r.id, state);
  if (r.kind === 'wheel') drawWheel(state, r);
  else if (r.kind === 'coaster') drawCoaster(state, r);
  else if (r.kind === 'carousel') drawCarousel(state, r);
  else drawTent(state, r);
  // The fence in front, its gate on the left, the ride's name, and the height board when the world says how tall a rider must be.
  const fence = mk('g', { class: 'fence' }, g);
  mk('rect', { x: s.x + 46, y: FLOOR + 14, width: s.w - 52, height: 4, rx: 2, fill: '#fff' }, fence);
  mk('rect', { x: s.x + 46, y: FLOOR + 26, width: s.w - 52, height: 4, rx: 2, fill: '#fff' }, fence);
  for (let x = s.x + 46; x <= s.x + s.w - 6; x += 24) mk('rect', { x: x - 2, y: FLOOR + 8, width: 4, height: 28, rx: 1.5, fill: '#fff', stroke: '#b7c0c8', 'stroke-width': 0.8 }, fence);
  plate(g, s.x + s.w / 2, FLOOR + 22, r.label);
  pencil(g, { x: s.x + s.w - 16, y: FLOOR - 4, label: r.label, open: (el) => Card.show(r.id, el) });
  if (r.minHeight || r.maxHeight || r.boards.length) boardSteps(r, heightBoard(layers.front, s.x + 24, r.minHeight, r.maxHeight, limitless(r)));      // (in front of the ride's cars as they run through its station, like its lamp and its signs: owner, 2026-12-29, "the cars appear to be on the wrong z-index")
  const from = layers.front.childElementCount;              // (what is put in front from here on is a sign of this ride: showView)
  // the lamp and the measuring bar of the height check, beside the board (paintChecks lights them)
  const lamp = mk('g', { class: 'check-lamp', 'data-check': r.id, 'data-state': 'idle' }, layers.front);
  mk('rect', { class: 'check-bar', x: s.x + 34, y: QUEUE_Y - 120, width: 34, height: 4, rx: 2 }, lamp);
  mk('circle', { class: 'lamp', cx: s.x + 24, cy: QUEUE_Y - Math.max(r.minHeight ?? 0, r.maxHeight ?? 0) * CM - 82, r: 9 }, lamp);
  drawExit(r, s);
  for (const { kind, cx: at, w, text, rule, title } of turnedLines(r, s)) {
    const sign = mk('g', { class: `turned-sign ${kind}`, transform: `translate(${at} ${TURNED_Y + 37})` }, layers.front), tall = rule ? 36 : 26;
    mk('rect', { x: -w / 2, y: -tall / 2, width: w, height: tall, rx: 7 }, sign);
    mk('text', { y: rule ? -2 : 4.5 }, sign).textContent = text;
    if (rule) mk('text', { class: 'rule', y: 11.5 }, sign).textContent = rule;
    sign.dataset.turned = kind; sign.dataset.ride = r.id;
    mk('title', {}, sign).textContent = title;
  }
  rideTimer(r, s);
  if (r.busy) {
    const top = busyTop(r);
    const sign = mk('g', { class: 'busy-sign flicker', transform: `translate(${s.cx + (r.kind === 'wheel' ? 0 : 40)} ${top})` }, layers.front);
    mk('rect', { x: -58, y: -24, width: 116, height: 36, rx: 8, fill: '#1c1330', stroke: '#ff3d6e', 'stroke-width': 2 }, sign);
    const t = mk('text', { y: 3 }, sign); t.textContent = words('fair-busy');
    mk('title', {}, sign).textContent = `${r.label}: ${classLabel(plan.terms.busy)}`;
  }
  for (const el of [...layers.front.children].slice(from)) el.dataset.signOf = r.id;
  mk('title', {}, g).textContent = describe(r.id);
}

// The way out of a ride: from the end of its fence down to the green, a path with its sign.
// (owner, 2026-12-28: "the exit signs can be more like 10 pt, and closer to the end of the fence than out in the middle of the park. And so that's where the exit
// ends, and then they walk back to the green": the path is a short step past the end of the fence, and from its end whoever has ridden walks to the green)
const exitPath = (s) => ({ x0: s.x + s.w - 14, y0: FENCE_Y + 8, x1: s.x + s.w - 2, y1: FENCE_Y + 44 });
function drawExit(r, s) {
  const e = exitPath(s), g = mk('g', { class: 'exit-path', 'data-exit': r.id }, layers.back);
  mk('path', { d: `M${e.x0} ${e.y0 + 26}L${e.x1} ${e.y1 + 6}`, class: 'exit-track' }, g);
  const sign = plate(layers.front, e.x0 + 6, FENCE_Y - 18, words('fair-exit'), 'exit-sign');
  sign.dataset.exit = r.id;
  // (the sign's 12 px text is then 10; it stands up on the fence, inside the end of the ride, and not under it where people walk out: owner, 2026-12-28, in a picture)
  sign.setAttribute('transform', `translate(${e.x0 - 46} ${FENCE_Y - 66}) scale(0.85)`);
}
// The height check: a lamp on the board's post, lit while somebody is being measured (amber), and with the world's answer as their check ends
// (green: the turn fits the ride; red: too short or too tall, the classes the world concludes). The bar comes down to the top of their head.
function paintChecks(now) {
  for (const r of plan?.rides ?? []) {
    const s = L?.rides.get(r.id), g = svg.querySelector(`.check-lamp[data-check="${CSS.escape(r.id)}"]`);
    if (!s || !g) continue;
    const id = r.check[0], th = id && things.get(id), turn = th?.p?.turn, c = th ? countdownOf(th.p) : null;
    const u = c ? Math.max(0, Math.min(1, 1 - c.left / c.total)) : 0;
    // (measured over the first half of the check, the world's answer on the lamp for the second: a check of a few seconds shows it long enough to see)
    const verdict = !turn ? 'idle' : u < MEASURED ? 'measuring' : turn.tooShort || turn.tooTall ? 'fail' : 'pass';
    g.dataset.state = verdict;
    const bar = g.querySelector('.check-bar');
    if (th && th.hy !== null) { const top = th.hy - 17 * th.s, start = QUEUE_Y - 200; bar.setAttribute('y', String(start + (top - start) * Math.min(1, u / MEASURED))); bar.style.display = ''; }
    else bar.style.display = 'none';
  }
}

// How long a ride lasts, the ride's own setting (rideSeconds), on a plate on top of its fence over its name: − and + state a new value of it.
function rideTimer(r, s) {
  const g = mk('g', { class: 'ride-timer', 'data-timer': r.id, transform: `translate(${s.cx} ${FLOOR - 7})` }, layers.front);
  const half = r.rideSeconds ? 44 : 58;                          // (the words for no time at all are longer: under the + they read "no time")
  mk('rect', { x: -half, y: -13, width: half * 2, height: 26, rx: 13 }, g);
  const t = mk('text', { class: 'secs', y: 4.5 }, g);
  t.textContent = `⏱ ${r.rideSeconds ? words('fair-ride-seconds', { n: r.rideSeconds }) : words('fair-ride-seconds-none')}`;
  mk('title', {}, g).textContent = r.rideSeconds ? words('fair-ride-seconds-title', { ride: r.label, n: r.rideSeconds }) : words('fair-ride-seconds-none-title', { ride: r.label, n: FIRST_SECONDS });
  for (const [dx, sign, key] of [[11 - half, '−', 'less'], [half - 11, '+', 'more']]) {
    const b = mk('g', { class: `step ${key}`, 'data-seconds': key, transform: `translate(${dx} 0)` }, g);
    mk('circle', { r: 9 }, b); const x = mk('text', { y: 4.5 }, b); x.textContent = sign;
    mk('title', {}, b).textContent = words(`fair-ride-seconds-${key}`);
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const now = r.rideSeconds, next = key === 'more' ? (now ? now + (now < 5 ? 1 : 5) : FIRST_SECONDS) : now ? Math.max(1, now - (now <= 5 ? 1 : 5)) : null;
      if (!next) say(words('fair-ride-seconds-none-title', { ride: r.label, n: FIRST_SECONDS }));
      else if (next !== now) setSeconds(r.id, next).catch((err) => { console.error(err); say(err.message); });
    });
  }
}
const FIRST_SECONDS = 10;
async function setSeconds(ride, n) { await takeIn([plan.terms.rideSeconds]); await edit([{ op: 'state', subject: ride, property: plan.terms.rideSeconds, value: n }]); }

// The terms of the Fair a change is about to state, in the world first: one it lacks or keeps out is taken in with what it needs (a change of its own). A fact
// stated of a kind the world keeps out is stated and shown nowhere: three presses of the board's + stood as three boards in force at once, none of them ended.
const isIn = (id) => view.properties.some((p) => p.PropertyId === id && p.IsOutOfOntology !== true);
async function takeIn(ids) { const lacking = ids.filter((id) => !isIn(id)); if (lacking.length) await edit([{ op: 'bring', terms: lacking }]); }

// A ride with height boards and no limit the world gives: what its sign says instead of a number, and why (on hover). Either no board of it is in force now, or the
// world does not work the limit out. Null when there is a limit.
function limitless(r) {
  if (r.minHeight != null || r.maxHeight) return null;
  if (!isIn(plan.terms.minHeight)) return { sign: words('fair-board-unread'), why: words('fair-board-unread-title', { ride: r.label }) };
  const now = view.clock?.now, at = (v) => momentWords(v, now);
  const said = (b) => [b.min != null ? words('fair-board-at-least', { cm: words('fair-cm', { n: b.min }) }) : '', b.max != null ? words('fair-board-at-most', { cm: words('fair-cm', { n: b.max }) }) : '',
    !b.from ? words('fair-board-no-from') : b.until ? words('fair-board-board-span', { from: at(b.from), until: at(b.until) }) : words('fair-board-board-since', { from: at(b.from) })].filter(Boolean).join(' ');
  return { sign: words('fair-board-none-now'), why: words('fair-board-none-now-title', { ride: r.label, boards: r.boards.map((b) => `${b.label}: ${said(b)}`).join('; ') }) };
}

// "You must be this tall": a board at the gate with a hand at the height the world says, on the same measure the people are drawn on; a mark higher
// up, where the world gives a most height too.
function heightBoard(parent, x, cm, most, none) {
  const g = mk('g', { class: 'height-board', transform: `translate(${x} ${QUEUE_Y})` }, parent);
  g.dataset.cm = String(cm ?? '');
  if (none) g.dataset.limit = 'none';
  const hand = cm != null ? -cm * CM : null, cap = most ? -most * CM : null, top = Math.min(hand ?? 0, cap ?? 0);     // the board's sign is over the highest mark
  mk('rect', { x: -3.5, y: top - 70, width: 7, height: -top + 70, fill: '#a0703f', stroke: '#6b4a2b', 'stroke-width': 1 }, g);
  for (let c = 20; c < (cm ?? most); c += 20) mk('line', { x1: -3.5, x2: 1, y1: -c * CM, y2: -c * CM, stroke: '#3e2a17', 'stroke-width': 1 }, g);
  mk('rect', { x: -32, y: top - 68, width: 64, height: 56, rx: 9, fill: '#ffd23f', stroke: '#1c2a3a', 'stroke-width': 1.8 }, g);
  const lines = String(none ? none.sign : words('fair-tall')).split(' ');
  const half = Math.ceil(lines.length / 2);
  [lines.slice(0, half).join(' '), lines.slice(half).join(' ')].forEach((l, i) => { const t = mk('text', { y: top - 52 + i * 11 }, g); t.textContent = l; });
  if (!none) mk('text', { class: 'cm', y: top - 19 }, g).textContent = cm != null ? words('fair-cm', { n: cm }) : words('fair-max', { n: most });
  if (hand !== null) {
    // the hand at the least height, pointing at whoever stands in the line
    mk('path', { d: `M3 ${hand - 3}h16a3 3 0 0 1 0 6h-16z`, fill: '#e23b4b', stroke: '#1c2a3a', 'stroke-width': 1.2 }, g);
    mk('circle', { cx: 21, cy: hand, r: 4, fill: '#f6d3b3', stroke: '#1c2a3a', 'stroke-width': 1.2 }, g);
    mk('line', { x1: 24, x2: 33, y1: hand, y2: hand, stroke: '#1c2a3a', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, g);
  }
  if (cap !== null) {
    // a bar across the post at the most height, with its number
    mk('line', { x1: -10, x2: 14, y1: cap, y2: cap, stroke: '#b3261e', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    const m = mk('text', { class: 'max', x: 17, y: cap + 3.5 }, g); m.textContent = words('fair-max', { n: most });
  }
  return { g, top, none };
}

// The height board's − and +: the ride's minimum changed from the world's now, said as what it is (owner, 2026-12-22, option A: "the board's changes are
// facts with a time"). A new board goes up, in force from now, with the new minimum and the maximum in force now; and the board in force
// is in force until now, and no other: one not yet in force, where the world's clock was set back or a board says a later day, keeps what it says, and the new one is in
// force until it begins. So no board ends before it begins. One change. A turn already checked keeps the board it was checked against (the world works out which, at its check), so
// lowering the Comet's minimum never puts Max, turned away at 15:00, on the ride he never rode. notes/the-fair-turns-and-its-board.md.
const BOARD_STEP = 10;
function boardSteps(r, { g, top, none }) {
  g.dataset.board = r.id; g.dataset.signOf = r.id;
  mk('title', {}, g).textContent = none ? none.why : words('fair-board-post-title', { ride: r.label });
  for (const [dx, sign, key] of [[-44, '−', 'lower'], [44, '+', 'raise']]) {
    const b = mk('g', { class: `step ${key}`, 'data-board-step': key, transform: `translate(${dx} ${top - 40})` }, g);
    mk('circle', { r: 10 }, b); const x = mk('text', { y: 4.5 }, b); x.textContent = sign;
    mk('title', {}, b).textContent = words(`fair-board-${key}`, { n: BOARD_STEP });
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      stepping = stepping.then(() => stepBoard(r.id, key)).catch((err) => { console.error(err); say(err.message); });
    });
  }
}
// One press after another: the second reads the world the first one made.
let stepping = Promise.resolve();
// From the minimum in force; with no limit in force, from the newest board's own (never from 0: a press made a board of 10 cm in place of one of 110). With neither
// there is nothing to step from, and a minimum is never below 0: then it says so and states nothing.
async function stepBoard(id, key) {
  const T = plan.terms;
  await takeIn([T.minHeight, T.maxHeight, T.hasBoard, T.boardMin, T.boardMax, T.boardFrom, T.boardUntil]);
  const r = plan.rides.find((x) => x.id === id);
  if (!r) return;
  const from = r.minHeight ?? (r.maxHeight ? null : r.boards.filter((b) => b.min != null && b.min >= 0).pop()?.min ?? null);
  if (from === null) return say(words('fair-board-nothing-to-step', { ride: r.label }));
  const least = Math.max(0, from + (key === 'raise' ? BOARD_STEP : -BOARD_STEP));
  if (least === from) return say(words('fair-board-lowest', { ride: r.label }));
  await newBoard(r, least);
}
async function newBoard(r, least) {
  const T = plan.terms, now = worldNow();
  if (!now) throw new Error(words('fair-board-post-title', { ride: r.label }));
  const base = words('fair-board-label', { ride: r.label, time: clockTime(now) });
  let label = base;
  for (let n = 2; view.individuals.some((i) => i.label === label); n += 1) label = `${base} (${n})`;
  const t = instantMs(now), begun = r.boards.filter((b) => instantMs(b.from) <= t), inForce = begun.filter((b) => !b.until || instantMs(b.until) > t);
  const next = r.boards.filter((b) => instantMs(b.from) > t)[0];                           // (r.boards is in the order they begin)
  await edit([
    { op: 'join', label },
    { op: 'state', subjectNamed: label, property: 'isA', object: T.board },
    { op: 'state', subject: r.id, property: T.hasBoard, objectNamed: label },
    { op: 'state', subjectNamed: label, property: T.boardFrom, value: now },
    { op: 'state', subjectNamed: label, property: T.boardMin, value: least },
    ...(r.maxHeight ? [{ op: 'state', subjectNamed: label, property: T.boardMax, value: r.maxHeight }] : []),
    ...(next ? [{ op: 'state', subjectNamed: label, property: T.boardUntil, value: next.from }] : []),
    ...inForce.map((b) => ({ op: 'state', subject: b.id, property: T.boardUntil, value: now })),
  ]);
}

// A ride that ends brings its riders home first (owner, 2026-12-23: "when a ride is over the cart or carriage goes to the exit sign before they get off
// ... it's just coming back home to the exit. Right now they basically get thrown off the ride, often right at the top"). Drawing only: the world's times
// do not change. While a rider whose turn is on the way out still sits in the ride, the ride keeps moving (quicker if it must, home within HOME_SECONDS of
// the world's) until that rider's seat is home (the wheel's bottom, the coaster's run by the exit, the carousel's front by the exit), rests there while
// they step off (STEP_OFF_MS), and goes on. `left(seat)` is how far a seat is from home, in the ride's own measure, the way it moves.
const HOME_SECONDS = 2, STEP_OFF_MS = 450, HOLD_SECONDS = 5;
// (the height check: the bar comes down over its first half, the lamp shows the world's answer over the second)
const MEASURED = 0.5;
const homeLeft = (x, period) => { const m = ((x % period) + period) % period; return m > period - 1e-6 || m < 1e-6 ? 0 : m; };
// Each run round starts with a crawl (owner, 2026-12-28: "the ride needs to really slow down before each loop around so that we can click on the edit
// page if we want/need to"): while the ride is in the stretch before its next run (the Comet in its station, the wheel and the merry-go-round a short
// arc), it goes no faster than CRAWL of its own measure a second of the time outside, whatever the world's clock runs at, so a pencil can be pressed.
// A stopped clock still stops it, and riders whose turn is over are brought home as quickly as ever (travel).
const CRAWL = { coaster: { px: 12, from: 0, to: 80 }, wheel: { px: 0.035, from: 0, to: 0.28 }, carousel: { px: 0.09, from: 0, to: 0.6 } };
const lapped = (at, period) => ((at % period) + period) % period;
function crawl(st, at, period, normal, real) {
  const c = CRAWL[st.kind], x = lapped(at, period);
  return x >= c.from && x < c.to ? Math.min(normal, real * c.px) : normal;
}
function travel(st, normal, dt, home) {
  if (home == null) { st.homing = null; return normal; }
  const left = st.left(home);
  if (left === 0) return 0;
  if (st.homing?.seat !== home) st.homing = { seat: home, speed: left / HOME_SECONDS };
  return Math.min(left, Math.max(normal, dt * st.homing.speed));
}

function drawWheel(st, r) {
  const { slot: s } = st, cx = s.cx, hy = FLOOR - HUB_UP, R = WHEEL_R;
  const legs = mk('g', {}, st.g);
  for (const dx of [-1, 1]) {
    mk('path', { d: `M${cx} ${hy}L${cx + dx * 100} ${FLOOR}`, stroke: '#5b6b7d', 'stroke-width': 9, 'stroke-linecap': 'round' }, legs);
    mk('path', { d: `M${cx + dx * 20} ${hy + 50}L${cx + dx * 72} ${FLOOR - 50}`, stroke: '#7a8796', 'stroke-width': 3 }, legs);
  }
  mk('rect', { x: cx - 120, y: FLOOR - 8, width: 240, height: 12, rx: 4, fill: '#8f979f' }, legs);
  const rot = mk('g', { class: 'wheel-rot' }, st.g);
  mk('circle', { cx, cy: hy, r: R, fill: 'none', stroke: '#d94f70', 'stroke-width': 7 }, rot);
  mk('circle', { cx, cy: hy, r: R - 16, fill: 'none', stroke: '#f0b429', 'stroke-width': 3 }, rot);
  for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; mk('line', { x1: cx, y1: hy, x2: cx + R * Math.cos(a), y2: hy + R * Math.sin(a), stroke: '#c3cad1', 'stroke-width': 2 }, rot); }
  for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; mk('circle', { class: `bulb b${k % 4}`, cx: cx + R * Math.cos(a), cy: hy + R * Math.sin(a), r: 3.2, fill: ['#fff6b0', '#ff9ab0'][k % 2] }, rot); }
  mk('circle', { cx, cy: hy, r: 14, fill: '#3b3f46' }, st.g); mk('circle', { cx, cy: hy, r: 6, fill: '#f0b429' }, st.g);
  st.rot = rot; st.center = { x: cx, y: hy };
  // The gondolas hang from the rim and stay upright as it turns: the back of each behind its rider, the front over them.
  st.gondolas = [];
  for (let i = 0; i < SEATS.wheel; i++) {
    const colour = PAINT[i % PAINT.length];
    const backG = mk('g', { class: 'gondola' }, layers['ride-mid']), G = 1.3;
    mk('line', { x1: 0, y1: 0, x2: 0, y2: 8, stroke: '#3b3f46', 'stroke-width': 2 }, backG);
    mk('path', { d: 'M-22 12Q0 -2 22 12Z', fill: colour, stroke: '#1c2a3a', 'stroke-width': 1.4 }, backG);
    mk('rect', { x: -19, y: 11, width: 38, height: 30, rx: 5, fill: '#f6efe0', stroke: '#1c2a3a', 'stroke-width': 1.2 }, backG);
    const frontG = mk('g', { class: 'gondola-front' }, layers['ride-front']);
    mk('rect', { x: -22, y: 25, width: 44, height: 19, rx: 6, fill: colour, stroke: '#1c2a3a', 'stroke-width': 1.4 }, frontG);
    mk('rect', { x: -22, y: 25, width: 44, height: 4, rx: 2, fill: '#fff', opacity: 0.5 }, frontG);
    st.gondolas.push({ backG, frontG });
  }
  // (the wheel's turn is its own, moved on by the world's seconds; a gondola is home at the bottom, where its riders step off)
  st.a = 0;
  const seatAngle = (i) => st.a + (i / SEATS.wheel) * Math.PI * 2;
  st.seat = (i) => {
    const a = seatAngle(i);
    const x = cx + R * Math.cos(a), y = hy + R * Math.sin(a);
    return { x, y: y + 18 * 1.3, r: 0, s: 0.68, pose: 'hold' };
  };
  st.angle = () => st.a;
  st.left = (i) => homeLeft(Math.PI / 2 - seatAngle(i), Math.PI * 2);
  st.frame = (t, dt, home, real) => {
    st.a += travel(st, crawl(st, st.a, Math.PI * 2, dt * 0.16, real), dt, home);
    rot.setAttribute('transform', `rotate(${((st.a * 180) / Math.PI).toFixed(2)} ${cx} ${hy})`);
    st.gondolas.forEach((gd, i) => {
      const a = seatAngle(i), x = cx + R * Math.cos(a), y = hy + R * Math.sin(a), sway = Math.sin(t * 1.3 + i) * 3;
      const tr = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${sway.toFixed(1)})`;
      gd.backG.setAttribute('transform', `${tr} scale(1.3)`); gd.frontG.setAttribute('transform', `${tr} scale(1.3)`);
    });
  };
}

// The coaster: a station, a lift hill, a drop, a loop, and the track back under it all, with two cars that run it.
const COASTER_TRACK = 'M40 -46L130 -46C160 -46 168 -66 180 -100L210 -236C218 -268 244 -268 252 -236L292 -82C300 -56 316 -50 342 -50'
  + 'A78 78 0 0 0 342 -206A78 78 0 0 0 342 -50L420 -50C462 -50 462 -20 420 -20L64 -20C24 -20 24 -46 40 -46Z';
function drawCoaster(st, r) {
  const { slot: s } = st, ox = s.x + 10, oy = FLOOR;
  const g = mk('g', { transform: `translate(${ox} ${oy})` }, st.g);
  const path = mk('path', { d: COASTER_TRACK, fill: 'none' }, g);
  const total = path.getTotalLength();
  // supports from the track down to the ground
  for (let d = 0; d < total; d += 26) {
    const p = path.getPointAtLength(d);
    if (p.y < -26) mk('line', { x1: p.x, y1: p.y + 4, x2: p.x, y2: 0, stroke: '#8a96a3', 'stroke-width': 2.4 }, g);
  }
  mk('path', { d: COASTER_TRACK, fill: 'none', stroke: '#5a1f2b', 'stroke-width': 9, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: COASTER_TRACK, fill: 'none', stroke: '#e23b4b', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: COASTER_TRACK, fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-dasharray': '1.5 9', opacity: 0.8 }, g);
  // the station's roof
  mk('rect', { x: 36, y: -96, width: 100, height: 8, rx: 3, fill: '#3b7fd9', stroke: '#1c2a3a', 'stroke-width': 1.2 }, g);
  for (const x of [42, 128]) mk('rect', { x: x - 2, y: -90, width: 4, height: 44, fill: '#5b6b7d' }, g);
  mk('rect', { x: 36, y: -44, width: 100, height: 44, fill: '#c9a36a', stroke: '#7a5a3a', 'stroke-width': 1.2 }, g);
  st.path = path; st.total = total; st.origin = { x: ox, y: oy };
  st.cars = [0, 1].map((k) => {
    const car = mk('g', { class: 'coaster-car' }, layers['ride-front']);
    mk('path', { d: k === 0 ? 'M-20 -2L-20 -14L12 -14Q22 -14 24 -4L24 -2Z' : 'M-20 -2L-20 -14L20 -14L20 -2Z', fill: k === 0 ? '#f0b429' : '#2f7fd6', stroke: '#1c2a3a', 'stroke-width': 1.4 }, car);
    mk('rect', { x: -18, y: -14, width: 36, height: 3, rx: 1.5, fill: '#fff', opacity: 0.55 }, car);
    for (const x of [-12, 12]) mk('circle', { cx: x, cy: 0, r: 4, fill: '#22272e' }, car);
    return car;
  });
  st.dist = 0;
  const pose = (d) => {
    const L2 = ((d % total) + total) % total, p = path.getPointAtLength(L2), q = path.getPointAtLength((L2 + 2) % total);
    return { x: ox + p.x, y: oy + p.y, a: Math.atan2(q.y - p.y, q.x - p.x) };
  };
  st.carPose = (k) => pose(st.dist - k * 58);
  // (home: the place on the track nearest the ride's way out, where the train comes to rest at the end of a ride and its riders step off)
  const exitX = s.x + s.w - 14 - ox;
  let home = 0, best = Infinity;
  for (let d = 0; d < total; d += 2) { const p = path.getPointAtLength(d); const far = Math.hypot(p.x - (exitX - 26), p.y + 50); if (far < best) { best = far; home = d; } }
  st.left = (i) => homeLeft(home - (st.dist - Math.floor(i / 2) * 58), total);
  st.seat = (i) => {
    const k = Math.floor(i / 2), c = st.carPose(k), along = i % 2 ? -SEAT_GAP / 2 : SEAT_GAP / 2, up = -27;      // (two to a car, a ring's width and a bit apart)
    return { x: c.x + Math.cos(c.a) * along - Math.sin(c.a) * up, y: c.y + Math.sin(c.a) * along + Math.cos(c.a) * up, r: (c.a * 180) / Math.PI, s: 0.66, pose: 'wheee' };
  };
  st.frame = (t, dt, home, real) => {
    const c = st.carPose(0), slope = Math.sin(c.a);      // faster going down, slower climbing
    st.dist += travel(st, crawl(st, st.dist, total, dt * Math.max(60, Math.min(330, 150 + slope * 200)), real), dt, home);
    st.cars.forEach((car, k) => { const p = st.carPose(k); car.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${((p.a * 180) / Math.PI).toFixed(1)}) scale(1.35)`); });
  };
}

// The carousel: a striped canopy, a turning platform, and horses that rise and fall on their poles.
function drawCarousel(st, r) {
  const { slot: s } = st, cx = s.cx, top = FLOOR - 262, eave = FLOOR - 186, Rr = 116;
  const g = st.g;
  mk('ellipse', { cx, cy: FLOOR - 14, rx: Rr + 20, ry: 16, fill: '#8a5a2b', stroke: '#5a3a22', 'stroke-width': 1.5 }, g);
  mk('rect', { x: cx - Rr - 20, y: FLOOR - 14, width: (Rr + 20) * 2, height: 12, fill: '#b5793f' }, g);
  mk('ellipse', { cx, cy: FLOOR - 24, rx: Rr + 14, ry: 15, fill: '#e9d29f', stroke: '#a0703f', 'stroke-width': 1.5 }, g);
  mk('rect', { x: cx - 8, y: eave, width: 16, height: FLOOR - 24 - eave, fill: '#f0b429', stroke: '#8a6d1b', 'stroke-width': 1.2 }, g);
  // the canopy: a striped cone, its scalloped edge with bulbs, a flag at the top
  const n = 10;
  for (let k = 0; k < n; k++) {
    const x0 = cx - Rr - 18 + (k * (Rr + 18) * 2) / n, x1 = cx - Rr - 18 + ((k + 1) * (Rr + 18) * 2) / n;
    mk('path', { d: `M${cx} ${top}L${x0} ${eave}L${x1} ${eave}Z`, fill: k % 2 ? '#fff' : '#e23b4b', stroke: '#9b1f3a', 'stroke-width': 0.8 }, g);
  }
  for (let k = 0; k < n; k++) {
    const x = cx - Rr - 18 + ((k + 0.5) * (Rr + 18) * 2) / n;
    mk('path', { d: `M${x - (Rr + 18) / n} ${eave}a${(Rr + 18) / n} 12 0 0 0 ${((Rr + 18) * 2) / n} 0Z`, fill: k % 2 ? '#e23b4b' : '#fff', stroke: '#9b1f3a', 'stroke-width': 0.8 }, g);
    mk('circle', { class: `chase ${k % 2 ? 'odd' : ''}`, cx: x, cy: eave + 2, r: 3 }, g);
  }
  mk('line', { x1: cx, y1: top, x2: cx, y2: top - 20, stroke: '#5a3a22', 'stroke-width': 2 }, g);
  mk('path', { class: 'flag', d: `M${cx} ${top - 20}l18 5l-18 6z`, fill: '#3b7fd9' }, g);
  const horsesG = mk('g', { class: 'horses' }, layers['ride-mid']);
  st.horses = [];
  for (let i = 0; i < SEATS.carousel; i++) {
    const h = mk('g', { class: 'horse' }, horsesG);
    const pole = mk('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#f0d36b', 'stroke-width': 3 }, h);
    const body = mk('g', {}, h), colour = ['#fffdf5', '#f6c6d8', '#cfe3ff', '#fbe3a1', '#d9f2d0', '#e8d6ff'][i % 6];
    const ink = { stroke: '#1c2a3a', 'stroke-width': 1.3, 'stroke-linejoin': 'round' };
    mk('path', { d: 'M-16 4L-20 16M-8 6L-10 18M10 6L12 18M16 4L20 16', stroke: '#1c2a3a', 'stroke-width': 3, 'stroke-linecap': 'round' }, body);
    mk('ellipse', { cx: 0, cy: 0, rx: 21, ry: 10, fill: colour, ...ink }, body);
    mk('path', { d: 'M14 -4L24 -20Q28 -24 32 -20L34 -14Q30 -12 26 -12L20 2Z', fill: colour, ...ink }, body);
    mk('path', { d: 'M22 -20Q20 -26 16 -18', fill: 'none', stroke: '#a05bd6', 'stroke-width': 3, 'stroke-linecap': 'round' }, body);
    mk('path', { d: 'M-20 -2Q-30 0 -28 12', fill: 'none', stroke: '#a05bd6', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, body);
    mk('rect', { x: -7, y: -11, width: 14, height: 6, rx: 2, fill: '#e23b4b' }, body);
    st.horses.push({ h, pole, body });
  }
  st.horsesG = horsesG;
  // (its turn is its own, moved on by the world's seconds; a horse is home at the front on the right, by the way out, where its rider steps off)
  st.a = 0;
  const horseAngle = (i) => st.a + (i / SEATS.carousel) * Math.PI * 2;
  st.left = (i) => homeLeft(0.3 - horseAngle(i), Math.PI * 2);
  const at = (i, t) => {
    const a = horseAngle(i), depth = Math.sin(a);
    const x = cx + Rr * 0.86 * Math.cos(a), base = FLOOR - 24 + depth * 10, bob = Math.sin(t * 2.4 + i * 1.7) * 9;
    return { x, y: base - 60 + bob, depth, facing: -Math.sin(a) >= 0 ? 1 : -1, scale: 1.05 + 0.25 * (depth + 1) / 2, base };
  };
  st.seat = (i, t) => { const p = at(i, t); return { x: p.x + p.facing * -2, y: p.y - 28 * p.scale, r: 0, s: 0.55 * p.scale, pose: 'hold' }; };
  st.frame = (t, dt, home, real) => {
    st.a += travel(st, crawl(st, st.a, Math.PI * 2, dt * 0.9, real), dt, home);
    const order = [];
    st.horses.forEach((hz, i) => {
      const p = at(i, t);
      hz.h.setAttribute('transform', `translate(${p.x.toFixed(1)} 0)`);
      hz.body.setAttribute('transform', `translate(0 ${p.y.toFixed(1)}) scale(${(p.facing * p.scale).toFixed(3)} ${p.scale.toFixed(3)})`);
      hz.pole.setAttribute('y1', String(eave + 10)); hz.pole.setAttribute('y2', p.base.toFixed(1));
      hz.h.setAttribute('opacity', (0.75 + 0.25 * (p.depth + 1) / 2).toFixed(2));
      order.push([p.depth, hz.h]);
    });
    order.sort((a, b) => a[0] - b[0]);
    for (const [, el] of order) horsesG.append(el);
  };
}

// A ride the world says is a ride and nothing more particular: a striped tent with a flag, its riders inside the door.
function drawTent(st) {
  const { slot: s } = st, cx = s.cx, g = st.g;
  mk('path', { d: `M${cx - 92} ${FLOOR}L${cx - 92} ${FLOOR - 110}L${cx} ${FLOOR - 196}L${cx + 92} ${FLOOR - 110}L${cx + 92} ${FLOOR}Z`, fill: 'url(#stripe-blue)', stroke: '#1c2a5a', 'stroke-width': 2 }, g);
  mk('path', { d: `M${cx - 40} ${FLOOR}L${cx - 40} ${FLOOR - 74}Q${cx} ${FLOOR - 104} ${cx + 40} ${FLOOR - 74}L${cx + 40} ${FLOOR}Z`, fill: '#3a2a4a' }, g);
  mk('line', { x1: cx, y1: FLOOR - 196, x2: cx, y2: FLOOR - 222, stroke: '#5a3a22', 'stroke-width': 2 }, g);
  mk('path', { class: 'flag', d: `M${cx} ${FLOOR - 222}l20 6l-20 6z`, fill: '#e23b4b' }, g);
  st.seat = (i, t) => ({ x: cx - 1.5 * SEAT_GAP + (i % 4) * SEAT_GAP, y: FLOOR - 40 + Math.sin(t * 3 + i) * 2, r: 0, s: 0.55, pose: 'hold' });
  st.left = () => 0;
  st.frame = () => {};
}

// ------------------------------------------------------------------------------------------------ the stands
function drawVendor(v, s) {
  const g = mk('g', { class: `thing vendor ${v.kind}`, 'data-thing': v.id, 'data-vendor': v.id, 'data-kind': v.kind }, layers.rides);
  mk('rect', { class: 'drop-zone', x: s.x, y: FLOOR - 250, width: s.w, height: 274 }, g);
  const cx = s.cx, ink = { stroke: '#1c2a3a', 'stroke-width': 1.6, 'stroke-linejoin': 'round' };
  if (v.kind === 'candy') {
    // A cart on two wheels under a pink umbrella, a cloud of cotton candy on a stick for a sign.
    mk('line', { x1: cx, y1: FLOOR - 168, x2: cx, y2: FLOOR - 64, stroke: '#7a5a3a', 'stroke-width': 3 }, g);
    mk('path', { d: `M${cx - 78} ${FLOOR - 160}Q${cx} ${FLOOR - 220} ${cx + 78} ${FLOOR - 160}Z`, fill: 'url(#stripe-pink)', ...ink }, g);
    for (let k = 0; k < 6; k++) mk('path', { d: `M${cx - 78 + k * 26} ${FLOOR - 160}q13 10 26 0`, fill: k % 2 ? '#fff' : '#f27fb8', ...ink, 'stroke-width': 1 }, g);
    const cloud = mk('g', { transform: `translate(${cx + 60} ${FLOOR - 206})` }, g);
    mk('line', { x1: 0, y1: 10, x2: 0, y2: 50, stroke: '#fffdf5', 'stroke-width': 3 }, cloud);
    for (const [dx, dy, r] of [[0, 0, 18], [-14, 6, 13], [14, 6, 13], [-6, -12, 12], [8, -10, 12]]) mk('circle', { cx: dx, cy: dy, r, fill: '#ffb3d9', stroke: '#e86aa6', 'stroke-width': 1 }, cloud);
    vendorFigure(g, v, cx - 30, FLOOR - 90);
    mk('rect', { x: cx - 62, y: FLOOR - 66, width: 124, height: 50, rx: 10, fill: '#f27fb8', ...ink }, g);
    mk('rect', { x: cx - 56, y: FLOOR - 60, width: 112, height: 10, rx: 4, fill: '#fff', opacity: 0.55 }, g);
    for (const x of [cx - 38, cx + 38]) { mk('circle', { cx: x, cy: FLOOR - 12, r: 13, fill: '#22272e' }, g); mk('circle', { cx: x, cy: FLOOR - 12, r: 5, fill: '#c3cad1' }, g); }
    mk('rect', { x: cx + 62, y: FLOOR - 56, width: 22, height: 4, rx: 2, fill: '#7a5a3a' }, g);
    plate(g, cx, FLOOR - 30, v.label);
  } else {
    // A booth: a striped awning, a counter, and a sign on the roof: a giant hot dog at a hot dog stand, a star at any other.
    mk('rect', { x: cx - 82, y: FLOOR - 128, width: 164, height: 128, fill: v.kind === 'hotdog' ? '#ffe7b0' : '#e3eefb', ...ink }, g);
    mk('rect', { x: cx - 70, y: FLOOR - 112, width: 140, height: 58, fill: '#5a3a22', ...ink }, g);
    mk('rect', { x: cx - 64, y: FLOOR - 106, width: 128, height: 46, fill: '#ffd98a' }, g);
    for (let k = 0; k < 4; k++) mk('rect', { x: cx - 58 + k * 32, y: FLOOR - 86, width: 22, height: 26, rx: 3, fill: ['#e23b4b', '#f0b429', '#3aa776', '#3b7fd9'][k], opacity: 0.85 }, g);
    vendorFigure(g, v, cx, FLOOR - 96);
    mk('rect', { x: cx - 92, y: FLOOR - 58, width: 184, height: 12, rx: 3, fill: '#a0703f', ...ink }, g);
    mk('path', { d: `M${cx - 96} ${FLOOR - 128}L${cx - 82} ${FLOOR - 162}L${cx + 82} ${FLOOR - 162}L${cx + 96} ${FLOOR - 128}Z`, fill: v.kind === 'hotdog' ? 'url(#stripe-red)' : 'url(#stripe-blue)', ...ink }, g);
    for (let k = 0; k < 8; k++) mk('path', { d: `M${cx - 96 + k * 24} ${FLOOR - 128}q12 12 24 0`, fill: k % 2 ? '#fff' : v.kind === 'hotdog' ? '#e23b4b' : '#3b7fd9', ...ink, 'stroke-width': 1 }, g);
    const sign = mk('g', { transform: `translate(${cx} ${FLOOR - 188})` }, g);
    if (v.kind === 'hotdog') {
      mk('rect', { x: -2, y: 8, width: 4, height: 20, fill: '#5b6b7d' }, sign);
      mk('path', { d: 'M-52 -2Q-52 14 0 14Q52 14 52 -2Z', fill: '#e8b46a', ...ink }, sign);
      mk('rect', { x: -58, y: -12, width: 116, height: 16, rx: 8, fill: '#c2452d', ...ink }, sign);
      mk('path', { d: 'M-46 -4l8 -5l8 5l8 -5l8 5l8 -5l8 5l8 -5l8 5l8 -5l8 5l8 -5', fill: 'none', stroke: '#ffd23f', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, sign);
      mk('path', { d: 'M-52 -2Q-52 -14 0 -14Q52 -14 52 -2', fill: 'none', stroke: '#1c2a3a', 'stroke-width': 0 }, sign);
      const steam = mk('g', { class: 'steam', transform: `translate(${cx - 40} ${FLOOR - 120})` }, g);
      for (const dx of [0, 14, 28]) mk('path', { d: `M${dx} 0q-4 -6 0 -12t0 -12`, stroke: '#fff', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', opacity: 0.8, style: `animation-delay:${-dx / 14}s` }, steam);
    } else {
      mk('rect', { x: -2, y: 8, width: 4, height: 20, fill: '#5b6b7d' }, sign);
      mk('path', { d: 'M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8Z', fill: '#ffd23f', ...ink }, sign);
    }
    plate(g, cx, FLOOR - 24, v.label);
  }
  pencil(g, { x: s.x + s.w - 16, y: FLOOR - 236, label: v.label, open: (el) => Card.show(v.id, el) });
  mk('title', {}, g).textContent = describe(v.id);
}

// The vendor behind a counter: a small figure in the Fair's own drawing, pure drawing (not an individual of the world). Its arm reaches over the counter with
// what it sells while somebody is being handed theirs (frame(): `handing`).
const vendorArms = new Map();     // vendor id -> { arm, offer } (the arm that reaches out, and what is in its hand)
function vendorFigure(g, v, x, y) {
  const ink = { stroke: '#1c2a3a', 'stroke-width': 1.4, 'stroke-linejoin': 'round' };
  const f = mk('g', { class: 'vendor-figure', 'data-vendor-figure': v.id, transform: `translate(${x} ${y})` }, g);
  const apron = v.kind === 'hotdog' ? '#e23b4b' : v.kind === 'candy' ? '#f27fb8' : '#3b7fd9';
  mk('rect', { x: -12, y: 10, width: 24, height: 36, rx: 8, fill: apron, ...ink }, f);
  mk('rect', { x: -7, y: 14, width: 14, height: 22, rx: 4, fill: '#fffdf5', opacity: 0.9 }, f);
  mk('circle', { r: 11, fill: '#f2c7a5', ...ink }, f);
  mk('path', { d: 'M-11 -3Q0 -22 11 -3Z', fill: v.kind === 'hotdog' ? '#fffdf5' : apron, ...ink }, f);
  mk('circle', { cx: -4, cy: 1, r: 1.3, fill: '#1c2a3a' }, f); mk('circle', { cx: 4, cy: 1, r: 1.3, fill: '#1c2a3a' }, f);
  mk('path', { d: 'M-4 5Q0 9 4 5', fill: 'none', stroke: '#1c2a3a', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, f);
  const arm = mk('g', { class: 'vendor-arm', transform: 'translate(10 18) rotate(20)' }, f);
  mk('rect', { x: -3, y: -3, width: 22, height: 6, rx: 3, fill: '#f2c7a5', ...ink }, arm);
  const offer = mk('g', { class: 'offer', transform: 'translate(22 0)', display: 'none' }, arm);
  if (v.kind === 'candy') { mk('line', { x1: 0, y1: 0, x2: 0, y2: 10, stroke: '#fffdf5', 'stroke-width': 1.6 }, offer); mk('circle', { cy: -3, r: 6, fill: '#ffb3d9', stroke: '#e86aa6', 'stroke-width': 0.6 }, offer); }
  else if (v.kind === 'hotdog') { mk('rect', { x: -7, y: -3, width: 14, height: 6, rx: 3, fill: '#e8b46a', stroke: '#1c2a3a', 'stroke-width': 0.8 }, offer); mk('rect', { x: -8, y: -1.5, width: 16, height: 3, rx: 1.5, fill: '#c2452d' }, offer); }
  else mk('path', { d: 'M-5 -4h10l-1 10h-8z', fill: '#c9a36a', stroke: '#7a5a3a', 'stroke-width': 0.8 }, offer);
  vendorArms.set(v.id, { arm, offer });
}

// ------------------------------------------------------------------------------------------------ the people
const things = new Map();         // id -> { g, figure, parts, hx, hy, s, r, ... } (the head's middle, its size, its turn)
const people = new Map();         // what the links widget lights and steps back: every person drawn (id -> { g })

function makePerson(q) {
  const g = mk('g', { class: 'thing person', 'data-thing': q.id, 'data-person': q.id }, layers.people);
  const figure = mk('g', { class: 'figure' }, g);
  mk('rect', { class: 'hit', x: -20, y: -20, width: 40, height: 76, fill: 'transparent' }, figure);   // (a pick target that moves with them: a click anywhere on a body, not only the face, is theirs, even on a moving ride)
  const parts = bodyOf(figure, q.id);
  const head = mk('g', { class: 'head' }, figure);
  mk('circle', { class: 'ring', r: 17 }, head);
  const initial = mk('text', { class: 'initial', y: 5 }, head); initial.textContent = String(q.label).slice(0, 1);
  if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, head); img.setAttribute('referrerpolicy', 'no-referrer'); }
  const thrill = mk('g', { class: 'thrill', transform: 'translate(13 11)' }, head);
  mk('circle', { r: 7.5 }, thrill); const z = mk('text', { y: 4.5 }, thrill); z.textContent = '⚡';
  const name = mk('text', { class: 'name', y: 56 }, figure); name.textContent = q.label;
  pencil(head, { x: 15, y: -15, r: 8, label: q.label, open: (el) => Card.show(q.id, el) });
  mk('title', {}, g);
  return { g, figure, parts, thrill, hx: null, hy: null, s: 1, r: 0 };
}

// What a person holds is what the stands they bought from sell: a hot dog, a cotton candy, or a paper bag from any other stand.
function holdItems(t, kinds) {
  for (const arm of [t.parts.armL, t.parts.armR]) arm.querySelector('.item')?.remove();
  kinds.slice(0, 2).forEach((kind, i) => {
    const arm = i === 0 ? t.parts.armL : t.parts.armR;
    const g = mk('g', { class: 'item', transform: 'translate(0 13)' }, arm);
    if (kind === 'hotdog') { mk('rect', { x: -7, y: -3, width: 14, height: 6, rx: 3, fill: '#e8b46a', stroke: '#1c2a3a', 'stroke-width': 0.8 }, g); mk('rect', { x: -8, y: -2, width: 16, height: 3.4, rx: 1.7, fill: '#c2452d' }, g); mk('path', { d: 'M-5 -0.5l2 -1l2 1l2 -1l2 1l2 -1', stroke: '#ffd23f', 'stroke-width': 0.9, fill: 'none' }, g); }
    else if (kind === 'candy') { mk('line', { x1: 0, y1: 0, x2: 0, y2: -12, stroke: '#fffdf5', 'stroke-width': 1.6 }, g); for (const [dx, dy, r] of [[0, -18, 7], [-5, -15, 5], [5, -15, 5]]) mk('circle', { cx: dx, cy: dy, r, fill: '#ffb3d9', stroke: '#e86aa6', 'stroke-width': 0.6 }, g); }
    else { mk('path', { d: 'M-5 0h10l-1 10h-8z', fill: '#c9a36a', stroke: '#7a5a3a', 'stroke-width': 0.8 }, g); }
  });
}

// A purchase you can see happen (owner, 2026-12-22: "the time it takes to go get the hotdog should happen visually"): somebody who NEWLY holds something from a
// stand (a boughtFrom fact the previous look did not have) walks to its counter, waits there while the vendor hands it over, and walks on to where the plan puts
// them. Somebody newly drawn at all (a person the world only now concludes is one) first comes in through the gate. What the first look of a page shows is
// where everybody stands, nobody walks then. Pure motion: the facts are the world's, and the plan has already put each one where they belong.
const errands = new Map();         // person id -> { vendor, phase: 'go' | 'hand', until }
let heldBefore = null;             // 'person\u0000vendor' of every purchase at the previous look; null before the first
const everDrawn = new Set();
let peopleSeen = false;            // true once the first look has drawn the people: whoever is drawn after it comes in through the gate
function noteBought() {
  const held = new Set(plan.vendors.flatMap((v) => v.customers.map((c) => `${c}\u0000${v.id}`)));
  const here = new Set(plan.people.map((p) => p.id));
  if (heldBefore) for (const k of held) if (!heldBefore.has(k)) { const [who, vendor] = k.split('\u0000'); if (here.has(who)) errands.set(who, { vendor, phase: 'go', until: 0 }); }
  heldBefore = held;
  for (const id of [...errands.keys()]) if (!here.has(id)) errands.delete(id);
}
const counterOf = (p) => {
  const e = errands.get(p.id), s = e && L?.vendors.get(e.vendor);
  if (!s) return null;
  const k = [...errands].filter(([, x]) => x.vendor === e.vendor).findIndex(([id]) => id === p.id);
  return { x: s.cx - 30 + k * 34, y: COUNTER_Y };
};

function syncPeople() {
  noteBought();
  const want = new Map(plan.people.map((p) => [p.id, p]));
  for (const [id, t] of things) if (!want.has(id) || t.sig !== `${labelOf(id)}|${want.get(id).image}`) { t.g.remove(); things.delete(id); people.delete(id); }
  for (const p of plan.people) {
    let t = things.get(p.id);
    if (!t) { t = makePerson(p); t.sig = `${labelOf(p.id)}|${p.image}`; t.fresh = peopleSeen && !everDrawn.has(p.id); things.set(p.id, t); people.set(p.id, t); wire(p.id, t); }
    everDrawn.add(p.id);
    t.p = p;
    t.thrill.style.display = p.thrill ? '' : 'none';
    holdItems(t, p.holds);
    t.g.querySelector(':scope > title').textContent = describe(p.id);
  }
  peopleSeen = true;
}

// Where a person's head is meant to be now, its size and its turn, and how they stand: in a seat of a ride, in a line, at a fence, or with their group.
// (each group has one spot on a stretch of the green of its own, placed from the group's number, never by chance: they walk down to it and stay, as the owner said
// on 2026-12-28, "walk down to the grass when they get off a ride, and then chill ... we don't need to create the illusion of a big crowd")
const greenAt = (p) => {
  const g = plan.groups[p.group] ?? [p.id], k = g.indexOf(p.id), gi = p.group ?? 0, n = Math.max(1, plan.groups.length);
  const slotTime = 0, seed = (m) => { const x = Math.sin(m * 12.9898 + gi * 78.233) * 43758.5453; return x - Math.floor(x); };
  const home = 160 + ((gi + 0.5) / n) * (L.W - 320), reach = Math.min(160, (L.W - 320) / n / 2);
  const cx = home - reach + seed(slotTime) * reach * 2 - (g.length - 1) * 20, cy = GREEN_TOP + 6 + seed(slotTime + 0.5) * (GREEN_BOTTOM - GREEN_TOP - 6);
  return { x: cx + k * 40, y: cy + (k % 2) * 6 };
};
// The lines of riders a ride turns away, one beside the next, each as wide as its sign or its people: no sign covers another (2026-12-20: with one
// rider too short and one with no start time at the Comet, the second sign hid the first).
// A sign says which of the world's classes turned them away, and under it the limit the world checked them against (the turn's own: rideMinCm, rideMaxCm), and on hover
// the whole of it. Of somebody turned away in a world that holds neither class the sign says what the world does: the class Turned away, and what that means.
const TURNED = [['tooShort', 'fair-too-short', 'short', 'min'], ['tooTall', 'fair-too-tall', 'tall', 'max'], ['noTime', 'fair-no-time', 'no-time', null], ['unsaid', null, 'away', null]];
function turnedLines(r, s) {
  const lines = [];
  let x = s.x + 3;
  for (const [field, key, kind, limit] of TURNED) {
    const who = r[field];
    if (!who.length) continue;
    const text = key ? words(key) : classLabel(plan.terms.turnedAway), person = who.map(labelOf).join(', ');
    const limits = limit ? [...new Set(who.map((id) => plan.people.find((p) => p.id === id).turn[limit]).filter(Boolean))] : [];
    const rule = limits.length ? words(`${key}-rule`, { cm: limits.map((n) => words('fair-cm', { n })).join(', ') }) : '';
    const title = key ? words(`${key}-title`, { person, ride: r.label }) : `${person}: ${view.definitions?.find((d) => d.ClassDefinitionId === plan.terms.turnedAway)?.Meaning ?? text}`;
    const w = Math.max(who.length * 34, text.length * 7.6 + 20, rule.length * 5.9 + 20), cx = x + w / 2;      // (as wide as its sign: laid by less, a sign hung out past the ride's square and was cut off there)
    lines.push({ who, kind, cx, w, text, rule, title, xs: who.map((_, k) => cx + (k - (who.length - 1) / 2) * 34) });
    x += w + 6;
  }
  return lines;
}
const busyTop = (r) => (r.kind === 'wheel' ? FLOOR - HUB_UP - WHEEL_R - 26 : r.kind === 'coaster' ? FLOOR - 300 : FLOOR - 286);
// How far a ride's own signs reach: its height board with its − and +, its name, whoever it turned away, and BUSY over it.
function signsOf(r, s) {
  const plateW = Math.max(56, r.label.length * 7.6 + 20) / 2, lines = turnedLines(r, s), last = lines[lines.length - 1];
  return { left: Math.min(s.x - 34, s.cx - plateW - 4), right: Math.max(s.cx + plateW + 4, last ? last.cx + last.w / 2 + 4 : 0), top: busyTop(r) - 30, turned: last ? last.cx + last.w / 2 : 0, last: last ? last.xs.at(-1) : 0 };
}
// One ride alone, in a square (owner, 2026-12-28: "click on a ride, and to zoom into that ride as a square - so that we are not always looking at the
// whole fair. And then the people can all go to the bottom of that screen and stop moving around"). Drawing only: who is on a ride stays on it and
// whoever is in this ride's line, at its board or on its way out is drawn there as ever; everybody else stands in rows along the bottom, still.
let zoomed = null;
const ROW_Y = 582, ROW_STEP = 46;
// (the square holds the whole ride with every sign of it and the way out of it, to its sign and a little past: whoever steps off is seen walking off, never out of the
// picture; the height board's − and the sign of somebody turned away were cut off at its left edge until 2027-01-01)
const zoomBox = () => {
  const s = L.rides.get(zoomed), signs = signsOf(plan.rides.find((r) => r.id === zoomed), s), left = signs.left, right = Math.max(s.x + s.w + GAP / 2 + 4 + 70, signs.right), side = Math.max(500, right - left, H - signs.top);
  return { x: (left + right) / 2 - side / 2, y: H - side, side, signs };
};
const inTheRide = (p) => p.where === 'riding' || p.where === 'exiting' || (p.at === zoomed && (p.where === 'queue' || p.where === 'check' || !!L.stand.get(p.id)?.turned));
// Who stands along the bottom, in the order they came there: somebody who steps off the ride joins the end of the row, in the order they left, and nobody
// who was standing there is moved to make room (owner, 2026-12-28: "the riders should all line up. Right now when Max gets off the ride it's kind of funky").
let rowOrder = [];
function rowNow() {
  const here = plan.people.filter((q) => !inTheRide(q)).map((q) => q.id);
  rowOrder = [...rowOrder.filter((id) => here.includes(id)), ...here.filter((id) => !rowOrder.includes(id))];
  return rowOrder;
}
function parkedAt(p, s) {
  // (the right half only: the left has the line to go in, and the height sign under it. The first row keeps clear of the signs of whoever is turned away, the rows
  // over it of the people who stand there)
  const { x, side, signs } = zoomBox(), half = x + side / 2 + 20, fits = (from) => Math.max(1, Math.floor((x + side - 30 - Math.max(half, from)) / ROW_STEP) + 1), first = fits(signs.turned + 24), per = fits(signs.last + ROW_STEP);
  const k = rowNow().indexOf(p.id), row = k < first ? 0 : 1 + Math.floor((k - first) / per), at = row ? (k - first) % per : k;
  return { x: x + side - 30 - at * ROW_STEP, y: ROW_Y - row * 84 - headAbove(s), r: 0, s, pose: 'still', seated: false, parked: true };
}
function showView() {
  if (zoomed && !L.rides.has(zoomed)) zoomed = null;
  if (zoomed) { const b = zoomBox(); svg.setAttribute('viewBox', `${b.x} ${b.y} ${b.side} ${b.side}`); }
  else svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
  svg.classList.toggle('zoomed', !!zoomed);
  // (alone in its square, a ride has its own signs: one of the ride or the stand next door, whose edge the square takes in, would be cut off there)
  for (const el of svg.querySelectorAll('[data-sign-of], .ride .plate-sign, .vendor .plate-sign')) el.classList.toggle('next-door', !!zoomed && (el.dataset.signOf ?? el.closest('.thing').dataset.thing) !== zoomed);
  $('unzoom').hidden = !zoomed;
  fitRoom();
  placeUnzoom();
}
function placeUnzoom() {
  $('unzoom').style.left = `${svg.getBoundingClientRect().left - svg.parentElement.getBoundingClientRect().left + 10}px`;      // (the square's top left: the world's bar has the right)
}
addEventListener('erb-room', () => { if (L) placeUnzoom(); });
function zoom(id) { if (zoomed === id || !L) return; zoomed = id; rowOrder = []; showView(); }
$('unzoom').addEventListener('click', () => zoom(null));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && zoomed && !Card.isOpen()) zoom(null); });
function targetOf(t, now) {
  const p = t.p, s = sizeOf(p);
  if (zoomed && !inTheRide(p)) return parkedAt(p, s);
  if (p.where === 'riding' && p.seat !== null) { const st = rides.get(p.at); if (st) return { ...st.seat(p.seat, now / 1000), seated: true }; }
  // On the way out: still in their seat while the ride brings it home (frame: travel), then along the ride's exit path, as far as the world's seconds
  // left in the stage say (drawing; the stage is the world's). Somebody who stepped off at home walks to the path; one the page never saw seated is put on it.
  if (p.where === 'exiting') {
    const a = t.aboard, st = a && !t.off && rides.get(a.ride);
    if (st) return { ...st.seat(a.seat, now / 1000), seated: true };
    const e = exitPath(L.rides.get(p.at)), c = countdownOf(p), u = c ? Math.max(0, Math.min(1, 1 - c.left / c.total)) : 0;
    return { x: e.x0 + (e.x1 - e.x0) * u, y: e.y0 + (e.y1 - e.y0) * u - headAbove(s), r: 0, s, pose: 'walk', seated: false, jump: !t.aboard };
  }
  const counter = p.where === 'riding' ? null : counterOf(p);
  if (counter) return { x: counter.x, y: counter.y - headAbove(s), r: 0, s, pose: 'walk', seated: false };
  const at = L.stand.get(p.id) ?? greenAt(p);
  return { x: at.x, y: at.y - headAbove(s), r: 0, s, pose: at.watching ? 'wave' : p.where === 'queue' ? 'wait' : 'walk', seated: false, turned: !!at.turned };
}

// ------------------------------------------------------------------------------------------------ what a thing's hover says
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
const Facts = factsBar({ tools: await loadTools(), words, view: () => view, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), bar: $('world-facts'), watch: true });
// Its counts stand in the page's own row of controls, which takes a second line where the page is narrow (fair.css .tools): the list a count opens is under that row.
function placeFacts() {
  const top = Math.max(8, Math.round($('world-facts').getBoundingClientRect().bottom) + 8), box = $('facts-pop');
  box.style.top = `${top}px`; box.style.maxHeight = `calc(100vh - ${top + 12}px)`;
}
for (const moves of ['erb-room', 'resize', 'scroll']) addEventListener(moves, placeFacts, { passive: true });
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
const linksOf = (id) => view.links.filter((l) => l.subject === id || l.object === id).map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded' }));
// What the pointer is on has its links drawn; with nothing pointed at, the one picked has (owner, 2026-12-19: "The click in the fair should select that
// thing - and it should have an edit pencil just like the main world graph"). A click picks a person, a ride or a stand, a click on it again or on the
// ground lets it go, and the graph beside the stop picks the same one: ../street/scene/pick.js, the same in every visualizer. Its card is its pencil's.
let lastChosen = null;
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (at, chosen) => {
  if (face === 'board' && plan) Board.render(view, plan, at);          // (the board shows the same pick)
  // (a ride picked by any road, not only by a click on its building, is shown alone in its square: once, when it becomes the one picked, never because the pointer is over it)
  if (chosen !== lastChosen) { lastChosen = chosen; if (chosen && face === 'picture' && L?.rides.has(chosen)) zoom(chosen); }
  if (!at) return Links.show([], null);
  const lines = linksOf(at);
  Links.show(lines, [at, ...lines.flatMap((l) => [l.s, l.o])]);
} });
const point = (id) => Pick.point(id), pick = (id) => Pick.pick(id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
function wire(id, t) {
  t.g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  t.g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
  t.g.addEventListener('pointerdown', (e) => startDrag(id, t, e));
}
// The rides and the stands are pointed at and opened too.
// (a ride is also its height board, which stands in front of the ride's cars and so is not inside it)
const rideOrStand = (target) => target.closest?.('.ride, .vendor') ?? (target.closest?.('.height-board[data-board]') ? svg.querySelector(`.ride[data-ride="${CSS.escape(target.closest('.height-board').dataset.board)}"]`) : null);
svg.addEventListener('pointerover', (e) => { if (drag) return; const el = rideOrStand(e.target); if (el && Pick.hovered() !== el.dataset.thing) point(el.dataset.thing); });
svg.addEventListener('pointerout', (e) => { if (drag) return; const el = rideOrStand(e.target); if (el && !el.contains(e.relatedTarget) && !e.relatedTarget?.closest?.('.height-board')) point(null); });
// (a press on a person is held by the scene until it ends, so the click after it is the scene's own: that press picked, or was a drag)
svg.addEventListener('click', (e) => {
  if (e.target === svg || e.target.closest?.('.pencil, .person')) return;
  const el = rideOrStand(e.target);
  if (el) { pick(el.dataset.thing); if (el.matches('.ride')) zoom(el.dataset.thing); } else if (Pick.picked()) pick(null);
});

let drag = null;
const hint = mk('text', { class: 'drop-hint' }, layers.hint);
function dropAt(e) {
  const ride = under(e, '[data-ride]')?.dataset.ride ?? null, vendor = !ride ? (under(e, '[data-vendor]')?.dataset.vendor ?? null) : null;
  const green = !ride && !vendor && !!under(e, '[data-green]');
  return { ride, vendor, green };
}
function startDrag(id, t, e) {
  if (e.button !== 0 || drag) return;
  e.preventDefault(); e.stopPropagation();
  errands.delete(id);
  drag = { id, t, pointer: e.pointerId, start: toSvg(e), from: { x: t.hx, y: t.hy }, moved: false };
  svg.setPointerCapture(e.pointerId);
}
svg.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  const at = toSvg(e), dx = at.x - drag.start.x, dy = at.y - drag.start.y;
  if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; drag.t.g.classList.add('dragging'); point(null); }
  if (!drag.moved) return;
  drag.t.hx = drag.from.x + dx; drag.t.hy = drag.from.y + dy;
  const d = dropAt(e);
  for (const el of svg.querySelectorAll('[data-ride], [data-vendor]')) el.classList.toggle('drop', el.dataset.ride === d.ride || (!!d.vendor && el.dataset.vendor === d.vendor));
  svg.querySelector('[data-green]')?.classList.toggle('drop', d.green);
  const person = labelOf(drag.id);
  hint.textContent = d.ride ? words('fair-drop-ride', { person, ride: labelOf(d.ride) }) : d.vendor ? words('fair-drop-vendor', { person, vendor: labelOf(d.vendor) }) : d.green ? words('fair-drop-green', { person }) : '';
  hint.setAttribute('x', (at.x + 16).toFixed(1)); hint.setAttribute('y', (at.y - 18).toFixed(1));
});
async function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { id, t, moved } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
  t.g.classList.remove('dragging'); hint.textContent = '';
  drag = null;
  if (!moved) { if (e.type === 'pointerup') pick(id); return; }
  const d = e.type === 'pointerup' ? dropAt(e) : null, fall = ['riding', 'exiting'].includes(t.p?.where) ? null : land(t);      // (a rider on a ride is carried on in their seat)
  try { await new Promise((done) => setTimeout(done, fall?.ms ?? 0)); if (d) await moveTo(id, d); } catch (err) { console.error(err); say(err.message); } finally { if (t.fall === fall) t.fall = null; }
}
// Whoever is let go comes down onto the ground under the place they were let go at, stands there until the world has answered, and walks from there to where its answer puts
// them (2027-01-01: they went back to the green first, or were at the height board at once). It is a fall of a fifth of a second and no more, over before the world is told:
// nobody floats down through the sky and the ride (owner, 2026-12-23).
function land(t) {
  const ground = QUEUE_Y - headAbove(t.s), ms = t.hy + headAbove(t.s) < FLOOR + 20 ? Math.min(200, 12 * Math.sqrt(ground - t.hy)) : 0;
  t.fall = { from: t.hy, to: ms ? ground : t.hy, at: performance.now(), ms }; t.dropped = true;
  return t.fall;
}
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

// Dropped on a ride (or its line), a person takes a turn on it, said to the world in one change: a new turn, whose it is, on which ride, when they joined
// (the world's now, to the second), and, when the ride has a line (a turn of it the world says is in the line or at the height check), whose turn they
// stood behind: the last of that line. Everything else about the turn is the world's to work out (notes/the-fair-turns-and-its-board.md). A turn of
// theirs still waiting (in a line, at a check, or with no time) is given up first: it leaves the world, and whoever stood behind it stands behind the one
// it stood behind. A rider on a ride or on the way out stays there (the hint says so). Dropped on a stand they bought from it; on the green they leave
// whatever line they are in. Each is the world's own fact, stated or taken back (only stated facts can be).
async function moveTo(id, { ride, vendor, green }) {
  if (ride) await sayWhy();
  const T = plan.terms, q = plan.people.find((x) => x.id === id), turn = q?.turn ?? null;
  if (turn && ['riding', 'exiting'].includes(turn.stage) && (ride || vendor || green)) { say(words('fair-drop-on-ride', { person: labelOf(id), ride: labelOf(turn.on) })); return; }
  // (a turn still waiting, or one the ride turned away, holds its rider at the ride: dragged off, it is given up; one dragged to another ride keeps
  // the turned-away one, as the record of it, and the new turn puts them there)
  const waiting = !!turn && (['queuing', 'qualifying'].includes(turn.stage) || turn.noTime || (turn.stage === 'turnedAway' && !ride));
  const ops = [];
  if (waiting && (green || vendor || (ride && ride !== turn.on))) ops.push(...leaveLine(turn));
  if (ride && !(waiting && ride === turn.on)) ops.push(...takeTurn(id, ride));
  const mine = (property) => view.links.filter((l) => l.property === property && l.subject === id && l.stated);
  if (vendor) {
    if (!view.links.some((l) => l.property === T.boughtFrom && l.subject === id && l.object === vendor)) ops.push({ op: 'state', subject: id, property: T.boughtFrom, object: vendor });
    for (const l of mine(T.queuesFor)) if (l.object === vendor) ops.push({ op: 'unstate', subject: id, property: T.queuesFor, object: vendor });
  } else if (green) {
    for (const l of mine(T.queuesFor)) ops.push({ op: 'unstate', subject: id, property: T.queuesFor, object: l.object });
  }
  if (ops.length) await edit(ops);
}
// What a ride's turning somebody away is read from, in the world before a turn is stated: that it did, for which of its two reasons, and the limit it checked them
// against. A world filled by hand can hold a turn's stages without them, and then nothing in it says why. What the world has stays as it is, a class kept out too.
async function sayWhy() {
  const T = plan.terms, has = (id) => view.definitions?.some((d) => d.ClassDefinitionId === id) || view.classes?.some((c) => c.id === id) || view.properties.some((p) => p.PropertyId === id);
  const lacking = has(T.turn) ? [T.turnedAway, T.tooShort, T.tooTall, T.checkedMin, T.checkedMax].filter((id) => !has(id)) : [];
  if (lacking.length) await edit([{ op: 'bring', terms: lacking }]);
}
function takeTurn(id, ride) {
  const T = plan.terms, now = worldNow();
  const label = words('fair-turn-label', { person: labelOf(id), ride: labelOf(ride), time: now ? clockTime(now) : '' });
  // (the last of the ride's line: of its turns the world says are in the line or at the check, the one with the most turns ahead of it)
  const line = plan.turns.filter((t) => t.on === ride && (t.stage === 'queuing' || t.stage === 'qualifying')).sort((a, b) => (b.ahead ?? 0) - (a.ahead ?? 0));
  return [
    { op: 'join', label },
    { op: 'state', subjectNamed: label, property: 'isA', object: T.turn },
    { op: 'state', subjectNamed: label, property: T.of, object: id },
    { op: 'state', subjectNamed: label, property: T.on, object: ride },
    ...(now ? [{ op: 'state', subjectNamed: label, property: T.joined, value: now }] : []),
    ...(line.length ? [{ op: 'state', subjectNamed: label, property: T.behind, object: line[0].id }] : []),
  ];
}
function leaveLine(turn) {
  const T = plan.terms, stated = (s, o) => view.links.some((l) => l.property === T.behind && l.subject === s && l.object === o && l.stated);
  const before = view.links.find((l) => l.property === T.behind && l.subject === turn.id && l.stated)?.object ?? null;
  const after = plan.turns.filter((t) => stated(t.id, turn.id)).map((t) => t.id);
  return [...(before ? after.map((t) => ({ op: 'state', subject: t, property: T.behind, object: before })) : []), { op: 'leave', id: turn.id }];
}
// The world's now, to the second: the engine's reading of its clock (the world's WorldNow), moved on at the clock's speed since the page looked (drawing).
function worldNow() { return worldNowOf(view?.clock, lookedAt); }
async function edit(ops) {
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}

// ------------------------------------------------------------------------------------------------ the timed ride
// The world's seconds left on a rider's ride (its derived secondsLeft), counted down between two looks at the clock's speed while the clock runs, and
// standing still while it is stopped, for as long as the world says the rider is still on the ride (its derived rideIsOn, of which StillRiding is
// concluded). When it reaches zero the page looks again (a reading, never a write): the world then says the ride is off, and that they finished.
const countdownOf = (p) => {
  const t = p?.turn;
  if (!t || !['queue', 'check', 'riding', 'exiting'].includes(p.where) || t.left == null || !t.length) return null;
  const r = plan.rides.find((x) => x.id === p.at);
  if (!r) return null;
  return { ride: r, stage: t.stage, total: t.length, left: t.left - passed(view?.clock, lookedAt) };
};
let lookingAtTheEnd = 0;
const atTheEnd = () => { if (performance.now() - lookingAtTheEnd > 1000) { lookingAtTheEnd = performance.now(); guard(); } };

// "Rode the Comet ✓": a moment over a rider who has just ridden something (a ride the world did not say they had ridden at the last look: finished,
// as the world concludes, or a hasRidden stated anywhere).
const moments = new Map();        // person id -> { text, until, g }
let riddenBefore = null;
function noteRidden() {
  const now = new Set(plan.people.flatMap((p) => p.ridden.map((r) => `${p.id}|${r}`)));
  if (riddenBefore) for (const k of now) if (!riddenBefore.has(k)) { const [who, ride] = k.split('|'); moments.set(who, { text: words('fair-rode', { ride: labelOf(ride) }), until: performance.now() + 4000 }); }
  // (a ride the plan does not see at this look, its kind or the Subclass rule being switched out, is not a ride nobody has ridden: what was ridden of it
  // stays ridden when it comes back, and nobody who finished long ago is noted again; Small Worlds films, 2026-12-21)
  const known = new Set(plan.rides.map((r) => r.id));
  riddenBefore = new Set([...now, ...[...(riddenBefore ?? [])].filter((k) => !known.has(k.split('|')[1]))]);
  const list = $('ridden'), done = plan.people.filter((p) => p.ridden.length);
  list.hidden = !done.length;
  list.innerHTML = done.length ? `<b title="${esc(words('fair-ridden-title'))}">${esc(words('fair-ridden'))}</b> `
    + done.map((p) => `<span class="rode" data-person="${esc(p.id)}">${esc(p.label)}: ${p.ridden.map((r) => esc(labelOf(r))).join(', ')}</span>`).join(' · ') : '';
}

const rings = new Map();          // person id -> the countdown drawn over them (the shared ring, ../street/scene/countdown.js: the Garage's jobs wear it too)
function paintCountdowns() {
  for (const [id, ring] of rings) if (!things.has(id)) { ring.remove(); rings.delete(id); }
  // (a rider hung upside down under a car on its way back has its ring held up clear of the ride's name plate; the riders of one ride are held up by the same
  // amount, the most any of them needs, so their rings stay the seats' distance apart and never overlap)
  const lift = new Map();
  for (const th of things.values()) {
    const p = th.p;
    if (p?.where !== 'riding' || th.hx === null || !countdownOf(p)) continue;
    lift.set(p.at, Math.min(lift.get(p.at) ?? 0, PLATE_TOP - 3 - (17 * th.s + RING_PAD) - th.hy));
  }
  for (const [id, th] of things) {
    const p = th.p, c = p && th.hx !== null ? countdownOf(p) : null;
    let ring = rings.get(id);
    if (!c) { if (ring) { ring.remove(); rings.delete(id); } continue; }
    if (!ring) {
      ring = countdownRing(layers.timers, { cls: 'countdown', data: { countdown: id } }); rings.set(id, ring);
      // The ring's pencil opens the card of the rider's current turn (the one the ring counts), as a ride's or a person's pencil opens theirs.
      ring.pencil = pencil(ring.g, { x: 0, y: 0, r: 8, label: '', open: (el) => { const turn = things.get(id)?.p?.turn; if (turn) Card.show(turn.id, el); } });
    }
    ring.pencil.querySelector('title').textContent = `Edit ${things.get(id).p.turn.label}`;
    ring.pencil.setAttribute('aria-label', `Edit ${things.get(id).p.turn.label}`);
    ring.g.dataset.stage = c.stage;
    // (its pencil shows only while the rider is pointed at, is picked, or has this turn's card open: owner, 2026-12-23, "the pencils should only show up on hover")
    ring.g.classList.toggle('pencil-on', Pick.hovered() === id || Pick.picked() === id || (Card.isOpen() && Card.shownFor() === things.get(id).p.turn.id));
    const left = Math.max(0, Math.ceil(c.left));
    const r = 17 * th.s + RING_PAD, y = p.where === 'riding' ? th.hy + lift.get(p.at) : th.hy;
    ring.paint({ x: th.hx, y, r, frac: c.left / c.total, text: String(left), title: words('fair-stage-title', { person: p.label, ride: c.ride.label, stage: words(`fair-stage-${c.stage}`), n: left }) });
    ring.g.dataset.left = String(left);
    // (beside the ring, clear of the rider's body: every point of it is the rider's to click)
    ring.pencil.setAttribute('transform', `translate(${(r * 0.72 + 14).toFixed(1)} ${(-r * 0.72 - 14).toFixed(1)})`);
    if (c.left <= 0) atTheEnd();
  }
  for (const [id, m] of moments) {
    const th = things.get(id), left = m.until - performance.now();
    if (left <= 0 || !th || th.hx === null) { m.g?.remove(); moments.delete(id); continue; }
    if (!m.g) { m.g = mk('g', { class: 'moment', 'data-moment': id }, layers.timers); const t = mk('text', {}, m.g); t.textContent = m.text; }
    const rise = (1 - left / 4000) * 30;
    m.g.setAttribute('transform', `translate(${th.hx.toFixed(1)} ${(th.hy - 30 * th.s - 12 - rise).toFixed(1)})`);
    m.g.setAttribute('opacity', Math.min(1, left / 800).toFixed(2));
  }
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
// Somebody the Fair does not draw, dragged out of its list onto a stand, bought from it (the picture is the editor): the world then says who they are (a
// buyer is a person) and they come in through the gate and walk to the counter. A press that does not move opens their card.
function fromList(b, e) {
  dragOutOfList(b, e, {
    onto: (ev) => under(ev, '[data-vendor]')?.dataset.vendor ?? null,
    show: (vendor) => { for (const el of svg.querySelectorAll('[data-vendor]')) el.classList.toggle('drop', el.dataset.vendor === vendor); },
    drop: (id, vendor) => edit([{ op: 'state', subject: id, property: plan.terms.boughtFrom, object: vendor }]).catch((err) => { console.error(err); say(err.message); }),
    press: (id, el) => Card.show(id, el),
  });
}
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('fair-carried'), headingTitle: words('fair-carried-title'),
    itemTitle: (p) => words('fair-carried-item', { name: p.label }), onPress: fromList,
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('fair-carried-kinds-title'))}">${esc(words('fair-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
}

// ------------------------------------------------------------------------------------------------ the two faces: the picture and the board
// A switch on the page (owner, 2026-12-22: "a dashboard ... within the fair visualizer"): the picture, or the board (board.js), kept in the address
// (?face=board) so a film and F5 land on it. A pick is one pick on both, and on the graph beside the stop; a rule switched on the board is the gear's op.
let face = new URLSearchParams(location.search).get('face') === 'board' ? 'board' : 'picture';
const WorldTools = await loadTools();
// (the explainer every page of the world opens, on the Dashboard's worked-out values: dropfact.js; its marks are taken after each drawing of the Dashboard)
const explain = () => explainMarks(async (method, url) => { const res = await fetch(url, { method, headers: headers() }); const json = await res.json(); if (!res.ok) throw new Error(json.error || `${url} answered ${res.status}`); return json; }).catch((e) => console.error(e));
const Board = makeBoard({ root: $('board'), words: (k, v) => words(k, v), why: (at) => whyIcon(at, words('explain-icon')), heldBy: (v, ruleId) => WorldTools.picks(v).byId.get(`rule:${ruleId}`)?.heldBy ?? [], onPick: (id, rule) => {
  if (rule) edit([{ op: 'rule', rule: rule.rule, on: rule.on }]).catch((err) => { console.error(err); say(err.message); });
  else { Pick.pick(id); if (face === 'board' && plan) { Board.render(view, plan, Pick.picked()); explain(); } }
} });
function setFace(next) {
  face = next === 'board' ? 'board' : 'picture';
  document.querySelector('main .scene').hidden = face === 'board';
  $('board').hidden = face !== 'board';
  document.documentElement.classList.toggle('face-board', face === 'board');      // (fair.css: on the Dashboard the world's counts scroll away with the page's head)
  for (const b of document.querySelectorAll('#faces [data-face]')) b.setAttribute('aria-selected', String(b.dataset.face === face));
  const u = new URL(location.href);
  if (face === 'board') u.searchParams.set('face', 'board'); else u.searchParams.delete('face');
  history.replaceState(null, '', u);
  if (face === 'board' && plan) { Board.render(view, plan, Pick.picked()); explain(); }
}
for (const b of document.querySelectorAll('#faces [data-face]')) b.addEventListener('click', () => setFace(b.dataset.face));
setInterval(() => { if (face === 'board') Board.tick(); }, 1000);

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
async function look() {
  const res = await fetch('/api/world', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/world answered ${res.status}`);
  lookedAt = steadyReadAt(view?.clock, lookedAt, next.clock, Date.now()); view = next;      // (the page's clock never goes back between two looks: a board put up then would begin before the last)
  const p = fairPlan(view, BINDINGS), key = JSON.stringify([p, view.links, view.isA, view.values, view.world?.Label, view.texts?.['fair-title']]);
  Card.lookAgain();
  Facts.render();
  for (const b of document.querySelectorAll('#faces [data-face]')) { b.textContent = words(`fair-face-${b.dataset.face}`); b.title = words('fair-face-title'); }
  if (face === 'board') { Board.render(view, p, Pick.picked()); explain(); }
  if (key === seen) return;
  Bar.lookAgain();                                   // (the world changed: the bar's counts and who could join with it)
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });      // (what the world holds, in words, under the picture: widgets/notes.js)
  const drawn = (q) => [q.rides.map((r) => [r.id, r.kind, r.label, r.minHeight, r.maxHeight, r.boards, r.rideSeconds, r.busy, ...[r.tooShort, r.tooTall, r.noTime, r.unsaid].map((who) => who.map((id) => { const t = q.people.find((p) => p.id === id).turn; return [id, t.min, t.max]; }))]), q.vendors.map((v) => [v.id, v.kind, v.label])];
  const gateOf = (q) => (q.park ? labelOf(q.park) : '');
  const relayout = !plan || JSON.stringify([...drawn(p), gateOf(p)]) !== JSON.stringify([...drawn(plan), plan.gate]);
  seen = key; plan = p; plan.world = view.world?.Label; plan.gate = gateOf(p);
  $('title').textContent = words('fair-title');
  $('lede').textContent = words('fair-lede');
  document.title = `${words('fair-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('fair-none', { world: view.world?.Label ?? '', ride: classLabel(plan.terms.ride), vendor: classLabel(plan.terms.vendor) }) : '';
  const keep = new Map([...rides].map(([id, st]) => [id, { dist: st.dist, a: st.a }]));      // (where each ride has got to: a ride drawn again goes on from there)
  layout();
  if (relayout || !rides.size) drawStatic();
  else for (const r of plan.rides) { const st = rides.get(r.id); st.g.querySelector(':scope > title').textContent = describe(r.id); }
  for (const [id, d] of keep) { const st = rides.get(id); if (!st) continue; if (d.dist !== undefined) st.dist = d.dist; if (d.a !== undefined) st.a = d.a; }
  for (const v of plan.vendors) { const el = svg.querySelector(`[data-vendor="${CSS.escape(v.id)}"] > title`); if (el) el.textContent = describe(v.id); }
  syncPeople(); carriedList(); noteRidden();
  showView();
  Pick.sync((id) => things.has(id) || L.rides.has(id) || L.vendors.has(id));     // (one gone from the world is let go)
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
setInterval(guard, 2500);

// ------------------------------------------------------------------------------------------------ the scene's motion
// The rides turn, people ease to where they are meant to be (walking, their legs swinging), riders are carried in their seats, onlookers wave.
const scene = { svg, layers, defs, people, anchorOf, L: null };
function anchorOf(id) {
  const t = things.get(id);
  if (t && t.hx !== null) return { x: t.hx, y: t.hy, r: 17 * t.s + 2 };
  const r = L?.rides.get(id);
  if (r) return { x: r.cx, y: r.kind === 'wheel' ? FLOOR - HUB_UP : FLOOR - 150, r: 18 };
  const v = L?.vendors.get(id);
  if (v) return { x: v.cx, y: FLOOR - 96, r: 20 };
  return null;
}
Links.install(scene);
// The motion follows the world's own clock (owner, 2026-12-20: "the fair needs to stop the rides. The problem is rides going when time is stopped"):
// what moves as time passes (the rides, the riders in them, the walking, strolling and waving) moves by the world's seconds, the clock's speed times
// the seconds outside it (at most 10 a second, so a fast clock stays something to watch), and stands still while the clock is stopped. A world with
// no clock has no time of its own, and moves as the time outside it. The clouds drift and the bulbs twinkle whatever the clock says: they are no time.
// (The clock is the world's answer, view.clock, as the countdowns read it: no second clock here.)
const pace = () => { const c = view?.clock; if (!c) return 1; return c.running ? Math.max(0, Math.min(10, Number(c.speed) || 0)) : 0; };
// (the first frame moves nothing: the time since the page was loaded is not a frame's time, and counted as one, up to a tenth of a second times the clock's
// speed, it turned the Big Wheel 9 degrees at once at a clock running ten times, where a frame turns it 1.5; the Garage had the same clock)
let last = null, motion = 0;
function frame(now) {
  const dt = last === null ? 0 : Math.min(0.1, (now - last) / 1000); last = now;
  const t = now / 1000, still = pace() === 0;
  motion += dt * pace();
  const mt = motion, mnow = mt * 1000;
  for (const c of svg.querySelectorAll('.cloud')) {
    const x = ((Number(c.dataset.x) + t * Number(c.dataset.speed)) % (L ? L.W + 160 : 1200)) - 80;
    c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
  }
  // Who is still in a ride whose turn is on the way out: the ride brings the nearest of them home (travel), and they step off once it rests there.
  const homeSeat = new Map();
  for (const [, th] of things) {
    const p = th.p;
    if (!p) continue;
    if (p.where === 'riding' && p.seat !== null) { th.aboard = { ride: p.at, seat: p.seat }; th.off = false; th.offAt = null; }
    else if (!(p.where === 'exiting' && th.aboard?.ride === p.at)) th.aboard = null;
    const a = th.aboard, st = a && rides.get(a.ride);
    // (a ride resting at home waits there for a rider beside the one who stepped off whose own ride ends within HOLD_SECONDS: Max, boarded a check after
    // his mother, steps off with her car still at the exit, not after it has gone round again)
    if (st && p.where === 'riding' && st.resting && st.left(a.seat) === 0 && (countdownOf(p)?.left ?? Infinity) <= HOLD_SECONDS) { if (!homeSeat.has(a.ride)) homeSeat.set(a.ride, a.seat); continue; }
    if (!st || p.where !== 'exiting' || th.off) continue;
    if (st.left(a.seat) === 0) { if (th.offAt == null) th.offAt = mnow + STEP_OFF_MS; else if (mnow >= th.offAt) { th.off = true; continue; } }
    const cur = homeSeat.get(a.ride);
    if (cur === undefined || st.left(a.seat) < st.left(cur)) homeSeat.set(a.ride, a.seat);
  }
  for (const [id, st] of rides) { const home = homeSeat.get(id) ?? null; st.frame(mt, dt * pace(), home, dt); st.resting = home !== null && st.left(home) === 0; }
  for (const [, th] of things) {
    if (!th.p || !L) continue;
    const want = targetOf(th, mnow);
    th.seated = want.seated;
    th.g.classList.toggle('seated', want.seated);
    let speed = 0;
    if (th.fall && drag?.t !== th) {
      // (let go, and the world has not answered yet: onto the ground under where they were let go, and there they stand)
      const u = th.fall.ms ? Math.min(1, (performance.now() - th.fall.at) / th.fall.ms) : 1;
      th.hy = th.fall.from + (th.fall.to - th.fall.from) * u * u; th.r = 0; th.settled = false;
    } else if (drag?.t !== th) {
      // (a person newly drawn comes in from the right of the green, the side the list of what is not drawn is on: owner, 2026-12-23, Gran "walks in from
      // the left side, and it takes about 10 seconds. If we have her walk in from the right we can probably cut 3-4 seconds")
      if (th.hx === null) { th.hx = th.fresh ? L.W - 30 : want.x; th.hy = th.fresh ? GREEN_TOP + 14 - headAbove(want.s) : want.y; th.s = want.s; th.fresh = false; }
      // Up on a ride (on its car, its track, a seat) and meant to stand on the ground (in its line, at its height board, beside it under a sign): they are there at
      // once, never floating down through the sky and the ride to get there (owner, 2026-12-23: "When he steps up to the board, there is a glitch"). Somebody let
      // go up there has landed already (land); somebody stepping off a ride that has come home walks down from it.
      if (!want.seated && !th.aboard && th.hy + headAbove(th.s) < FLOOR + 20) { th.hx = want.x; th.hy = want.y; th.s = want.s; }
      if (want.parked && !th.dropped) { th.hx = want.x; th.hy = want.y; th.s = want.s; th.r = 0; }      // (at the bottom at once: nobody walks the length of the fair, but whoever was let go in the square walks to their place in it)
      // Off the ride and onto its way out: they step off at the exit at once, never walking back through the ride and over its name plate.
      if (want.jump && Math.hypot(want.x - th.hx, want.y - th.hy) > 40) { th.hx = want.x; th.hy = want.y; th.s = want.s; }
      const d = Math.hypot(want.x - th.hx, want.y - th.hy);
      if (d < 3 || still || want.seated) th.dropped = false;
      if ((want.seated && th.settled) || still) { th.hx = want.x; th.hy = want.y; th.settled = want.seated; }      // (stopped: put where they are, no walking)
      else {
        // walking pace on the ground; a quicker glide into a seat, after which the rider is carried with it
        const step = Math.min(d, dt * pace() * (want.seated ? 260 : 115));
        if (d > 0.01) { th.hx += ((want.x - th.hx) / d) * step; th.hy += ((want.y - th.hy) / d) * step; }
        speed = step / Math.max(dt * pace(), 0.001);
        th.settled = want.seated && d < 3;
      }
      if (!want.seated) th.settled = false;
      th.s = still ? want.s : th.s + (want.s - th.s) * Math.min(1, dt * pace() * 4);
      const turn = ((((want.r - th.r) % 360) + 540) % 360) - 180;       // the short way round (a coaster's car goes over the top of its loop)
      th.r = (want.seated && th.settled) || still ? want.r : th.r + turn * Math.min(1, dt * pace() * 8);
    }
    const walking = !want.seated && speed > 8;
    const bob = walking ? Math.abs(Math.sin(mnow / 120)) * -2 : want.seated || want.parked ? 0 : Math.sin(mnow / 700 + th.p.id.length) * 0.6;
    th.g.setAttribute('transform', `translate(${th.hx.toFixed(1)} ${(th.hy + bob).toFixed(1)}) rotate(${th.r.toFixed(1)}) scale(${th.s.toFixed(3)})`);
    const swing = walking ? Math.sin(mnow / 120) * 24 : 0;
    const legs = want.seated && want.pose === 'hold' ? 70 : swing;
    th.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${legs.toFixed(1)})`);
    th.parts.legR.setAttribute('transform', `translate(4 33) rotate(${(want.seated ? legs : -swing).toFixed(1)})`);
    let armL = walking ? swing : 18, armR = walking ? -swing : -18;
    if (want.pose === 'wheee') { armL = 160 + Math.sin(mnow / 150) * 12; armR = -160 - Math.sin(mnow / 150) * 12; }
    else if (want.pose === 'wave') armR = -150 + Math.sin(mnow / 160) * 22;
    else if (want.pose === 'hold') { armL = -40; armR = 40; }
    if (th.p.holds.length && !walking && want.pose !== 'wheee') armL = 30;
    th.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${armL.toFixed(1)})`);
    th.parts.armR.setAttribute('transform', `translate(9 17) rotate(${armR.toFixed(1)})`);
    const e = errands.get(th.p.id);
    if (e && drag?.t !== th) {
      const at = Math.hypot(want.x - th.hx, want.y - th.hy) < 3;
      if (e.phase === 'go' && at) { e.phase = 'hand'; e.until = performance.now() + HAND_MS; }
      else if (e.phase === 'hand' && performance.now() >= e.until) errands.delete(th.p.id);
    }
    th.g.classList.toggle('errand-go', errands.get(th.p.id)?.phase === 'go');      // (they hold nothing yet)
  }
  for (const [id, { arm, offer }] of vendorArms) {
    const handing = [...errands.values()].some((x) => x.vendor === id && x.phase === 'hand');
    arm.setAttribute('transform', `translate(10 18) rotate(${handing ? 64 + Math.sin(performance.now() / 90) * 6 : 20})`);
    offer.setAttribute('display', handing ? 'inline' : 'none');
  }
  paintCountdowns();
  paintChecks(mnow);
  Links.paint();
  requestAnimationFrame(frame);
}

// For the tests: the plan, where each person's head is now and where it is meant to be, where each ride is, and what is drawn on hover.
window.fair = {
  plan: () => plan,
  at: (id) => { const th = things.get(id); if (!th || th.hx === null) return null; const w = targetOf(th, motion * 1000); return { x: th.hx, y: th.hy, tx: w.x, ty: w.y, seated: !!th.seated, settled: !!th.settled, s: th.s }; },
  rideAt: (id) => { const s = L?.rides.get(id) ?? L?.vendors.get(id); return s ? { x: s.x, w: s.w, cx: s.cx } : null; },
  point, pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  zoom: (id) => zoom(id), zoomed: () => zoomed,
  // light exactly the chosen facts, [[subject, property, object], ...], and nothing else, until lightLinks([]) lets them go (street/widgets/links.js)
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  // the three counts' lists (street/scene/factsbar.js): open('stated' | 'follows' | 'defined') opens one, pin(key) keeps a line lit (a fact's key is 'subject|property|object'), facts() is what they hold
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  moveTo: (id, where) => moveTo(id, where),
  // the two faces: face('board') or face('picture'), and which is shown
  face: (f) => (f ? setFace(f) : face),
  // the wheel's turn now (degrees) and the world seconds the scene has moved: a stopped clock holds both still
  wheelTurn: (id) => { const st = rides.get(id); return st?.angle ? (st.angle(motion) * 180) / Math.PI : null; },
  motion: () => motion,
  countdown: (id) => { const el = svg.querySelector(`[data-countdown="${CSS.escape(id)}"]`); return el ? Number(el.dataset.left) : null; },
  errand: (id) => { const e = errands.get(id); return e ? { vendor: e.vendor, phase: e.phase } : null; },
  moment: (id) => svg.querySelector(`[data-moment="${CSS.escape(id)}"] text`)?.textContent ?? null,
};
guard().then(() => { setFace(face); requestAnimationFrame(frame); });
