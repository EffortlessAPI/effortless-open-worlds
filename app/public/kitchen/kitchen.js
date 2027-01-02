// The Kitchen (see index.html): a restaurant kitchen seen from the pass, drawn from the world's own answer (GET /api/world). What it draws is plan.js's, from
// the terms the catalog binds to its widgets (GET /api/visualizers/Kitchen); this file draws the plan and keeps it moving: the pots steam, the cooks stir,
// the heat lamps glow, the vans idle at the delivery door, and a dish that is somebody else's now slides along the pass to their stove. Nothing is stored here
// and nothing about the facts is decided here. A change to the world (any page, the graph beside a stop) is picked up within a couple of seconds.
//
// What it writes, each through POST /api/world/edit, the pages' own way: an ingredient dragged off a dish's ticket is no longer needed by it; one dragged from
// the pantry (or another ticket) onto a dish is; a dish (or its ticket) dragged onto a cook is handed to them: they cook it, and nobody else does. A van wears the time it is due and how late the
// world says it is (the world works that out on its own clock: a supplier past its due time that has not arrived is late, and the dishes that depend on it are
// at risk); the button on a late van's banner says it arrived (one fact, "has arrived"). A click on a van only picks it and draws its lines.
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
import { kitchenPlan } from './plan.js';
import { worldNowOf, clockFace, paintClockFace } from '../street/scene/clock.js';
import { clockTime } from '../time-words.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the Kitchen draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn. A catalog that does not
// answer is an error, never a kitchen with words of its own.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/Kitchen'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/Kitchen answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
// The picture reads top to bottom, right to left, so the world's lines (a ticket depends on a supplier, a cook relies on one, a supplier supplies an
// ingredient, a dish needs one, a dish is cooked by a cook) cross as little as they can: the tickets hang across the TOP over the dishes on the pass; the
// stoves and the staff are along the BOTTOM, each under the dishes they cook; the pantry is in the MIDDLE, at the right end of the kitchen; and the delivery
// door and the vans are down the RIGHT, the first van at the top right, the next below it (never at the bottom).
const CEIL = 44, PASS_Y = 268, PASS_FRONT = 308, TICKET_TOP = 50, GANTRY = PASS_Y - 68, DY = 261, FEET = 470 + DY, FLOOR = 440 + DY, H = 752;
const K_X = 24, PANTRY_W = 300, STOVE_MIN = 270, FREE_W = 230, SLOT = 156, DOOR_W = 100, YARD_W = 252, VAN_Y0 = 280, VAN_PITCH = 190, VAN_PITCH_TIGHT = 128, SHELF_PITCH = 128;
// three vans or more stand closer, so the yard is no taller than the pantry's shelves need
const vanPitch = (n) => (n > 2 ? VAN_PITCH_TIGHT : VAN_PITCH);
const PERSON = 1.6, COOK_W = 112, HEAD_ABOVE_FEET = 45 * PERSON + 2;
const PAINT = { farm: '#4f9a58', bakery: '#e3a15a', supplier: '#3d7cc9' };

const svg = $('kitchen');
const layers = {};
for (const name of ['back', 'room', 'stoves', 'pots', 'people', 'pass', 'dishes', 'yard', 'vans', 'front', 'links', 'link-words', 'drag']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
mk('circle', { r: 16 }, mk('clipPath', { id: 'face' }, defs));
mk('circle', { cx: 0.5, cy: 0.5, r: 0.46 }, mk('clipPath', { id: 'round', clipPathUnits: 'objectBoundingBox' }, defs));   // an emoji picture as a round sticker
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5], ['warn', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const grad = (id, stops, attrs = { x1: 0, y1: 0, x2: 0, y2: 1 }) => { const g = mk('linearGradient', { id, ...attrs }, defs); stops.forEach(([o, c, a]) => mk('stop', { offset: o, 'stop-color': c, ...(a != null ? { 'stop-opacity': a } : {}) }, g)); };
  grad('sky', [['0', '#ffb36b'], ['0.55', '#ffd9a0'], ['1', '#ffeccc']]);
  grad('steel', [['0', '#f2f5f8'], ['0.45', '#c9d1d9'], ['1', '#9aa5b1']]);
  grad('steel-front', [['0', '#b9c2cc'], ['0.5', '#dfe5ea'], ['1', '#a7b1bc']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  grad('hood', [['0', '#dfe5ea'], ['1', '#a7b1bc']]);
  grad('lamp-glow', [['0', '#ffb347', 0.75], ['1', '#ffb347', 0]]);
  grad('oven-glow', [['0', '#ffcf6b'], ['1', '#e0602d']]);
  const tiles = mk('pattern', { id: 'tiles', width: 30, height: 15, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 30, height: 15, fill: '#f7f4ec' }, tiles);
  mk('path', { d: 'M0 0.5H30M0 7.5H30M15 0V7.5M0 7.5V15M30 7.5V15', stroke: '#dcd6c6', 'stroke-width': 1, fill: 'none' }, tiles);
  const floor = mk('pattern', { id: 'checks', width: 40, height: 40, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 40, height: 40, fill: '#e9e3d6' }, floor); mk('rect', { width: 20, height: 20, fill: '#2f3a46' }, floor); mk('rect', { x: 20, y: 20, width: 20, height: 20, fill: '#2f3a46' }, floor);
  const wood = mk('pattern', { id: 'wood', width: 120, height: 16, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 120, height: 16, fill: '#a86f3e' }, wood); mk('path', { d: 'M0 15.5H120M60 0V16', stroke: '#7d4f2a', 'stroke-width': 1.2 }, wood);
  const bricks = mk('pattern', { id: 'kbricks', width: 36, height: 18, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 36, height: 18, fill: '#b5563f' }, bricks);
  mk('path', { d: 'M0 0.5H36M0 9.5H36M18 0V9M0 9V18M36 9V18', stroke: '#93412f', 'stroke-width': 1.2, fill: 'none' }, bricks);
  const planks = mk('pattern', { id: 'planks', width: 24, height: 60, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 24, height: 60, fill: '#6e4a2c' }, planks); mk('path', { d: 'M0.5 0V60', stroke: '#563820', 'stroke-width': 1.2 }, planks);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, L = null, seen = '', clockRead = null, clockEls = null;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? id;
const imageOf = (id) => view.individuals.find((i) => i.id === id)?.image ?? null;
const listed = (ids) => ids.map(labelOf).join(', ');

const shelfY = (row) => PASS_FRONT + 14 + 96 + row * SHELF_PITCH;
// Where everything belongs: a stove for each cook along the bottom (the dishes they cook up on the pass under it, with their tickets over them), the dishes no
// drawn cook is named for at the end of the pass, then the pantry in the middle at the right end of the kitchen, then the delivery door and the yard with a van
// for each supplier, down the right from the top.
function layout() {
  const K0 = K_X;
  let x = K0;
  const under = (cook) => plan.dishes.filter((d) => plan.stoveOf[d.id] === cook).map((d) => d.id);
  const stoves = plan.cooks.map((c) => {
    const dishes = under(c.id), w = Math.max(STOVE_MIN, COOK_W + dishes.length * SLOT + 16);
    const s = { id: c.id, x, w, cx: x + w / 2, dishes, first: x + COOK_W };
    x += w;
    return s;
  });
  // while somebody new waits in the list (nothing said of them), a free stove at the end of the line: drop them on it and they are a line cook
  const free = plan.newcomers.length && plan.cooks.length ? { x, w: FREE_W, cx: x + FREE_W / 2 } : null;
  if (free) x += free.w;
  const loose = under(null);
  const spare = loose.length ? { id: null, x, w: Math.max(200, loose.length * SLOT + 40), dishes: loose, first: x + 20 } : null;
  if (spare) { spare.cx = spare.x + spare.w / 2; x += spare.w; }
  const n = plan.shelf.length, perShelf = Math.min(4, Math.max(3, Math.ceil(n / 2))), itemW = (PANTRY_W - 36) / perShelf;
  const shelves = Math.max(1, Math.ceil(n / perShelf));
  // (the picture is never narrower than 2.2 times its height, so it fits under the stop's header at the film's size: the pantry then stands at the right end)
  const KX1 = Math.max(x + 24 + PANTRY_W + 26, Math.ceil(H * 2.2) - DOOR_W - YARD_W);
  const pantry = { x: KX1 - 26 - PANTRY_W, w: PANTRY_W, top: PASS_FRONT + 14, bottom: shelfY(shelves - 1) + 166 };
  const door = { x: KX1, w: DOOR_W };
  const yard = { x: KX1 + DOOR_W, w: YARD_W };
  const W = yard.x + yard.w;
  // Each dish's slot on the pass, each cook's place at their stove, each ingredient's place on a shelf, each van's place in the yard.
  const target = new Map();
  for (const s of [...stoves, ...(spare ? [spare] : [])]) s.dishes.forEach((d, k) => target.set(d, { x: s.first + SLOT / 2 + k * SLOT + (s.x + s.w - 16 - s.first - s.dishes.length * SLOT) / 2, y: PASS_Y }));
  for (const s of stoves) target.set(s.id, { x: s.x + 62, y: FEET });
  plan.shelf.forEach((g, i) => target.set(g.id, { x: pantry.x + 18 + itemW * (i % perShelf) + itemW / 2, y: shelfY(Math.floor(i / perShelf)) }));
  plan.suppliers.forEach((s, i) => target.set(s.id, { x: yard.x + 112, y: VAN_Y0 + i * vanPitch(plan.suppliers.length) }));
  const H2 = Math.max(H, ...plan.suppliers.map((_, i) => VAN_Y0 + i * vanPitch(plan.suppliers.length) + 60));
  L = { W, H: H2, K0, KX1, stoves, free, spare, pantry, door, yard, target, itemW, shelves, perShelf };
}

// ------------------------------------------------------------------------------------------------ the static scene
function drawStatic() {
  for (const n of ['back', 'room', 'stoves', 'pots', 'pass', 'yard', 'front']) clear(layers[n]);
  svg.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`);
  const B = layers.back, HY = 140;      // (the yard's pavement starts at HY; the world's roofs stand on it behind the vans)
  // The yard first (it shows through the door), then the kitchen's walls over it.
  mk('rect', { x: L.door.x, y: 0, width: L.W - L.door.x, height: L.H, fill: 'url(#sky)' }, B);
  mk('circle', { cx: L.W - 70, cy: 40, r: 22, fill: '#fff1b8', opacity: 0.95 }, B);
  for (let i = 0; i < 3; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(5 + i * 3), 'data-x': String(i * 140), 'data-y': String(30 + i * 22) }, B);
    for (const [dx, dy, r] of [[0, 0, 12], [14, -5, 15], [30, 0, 11], [14, 4, 12]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.9 }, c);
  }
  // the world behind the yard: a row of little houses with their windows lit for the evening, then the yard's fence
  for (let x = L.yard.x - 10, k = 0; x < L.W + 40; x += 92, k++) {
    const h = 56 + (k % 3) * 16, top = HY - 14 - h, wall = ['#e8c39e', '#d9a98a', '#f0d6b0'][k % 3], roof = ['#9b4a3a', '#7d5a8a', '#4f7a8a'][k % 3];
    mk('rect', { x, y: top, width: 76, height: h + 20, fill: wall, stroke: '#8a6a50', 'stroke-width': 1.2 }, B);
    mk('path', { d: `M${x - 8} ${top}L${x + 38} ${top - 26}L${x + 84} ${top}Z`, fill: roof, stroke: '#5a3a2a', 'stroke-width': 1.2 }, B);
    for (let r = 0; r < Math.floor(h / 34); r++) for (const wx of [x + 14, x + 46]) mk('rect', { class: (r + k) % 3 ? 'window lit' : 'window', x: wx, y: top + 12 + r * 30, width: 16, height: 16, rx: 2 }, B);
  }
  for (let x = L.door.x; x < L.W; x += 16) mk('rect', { x, y: HY - 26, width: 10, height: 40, rx: 3, fill: '#f6efe4', stroke: '#b9a98f', 'stroke-width': 1 }, B);
  const post = mk('g', { transform: `translate(${L.W - 22} ${HY})` }, B);
  mk('rect', { x: -3, y: -100, width: 6, height: 100, fill: '#3b4652' }, post);
  mk('circle', { class: 'street-light', cy: -104, r: 8, fill: '#ffe9a8' }, post);
  // the kitchen's clock on the yard's wall: the world's own now (drawn here, worked out by the world's clock)
  {
    const c = mk('g', { class: 'wall-clock', id: 'wall-clock', transform: `translate(${L.yard.x + 56} 44)` }, B);
    clockEls = clockFace(mk, c, { r: 32, digitsClass: 'wall-clock-digits' });
    mk('title', {}, c).textContent = words('kitchen-clock-title');
  }
  mk('rect', { x: L.door.x, y: HY, width: L.W - L.door.x, height: L.H - HY, fill: '#6b737c' }, B);
  mk('rect', { x: L.door.x, y: HY - 4, width: L.W - L.door.x, height: 6, fill: '#959ea7' }, B);
  plan.suppliers.forEach((_, i) => { for (let x = L.yard.x + 14; x < L.W - 20; x += 60) mk('rect', { x, y: VAN_Y0 + i * vanPitch(plan.suppliers.length) + 30, width: 34, height: 4, fill: '#e8e2a0', opacity: 0.7 }, B); });

  // The kitchen: a dark ceiling with its lights, tiles on the wall, and the checkered floor along the bottom, under the stoves and the cooks.
  const R = layers.room;
  mk('rect', { x: 0, y: 0, width: L.KX1, height: L.H, fill: 'url(#tiles)' }, R);
  mk('rect', { x: 0, y: 0, width: L.KX1, height: CEIL, fill: '#33404d' }, R);
  for (let x = L.K0 + 60; x < L.KX1 - 20; x += 160) { mk('rect', { x: x - 30, y: CEIL - 6, width: 60, height: 6, rx: 2, fill: '#fff8d6' }, R); mk('rect', { x: x - 30, y: CEIL, width: 60, height: 40, fill: '#fff8d6', opacity: 0.12 }, R); }
  mk('rect', { x: 0, y: FLOOR, width: L.KX1, height: L.H - FLOOR, fill: 'url(#checks)' }, R);
  mk('rect', { x: 0, y: FLOOR - 4, width: L.KX1, height: 6, rx: 2, fill: '#bdb39c' }, R);
  // the ticket rail across the top, over the pass: each dish's ticket hangs from it
  mk('rect', { x: L.K0 - 8, y: TICKET_TOP - 10, width: L.KX1 - L.K0 - 12, height: 6, rx: 3, fill: '#8f9aa5', stroke: '#59636e', 'stroke-width': 1 }, R);

  // The pantry: a walk-in room of its own in the middle, at the right end of the kitchen, with wooden shelves and a sign over it.
  const P = L.pantry, PH = P.bottom - P.top;
  mk('rect', { x: P.x - 8, y: P.top, width: P.w + 16, height: PH, fill: 'url(#planks)', stroke: '#5c3d24', 'stroke-width': 4 }, R);
  mk('rect', { x: P.x - 8, y: P.top, width: P.w + 16, height: PH, fill: '#2b1a0e', opacity: 0.25 }, R);
  sign(R, P.x + P.w / 2, P.top + 30, words('kitchen-pantry'), 'sign wood');
  for (let s = 0; s < L.shelves; s++) {
    const y = shelfY(s) + 34;
    mk('rect', { x: P.x, y, width: P.w, height: 9, rx: 2, fill: '#c48a4f', stroke: '#7d4f2a', 'stroke-width': 1.5 }, R);
    for (const bx of [P.x + 12, P.x + P.w - 18]) mk('path', { d: `M${bx} ${y + 9}l6 14`, stroke: '#7d4f2a', 'stroke-width': 3 }, R);
  }
  // sacks on the pantry floor, and the bin an ingredient taken off a dish could go in
  for (const [dx, c] of [[34, '#d9c7a1'], [74, '#cbb58a']]) { mk('path', { d: `M${P.x + dx - 18} ${P.bottom - 8}q-4 -40 8 -48h20q12 8 8 48z`, fill: c, stroke: '#8a7650', 'stroke-width': 1.5 }, R); }
  const bin = mk('g', { class: 'bin', transform: `translate(${P.x + P.w - 46} ${P.bottom - 66})` }, R);
  mk('path', { d: 'M-22 0h44l-5 58h-34z', fill: '#4c8a5c', stroke: '#2c5a38', 'stroke-width': 2 }, bin);
  mk('rect', { x: -26, y: -8, width: 52, height: 10, rx: 3, fill: '#3b6f4a' }, bin);
  mk('title', {}, bin).textContent = words('kitchen-off-dish');

  // A stove for each cook, along the bottom: the station's sign, the rail of what they need, the cooktop with a pot for each dish they cook, the oven glowing.
  for (const s of L.stoves) drawStove(s);
  if (L.free) drawFreeStove(L.free);
  if (L.spare) {
    const t = mk('text', { class: 'stove-none', x: L.spare.cx, y: PASS_FRONT + 80 }, layers.stoves); t.textContent = words('kitchen-no-cook');
  }
  // The pass: a long steel counter across the top with the heat shelf over it, the bell at its end, its name on the front.
  const PS = layers.pass;
  mk('rect', { x: L.K0 - 14, y: PASS_Y, width: L.KX1 - L.K0 + 14, height: 12, rx: 3, fill: 'url(#steel)', stroke: '#7d8894', 'stroke-width': 1.5 }, PS);
  mk('rect', { x: L.K0 - 8, y: PASS_Y + 12, width: L.KX1 - L.K0 - 4, height: PASS_FRONT - PASS_Y - 12, fill: 'url(#steel-front)', stroke: '#7d8894', 'stroke-width': 1.2 }, PS);
  sign(PS, L.K0 + 70, PASS_Y + 26, words('kitchen-pass'), 'sign steel');
  const bell = mk('g', { class: 'bell', transform: `translate(${L.K0 + 14} ${PASS_Y})` }, PS);
  mk('path', { d: 'M-12 0a12 12 0 0 1 24 0z', fill: '#d8b23a', stroke: '#8a6d1b', 'stroke-width': 1.5 }, bell); mk('rect', { x: -15, y: -1, width: 30, height: 3, rx: 1, fill: '#8a6d1b' }, bell); mk('circle', { cy: -13, r: 2.5, fill: '#8a6d1b' }, bell);
  // the heat shelf over each stove's dishes, on two posts standing on the pass, with a lamp under it over each dish
  const gantry = mk('g', { class: 'gantry' }, layers.front);
  for (const s of [...L.stoves, ...(L.spare ? [L.spare] : [])]) {
    if (!s.dishes.length) continue;
    const xs = s.dishes.map((d) => L.target.get(d).x), a = Math.min(...xs) - 66, b = Math.max(...xs) + 66;
    for (const x of [a + 4, b - 10]) mk('rect', { x, y: GANTRY + 6, width: 6, height: PASS_Y - GANTRY - 6, fill: '#8f9aa5', stroke: '#59636e', 'stroke-width': 1 }, gantry);
    mk('rect', { x: a, y: GANTRY, width: b - a, height: 9, rx: 2, fill: 'url(#steel)', stroke: '#59636e', 'stroke-width': 1.2 }, gantry);
  }
  for (const t of L.target.entries()) {
    const d = plan.dishes.find((x) => x.id === t[0]);
    if (!d) continue;
    const lamp = mk('g', { class: 'lamp', 'data-lamp': d.id }, gantry);
    mk('path', { d: `M${t[1].x - 30} ${GANTRY + 22}L${t[1].x - 50} ${PASS_Y - 2}H${t[1].x + 50}L${t[1].x + 30} ${GANTRY + 22}Z`, class: 'lamp-glow', fill: 'url(#lamp-glow)' }, lamp);
    mk('rect', { x: t[1].x - 2, y: GANTRY + 9, width: 4, height: 6, fill: '#59636e' }, lamp);
    mk('path', { d: `M${t[1].x - 22} ${GANTRY + 24}q22 -16 44 0z`, fill: '#c0392b', stroke: '#7d1d16', 'stroke-width': 1.2 }, lamp);
    mk('rect', { x: t[1].x - 12, y: GANTRY + 22, width: 24, height: 3, rx: 1.5, fill: '#ffd37a', class: 'lamp-bulb' }, lamp);
  }
  // The delivery door: a brick wall down the right of the kitchen with the door rolled up, a sign over it and a mat in front.
  const D = layers.yard;
  const DT = 190, DB = 420, dx0 = L.door.x + 16, dx1 = L.door.x + DOOR_W - 16;
  mk('path', { d: `M${L.door.x} 0H${L.door.x + DOOR_W}V${L.H}H${L.door.x}Z M${dx0} ${DT}V${DB}H${dx1}V${DT}Z`, 'fill-rule': 'evenodd', fill: 'url(#kbricks)', stroke: '#7a3426', 'stroke-width': 1.5 }, D);
  mk('rect', { x: dx0 - 5, y: DT - 8, width: dx1 - dx0 + 10, height: 10, rx: 2, fill: '#5c3d24' }, D);
  mk('rect', { x: dx0, y: DT + 2, width: dx1 - dx0, height: 16, fill: '#9aa3ac' }, D);
  for (let k = 0; k < 3; k++) mk('line', { x1: dx0, x2: dx1, y1: DT + 5 + k * 4, y2: DT + 5 + k * 4, stroke: '#7a838c' }, D);
  mk('circle', { class: 'door-light', cx: (dx0 + dx1) / 2, cy: DT - 22, r: 6, fill: '#ffe9a8' }, D);
  mk('rect', { x: dx0 + 2, y: DB - 6, width: dx1 - dx0 - 4, height: 8, rx: 3, fill: '#7a4f2a' }, D);
  sign(D, L.door.x + DOOR_W / 2, DT - 54, words('kitchen-delivery'), 'sign yard');
  if (plan.none) {
    const cx = (L.K0 + L.KX1) / 2, g = mk('g', { class: 'no-kitchen', transform: `translate(${cx} 430)` }, layers.front);
    mk('rect', { x: -230, y: -44, width: 460, height: 80, rx: 12, fill: '#fffdf5', stroke: '#1c2a3a', 'stroke-width': 2.5 }, g);
    const t = mk('text', { class: 'no-kitchen-words', y: -12 }, g); t.textContent = view.world?.Label ?? '';
    const u = mk('text', { class: 'no-kitchen-sub', y: 16 }, g); u.textContent = noneWords().split(':')[0];
  }
}
const noneWords = () => words('kitchen-none', { world: view.world?.Label ?? '', dish: classLabel(plan.terms.dish), cook: classLabel(plan.terms.cook), ingredient: classLabel(plan.terms.ingredient), supplier: classLabel(plan.terms.supplier) });

function sign(parent, x, y, text, cls) {
  const g = mk('g', { class: cls, transform: `translate(${x} ${y})` }, parent);
  const w = Math.max(70, String(text).length * 9.6 + 26);
  mk('rect', { x: -w / 2, y: -15, width: w, height: 30, rx: 7 }, g);
  const t = mk('text', { y: 5.5 }, g); t.textContent = text;
  return g;
}

// An empty stove at the end of the line, dashed: somebody new from the list of what is not drawn dropped on it is taken on as a line cook (one fact: is a line cook).
function drawFreeStove(s) {
  const g = mk('g', { class: 'free-stove', 'data-free-stove': 'true', transform: `translate(0 ${DY})` }, layers.stoves), sx = s.x + 26, sw = s.w - 52;
  mk('rect', { x: sx, y: 318, width: sw, height: 122, rx: 4 }, g);
  mk('rect', { x: sx + 20, y: 352, width: sw - 40, height: 72, rx: 6 }, g);
  sign(g, s.cx, 134, words('kitchen-free-stove'), 'sign station');
  mk('title', {}, g).textContent = words('kitchen-free-stove-title', { cook: classLabel(plan.terms.lineCook) });
}

function drawStove(s) {
  const S = mk('g', { class: 'stove', 'data-stove': s.id, transform: `translate(0 ${DY})` }, layers.stoves), c = plan.cooks.find((x) => x.id === s.id);
  const sx = s.x + 26, sw = s.w - 52;
  // the hood, with the station's sign and the suppliers the cook relies on in little badges under it
  const st = mk('g', { class: 'thing station-sign', 'data-thing': s.id, 'data-station': s.id }, S);
  sign(st, s.cx, 134, c.station ?? words('kitchen-station'), 'sign station');
  // the rail over the stove: what the cook needs (the world's conclusion), each in a little bowl
  const rail = mk('g', { class: 'rail', 'data-rail': s.id }, S);
  const t = mk('text', { class: 'rail-words', x: s.cx, y: 178 }, rail); t.textContent = words('kitchen-mise', { cook: c.label });
  mk('rect', { x: sx + 10, y: 226, width: sw - 20, height: 6, rx: 3, fill: '#8f9aa5' }, rail);
  c.needs.forEach((g, k) => {
    const bx = s.cx + (k - (c.needs.length - 1) / 2) * 40, b = mk('g', { class: 'bowl', 'data-needs': g, transform: `translate(${bx} 226)` }, rail);
    mk('path', { d: 'M-16 -14h32q0 16 -16 16t-16 -16z', fill: '#fff', stroke: '#8f9aa5', 'stroke-width': 1.5 }, b);
    const img = imageOf(g);
    if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -12, y: -34, width: 24, height: 24 }, b);
    mk('title', {}, b).textContent = labelOf(g);
  });
  // the suppliers the cook relies on, small on the hood's edge
  c.reliesOn.forEach((p, k) => {
    const img = imageOf(p), bx = sx + sw - 26 - k * 26, b = mk('g', { class: 'relies', 'data-relies': p, transform: `translate(${bx} 162)` }, S);
    mk('circle', { r: 11, fill: '#fff', stroke: '#7d8894', 'stroke-width': 1.2 }, b);
    if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -9, y: -9, width: 18, height: 18 }, b);
    mk('title', {}, b).textContent = labelOf(p);
  });
  // the stove itself: cooktop, burners, knobs and the oven door with its window glowing
  mk('rect', { x: sx, y: 318, width: sw, height: 122, rx: 4, fill: '#3b4652', stroke: '#1c2a3a', 'stroke-width': 2 }, S);
  mk('rect', { x: sx - 6, y: 312, width: sw + 12, height: 10, rx: 3, fill: '#22272e' }, S);
  for (let k = 0; k < Math.floor(sw / 40); k++) mk('circle', { cx: sx + 22 + k * 40, cy: 334, r: 5.5, fill: '#d6dbe0', stroke: '#1c2a3a', 'stroke-width': 1.2 }, S);
  mk('rect', { x: sx + 20, y: 352, width: sw - 40, height: 72, rx: 6, fill: '#2a323c', stroke: '#1c2a3a', 'stroke-width': 1.5 }, S);
  mk('rect', { class: 'oven-window', x: sx + 36, y: 364, width: sw - 72, height: 34, rx: 5, fill: 'url(#oven-glow)' }, S);
  mk('rect', { x: sx + 40, y: 404, width: sw - 80, height: 6, rx: 3, fill: '#c9d1d9' }, S);
  // a pot (or a pan, or a tart tin) for each dish the cook cooks, on a flame
  const dishes = c.cooks;
  dishes.forEach((d, k) => {
    const px = s.cx + (k - (dishes.length - 1) / 2) * Math.min(90, (sw - 30) / dishes.length), kind = plan.dishes.find((x) => x.id === d)?.kind ?? 'dish';
    const pot = mk('g', { class: `pot ${kind}`, 'data-pot': d, transform: `translate(${px} ${312 + DY})` }, layers.pots);
    const flame = mk('g', { class: 'flame' }, pot);
    for (const [dx, h] of [[-12, 10], [-4, 14], [4, 12], [12, 9]]) mk('path', { d: `M${dx - 3} 0q3 -${h} 3 -${h}q0 0 3 ${h}z`, fill: '#ff8c2b' }, flame);
    if (kind === 'main' || kind === 'dish') {
      mk('path', { d: 'M-28 -6h56q-4 8 -12 8h-32q-8 0 -12 -8z', fill: '#2b2f35', stroke: '#111', 'stroke-width': 1.2 }, pot);
      mk('rect', { x: 26, y: -8, width: 34, height: 5, rx: 2.5, fill: '#2b2f35', transform: 'rotate(-8 26 -6)' }, pot);
    } else if (kind === 'dessert') {
      mk('path', { d: 'M-24 -2h48l-4 -12h-40z', fill: '#d6dbe0', stroke: '#7d8894', 'stroke-width': 1.2 }, pot);
      mk('path', { d: 'M-18 -14q18 -10 36 0', fill: '#b5487a', stroke: '#7d2a50', 'stroke-width': 1 }, pot);
    } else {
      mk('rect', { x: -24, y: -44, width: 48, height: 44, rx: 6, fill: '#c9d1d9', stroke: '#5d6874', 'stroke-width': 1.6 }, pot);
      mk('rect', { x: -27, y: -48, width: 54, height: 7, rx: 3, fill: '#aeb7c0', stroke: '#5d6874', 'stroke-width': 1.2 }, pot);
      for (const hx of [-32, 26]) mk('rect', { x: hx, y: -38, width: 6, height: 5, rx: 2, fill: '#5d6874' }, pot);
    }
    const steam = mk('g', { class: 'steam' }, pot);
    for (const dx of [-10, 0, 10]) mk('path', { d: `M${dx} ${kind === 'soup' ? -52 : -16}q-6 -10 0 -20t0 -20`, stroke: '#fff', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: 0.8, style: `animation-delay:${(dx + 10) * 0.08}s` }, steam);
    const img = imageOf(d);
    if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -10, y: kind === 'soup' ? -36 : -30, width: 20, height: 20, class: 'pot-tag' }, pot);
    mk('title', {}, pot).textContent = labelOf(d);
  });
}

// ------------------------------------------------------------------------------------------------ the things that move: cooks, dishes, ingredients, vans
const things = new Map();         // id -> { g, kind, x, y, tx, ty, ... }
const people = new Map();         // what the links widget lights and steps back: every drawn thing (id -> { g })

function head(parent, id, label) {
  const h = mk('g', { class: 'head' }, parent);
  mk('circle', { class: 'ring', r: 17 }, h);
  const initial = mk('text', { class: 'initial', y: 5 }, h); initial.textContent = String(label).slice(0, 1);
  const img = imageOf(id);
  if (img) { const i = mk('image', { href: img, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, h); i.setAttribute('referrerpolicy', 'no-referrer'); }
  return h;
}

function makeCook(c) {
  const g = mk('g', { class: `thing person cook ${c.kind}`, 'data-thing': c.id, 'data-cook': c.id, 'data-kind': c.kind }, layers.people);
  const inner = mk('g', { class: 'figure', transform: `scale(${PERSON})` }, g);
  const parts = bodyOf(inner, c.id);
  // Whites for every cook; a line cook wears an apron of their own colour over them, a chef a neckerchief.
  const coat = parts.torso.querySelector('.coat'), own = coat.getAttribute('fill');
  for (const el of [coat, ...[parts.armL, parts.armR].map((a) => a.querySelector('rect'))]) el.setAttribute('fill', '#fbfbf7');
  for (const a of [parts.armL, parts.armR]) a.querySelector('circle').setAttribute('fill', '#f1d2b6');
  for (const k of [0, 1]) mk('circle', { cx: 3, cy: 20 + k * 7, r: 1.2, fill: '#1c2a3a' }, parts.torso);
  if (c.kind === 'lineCook' || c.kind === 'cook') mk('path', { d: 'M-8 22h16v14h-16z', fill: own, opacity: 0.9 }, parts.torso);
  else mk('path', { d: 'M-6 14l6 6l6 -6z', fill: '#c0392b' }, parts.torso);
  // a spoon in the right hand to stir with
  const spoon = mk('g', { class: 'held', transform: 'translate(0.5 14)' }, parts.armR);
  mk('rect', { x: -1.2, y: 0, width: 2.4, height: 14, fill: '#a0703f' }, spoon); mk('ellipse', { cx: 0, cy: 15, rx: 3.4, ry: 2.4, fill: '#c9d1d9' }, spoon);
  const h = head(inner, c.id, c.label);
  // the hat says what the cook is: a tall toque for a chef, a cap for a line cook, a paper hat for a cook the world says no more of
  if (c.kind === 'chef') {
    mk('rect', { x: -12, y: -22, width: 24, height: 9, rx: 2, fill: '#fff', stroke: '#c9ced3', 'stroke-width': 1 }, h);
    for (const [dx, dy, r] of [[-9, -30, 8], [0, -35, 10], [9, -30, 8]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', stroke: '#c9ced3', 'stroke-width': 1 }, h);
    mk('rect', { x: -12, y: -26, width: 24, height: 6, fill: '#fff' }, h);
  } else if (c.kind === 'lineCook') {
    mk('path', { d: 'M-15 -10q15 -20 30 0z', fill: '#1c2a3a' }, h); mk('rect', { x: 2, y: -12, width: 18, height: 4, rx: 2, fill: '#1c2a3a' }, h);
  } else mk('path', { d: 'M-14 -11l14 -14l14 14z', fill: '#fff', stroke: '#c9ced3', 'stroke-width': 1 }, h);
  const name = mk('text', { class: 'name', y: 54 }, inner); name.textContent = c.label;
  // worried when a supplier they rely on is late
  // nervous sweat (owner, 2026-12-23: the drop at the temple "looks like water falling off of her face"): beads of it on the forehead, under the hat, that swell and shine, and one sliding a little down the temple
  const drop = mk('g', { class: 'sweat' }, h);
  for (const [x, y, k] of [[-7, -6, 1.4], [5, -7, 1.6], [10, -3, 1.3]]) {
    const bead = mk('g', { class: 'bead', transform: `translate(${x} ${y}) scale(${k})` }, drop);
    mk('path', { d: 'M0 -2.2q1.8 2.5 0 3.6q-1.8 -1.1 0 -3.6z', fill: '#d6efff', stroke: '#2a78c8', 'stroke-width': 0.55 }, bead);
    mk('circle', { cx: -0.5, cy: -0.2, r: 0.4, fill: '#fff' }, bead);
  }
  mk('title', {}, g);
  return { g, parts, role: 'cook', drop };
}

function makeDish(d) {
  const g = mk('g', { class: `thing dish ${d.kind}`, 'data-thing': d.id, 'data-dish': d.id, 'data-kind': d.kind }, layers.dishes);
  // the plate (a bowl for a soup, a small plate on a doily for a dessert), what is on it, and its warmth
  const plate = mk('g', { class: 'plate' }, g);
  mk('ellipse', { class: 'risk-glow', cx: 0, cy: -2, rx: 56, ry: 14 }, plate);
  if (d.kind === 'soup') { mk('path', { d: 'M-34 -14h68q-4 16 -34 16t-34 -16z', fill: '#fff', stroke: '#8f9aa5', 'stroke-width': 1.5 }, plate); mk('ellipse', { cx: 0, cy: -14, rx: 34, ry: 6, fill: '#d64b2a' }, plate); }
  else if (d.kind === 'dessert') { mk('ellipse', { cx: 0, cy: -3, rx: 36, ry: 7, fill: '#fff', stroke: '#e0c9d6', 'stroke-width': 3, 'stroke-dasharray': '3 2' }, plate); mk('ellipse', { cx: 0, cy: -4, rx: 28, ry: 5, fill: '#fff', stroke: '#8f9aa5', 'stroke-width': 1.2 }, plate); }
  else { mk('ellipse', { cx: 0, cy: -3, rx: 42, ry: 8, fill: '#fff', stroke: '#8f9aa5', 'stroke-width': 1.5 }, plate); mk('ellipse', { cx: 0, cy: -4, rx: 28, ry: 4.5, fill: 'none', stroke: '#d6dbe0', 'stroke-width': 1 }, plate); }
  const img = imageOf(d.id);
  if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -24, y: d.kind === 'soup' ? -52 : -48, width: 48, height: 48 }, plate);
  const steam = mk('g', { class: 'steam slow' }, plate);
  for (const dx of [-12, 10]) mk('path', { d: `M${dx} -50q-5 -8 0 -16t0 -16`, stroke: '#fff', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round', opacity: 0.75 }, steam);
  // the ticket, clipped to the front of the pass: the table, the dish, its cook, what it needs and the suppliers it depends on
  const tk = mk('g', { class: 'ticket', transform: `translate(0 ${TICKET_TOP - PASS_Y})` }, g);
  const sway = mk('g', { class: 'sway' }, tk);
  const w = 138, rows = [];
  const line = (text, cls, y) => { const t = mk('text', { class: cls, x: -w / 2 + 10, y }, sway); t.textContent = text; rows.push(t); return t; };
  mk('path', { d: `M${-w / 2} 0H${w / 2}V124l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4l-6 4l-6 -4H${-w / 2}Z`, class: 'paper' }, sway);
  mk('rect', { x: -14, y: -6, width: 28, height: 10, rx: 2, fill: '#8f9aa5' }, sway);
  line(d.table ?? words('kitchen-no-table'), 'ticket-table', 18);
  // how long is left to serve it (a minute count that goes on past nought: minutes over), painted from the world's own values each look
  mk('text', { class: 'ticket-left', x: w / 2 - 10, y: 18, 'text-anchor': 'end' }, sway);
  line(d.label, 'ticket-dish', 33);
  line(d.cookedBy.length ? words('kitchen-cook', { cook: listed(d.cookedBy) }) : words('kitchen-no-cook'), `ticket-cook${d.cookedBy.length ? '' : ' none'}`, 47);
  line(words('kitchen-needs'), 'ticket-label', 63);
  d.needs.forEach((ing, k) => {
    const chip = mk('g', { class: 'chip ingredient-chip', 'data-chip': ing, 'data-of': d.id, transform: `translate(${-w / 2 + 14 + k * 26} 77)` }, sway);
    mk('circle', { r: 11, class: 'chip-ring' }, chip);
    const im = imageOf(ing);
    if (im) mk('image', { 'clip-path': 'url(#round)', href: im, x: -9, y: -9, width: 18, height: 18 }, chip);
    mk('title', {}, chip).textContent = labelOf(ing);
  });
  line(words('kitchen-depends'), 'ticket-label', 100);
  if (!d.dependsOn.length) line(words('kitchen-depends-none'), 'ticket-none', 116);
  d.dependsOn.forEach((p, k) => {
    const b = mk('g', { class: 'chip supplier-chip', 'data-depends': p, transform: `translate(${-w / 2 + 14 + k * 26} 114)` }, sway);
    mk('rect', { x: -11, y: -9, width: 22, height: 18, rx: 4, class: 'chip-box' }, b);
    const im = imageOf(p);
    if (im) mk('image', { 'clip-path': 'url(#round)', href: im, x: -8, y: -8, width: 16, height: 16 }, b);
    mk('title', {}, b).textContent = labelOf(p);
  });
  const stamp = mk('g', { class: 'stamp', transform: 'translate(24 60) rotate(-14)' }, sway);
  mk('rect', { x: -34, y: -11, width: 68, height: 22, rx: 3 }, stamp);
  const st = mk('text', { y: 5 }, stamp); st.textContent = words('kitchen-stamp-warn');
  mk('title', {}, g);
  return { g, role: 'dish' };
}

function makeIngredient(i) {
  const g = mk('g', { class: 'thing ingredient', 'data-thing': i.id, 'data-ingredient': i.id }, layers.dishes);
  const w = Math.min(96, L.itemW - 8);
  mk('rect', { class: 'jar', x: -w / 2, y: -10, width: w, height: 44, rx: 7 }, g);
  mk('rect', { x: -w / 2 + 4, y: -14, width: w - 8, height: 7, rx: 3, fill: '#b78a52' }, g);
  const img = imageOf(i.id);
  if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -18, y: -6, width: 36, height: 36 }, g);
  const t = mk('text', { class: 'item-name', y: 50 }, g); t.textContent = i.label;
  wrap(i.from.length ? words('kitchen-from', { supplier: listed(i.from) }) : i.stock ? words('kitchen-in-stock') : words('kitchen-from-none'), 14).forEach((l, k) => { const t = mk('text', { class: 'item-from', y: 62 + k * 11 }, g); t.textContent = l; });
  mk('title', {}, g);
  return { g, role: 'ingredient' };
}

function makeVan(s) {
  const g = mk('g', { class: `thing van ${s.kind}`, 'data-thing': s.id, 'data-supplier': s.id, 'data-kind': s.kind }, layers.vans);
  mk('ellipse', { cx: 0, cy: 0, rx: 96, ry: 7, fill: '#000', opacity: 0.22 }, g);
  const body = mk('g', { class: 'van-body' }, g);
  const ink = { stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linejoin': 'round' }, paint = PAINT[s.kind];
  // facing the door (left): the cab at the left, the box behind it
  mk('path', { d: 'M-92 -20V-62Q-92 -70 -84 -74L-62 -96H-34V-20Z', fill: paint, ...ink }, body);
  mk('path', { d: 'M-80 -66L-62 -86H-44V-66Z', fill: '#cfe8ff', ...ink, 'stroke-width': 1.5 }, body);
  if (s.kind === 'farm') {
    // a farm comes in a pickup: the cab, then an open bed with slatted sides, low enough to see the crates stacked beside it (the bakery's is a box van)
    mk('path', { d: 'M-34 -54H94V-20H-34Z', fill: '#e9dcc4', ...ink }, body);
    mk('path', { d: 'M-24 -54V-20M-6 -54V-20M12 -54V-20M30 -54V-20M48 -54V-20M66 -54V-20M84 -54V-20', stroke: '#8a6c43', 'stroke-width': 2 }, body);
    mk('rect', { x: -34, y: -60, width: 128, height: 8, rx: 3, fill: paint, ...ink, 'stroke-width': 1.5 }, body);
  } else {
    mk('rect', { x: -34, y: -112, width: 128, height: 92, rx: 6, fill: '#fffaf0', ...ink }, body);
    mk('rect', { x: -34, y: -112, width: 128, height: 14, rx: 6, fill: paint, ...ink, 'stroke-width': 1.5 }, body);
  }
  mk('rect', { x: -96, y: -26, width: 20, height: 7, rx: 3, fill: '#5d6874' }, body); mk('rect', { x: 82, y: -26, width: 16, height: 7, rx: 3, fill: '#5d6874' }, body);
  mk('rect', { x: -95, y: -50, width: 7, height: 8, rx: 2, fill: '#fff6b0', stroke: '#1c2a3a', 'stroke-width': 1 }, body);
  // the supplier's name and picture painted on the side
  const badge = mk('g', { transform: 'translate(-6 -66)' }, body);
  mk('circle', { r: 19, fill: '#fff', stroke: paint, 'stroke-width': 3 }, badge);
  const img = imageOf(s.id);
  if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -15, y: -15, width: 30, height: 30 }, badge);
  const lines = wrap(s.label, 9);
  lines.forEach((l, k) => { const t = mk('text', { class: 'van-words', x: 54, y: (s.kind === 'farm' ? -36 : -58) + k * 15 - (lines.length - 1) * 7.5, fill: paint }, body); t.textContent = l; });
  const wheels = [[-62, -18], [60, -18]].map(([x, y]) => {
    const w = mk('g', { class: 'wheel', transform: `translate(${x} ${y})` }, g);
    mk('circle', { r: 16, fill: '#22272e', stroke: '#111', 'stroke-width': 1.5 }, w); mk('circle', { r: 7, fill: '#c3cad1' }, w);
    return w;
  });
  // the crates of what it supplies, stacked beside it
  s.supplies.forEach((ing, k) => {
    const c = mk('g', { class: 'crate', 'data-crate': ing, transform: `translate(${112} ${-14 - k * 30})` }, g);
    mk('rect', { x: -16, y: -14, width: 32, height: 28, rx: 2, fill: '#c99a5b', stroke: '#7d4f2a', 'stroke-width': 1.5 }, c);
    mk('path', { d: 'M-16 -4H16M-16 6H16', stroke: '#7d4f2a', 'stroke-width': 1 }, c);
    const im = imageOf(ing);
    if (im) mk('image', { 'clip-path': 'url(#round)', href: im, x: -10, y: -14, width: 20, height: 20 }, c);
    mk('title', {}, c).textContent = labelOf(ing);
  });
  // its sign over the cab: when it is due, and (painted from the world's answer each look) whether it is on its way, late or arrived
  const sg = mk('g', { class: 'van-sign', 'data-sign': s.id, transform: 'translate(0 -122)' }, g);
  mk('rect', { class: 'van-sign-board', x: -88, y: -38, width: 176, height: 52, rx: 9 }, sg);
  mk('text', { class: 'van-sign-due', y: -17 }, sg);
  mk('text', { class: 'van-sign-state', y: 5 }, sg);
  // under it, the delivery's progress: green while it is on its way, yellow inside its warning window, red once it is past due (painted from the world's classes each look)
  // (it hangs close under its own wheels: at translate(0 24) its tick reached into the sign of the van below, and the bar read as that sign's top edge)
  const strip = mk('g', { class: 'delivery-strip', 'data-strip': s.id, transform: 'translate(0 14)' }, g);
  mk('rect', { class: 'strip-track', x: -88, y: 0, width: 176, height: 11, rx: 5.5 }, strip);
  mk('rect', { class: 'strip-fill', x: -88, y: 0, width: 0, height: 11, rx: 5.5 }, strip);
  // where the bar turns yellow: the warning window is the last third of the way to the due time (the bar fills over three windows), so the tick stands two thirds along
  mk('rect', { class: 'strip-tick', x: -88 + 176 * (2 / 3) - 1, y: -2, width: 2, height: 15 }, strip);
  // the phone: when the delivery is close or late and nobody has called yet, Mara can ask the manager to call the driver (one fact, has been called).
  // It hangs from the van's own sign, over the roof: under the van (translate(0 49)) it lay on the next van's sign, over that van's due time, and read as that van's button.
  const ask = mk('g', { class: 'van-call', 'data-call': s.id, transform: 'translate(0 -96)' }, g);
  mk('rect', { x: -70, y: -11, width: 140, height: 22, rx: 11 }, ask);
  const at = mk('text', { y: 4 }, ask); at.textContent = `\u{1F4DE} ${words('kitchen-ask-manager')}`;
  ask.addEventListener('click', (e) => { e.stopPropagation(); if (ask.dataset.says !== 'ask') return; edit([{ op: 'state', subject: s.id, property: plan.terms.asked, value: true }]).catch((err) => { console.error(err); say(err.message); }); });      // (once asked or called, the phone only says so)
  mk('title', {}, g);
  return { g, role: 'van', body, wheels, sign: sg, strip, ask };
}

function wrap(text, n) {
  const out = [];
  let line = '';
  for (const w of String(text).split(/\s+/)) { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  if (line) out.push(line);
  return out.slice(0, 3);
}

function syncThings() {
  const want = new Map();
  for (const c of plan.cooks) want.set(c.id, { sig: `cook:${c.kind}:${c.label}`, make: () => makeCook(c) });
  for (const d of plan.dishes) want.set(d.id, { sig: `dish:${JSON.stringify(d)}`, make: () => makeDish(d) });
  for (const i of plan.shelf) want.set(i.id, { sig: `ingredient:${JSON.stringify(i)}:${L.itemW}`, make: () => makeIngredient(i) });
  for (const s of plan.suppliers) want.set(s.id, { sig: `van:${JSON.stringify([s.id, s.label, s.kind, s.supplies])}`, make: () => makeVan(s) });
  for (const [id, t] of things) if (!want.has(id) || want.get(id).sig !== t.sig) { t.g.remove(); things.delete(id); people.delete(id); }
  for (const [id, w] of want) {
    let t = things.get(id);
    const to = L.target.get(id) ?? { x: L.K0, y: FEET };
    if (!t) { t = { ...w.make(), sig: w.sig, x: to.x, y: to.y }; things.set(id, t); people.set(id, t); wire(id, t); placeThing(id, t, performance.now()); }
    t.tx = to.x; t.ty = to.y;
    t.g.querySelector(':scope > title').textContent = describe(id);
  }
}
// What a thing's hover says: every fact about it that holds, in the world's words.
function describe(id) {
  const lines = [labelOf(id)];
  for (const m of view.isA.filter((x) => x.individual === id)) lines.push(`is a ${m.words || classLabel(m.class)}${m.stated ? '' : ' (concluded)'}`);
  for (const l of view.links.filter((x) => x.subject === id)) lines.push(`${l.words || l.property} ${labelOf(l.object)}${l.stated ? '' : ' (concluded)'}`);
  for (const v of view.values.filter((x) => x.individual === id)) lines.push(`${v.words || v.property}: ${v.value}`);
  if (plan.suppliers.some((s) => s.id === id)) lines.push('', words('kitchen-van-title', { supplier: labelOf(id) }));
  return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------ a supplier that is late, and what is at risk
// (a time as a person reads it: the app's one way of writing one, a 12-hour clock, ../time-words.js)
const timeOf = (iso) => clockTime(iso, { seconds: false });
const minutesAhead = (s) => Math.max(1, Math.ceil(-s.secondsLate / 60));
// What the world says of each van, in words on its sign: when it is due, and on its way (minutes to go), late (minutes late) or arrived.
const callSeen = new Map();
function paintSigns() {
  for (const sp of plan.suppliers) {
    const t = things.get(sp.id);
    if (!t) continue;
    const state = sp.arrived ? 'arrived' : sp.late ? 'late' : sp.secondsLate != null ? 'ahead' : 'unknown';
    t.g.dataset.state = state;
    t.sign.dataset.state = state;
    // the delivery strip: the state the world's classes give (left, arrived, late, due soon, else on its way) and how far along the time to the due time is
    const stage = sp.left ? 'left' : sp.arrived ? 'arrived' : sp.late ? 'late' : sp.soon ? 'soon' : sp.secondsLate != null ? 'ahead' : 'none';
    t.g.dataset.stage = stage; t.strip.dataset.stage = stage;
    t.g.classList.toggle('has-left', stage === 'left');
    const horizon = Math.max(1, (sp.window ?? 15) * 60 * 3), toGo = sp.secondsLate == null ? horizon : Math.max(0, -sp.secondsLate);
    const frac = stage === 'late' || stage === 'arrived' ? 1 : stage === 'none' ? 0 : Math.min(1, Math.max(0.05, 1 - toGo / horizon));
    t.strip.querySelector('.strip-fill').setAttribute('width', (176 * frac).toFixed(1));
    const dueText = sp.due ? words('kitchen-van-due', { time: timeOf(sp.due) }) : words('kitchen-van-nodue');
    const stateText = state === 'arrived' ? words('kitchen-van-arrived') : state === 'late' ? words('kitchen-van-late', { minutes: sp.minutesLate })
      : state === 'ahead' ? words('kitchen-van-ahead', { minutes: minutesAhead(sp) }) : '';
    // The call, as the world says it: Mara asks the manager (has been asked), the manager calls (has been called). The phone that hangs from the sign says which
    // of the two the world holds; while a call is new it rings on the sign for three seconds. The sign itself only ever says the delivery's facts (when it is due,
    // how late it is): what a driver answers is the due time somebody then states, and it is on the sign at the next look. Until 2026-12-25 asking showed
    // nothing, and after a call the sign read an answer of the page's own ("Right around the corner"), whatever the world said.
    const waiting = !sp.arrived && !sp.left;
    const calling = sp.called && waiting;
    if (calling && !callSeen.has(sp.id)) callSeen.set(sp.id, Date.now());
    if (!calling) callSeen.delete(sp.id);
    const ringing = calling && Date.now() - callSeen.get(sp.id) < 3000;
    if (ringing) setTimeout(paintSigns, 3100);
    t.sign.classList.toggle('calling', ringing);
    t.sign.classList.toggle('answered', calling && !ringing);
    t.sign.querySelector('.van-sign-due').textContent = ringing ? `\u{1F4DE} ${words('kitchen-call-ring')}` : dueText;
    t.sign.querySelector('.van-sign-state').textContent = ringing ? '' : stateText;
    const says = !waiting || ringing ? null : sp.called ? 'called' : sp.asked ? 'asked' : sp.soon || sp.late ? 'ask' : null;
    t.ask.style.display = says ? '' : 'none';
    if (says) { t.ask.dataset.says = says; t.ask.querySelector('text').textContent = `\u{1F4DE} ${words(says === 'ask' ? 'kitchen-ask-manager' : `kitchen-call-${says}`)}`; } else delete t.ask.dataset.says;
  }
}
// The wall clock: the world's now, moved on at the clock's speed since it was read.
function paintClock() {
  if (!clockEls || !clockRead) return;
  const now = worldNowOf(clockRead.clock, clockRead.at);
  if (!now) return;
  paintClockFace(clockEls, now, timeOf(now));
}
// A supplier the world says is late, and what it puts at risk (the dishes the world says are at risk, the cooks it says are worried): stamped on the picture, said
// in the banner, with the button that says the van arrived.
let dismissedKey = null;
function applyLate() {
  const lateIds = Object.keys(plan.risks);
  // (what is at risk is marked; nothing else is dimmed because of it: the cook and the soup the story talks about stay as readable as the tart)
  const lit = new Set(lateIds.flatMap((id) => [id, ...plan.risks[id].dishes, ...plan.risks[id].cooks, ...plan.risks[id].ingredients]));
  for (const [id, t] of things) {
    t.g.classList.toggle('at-risk', !!lit && !lateIds.includes(id) && lit.has(id));
    t.g.classList.toggle('is-late', lateIds.includes(id));
  }
  // inside a supplier's warning window (not late yet) the same things are yellow: a dish at risk, a cook nervous, the badge and ingredient that bring it
  const warnIds = Object.keys(plan.warns ?? {}).filter((id) => !lateIds.includes(id));
  const litWarn = new Set(warnIds.flatMap((id) => [id, ...plan.warns[id].dishes, ...plan.warns[id].cooks, ...plan.warns[id].ingredients]));
  for (const [id, t] of things) t.g.classList.toggle('warned', litWarn.has(id) && !warnIds.includes(id) && !t.g.classList.contains('at-risk'));
  // (a dish the world says is at risk with no delivery near its time, because the least it can still take is more than the minutes left, is yellow too)
  for (const d of plan.dishes) if (d.warned && !things.get(d.id)?.g.classList.contains('at-risk')) things.get(d.id)?.g.classList.add('warned');
  for (const id of warnIds) things.get(id)?.g.classList.add('is-warned');
  for (const id of lateIds) things.get(id)?.g.classList.remove('is-warned');
  for (const id of [...things.keys()].filter((k) => !warnIds.includes(k))) things.get(id)?.g.classList.remove('is-warned');
  for (const chip of svg.querySelectorAll('.dish [data-depends]')) chip.classList.toggle('warned', !chip.classList.contains('at-risk') && warnIds.includes(chip.dataset.depends) && plan.warns[chip.dataset.depends].dishes.includes(chip.closest('.dish').dataset.dish));
  for (const chip of svg.querySelectorAll('.dish [data-chip]')) chip.classList.toggle('warned', !chip.classList.contains('at-risk') && warnIds.some((id) => plan.warns[id].dishes.includes(chip.closest('.dish').dataset.dish) && plan.warns[id].ingredients.includes(chip.dataset.chip)));
  // the stamp says what it is: late (red) or at risk (yellow); the ticket counts down the minutes left to serve it
  for (const d of plan.dishes) {
    const t = things.get(d.id); if (!t) continue;
    const st = t.g.querySelector('.stamp text'); if (st) st.textContent = words(t.g.classList.contains('at-risk') ? 'kitchen-stamp-late' : 'kitchen-stamp-warn');
    const left = t.g.querySelector('.ticket-left');
    if (left) {
      const mins = d.minutesPast == null ? null : -d.minutesPast;
      // (beside the minutes left, the least it can still take: its cooking and the wait for a delivery, the world's own number, where the world works one out)
      left.textContent = d.served ? words('kitchen-served') : mins == null ? '' : mins < 0 ? words('kitchen-over', { minutes: -mins })
        : d.least == null ? words('kitchen-left', { minutes: mins }) : words('kitchen-left-needs', { minutes: mins, least: d.least });
      left.classList.toggle('over', !!d.pastServe && !d.served);
      t.g.classList.toggle('served', !!d.served);
    }
  }
  // the badges and ingredients on a ticket that bring the risk, red too
  for (const chip of svg.querySelectorAll('.dish [data-depends]')) chip.classList.toggle('at-risk', lateIds.includes(chip.dataset.depends) && plan.risks[chip.dataset.depends].dishes.includes(chip.closest('.dish').dataset.dish));
  for (const chip of svg.querySelectorAll('.dish [data-chip]')) chip.classList.toggle('at-risk', lateIds.some((id) => plan.risks[id].dishes.includes(chip.closest('.dish').dataset.dish) && plan.risks[id].ingredients.includes(chip.dataset.chip)));
  // the supplier badges on a cook's hood: red for a late supplier, yellow inside its warning window
  for (const b of svg.querySelectorAll('.relies')) { b.classList.toggle('at-risk', lateIds.includes(b.dataset.relies)); b.classList.toggle('warned', !lateIds.includes(b.dataset.relies) && warnIds.includes(b.dataset.relies)); }
  const atRisk = new Set(lateIds.flatMap((id) => plan.risks[id].dishes));
  for (const el of svg.querySelectorAll('[data-lamp]')) el.classList.toggle('at-risk', atRisk.has(el.dataset.lamp));
  const box = $('late');
  // A person can close the banner to look at what it covers; it comes back when the late vans change (one arrives, or another is late).
  const lateKey = lateIds.slice().sort().join();
  if (lateKey !== dismissedKey) dismissedKey = null;
  box.hidden = !lateIds.length || dismissedKey === lateKey;
  if (!box.querySelector('.late-close')) {
    const x = document.createElement('button'); x.type = 'button'; x.className = 'late-close'; x.textContent = '×'; x.title = 'Close this warning'; x.setAttribute('aria-label', 'Close this warning');
    x.addEventListener('click', () => { dismissedKey = [...document.querySelectorAll('#late .late-row')].map((r) => r.dataset.supplier).sort().join(); box.hidden = true; });
    box.prepend(x);
  }
  if (lateIds.length) {
    // the banner sits in the empty band between the pass and the stoves, at the left, so it covers neither a ticket nor a cook
    box.style.top = `${((PASS_FRONT + 10) / L.H) * 100}%`; box.style.maxWidth = `${((L.pantry.x - L.K0 - 24) / L.W) * 100}%`; box.style.left = `${(L.K0 / L.W) * 100}%`;
  }
  for (const row of [...box.querySelectorAll('.late-row')]) if (!lateIds.includes(row.dataset.supplier)) row.remove();
  for (const id of lateIds) {
    const sp = plan.suppliers.find((x) => x.id === id), risk = plan.risks[id], name = labelOf(id);
    let row = box.querySelector(`.late-row[data-supplier="${CSS.escape(id)}"]`);
    if (!row) {
      row = document.createElement('div'); row.className = 'late-row'; row.dataset.supplier = id;
      row.innerHTML = '<span class="late-words"></span> <button type="button" class="late-arrives"></button>';
      row.querySelector('button').addEventListener('click', () => arrives(row.dataset.supplier).catch((err) => { console.error(err); say(err.message); }));
      box.append(row);
    }
    const head = words('kitchen-late-head', { supplier: name, due: sp.due ? timeOf(sp.due) : '', minutes: sp.minutesLate ?? 0 });
    const tail = risk.dishes.length
      ? `${words('kitchen-late', { dishes: listed(risk.dishes) })}${risk.cooks.length ? ` ${words('kitchen-late-cooks', { cooks: listed(risk.cooks) })}` : ''}`
      : words('kitchen-late-nothing');
    row.querySelector('.late-words').textContent = `${head} ${tail}`;
    row.querySelector('button').textContent = words('kitchen-late-close', { supplier: name });
  }
}
// The one fact that clears a late van: it has arrived.
const arrives = (supplier) => edit([{ op: 'state', subject: supplier, property: plan.terms.arrived, value: true }]);

// ------------------------------------------------------------------------------------------------ pointing, clicking, dragging
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { look(); tellParent(); } });
// The world's own + ⚙ ? in the corner (the graph's bar, framed: ../street/scene/worldbar.js, the same on every visualizer).
const Bar = worldBar({ engine, onChanged: () => { look(); tellParent(); } });
// What is stated, what follows and what is defined (scene/factsbar.js): while something is picked, the facts that name it; a line pointed at is lit on the picture.
const Facts = factsBar({ tools: await loadTools(), words, view: () => view, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), watch: true });
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
const linksOf = (id) => view.links.filter((l) => (l.subject === id || l.object === id) && things.has(l.subject) && things.has(l.object))
  .map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded', bad: isRisky(l), warn: !isRisky(l) && isWarned(l) }));
// Red means at risk wherever it is true: a link is red when it runs to a late supplier from a dish or cook the world says is at risk, or from an ingredient that comes from one.
const isRisky = (l) => {
  const late = Object.keys(plan.risks), risk = (s) => late.some((id) => plan.risks[id].dishes.includes(s) || plan.risks[id].cooks.includes(s));
  if (['dependsOn', 'reliesOn'].includes(l.property)) return late.includes(l.object) && risk(l.subject);
  if (l.property === 'comesFrom') return late.includes(l.object);
  if (l.property === 'needs') return late.some((id) => plan.risks[id].dishes.includes(l.subject) && plan.risks[id].ingredients.includes(l.object));
  return false;
};
// Yellow means at risk, not late yet: the same links, to a supplier inside its warning window.
const isWarned = (l) => {
  const w = Object.keys(plan.warns ?? {}), risk = (s) => w.some((id) => plan.warns[id].dishes.includes(s) || plan.warns[id].cooks.includes(s));
  if (['dependsOn', 'reliesOn'].includes(l.property)) return w.includes(l.object) && risk(l.subject);
  if (l.property === 'comesFrom') return w.includes(l.object);
  if (l.property === 'needs') return w.some((id) => plan.warns[id].dishes.includes(l.subject) && plan.warns[id].ingredients.includes(l.object));
  return false;
};
// What the pointer is on has its links drawn, else the one picked; a click picks, the graph beside the stop picks the same one, and the card is the
// thing's pencil's (../street/scene/pick.js, the same in every visualizer).
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (id) => {
  if (!id) { Links.show([], null); applyLate(); return; }
  const lines = linksOf(id);
  Links.show(lines, [id, ...lines.flatMap((l) => [l.s, l.o])]);
} });
const point = (id) => Pick.point(id);
const openCard = (id, el) => Card.show(id, el);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
function wire(id, t) {
  t.g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  t.g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
  t.g.addEventListener('pointerdown', (e) => { if (!e.target.closest('.ingredient-chip, .crate, .van-call')) startDrag(id, t, e); });
}
// An ingredient on a ticket is dragged on its own (off the dish, or to another one).
svg.addEventListener('pointerdown', (e) => {
  const chip = e.target.closest?.('.ingredient-chip'), crate = e.target.closest?.('.crate');
  if (chip) startDrag(chip.dataset.chip, null, e, { from: chip.dataset.of });
  else if (crate) startDrag(crate.dataset.crate, null, e, { from: crate.closest('[data-supplier]').dataset.supplier, role: 'crate' });
});
// (a press on a cook, a dish or an ingredient is the scene's until it ends, so the click after it is the scene's own: that press picked, or was a drag)
svg.addEventListener('click', (e) => {
  if (e.target === svg || e.target.closest?.('.pencil') || (e.target.closest?.('.thing') && !e.target.closest('.station-sign'))) return;
  const el = e.target.closest?.('.station-sign');
  if (el) Pick.pick(el.dataset.station); else if (Pick.picked()) Pick.pick(null);
});

// What a drag carries: a dish or its ticket (a copy of the dish's picture follows the pointer, to be handed to a cook), an ingredient from the pantry or off a ticket (a copy of its picture follows the pointer).
let drag = null;
function startDrag(id, t, e, { from = null, role = t?.role ?? 'chip' } = {}) {
  if (e.button !== 0 || drag) return;
  e.preventDefault(); e.stopPropagation();
  drag = { id, t, role, from, pointer: e.pointerId, start: toSvg(e), at: toSvg(e), origin: t ? { x: t.x, y: t.y } : null, moved: false, ghost: null, on: e.target.closest?.('.stamp') };
  svg.setPointerCapture(e.pointerId);
}
const draggable = (d) => d.role === 'dish' || d.role === 'ingredient' || d.role === 'chip' || d.role === 'crate';
svg.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  const at = toSvg(e), dx = at.x - drag.start.x, dy = at.y - drag.start.y;
  drag.at = at;
  if (!drag.moved && Math.hypot(dx, dy) > 5 && draggable(drag)) {
    drag.moved = true; point(null);
    {
      drag.ghost = mk('g', { class: 'drag-ghost' }, layers.drag);
      mk('circle', { r: 20, fill: '#fff', stroke: '#4b32c3', 'stroke-width': 2.5 }, drag.ghost);
      const img = imageOf(drag.id);
      if (img) mk('image', { 'clip-path': 'url(#round)', href: img, x: -15, y: -15, width: 30, height: 30 }, drag.ghost);
    }
  }
  if (!drag.moved) return;
  drag.ghost.setAttribute('transform', `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
  const dish = under(e, '[data-dish]')?.dataset.dish ?? null, van = under(e, '.van')?.dataset.supplier ?? null;
  const cook = under(e, '[data-cook]')?.dataset.cook ?? null, toDish = drag.role === 'ingredient' || drag.role === 'chip' ? dish : null;
  for (const el of svg.querySelectorAll('[data-dish]')) el.classList.toggle('drop', el.dataset.dish === toDish && toDish !== drag.from);
  // a dish or its ticket dropped on a cook is handed to them
  for (const el of svg.querySelectorAll('[data-cook]')) el.classList.toggle('drop', drag.role === 'dish' && el.dataset.cook === cook);
  // an ingredient from the pantry, or a crate off a van, dropped on a van is that supplier's to supply; a crate dropped on the bin is not supplied by anybody
  for (const el of svg.querySelectorAll('.van')) el.classList.toggle('drop', (drag.role === 'ingredient' || drag.role === 'crate') && el.dataset.supplier === van && van !== drag.from);
  svg.querySelector('.bin')?.classList.toggle('drop', (drag.role === 'chip' && !dish) || (drag.role === 'crate' && !van && !!under(e, '.bin')));
});
async function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { id, t, role, from, moved, ghost, on } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
  t?.g.classList.remove('dragging');
  ghost?.remove();
  drag = null;
  if (!moved) {
    if (e.type !== 'pointerup') return;
    Pick.pick(id);
    // the red AT RISK tag on a ticket opens the ticket's own card: the values the ticket shows, and nothing it does not show
    if (on) openCard(id, on);
    return;
  }
  const dish = e.type === 'pointerup' ? (under(e, '[data-dish]')?.dataset.dish ?? null) : null;
  const cook = e.type === 'pointerup' ? (under(e, '[data-cook]')?.dataset.cook ?? null) : null;
  const van = e.type === 'pointerup' ? (under(e, '.van')?.dataset.supplier ?? null) : null, inBin = e.type === 'pointerup' && !!under(e, '.bin');
  try {
    if (role === 'ingredient' && van) return await edit(suppliesOps(van, id, true));
    if (role === 'crate' && (van || inBin) && van !== from) return await edit([...suppliesOps(from, id, false), ...(van ? suppliesOps(van, id, true) : [])]);
    if (role === 'crate') return;
    if (role === 'dish' && cook) await giveDish(cook, id);
    if (role === 'ingredient' && dish) {
      // (an ingredient the pantry already holds that stands in for what the ticket needs from a delivery: Mara is asked, and if she says yes the ticket needs it in place of the delivered one, and it leaves the shelf)
      const held = plan.ingredients.find((x) => x.id === id), replaced = held.standsInFor.filter((r) => plan.dishes.find((d) => d.id === dish).needs.includes(r));
      if (replaced.length) await askSwap(dish, held, replaced); else await needs(dish, id, true);
    }
    if (role === 'chip' && e.type === 'pointerup' && dish !== from) {
      const ops = [...needsOps(from, id, false), ...(dish ? needsOps(dish, id, true) : [])];
      await edit(ops);
    }
  } catch (err) { console.error(err); say(err.message); }
}
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

// Asked beside the ticket, and answered by a button: yes states that the dish needs what the pantry holds and takes back what it needed from the delivery.
function askSwap(dishId, held, replaced) {
  return new Promise((resolve) => {
    document.querySelector('.swap-ask')?.remove();
    const dish = plan.dishes.find((d) => d.id === dishId), ticket = svg.querySelector(`[data-dish="${dishId}"] .ticket`).getBoundingClientRect();
    const box = document.createElement('div');
    box.className = 'swap-ask'; box.dataset.swap = held.id;
    box.style.left = `${Math.max(8, ticket.left)}px`; box.style.top = `${ticket.bottom + 8}px`;
    const q = document.createElement('p'); q.textContent = words('kitchen-swap-ask', { ingredient: held.label, dish: dish.label, replaced: listed(replaced) });
    const yes = document.createElement('button'), no = document.createElement('button');
    yes.className = 'yes'; yes.dataset.swapYes = ''; yes.textContent = words('kitchen-swap-yes');
    no.className = 'no'; no.dataset.swapNo = ''; no.textContent = words('kitchen-swap-no');
    const close = () => { box.remove(); resolve(); };
    yes.addEventListener('click', async () => { yes.disabled = no.disabled = true; try { await edit([...needsOps(dishId, held.id, true), ...replaced.flatMap((r) => needsOps(dishId, r, false))]); } catch (err) { console.error(err); say(err.message); } close(); });
    no.addEventListener('click', close);
    box.append(q, yes, no); document.body.append(box);
  });
}

// The world's own facts, stated or taken back: what a dish needs, and who cooks a dish.
function needsOps(dish, ingredient, on) {
  const term = plan.terms.needs, have = view.links.filter((l) => l.property === term && l.subject === dish && l.object === ingredient);
  if (on) return have.length ? [] : [{ op: 'state', subject: dish, property: term, object: ingredient }];
  return have.filter((l) => l.stated).map(() => ({ op: 'unstate', subject: dish, property: term, object: ingredient }));
}
const needs = (dish, ingredient, on) => edit(needsOps(dish, ingredient, on));
// What a supplier supplies: said from the supplier's end (supplies), or from the ingredient's (comes from), whichever the world states. A crate taken off a van
// takes back whichever is stated; the other end, if it holds, is the Inverse rule's.
function suppliesOps(supplier, ingredient, on) {
  const { supplies, comesFrom } = plan.terms;
  const has = view.links.some((l) => (l.property === supplies && l.subject === supplier && l.object === ingredient) || (l.property === comesFrom && l.subject === ingredient && l.object === supplier));
  if (on) return has ? [] : [{ op: 'state', subject: supplier, property: supplies, object: ingredient }];
  return view.links.filter((l) => l.stated && ((l.property === supplies && l.subject === supplier && l.object === ingredient) || (l.property === comesFrom && l.subject === ingredient && l.object === supplier)))
    .map((l) => ({ op: 'unstate', subject: l.subject, property: l.property, object: l.object }));
}
// A cook dropped on a dish cooks it, and nobody else does: whoever else is stated to cook it (from either end) is taken back.
async function giveDish(cook, dish) {
  const { cooks, cookedBy } = plan.terms, ops = [];
  for (const l of view.links.filter((x) => x.stated && ((x.property === cooks && x.object === dish && x.subject !== cook) || (x.property === cookedBy && x.subject === dish && x.object !== cook)))) {
    ops.push({ op: 'unstate', subject: l.subject, property: l.property, object: l.object });
  }
  const already = view.links.some((x) => (x.property === cooks && x.subject === cook && x.object === dish) || (x.property === cookedBy && x.subject === dish && x.object === cook));
  if (!already) ops.push({ op: 'state', subject: cook, property: cooks, object: dish });
  await edit(ops);
}
async function edit(ops) {
  if (!ops.length) return;
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
// Somebody new in the list is dragged onto the free stove: taken on as a line cook (one fact: is a line cook). A press that does not move opens their card.
function fromList(b, e) {
  if (e.button !== 0) return;
  const id = b.dataset.unknown;
  if (!plan.newcomers.includes(id) && !plan.waiting.includes(id)) return Card.show(id, b);
  const waits = plan.waiting.includes(id);
  // (a delivery waiting is dropped on what a dish needs: the chip on a ticket or the jar in the pantry)
  const onNeed = (ev) => { for (const el of document.elementsFromPoint(ev.clientX, ev.clientY)) { const n = el.closest?.('[data-chip],[data-ingredient]'); if (n) return n; } return null; };
  e.preventDefault();
  const start = { x: e.clientX, y: e.clientY }, ghost = b.cloneNode(true);
  ghost.className = 'unknown ghost'; ghost.hidden = true; document.body.append(ghost);
  let moved = false;
  const onFree = (ev) => !!document.elementsFromPoint(ev.clientX, ev.clientY).some((el) => el.closest?.('.free-stove'));
  const move = (ev) => {
    if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 5) { moved = true; ghost.hidden = false; }
    if (!moved) return;
    ghost.style.left = `${ev.clientX - 16}px`; ghost.style.top = `${ev.clientY - 16}px`;
    if (waits) { const n = onNeed(ev); for (const el of svg.querySelectorAll('.need-drop')) if (el !== n) el.classList.remove('need-drop'); n?.classList.add('need-drop'); }
    else svg.querySelector('.free-stove')?.classList.toggle('drop', onFree(ev));
  };
  const up = async (ev) => {
    for (const t of ['pointermove', 'pointerup', 'pointercancel']) document.removeEventListener(t, t === 'pointermove' ? move : up);
    ghost.remove(); svg.querySelector('.free-stove')?.classList.remove('drop');
    for (const el of svg.querySelectorAll('.need-drop')) el.classList.remove('need-drop');
    if (!moved) return Card.show(id, b);
    if (waits) {
      const n = ev.type === 'pointerup' ? onNeed(ev) : null, need = n?.dataset.chip ?? n?.dataset.ingredient;
      if (need) try { await edit([{ op: 'state', subject: id, property: 'isA', object: plan.terms.bakery }, { op: 'state', subject: id, property: plan.terms.supplies, object: need }]); } catch (err) { console.error(err); say(err.message); }
      return;
    }
    if (ev.type === 'pointerup' && onFree(ev)) try { await edit([{ op: 'state', subject: id, property: 'isA', object: plan.terms.lineCook }]); } catch (err) { console.error(err); say(err.message); }
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('kitchen-carried'), headingTitle: words('kitchen-carried-title'),
    itemTitle: (p) => words('kitchen-carried-item', { name: p.label }), onPress: fromList,
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('kitchen-carried-kinds-title'))}">${esc(words('kitchen-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
  // (over the kitchen's own wall at the right end of the pass, never over the yard: the vans' signs and the clock stand there)
  aside.style.top = `max(44px, ${((CEIL + 16) / L.H) * 100}%)`; aside.style.right = `${((L.W - L.door.x) / L.W) * 100 + 1}%`;
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
async function look() {
  const res = await fetch('/api/world', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/world answered ${res.status}`);
  view = next;
  const p = kitchenPlan(view, BINDINGS);
  clockRead = { clock: view.clock ?? null, at: Date.now() };
  // (what the world says about time moves with the clock: it is painted on every look and is no reason to draw the kitchen again)
  const timeless = { ...p, clock: null, suppliers: p.suppliers.map((x) => ({ ...x, secondsLate: null, minutesLate: null })), dishes: p.dishes.map((d) => ({ ...d, secondsPast: null, minutesPast: null, least: null, servedBy: null })) };
  const key = JSON.stringify([timeless, view.links, view.isA, view.values.filter((v) => !v.derived && !(p.suppliers.length && [p.terms.secondsLate, p.terms.minutesLate, p.terms.secondsPast, p.terms.minutesPast].includes(v.property))), view.texts?.['kitchen-title']]);
  Card.lookAgain();
  Facts.render();
  if (key === seen) { plan = p; paintSigns(); paintClock(); applyLate(); return pencils(svg, { label: (id) => labelOf(id), open: openCard }); }
  Bar.lookAgain();                                   // (the world changed: the bar's counts and who could join with it)
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });      // (what the world holds, in words, under the picture: widgets/notes.js)
  seen = key; plan = p;
  $('title').textContent = words('kitchen-title');
  $('lede').textContent = words('kitchen-lede');
  document.title = `${words('kitchen-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? noneWords() : '';
  layout(); drawStatic(); syncThings(); carriedList();
  Pick.sync((id) => things.has(id) || !!svg.querySelector(`.station-sign[data-thing="${CSS.escape(id)}"]`));
  paintSigns(); paintClock();
  applyLate();
  pencils(svg, { label: (id) => labelOf(id), open: openCard });
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
// (looked at again every couple of seconds, and every second while the world's clock runs, so what it concludes follows the time)
(function again() { setTimeout(() => { guard(); again(); }, clockRead?.clock?.running ? 1000 : 2500); })();

// ------------------------------------------------------------------------------------------------ the scene's motion
// Things ease to where they belong (a dish slides along the pass), the cooks stir, the vans idle, the clouds drift; steam and lamps are the stylesheet's.
const scene = { svg, layers, defs, people, anchorOf, L: null };
function anchorOf(id) {
  const t = things.get(id);
  if (!t) return null;
  if (t.role === 'cook') return { x: t.x, y: t.y - HEAD_ABOVE_FEET - 4, r: 17 * PERSON + 2 };
  if (t.role === 'dish') return { x: t.x, y: t.y - 26, r: 26 };
  if (t.role === 'ingredient') return { x: t.x, y: t.y + 12, r: 24 };
  if (t.role === 'van') return { x: t.x - 6, y: t.y - 66, r: 22 };
  return null;
}
Links.install(scene);
// Where a thing is drawn, said on its group: a thing made by a look is placed at once, never left at the picture's corner until the next frame (a press in that frame found nothing under it).
function placeThing(id, t, now) {
  if (t.role === 'cook') {
    const walking = Math.abs(t.tx - t.x) > 1 && drag?.t !== t;
    const bob = walking ? Math.abs(Math.sin(now / 120)) * -2 : Math.sin(now / 700 + id.length) * 0.6;
    t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y - HEAD_ABOVE_FEET + bob).toFixed(1)})`);
    const swing = walking ? Math.sin(now / 120) * 24 : 0;
    t.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing.toFixed(1)})`);
    t.parts.legR.setAttribute('transform', `translate(4 33) rotate(${(-swing).toFixed(1)})`);
    // stirring: the spoon goes round over the pot
    const stir = walking ? -swing : -140 + Math.sin(now / 230 + id.length) * 22;
    t.parts.armR.setAttribute('transform', `translate(9 17) rotate(${stir.toFixed(1)})`);
    t.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${(walking ? swing : 18 + Math.sin(now / 800) * 5).toFixed(1)})`);
  } else if (t.role === 'van') {
    const idle = Math.sin(now / 70 + id.length) * 0.7;
    t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) scale(${plan.suppliers.length > 2 ? 0.66 : 1})`);
    t.body.setAttribute('transform', `translate(0 ${idle.toFixed(2)})`);
  } else t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)})`);
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  for (const c of svg.querySelectorAll('.cloud')) {
    const span = L ? L.W - L.door.x + 120 : 400, x = (L ? L.door.x : 0) + ((Number(c.dataset.x) + (now / 1000) * Number(c.dataset.speed)) % span) - 60;
    c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
  }
  for (const [id, t] of things) {
    if (drag?.t !== t) {
      const k = Math.min(1, dt * 3.2);
      t.x += (t.tx - t.x) * k; t.y += (t.ty - t.y) * k;
      if (Math.abs(t.tx - t.x) < 0.3) t.x = t.tx;
      if (Math.abs(t.ty - t.y) < 0.3) t.y = t.ty;
    }
    placeThing(id, t, now);
  }
  // The upper van is drawn over the lower one, so what hangs under a van (its strip, and until 2026-12-25 its phone, which lay on the next van's sign: a press at it had picked the next supplier) is the thing a press reaches.
  const vans = [...layers.vans.children].filter((e) => e.classList.contains('van')), want = vans.slice().sort((a, b) => (things.get(b.dataset.supplier)?.y ?? 0) - (things.get(a.dataset.supplier)?.y ?? 0));
  if (want.some((e, i) => e !== vans[i])) for (const e of want) layers.vans.appendChild(e);
  paintClock();
  Links.paint();
  requestAnimationFrame(frame);
}

// For the tests: the plan, where each thing is drawn now, what is drawn on hover, and which supplier is late.
window.kitchen = {
  plan: () => plan,
  at: (id) => { const t = things.get(id); return t ? { x: t.x, y: t.y, tx: t.tx, ty: t.ty } : null; },
  stoveAt: (id) => { const s = L?.stoves.find((x) => x.id === id); return s ? { x: s.x, w: s.w, cx: s.cx } : null; },
  point, pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  // light exactly the chosen facts, [[subject, property, object], ...], and nothing else, until lightLinks([]) lets them go (street/widgets/links.js)
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  // the three counts' lists (street/scene/factsbar.js): open('stated' | 'follows' | 'defined') opens one, pin(key) keeps a line lit (a fact's key is 'subject|property|object'), all() is what they hold
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  // (a film pointing at things before the lines are explained: the lines a pointed-at thing is part of stay undrawn until it is let go)
  calm: (on) => svg.classList.toggle('calm', !!on),
  lateNow: () => Object.keys(plan.risks),
  arrives: (id) => arrives(id),
  clock: () => (clockRead ? worldNowOf(clockRead.clock, clockRead.at) : null),
  atRisk: () => [...svg.querySelectorAll('.thing.at-risk')].map((g) => g.dataset.thing).sort(),
};
guard().then(() => requestAnimationFrame(frame));
