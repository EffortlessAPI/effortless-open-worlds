// The Town Hall (see index.html): the capitol on its hill, its council chamber, an election's results board, the world's notices and the square below, drawn
// from the world's own answer (GET /api/world). What it draws is plan.js's, from the terms the catalog binds to its widgets (GET /api/visualizers/TownHall);
// this file draws the plan and keeps it moving: the flag flies, the fountain plays, the mayor's gavel knocks, a ballot flies into the box when a vote is
// stated, the board's bars grow to the world's own count, the elected candidate's row shines, and a regulation is stamped IN FORCE when the world's clock
// passes the time it takes effect. Nothing is stored here and nothing about the facts is decided here: who sits in the chamber, who is a candidate, each
// count, who is elected, who represents whom and which business a regulation applies to are the world's (stated, or concluded by its rules). A change to
// the world (any page, the graph beside a stop) is picked up within a couple of seconds.
//
// What it writes, through POST /api/world/edit, the pages' own way: somebody dragged onto a candidate (their row on the board, or the candidate in person)
// votes for that candidate, and their stated vote for anybody else is taken back. A click picks somebody (their links are drawn); the pencil on a head,
// or a click on a building, a banner or a notice, opens its card.
//
// Shared with the Street, never copied: the drawing helpers (../street/scene/svg.js), a person's body (../street/scene/person.js), one individual's card
// (../street/scene/card.js) and its pencil (../street/scene/pencil.js), the links drawn on hover (the LinksOnHover widget, ../street/widgets/links.js)
// and the list of what is not drawn (the Unknowns widget's unknownsInto, ../street/widgets/unknowns.js).
import { mk, esc, clear } from '../street/scene/svg.js';
import { bodyOf } from '../street/scene/person.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { factsBar, lightFacts, loadTools } from '../street/scene/factsbar.js';
import { notesInto } from '../street/widgets/notes.js';
import { pencil } from '../street/scene/pencil.js';
import Links from '../street/widgets/links.js';
import { picking, pencils } from '../street/scene/pick.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { townHallPlan } from './plan.js';
import { clockTime } from '../time-words.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the Town Hall draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn. A catalog that does
// not answer is an error, never a town hall with words of its own.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/TownHall'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/TownHall answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
const W = 1500, H = 800, CX = 750, PLAZA = 470, FEET = 752, STEP_FEET = 436;
const COLS = [495, 597, 699, 801, 903, 1005], GAPS = [750, 648, 852, 546, 954];     // the chamber's seats, the middle one the mayor's
const SEAT_Y = 380, BOARD = { x: 1086, y: 112, w: 360, row: 66 }, NOTICES = { x: 64, y: 206, w: 330, h: 236 }, BOX = { x: 750, y: 512 };
const PERSON = 1.4, HEAD = 45 + 2, CHAMBER = 1.05;
const PAINT = ['#d6336c', '#2f6fd6', '#2fb57a', '#e07b39', '#7a5bd6', '#2fb5b0'];

const svg = $('hall');
svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
const layers = {};
for (const name of ['back', 'chamber', 'seated', 'front', 'plaza', 'things', 'people', 'papers', 'party', 'links', 'link-words', 'drag']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
mk('circle', { r: 16 }, mk('clipPath', { id: 'face' }, defs));
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const grad = (id, stops, attrs = { x1: 0, y1: 0, x2: 0, y2: 1 }) => { const g = mk('linearGradient', { id, ...attrs }, defs); stops.forEach(([o, c]) => mk('stop', { offset: o, 'stop-color': c }, g)); };
  grad('hall-sky', [['0', '#7fbff0'], ['0.75', '#dcefff'], ['1', '#f4f0e4']]);
  grad('marble', [['0', '#fbf8f1'], ['1', '#ddd5c4']]);
  grad('column', [['0', '#d9d1bf'], ['0.4', '#fffdf6'], ['1', '#cfc6b2']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  grad('dome', [['0', '#9fc7c2'], ['1', '#5f948e']], { x1: 0, y1: 0, x2: 1, y2: 1 });
  grad('chamber-glow', [['0', '#ffe9b8'], ['1', '#e9b873']]);
  grad('board', [['0', '#263445'], ['1', '#16202c']]);
  const stone = mk('pattern', { id: 'paving', width: 48, height: 24, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 48, height: 24, fill: '#e6dccb' }, stone);
  mk('path', { d: 'M0 0.5H48M0 12.5H48M24 0V12M0 12V24M48 12V24', stroke: '#cdbfa6', 'stroke-width': 1.2, fill: 'none' }, stone);
  const cork = mk('pattern', { id: 'cork', width: 10, height: 10, patternUnits: 'userSpaceOnUse' }, defs);
  mk('rect', { width: 10, height: 10, fill: '#c8955c' }, cork); mk('circle', { cx: 3, cy: 3, r: 1, fill: '#a8743f' }, cork); mk('circle', { cx: 8, cy: 7, r: 0.8, fill: '#b5824b' }, cork);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, seen = '', lookedAt = 0;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? id;
const colorOf = (candidate) => PAINT[Math.max(0, plan.candidates.findIndex((c) => c.id === candidate)) % PAINT.length];
// (a time as a person reads it: the app's one way of writing one, a 12-hour clock, ../time-words.js)
const hhmm = (instant) => clockTime(instant, { seconds: false });
// The world's now: the engine's reading of its clock, moved on at the clock's speed since the page looked (drawing only: nothing is worked out from it).
const worldNow = () => { const c = view?.clock; if (!c?.now) return null; return Date.parse(c.now) + (c.running ? (Date.now() - lookedAt) * (Number(c.speed) || 0) : 0); };

// Where each person stands: council members in the chamber's seats (the mayor in the middle), residents on the square in their ward, a candidate who is
// neither on the capitol's steps. Each is { x, y (feet), scale, where }.
function places() {
  const at = new Map();
  const mayor = plan.councillors.find((c) => c.mayor), seated = mayor ? [mayor, ...plan.councillors.filter((c) => c !== mayor)] : plan.councillors;
  seated.forEach((c, i) => at.set(c.id, i < GAPS.length ? { x: GAPS[i], y: SEAT_Y, s: CHAMBER, where: 'chamber' } : { x: 470 - (i - GAPS.length) * 52, y: STEP_FEET, s: PERSON, where: 'steps' }));
  const wardIndex = new Map(plan.wards.map((w, i) => [w.id, i]));
  const sideOf = (ward) => { const i = wardIndex.get(ward); return i === undefined ? null : i % 2; };
  const count = [0, 0], loose = [];
  for (const r of plan.residents) {
    const side = sideOf(r.ward);
    if (side === null) { loose.push(r.id); continue; }
    // (140 apart: the label under a resident, "represented by <councillor>", is about 125 wide; at 84 two neighbours' labels printed over each other)
    const k = count[side]++, row = Math.floor(k / 4), col = k % 4;
    at.set(r.id, { x: side === 0 ? 560 - col * 140 - row * 70 : 940 + col * 140 + row * 70, y: FEET - row * 84, s: PERSON, where: 'square' });
  }
  loose.forEach((id, k) => at.set(id, { x: 700 + (k % 2 ? 1 : -1) * (40 + Math.floor(k / 2) * 60), y: FEET + 10, s: PERSON, where: 'square' }));
  plan.onSteps.forEach((id, k) => at.set(id, { x: 540 + k * 64, y: STEP_FEET, s: PERSON, where: 'steps' }));
  // A candidate who has lost gets up and walks away, out of the picture on the side of the hall they were on (a person walks to where the world puts them; when the
  // clock goes back and they have not lost, they walk back to their seat)
  // whoever is elected stands up and comes to the front of the steps, glass raised
  for (const c of plan.candidates) { const here = c.elected && at.get(c.id); if (here && here.where === 'chamber') at.set(c.id, { x: here.x, y: STEP_FEET, s: PERSON * 1.2, where: 'steps' }); }
  for (const c of plan.candidates) { const here = c.lost && at.get(c.id); if (here) at.set(c.id, { x: here.x < W / 2 ? -300 : W + 300, y: FEET, s: PERSON, where: 'square' }); }
  return at;
}

// ------------------------------------------------------------------------------------------------ the static scene
function drawStatic() {
  for (const n of ['back', 'chamber', 'front', 'plaza', 'things', 'party']) clear(layers[n]);
  const back = layers.back;
  mk('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#hall-sky)' }, back);
  mk('circle', { cx: 1400, cy: 64, r: 26, fill: '#ffe27a' }, back);
  for (let i = 0; i < 3; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(5 + i * 3), 'data-x': String(((i * 0.33 + 0.2) % 1) * W), 'data-y': String(46 + i * 30) }, back);
    for (const [dx, dy, r] of [[0, 0, 16], [18, -7, 20], [38, 0, 15], [18, 6, 16]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.9 }, c);
  }
  // Hills behind the hall, a few trees, then the square.
  const hills = (colour, base, height, step, phase) => {
    const pts = [`0,${PLAZA}`];
    for (let x = -step; x <= W + step; x += step / 2) pts.push(`${x},${base - height * (0.5 + 0.5 * Math.sin(x / step * 2.1 + phase))}`);
    pts.push(`${W},${PLAZA}`);
    mk('polygon', { points: pts.join(' '), fill: colour }, back);
  };
  hills('#b5d9a8', 420, 60, 280, 0.6); hills('#97c789', 452, 34, 190, 2.0);
  for (const x of [430, 1060, 40, 1460]) { const t = mk('g', { transform: `translate(${x} ${PLAZA - 2})` }, back); mk('rect', { x: -3, y: -30, width: 6, height: 30, fill: '#6b4a2b' }, t); mk('circle', { cy: -44, r: 20, fill: '#4f9a58' }, t); mk('circle', { cx: 9, cy: -52, r: 13, fill: '#5fae66' }, t); }
  mk('rect', { x: 0, y: PLAZA, width: W, height: H - PLAZA, fill: 'url(#paving)' }, back);
  mk('rect', { x: 0, y: PLAZA, width: W, height: 5, fill: '#cdbfa6' }, back);
  if (plan.capitols.length) drawCapitol(plan.capitols[0]);
  else if (plan.councillors.length) drawCapitol(null);
  if (plan.candidates.length) drawBoard();
  if (plan.regulations.length) drawNotices();
  if (plan.candidates.length) drawBallotBox();
  drawSquareClock();
  drawSquare();
  if (plan.none) {
    const sign = mk('g', { transform: `translate(${CX} 300)` }, layers.front);
    mk('rect', { x: -4, y: 30, width: 8, height: PLAZA - 330, fill: '#6b4a2b' }, sign);
    mk('rect', { x: -260, y: -40, width: 520, height: 76, rx: 10, fill: '#fffdf5', stroke: '#1c2a3a', 'stroke-width': 2.5 }, sign);
    const t = mk('text', { y: -6, 'text-anchor': 'middle', style: 'font: 800 20px Figtree, system-ui, sans-serif' }, sign); t.textContent = view.world?.Label ?? '';
    const u = mk('text', { y: 20, 'text-anchor': 'middle', style: 'font: 600 13px Figtree, system-ui, sans-serif; fill: #5b6b7d' }, sign);
    u.textContent = noneWords().split(':')[0];
  }
}
const noneWords = () => words('hall-none', { world: view.world?.Label ?? '', capitol: classLabel(plan.terms.capitol), councillor: classLabel(plan.terms.councillor), candidate: classLabel(plan.terms.candidate),
  resident: classLabel(plan.terms.resident), business: classLabel(plan.terms.business), regulation: classLabel(plan.terms.regulation) });

// The capitol: a dome with a flag and a lantern, a pediment with the world's own clock, a frieze with its name, six columns with the council chamber behind
// them (its seats drawn here; who sits in them is the people's layer), and three wide steps down to the square. Without a capitol the chamber stands alone.
function drawCapitol(capitol) {
  const C = layers.chamber, F = layers.front;
  // the chamber, behind the columns: a warm room, the world's seal on the back wall, the mayor's high chair, the curved desk in front
  mk('rect', { x: 480, y: 280, width: 540, height: 132, fill: 'url(#chamber-glow)' }, C);
  mk('rect', { x: 480, y: 280, width: 540, height: 14, fill: '#c98a4b', opacity: 0.5 }, C);
  const seal = mk('g', { transform: `translate(${CX} 312)` }, C);
  mk('circle', { r: 18, fill: '#e0b25b', stroke: '#8a5a06', 'stroke-width': 2 }, seal);
  mk('path', { d: 'M-8 5h16M-6 5v-10l6 -5l6 5v10', stroke: '#8a5a06', 'stroke-width': 2, fill: 'none' }, seal);
  const mayor = plan.councillors.find((c) => c.mayor);
  if (mayor) mk('path', { d: `M${CX - 24} 384V318Q${CX} 300 ${CX + 24} 318V384Z`, fill: '#a3263a', stroke: '#5c1420', 'stroke-width': 2 }, C);
  const desk = mk('g', { class: 'desk' }, layers.front);
  mk('path', { d: 'M486 372Q750 352 1014 372L1014 412L486 412Z', fill: '#7a4f2a', stroke: '#4e3019', 'stroke-width': 2 }, desk);
  mk('path', { d: 'M486 372Q750 352 1014 372', stroke: '#a0703f', 'stroke-width': 4, fill: 'none' }, desk);
  // each seat's name plate on the desk: the ward its council member sits for
  for (const c of plan.councillors) {
    const x = seatX(c.id);
    if (x === null) continue;
    const g = mk('g', { class: 'seat-plate', transform: `translate(${x} 388)` }, desk);
    const text = c.wards.map(labelOf).join(', ') || (c.mayor ? words('hall-mayor') : '');
    if (!text) continue;
    const w = Math.min(70, text.length * 4.6 + 12);
    mk('rect', { x: -w / 2, y: -8, width: w, height: 14, rx: 3, fill: '#3b2a1a', stroke: '#e0b25b', 'stroke-width': 1 }, g);
    const tt = mk('text', { y: 2.5 }, g); tt.textContent = text;
  }
  if (!capitol) return;
  const front = mk('g', { class: 'thing static-thing capitol', 'data-thing': capitol.id }, F);
  // the columns over the chamber
  for (const x of COLS) {
    mk('rect', { x: x - 15, y: 282, width: 30, height: 128, fill: 'url(#column)', stroke: '#b9ae97', 'stroke-width': 1 }, front);
    for (const dx of [-7, 0, 7]) mk('line', { x1: x + dx, x2: x + dx, y1: 288, y2: 404, stroke: '#cfc6b2', 'stroke-width': 1 }, front);
    mk('rect', { x: x - 19, y: 276, width: 38, height: 8, fill: '#e9e2d2', stroke: '#b9ae97' }, front);
    mk('rect', { x: x - 19, y: 404, width: 38, height: 8, fill: '#e9e2d2', stroke: '#b9ae97' }, front);
  }
  // the wings either side, with tall windows
  for (const [x0, x1] of [[420, 480], [1020, 1080]]) {
    mk('rect', { x: x0, y: 250, width: x1 - x0, height: 162, fill: 'url(#marble)', stroke: '#b9ae97', 'stroke-width': 1.5 }, front);
    mk('rect', { x: x0 + 16, y: 290, width: x1 - x0 - 32, height: 70, rx: 14, fill: '#ffe9b8', stroke: '#8a7d63', 'stroke-width': 2 }, front);
  }
  // entablature, frieze with the capitol's name, pediment with the clock
  mk('rect', { x: 410, y: 248, width: 680, height: 30, fill: 'url(#marble)', stroke: '#b9ae97', 'stroke-width': 1.5 }, front);
  const frieze = mk('text', { class: 'frieze', x: CX, y: 269 }, front); frieze.textContent = String(capitol.label).toUpperCase();
  mk('path', { d: `M400 250L${CX} 186L1100 250Z`, fill: 'url(#marble)', stroke: '#b9ae97', 'stroke-width': 2 }, front);
  mk('path', { d: `M432 244L${CX} 196L1068 244Z`, fill: '#efe8d8', stroke: '#d2c8b2', 'stroke-width': 1 }, front);
  const clock = mk('g', { class: 'clock', transform: `translate(${CX} 226)` }, front);
  mk('circle', { class: 'clock-face', r: 17 }, clock);
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; mk('line', { x1: Math.sin(a) * 13, y1: -Math.cos(a) * 13, x2: Math.sin(a) * 15.5, y2: -Math.cos(a) * 15.5, stroke: '#5d5548', 'stroke-width': 1.2 }, clock); }
  mk('line', { class: 'clock-hand hour', x1: 0, y1: 0, x2: 0, y2: -8, 'stroke-width': 2.6 }, clock);
  mk('line', { class: 'clock-hand minute', x1: 0, y1: 0, x2: 0, y2: -13, 'stroke-width': 1.8 }, clock);
  mk('circle', { r: 2, fill: '#1c2a3a' }, clock);
  mk('title', {}, clock);
  // the drum and the dome, the lantern and the flag
  mk('rect', { x: 640, y: 150, width: 220, height: 40, fill: 'url(#marble)', stroke: '#b9ae97', 'stroke-width': 1.5 }, front);
  for (let k = 0; k < 7; k++) mk('rect', { x: 656 + k * 30, y: 158, width: 12, height: 24, rx: 6, fill: '#8aa9c2', stroke: '#6b7f90' }, front);
  mk('path', { d: `M646 152A104 96 0 0 1 854 152Z`, fill: 'url(#dome)', stroke: '#4c7a74', 'stroke-width': 2 }, front);
  for (const dx of [-60, -30, 0, 30, 60]) mk('path', { d: `M${CX + dx * 1.7} 152Q${CX + dx * 0.9} 90 ${CX} 58`, stroke: '#4c7a74', 'stroke-width': 1.4, fill: 'none', opacity: 0.6 }, front);
  mk('rect', { x: CX - 12, y: 40, width: 24, height: 20, fill: 'url(#marble)', stroke: '#b9ae97' }, front);
  mk('path', { d: `M${CX - 14} 42L${CX} 30L${CX + 14} 42Z`, fill: '#5f948e' }, front);
  mk('line', { x1: CX, x2: CX, y1: 30, y2: 2, stroke: '#5d5548', 'stroke-width': 2 }, front);
  mk('path', { class: 'flag', d: `M${CX + 1} 4h30l-6 7l6 7h-30z`, fill: '#d6336c', stroke: '#8a1f40', 'stroke-width': 1 }, front);
  // the steps
  for (const [y, x0, x1] of [[412, 470, 1030], [424, 452, 1048], [436, 434, 1066], [448, 416, 1084]]) mk('rect', { x: x0, y, width: x1 - x0, height: 12, fill: '#efe8d8', stroke: '#c9bea6', 'stroke-width': 1.2 }, front);
  const cw = mk('text', { class: 'chamber-words', x: CX, y: 433 }, front); cw.textContent = words('hall-chamber');
  mk('title', {}, front).textContent = capitol.label;
}
const seatX = (id) => { const p = placesNow?.get(id); return p?.where === 'chamber' ? p.x : null; };

// The results board: one row a candidate, with their picture, their name, a bar as long as the world's own count, the count, and under the name what the world
// says of the race: LEADING (the one ahead), TIED, ELECTED once the polls have closed and LOST when they have and the candidate is not elected; under the rows,
// the clock to the close, counting down (the world's value, ticked between looks). No line marks a number of votes to win: it is not known. A row is where a voter is dropped.
function drawBoard() {
  const g = mk('g', { class: 'board' }, layers.things), b = BOARD, rows = plan.candidates.length, h = 70 + rows * b.row + 44;
  for (const lx of [b.x + 40, b.x + b.w - 40]) mk('rect', { x: lx - 5, y: b.y + h, width: 10, height: PLAZA - b.y - h + 6, fill: '#3b3f46' }, g);
  mk('rect', { x: b.x - 6, y: b.y - 6, width: b.w + 12, height: h + 12, rx: 10, fill: '#8a6d3b' }, g);
  mk('rect', { x: b.x, y: b.y, width: b.w, height: h, rx: 6, fill: 'url(#board)' }, g);
  const title = mk('text', { class: 'board-title', x: b.x + b.w / 2, y: b.y + 26 }, g); title.textContent = words('hall-results');
  for (let i = 0; i < 9; i++) mk('circle', { class: 'bulb', cx: b.x + 18 + i * ((b.w - 36) / 8), cy: b.y + 40, r: 2.4, fill: i % 2 ? '#ffd84a' : '#ff6b6b' }, g);
  const max = Math.max(3, ...plan.candidates.map((c) => Number(c.count) || 0));
  const barX = b.x + 132, barW = b.w - 132 - 54, unit = barW / max;
  plan.candidates.forEach((c, i) => {
    const y = b.y + 54 + i * b.row, row = mk('g', { class: `board-row${c.elected ? ' elected' : c.leading ? ' leading' : c.tied ? ' tied' : c.lost ? ' lost' : ''}`, 'data-candidate': c.id }, g);
    mk('rect', { class: 'row-bg', x: b.x + 6, y, width: b.w - 12, height: b.row - 6, rx: 6, fill: i % 2 ? '#22303f' : '#2a394b' }, row);
    const head = mk('g', { transform: `translate(${b.x + 28} ${y + 25})` }, row);
    mk('circle', { r: 17, fill: '#fff', stroke: colorOf(c.id), 'stroke-width': 3 }, head);
    if (c.image) mk('image', { href: c.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, head);
    const name = mk('text', { class: 'board-name', x: b.x + 52, y: y + 30 }, row); name.textContent = c.label;
    mk('rect', { x: barX, y: y + 14, width: barW, height: 20, rx: 4, fill: '#16202c' }, row);
    const n = Number(c.count);
    mk('rect', { class: 'board-bar', x: barX, y: y + 14, width: Number.isFinite(n) ? Math.max(0, n * unit) : 0, height: 20, rx: 4, fill: colorOf(c.id) }, row);
    const count = mk('text', { class: `board-count${c.count == null ? ' unknown' : ''}`, x: b.x + b.w - 14, y: y + 33, 'data-count': c.id }, row);
    count.textContent = c.count == null ? words('hall-no-count') : String(c.count);
    mk('title', {}, row).textContent = describe(c.id);
  });
  // Under each name, what the world says of the candidate: the elected one's gold ribbon (with confetti over the row, drawn after every row so no row covers it),
  // the leader's green LEADING, a tie's grey TIED, a loser's red LOST. The leader's and the elected one's are the ones the eye is meant to find.
  plan.candidates.forEach((c, i) => {
    const kind = c.elected ? 'elected' : c.leading ? 'leading' : c.tied ? 'tied' : c.lost ? 'lost' : null;
    const y = b.y + 54 + i * b.row, row = g.querySelector(`.board-row[data-candidate="${CSS.escape(c.id)}"]`);
    // the votes, in words, beside the tag (the same count the bar ends in): so the board says "LEADING  3 votes" without a list opened
    if (c.count != null && Number.isFinite(Number(c.count))) {
      const v = mk('text', { class: 'board-votes', x: b.x + 152, y: y + 50, 'data-votes': c.id }, row);
      v.textContent = words(Number(c.count) === 1 ? 'hall-votes-one' : 'hall-votes', { count: c.count });
      // and whose they are (the world's own votes: who votes for this candidate)
      const from = plan.votes.filter((x) => x.candidate === c.id).map((x) => labelOf(x.voter));
      if (from.length) { const f = mk('text', { class: 'board-votes-from', x: b.x + 228, y: y + 50, 'data-votes-from': c.id }, row); f.textContent = words('hall-votes-from', { names: from.join(', ') }); }
    }
    if (!kind) return;
    const at = mk('g', { transform: `translate(${b.x + 98} ${y + 45})` }, row);
    const tag = mk('g', { class: kind === 'elected' ? 'elected-ribbon' : `board-tag ${kind}`, 'data-tag': c.id }, at);
    mk('rect', { x: -46, y: -11, width: 92, height: 22, rx: 4 }, tag);
    const tt = mk('text', { y: 5 }, tag); tt.textContent = words(`hall-${kind}`);
    if (kind === 'elected') for (let k = 0; k < 8; k++) mk('rect', { class: 'confetti', x: b.x + 150 + k * 22, y: y - 2, width: 5, height: 8, fill: PAINT[k % PAINT.length], style: `animation-delay:${-k * 0.33}s` }, row);
  });
  // When the polls close, or that they have: the clock to the close, counting down (data-countdown is ticked by frame()).
  const hall = plan.capitols.find((c) => c.closesAt || c.closed);
  if (hall) {
    const t = mk('text', { class: `board-polls${hall.closed ? ' closed' : ''}`, x: b.x + b.w / 2, y: b.y + h - 14 }, g);
    if (hall.closed) t.textContent = words('hall-polls-closed');
    else { mk('tspan', { class: 'board-polls-label' }, t).textContent = `${words('hall-polls-in')} `; mk('tspan', { class: 'board-polls-digits', 'data-countdown': hall.id }, t).textContent = fmtLeft(closeLeft(hall.id)); }
  }
}

// The world's notices: a cork board with each regulation pinned to it, what it says, where it applies, and its stamp: IN FORCE (the world's conclusion) or
// the time it takes effect.
function drawNotices() {
  const g = mk('g', { class: 'notices' }, layers.things), n = NOTICES;
  for (const lx of [n.x + 30, n.x + n.w - 30]) mk('rect', { x: lx - 5, y: n.y + n.h, width: 10, height: PLAZA - n.y - n.h + 4, fill: '#6b4a2b' }, g);
  mk('rect', { x: n.x - 8, y: n.y - 8, width: n.w + 16, height: n.h + 16, rx: 8, fill: '#7a4f2a', stroke: '#4e3019', 'stroke-width': 2 }, g);
  mk('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 4, fill: 'url(#cork)' }, g);
  mk('rect', { x: n.x + n.w / 2 - 90, y: n.y - 22, width: 180, height: 26, rx: 6, fill: '#4e3019' }, g);
  const t = mk('text', { class: 'notice-title', x: n.x + n.w / 2, y: n.y - 4 }, g); t.textContent = words('hall-notices');
  // One regulation fills the board, in letters that read from across the square; with several, each gets a smaller paper (two to a row).
  const shown = plan.regulations.slice(0, 4), big = shown.length === 1, per = Math.min(2, shown.length), pw = (n.w - 30) / per, K = big ? 1 : 0;
  shown.forEach((r, i) => {
    const x = n.x + 15 + (i % 2) * pw, y = n.y + 18 + Math.floor(i / 2) * (big ? 0 : 120), w = pw - 12, ph = big ? n.h - 36 : 104;
    const paper = mk('g', { class: `thing static-thing notice${r.failed ? ' failed' : ''}${big ? ' big' : ''}`, 'data-thing': r.id, 'data-regulation': r.id, transform: `rotate(${i % 2 ? 1.5 : -1.2} ${x + w / 2} ${y + ph / 2})` }, g);
    mk('rect', { x, y, width: w, height: ph, fill: '#fffdf5', stroke: '#d8cfb8' }, paper);
    mk('circle', { cx: x + w / 2, cy: y + 5, r: 4, fill: '#d6336c' }, paper);
    const head = mk('text', { class: 'notice-head', x: x + 10, y: y + (K ? 32 : 24) }, paper); head.textContent = r.label;
    wrap(r.says ?? '', K ? Math.floor(w / 10.2) : Math.floor(w / 5.6)).forEach((line, k) => { const tl = mk('text', { class: 'notice-body', x: x + 10, y: y + (K ? 62 + k * 24 : 40 + k * 12) }, paper); tl.textContent = line; });
    const where = mk('text', { class: 'notice-where', x: x + 10, y: y + (K ? ph - 14 : 96) }, paper);
    where.textContent = r.wards.length ? words('hall-applies', { wards: r.wards.map(labelOf).join(', ') }) : '';
    if (r.championedBy.length) { const by = mk('text', { class: 'notice-where', x: x + 10, y: y + (K ? ph - 36 : 84) }, paper); by.textContent = words('hall-backed', { name: r.championedBy.map(labelOf).join(', ') }); }
    if (K) stamp(paper, x + w - 12, y + ph - 62, r, { scale: 1.45, edge: true }); else stamp(paper, x + w - 66, y + 74, r);
    mk('title', {}, paper).textContent = describe(r.id);
  });
}
// A regulation's stamp is what the world concludes of it: IN FORCE (passed, and its time has come), PASSED with the time it takes effect (its champion is
// elected), or a DRAFT (the vote has not made it law). With no champion in the world a regulation is stamped with the time it takes effect, as before.
function stamp(parent, x, y, r, { scale = 1, edge = false } = {}) {
  const state = r.inForce ? 'in-force' : r.passed ? 'passed' : r.failed ? 'failed' : plan.terms.passed ? 'draft' : 'pending';
  const time = r.effective ? hhmm(r.effective) : '?';
  const text = state === 'in-force' ? words('hall-in-force') : state === 'passed' ? words('hall-passed', { time: r.effective ? clockWords(Date.parse(r.effective)) : '?' }) : state === 'failed' ? words('hall-failed') : state === 'draft' ? words('hall-draft') : words('hall-from', { time }), w = text.length * 7.2 + 12;
  // (edge: x is where the stamp's right edge is, so a wide stamp never runs off the paper)
  const at = mk('g', { transform: `translate(${edge ? x - (w / 2) * scale : x} ${y}) rotate(-8) scale(${scale})` }, parent), s = mk('g', { class: `stamp ${state}`, 'data-stamp': r.id }, at);
  mk('rect', { x: -w / 2, y: -10, width: w, height: 20, rx: 4 }, s);
  const t = mk('text', { y: 4 }, s); t.textContent = text;
  return at;
}
function wrap(text, n) {
  const out = [];
  let line = '';
  for (const w of String(text).split(/\s+/)) { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  if (line) out.push(line);
  return out.slice(0, 4);
}

// The ballot box, at the foot of the steps: where each new vote's ballot flies.
function drawBallotBox() {
  const g = mk('g', { class: 'ballot-box', transform: `translate(${BOX.x} ${BOX.y})` }, layers.things);
  mk('rect', { x: -44, y: 0, width: 88, height: 8, rx: 2, fill: '#a0703f', stroke: '#6b4a2b' }, g);
  for (const lx of [-38, 32]) mk('rect', { x: lx, y: 8, width: 6, height: 50, fill: '#6b4a2b' }, g);
  mk('rect', { x: -30, y: -52, width: 60, height: 52, rx: 4, fill: '#2f6fd6', stroke: '#1c3f7a', 'stroke-width': 2 }, g);
  mk('rect', { x: -14, y: -50, width: 28, height: 4, rx: 2, fill: '#0f2447' }, g);
  const t = mk('text', { class: 'ballot-words', y: -22 }, g); t.textContent = words('hall-ballot');
  mk('path', { d: 'M-8 -10l4 4l8 -9', stroke: '#fff', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }, g);
  // the polls' hours, on a plaque beside the box: the time they close, as a clock reads it (the world's own value; the board's footer is the one counting down)
  const hall = plan.capitols.find((c) => c.closesAt || c.closed);
  if (hall) {
    const closed = hall.closed, p = mk('g', { class: `polls${closed ? ' closed' : ''}`, 'data-polls': hall.id, transform: 'translate(40 -52)' }, g);
    mk('rect', { x: 0, y: 0, width: 150, height: 56, rx: 7 }, p);
    const t = mk('text', { x: 75, y: 17 }, p); t.textContent = closed ? words('hall-polls-closed') : words('hall-polls-open').replace('{time}', '').trim();
    const u = mk('text', { class: 'polls-digits', x: 75, y: 45 }, p); u.textContent = clockWords(Date.parse(hall.closesAt));
    if (closed) mk('rect', { class: 'slot-shut', x: -14, y: -50, width: 28, height: 4, rx: 2 }, g);
    mk('title', {}, p).textContent = describe(hall.id);
  }
}
// The time left to the polls' close as a clock reads it, m:ss (h:mm:ss from an hour), from the world's value (seconds until the polls close) at the last look,
// run down at the world clock's own speed while it runs: drawing only, as the hands of the clocks are.
const fmtLeft = (secs) => { if (secs == null) return '--:--'; const n = Math.max(0, Math.ceil(secs)), h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), r = n % 60; return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(r).padStart(2, '0')}`; };
function closeLeft(capitol) {
  const v = view?.values?.filter((x) => x.individual === capitol && x.property === plan?.terms.closeCountdown).pop(), c = view?.clock;
  if (!v || v.value == null || v.value === '') return null;
  return Number(v.value) - (c?.running ? ((Date.now() - lookedAt) / 1000) * (Number(c.speed) || 0) : 0);
}
// The time as a clock face says it, 12 hours (the world's UTC clock: a world has no zone of its own).
const clockWords = (ms) => (Number.isNaN(ms) ? '?' : clockTime(ms, { seconds: false }));

// The world square's clock, on a post by the ballot box: the world's own clock (its time and no other), big enough to read from across the square.
function drawSquareClock() {
  const g = mk('g', { class: 'square-clock', transform: 'translate(640 518)' }, layers.things);
  mk('rect', { x: -4, y: 30, width: 8, height: 100, fill: '#3b3f46' }, g);
  mk('rect', { x: -16, y: 124, width: 32, height: 10, rx: 3, fill: '#2b2f36' }, g);
  mk('circle', { r: 42, fill: '#8a6d3b', stroke: '#4e3019', 'stroke-width': 3 }, g);
  const clock = mk('g', { class: 'clock big' }, g);
  mk('circle', { class: 'clock-face', r: 36 }, clock);
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, long = k % 3 === 0; mk('line', { x1: Math.sin(a) * (long ? 27 : 30), y1: -Math.cos(a) * (long ? 27 : 30), x2: Math.sin(a) * 33, y2: -Math.cos(a) * 33, stroke: '#5d5548', 'stroke-width': long ? 2.6 : 1.4 }, clock); }
  mk('line', { class: 'clock-hand hour', x1: 0, y1: 0, x2: 0, y2: -17, 'stroke-width': 4.4 }, clock);
  mk('line', { class: 'clock-hand minute', x1: 0, y1: 0, x2: 0, y2: -28, 'stroke-width': 3 }, clock);
  mk('circle', { r: 3.4, fill: '#1c2a3a' }, clock);
  mk('rect', { x: -34, y: 48, width: 68, height: 20, rx: 5, fill: '#16202c', stroke: '#4e3019', 'stroke-width': 2 }, g);
  mk('text', { class: 'digital', y: 63 }, g);
  mk('title', {}, clock);
}

// The square: the fountain in the middle, a banner for each ward (its name and the councillor the ward has), and each business's shopfront in its ward,
// with every regulation it is subject to posted in its window.
function drawSquare() {
  const P = layers.plaza;
  if (plan.wards.length || plan.residents.length) {
    const f = mk('g', { class: 'fountain', transform: `translate(${CX} 672)` }, P);
    mk('ellipse', { cx: 0, cy: 18, rx: 92, ry: 22, fill: '#b9ae97', stroke: '#8a7d63', 'stroke-width': 2 }, f);
    mk('ellipse', { cx: 0, cy: 14, rx: 80, ry: 16, fill: '#7cc4f2' }, f);
    mk('rect', { x: -8, y: -40, width: 16, height: 54, fill: '#d9d1bf', stroke: '#8a7d63' }, f);
    mk('ellipse', { cx: 0, cy: -40, rx: 26, ry: 7, fill: '#d9d1bf', stroke: '#8a7d63' }, f);
    for (const dx of [-1, 1]) for (const r of [1, 0.6]) mk('path', { class: 'water', d: `M0 -44Q${dx * 40 * r} ${-90 * r} ${dx * 70 * r} 12` }, f);
  }
  plan.wards.slice(0, 2).forEach((w, i) => mk('rect', { class: 'ward-ground', 'data-ward': w.id, x: i ? CX : 0, y: PLAZA + 5, width: CX, height: H - PLAZA, fill: i ? '#2fb57a' : '#2f6fd6', opacity: 0.07 }, P));
  plan.wards.forEach((w, i) => {
    const side = i % 2, x = side === 0 ? 472 : 1028, y = 488 + Math.floor(i / 2) * 26;
    const g = mk('g', { class: 'thing static-thing ward-banner', 'data-thing': w.id, 'data-ward': w.id, transform: `translate(${x} ${y})` }, P);
    mk('rect', { x: -3, y: -16, width: 6, height: 120, fill: '#5d5548' }, g);
    mk('rect', { x: -80, y: -18, width: 160, height: 5, rx: 2, fill: '#5d5548' }, g);
    const cloth = mk('g', { class: 'cloth' }, g);
    mk('path', { d: 'M-74 -13H74V30L0 42L-74 30Z', fill: side === 0 ? '#2f6fd6' : '#2fb57a', stroke: '#1c2a3a', 'stroke-width': 1.5 }, cloth);
    const t = mk('text', { x: 0, y: 4 }, cloth); t.textContent = w.label;
    const s = mk('text', { class: `sub${w.councillors.length ? '' : ' none'}`, x: 0, y: 22 }, cloth);
    s.textContent = w.councillors.length ? words('hall-ward-councillor', { name: w.councillors.map(labelOf).join(', ') }) : words('hall-ward-no-councillor');
    mk('title', {}, g).textContent = describe(w.id);
  });
  const perWard = new Map();
  plan.businesses.forEach((b) => {
    const i = plan.wards.findIndex((w) => w.id === b.ward), side = i < 0 ? null : i % 2, k = perWard.get(side) ?? 0;
    perWard.set(side, k + 1);
    const x = side === 0 ? 24 + k * 238 : side === 1 ? W - 254 - k * 238 : CX - 115 + k * 238;
    shopfront(b, x, side === null ? 520 : 508, i);
  });
}
function shopfront(b, x, y, wardIndex) {
  const w = 230, h = H - y + 4, colours = ['#c8553d', '#3d7cc9', '#8a4f9e', '#2f9e7a'], c = colours[Math.abs(wardIndex + plan.businesses.findIndex((q) => q.id === b.id)) % colours.length];
  const g = mk('g', { class: 'thing static-thing business', 'data-thing': b.id, 'data-business': b.id }, layers.plaza);
  mk('rect', { x, y, width: w, height: h, fill: '#efe2c8', stroke: '#8a7d63', 'stroke-width': 2 }, g);
  mk('rect', { x: x - 6, y: y - 10, width: w + 12, height: 14, rx: 3, fill: '#5d5548' }, g);
  // the sign: its name, and what it is (its most specific class, in the world's words)
  const sign = mk('g', { class: 'shop-sign' }, g);
  mk('rect', { x: x + 14, y: y + 10, width: w - 28, height: 34, rx: 6, fill: c, stroke: '#1c2a3a', 'stroke-width': 1.5 }, sign);
  const t = mk('text', { x: x + w / 2, y: y + 28 }, sign); t.textContent = b.label;
  const k = mk('text', { class: 'shop-kind', x: x + w / 2, y: y + 40 }, sign); k.textContent = (b.kind ?? '').toUpperCase();
  // the awning, striped
  for (let s = 0; s < 8; s++) mk('path', { d: `M${x + 8 + s * ((w - 16) / 8)} ${y + 52}h${(w - 16) / 8}l-3 20h${-(w - 16) / 8 + 6}z`, fill: s % 2 ? '#fff' : c, stroke: '#1c2a3a', 'stroke-width': 0.8 }, g);
  // the window and the door
  mk('rect', { x: x + 14, y: y + 80, width: 130, height: 96, rx: 4, fill: '#ffe9b8', stroke: '#5a3a22', 'stroke-width': 3 }, g);
  mk('rect', { x: x + 158, y: y + 80, width: 56, height: h - 80, rx: 3, fill: '#6b4a2b', stroke: '#3e2a17', 'stroke-width': 2 }, g);
  mk('circle', { cx: x + 202, cy: y + 140, r: 3, fill: '#f4c430' }, g);
  // a bread loaf or a cup in the window, for life (what it is is the sign's)
  mk('ellipse', { cx: x + 50, cy: y + 160, rx: 18, ry: 8, fill: '#d99a4e', stroke: '#8a5a22' }, g);
  mk('ellipse', { cx: x + 100, cy: y + 162, rx: 12, ry: 6, fill: '#e3b06a', stroke: '#8a5a22' }, g);
  // each regulation it is subject to (the world's conclusion), posted in its window with its stamp
  b.subjectTo.filter((rid) => plan.regulations.find((q) => q.id === rid)?.passed).forEach((rid, i) => {
    const r = plan.regulations.find((q) => q.id === rid), px = x + 22 + i * 60, py = y + 86;
    const paper = mk('g', { class: 'posted', 'data-posted': `${b.id}|${rid}`, transform: `rotate(${i % 2 ? 2 : -2} ${px + 50} ${py + 40})` }, g);
    mk('rect', { x: px, y: py, width: 100, height: 82, fill: '#fffdf5', stroke: '#c9bea6' }, paper);
    mk('rect', { x: px + 40, y: py - 3, width: 20, height: 7, fill: '#f4f1e8', opacity: 0.85 }, paper);
    wrap(r.label, 16).slice(0, 2).forEach((line, k) => { const tl = mk('text', { class: 'notice-head', x: px + 7, y: py + 16 + k * 12, style: 'font-size:10px' }, paper); tl.textContent = line; });
    wrap(r.says ?? '', 20).slice(0, 2).forEach((line, k) => { const tl = mk('text', { class: 'notice-body', x: px + 7, y: py + 40 + k * 10, style: 'font-size:7.5px' }, paper); tl.textContent = line; });
    const st = stamp(paper, px + 52, py + 68, r);
    st.setAttribute('transform', `translate(${px + 52} ${py + 68}) rotate(-8) scale(0.8)`);
  });
  sidewalk(b, g, x, y, w, h);
  mk('title', {}, g).textContent = describe(b.id);
}
// The business's sidewalk: a strip of pavement at the foot of its front with two round tables and little people at them (chatting, a cup in hand), the day's
// activity. A business a regulation that has PASSED covers (the world's class and chain, read as they are) has its sidewalk cleared: this world's regulation is
// about tables on the sidewalk, so the tables are stacked behind a rope. Failed, or only proposed, the tables stay busy.
const SITTERS = ['#d6336c', '#2f6fd6', '#2fb57a', '#e07b39', '#7a5bd6', '#2fb5b0'];
function sidewalk(b, g, x, y, w, h) {
  const top = y + h - 96, base = y + h - 24, walk = mk('g', { class: 'sidewalk', 'data-sidewalk': b.id }, g);
  mk('rect', { x, y: top, width: 152, height: y + h - top, fill: '#d9d2c3', stroke: '#8a7d63', 'stroke-width': 1.5 }, walk);
  mk('path', { d: `M${x} ${top + 10}H${x + 152}`, stroke: '#bdb39f', 'stroke-width': 1.5 }, walk);
  const cleared = b.subjectTo.some((rid) => plan.regulations.find((q) => q.id === rid)?.passed);
  walk.classList.toggle('cleared', cleared);
  const seed = [...b.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  if (cleared) {
    for (const px of [x + 14, x + 138]) mk('rect', { x: px - 2, y: base - 34, width: 4, height: 34, rx: 1, fill: '#5d5548' }, walk);
    mk('path', { d: `M${x + 14} ${base - 30}Q${x + 76} ${base - 6} ${x + 138} ${base - 30}`, stroke: '#c0392b', 'stroke-width': 3, fill: 'none' }, walk);
    for (let k = 0; k < 2; k++) { const cx = x + 50 + k * 36; mk('rect', { x: cx, y: base - 20 - k * 6, width: 26, height: 5, fill: '#8a6d3b' }, walk); mk('rect', { x: cx + 3, y: base - 15 - k * 6, width: 3, height: 15, fill: '#8a6d3b' }, walk); mk('rect', { x: cx + 20, y: base - 15 - k * 6, width: 3, height: 15, fill: '#8a6d3b' }, walk); }
    return;
  }
  [x + 42, x + 112].forEach((tx, t) => {
    const table = mk('g', { class: 'table' }, walk);
    mk('rect', { x: tx - 2, y: base - 20, width: 4, height: 20, fill: '#5d5548' }, table);
    mk('ellipse', { cx: tx, cy: base - 22, rx: 25, ry: 7, fill: '#fffdf5', stroke: '#5d5548', 'stroke-width': 2 }, table);
    mk('rect', { x: tx - 3, y: base - 31, width: 6, height: 7, rx: 1.5, fill: '#fff', stroke: '#5d5548' }, table);   // a cup
    mk('path', { class: 'steam', d: `M${tx} ${base - 33}q-3 -5 0 -9q3 -4 0 -8`, stroke: '#9aa5b1', 'stroke-width': 1.6, fill: 'none', style: `animation-delay:${-t * 0.9}s` }, table);
    [-1, 1].forEach((side, k) => {
      const px = tx + side * 34, col = SITTERS[(seed + t * 2 + k) % SITTERS.length];
      const sitter = mk('g', { class: 'sitter', style: `animation-delay:${-(t * 2 + k) * 0.55}s` }, mk('g', { transform: `translate(${px} ${base - 4})` }, walk));
      mk('rect', { x: -7, y: -22, width: 14, height: 20, rx: 6, fill: col, stroke: '#1c2a3a', 'stroke-width': 1.2 }, sitter);
      mk('circle', { cy: -29, r: 8, fill: ['#f2c7a5', '#c68d64', '#8d5a3b', '#f6d3b3'][(seed + t + k) % 4], stroke: '#1c2a3a', 'stroke-width': 1.2 }, sitter);
      mk('rect', { x: side * -1 - 7, y: -2, width: 14, height: 4, rx: 2, fill: '#6b4a2b' }, sitter);
    });
  });
}

// ------------------------------------------------------------------------------------------------ the people
const things = new Map();         // id -> { g, parts, x, y, tx, ty, s, ts, where }
const people = new Map();         // what the links widget lights and steps back
let placesNow = null;
function makePerson(id, where) {
  const q = view.individuals.find((i) => i.id === id);
  const g = mk('g', { class: `thing person ${where}`, 'data-thing': id, 'data-person': id }, where === 'chamber' ? layers.seated : layers.people);
  const parts = bodyOf(g, id);
  const head = mk('g', { class: 'head' }, g);
  mk('circle', { class: 'ring', r: 17 }, head);
  const initial = mk('text', { class: 'initial', y: 5 }, head); initial.textContent = String(q?.label ?? id).slice(0, 1);
  if (q?.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, head); img.setAttribute('referrerpolicy', 'no-referrer'); }
  // an elected candidate's gold medal
  const medal = mk('g', { class: 'medal', transform: 'translate(-18 8)' }, g);
  mk('circle', { r: 8, fill: '#f2b01e', stroke: '#8a5a06', 'stroke-width': 1.5 }, medal);
  mk('path', { d: 'M0 -4.5l1.3 3h3.2l-2.6 2l1 3.2l-2.9 -1.9l-2.9 1.9l1 -3.2l-2.6 -2h3.2z', fill: '#fff' }, medal);
  // the rosette of the candidate they vote for, on the coat
  // the glass an elected candidate raises (a flute, held in the right hand: it follows the arm, and shows only for the elected)
  const glass = mk('g', { class: 'glass', transform: 'translate(0.5 13) scale(1.5)' }, parts.armR);
  mk('rect', { x: -0.8, y: 0, width: 1.6, height: 6, fill: '#e8f3ff' }, glass);
  mk('path', { d: 'M-4 6h8l-1 12q-3 3 -6 0z', fill: '#fff6c8', stroke: '#e8f3ff', 'stroke-width': 1 }, glass);
  for (const [bx, d] of [[-1, 0], [1, 0.5], [0, 1]]) mk('circle', { class: 'bubble', cx: bx, cy: 12, r: 0.9, fill: '#fff', style: `animation-delay:${d}s` }, glass);
  const rosette = mk('g', { class: 'rosette', transform: 'translate(5 22)' }, g);
  // (in the chamber the desk hides everything under the chest: the name is over the head, and the mayor's says so)
  const name = mk('text', { class: 'name', y: where === 'chamber' ? -24 : 54 }, g);
  name.textContent = where === 'chamber' && plan.councillors.find((c) => c.id === id)?.mayor ? `${words('hall-mayor')} ${q?.label ?? id}` : (q?.label ?? id);
  const rep = mk('text', { class: 'rep', y: 64 }, g);
  pencil(head, { x: 15, y: -15, r: 7.5, label: q?.label ?? id, open: (el) => Card.show(id, el) });
  mk('title', {}, g);
  return { g, parts, rosette, rep, where };
}
function syncPeople() {
  const at = placesNow;
  // (one who changes where they are, from the seat to the front or out of the picture, is drawn again where they were, and walks from there)
  const from = new Map();
  for (const [id, t] of things) if (!at.has(id) || at.get(id).where !== t.where) { from.set(id, { x: t.x, y: t.y, s: t.s }); t.g.remove(); things.delete(id); people.delete(id); }
  for (const [id, p] of at) {
    let t = things.get(id);
    if (!t) { const was = from.get(id); t = { ...makePerson(id, p.where), x: was?.x ?? p.x, y: was?.y ?? p.y, s: was?.s ?? p.s }; things.set(id, t); people.set(id, t); wire(id, t); }
    t.tx = p.x; t.ty = p.y; t.ts = p.s;
    const resident = plan.residents.find((r) => r.id === id);
    t.rep.textContent = resident?.representedBy.length ? words('hall-represented', { name: resident.representedBy.map(labelOf).join(', ') }) : '';
    clear(t.rosette);
    const vote = plan.votes.find((v) => v.voter === id);
    if (vote) {
      mk('circle', { r: 5.5, fill: colorOf(vote.candidate), stroke: '#fff', 'stroke-width': 1.2 }, t.rosette);
      mk('path', { d: 'M-2.5 0l1.8 2l3.4 -3.6', stroke: '#fff', 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round' }, t.rosette);
      mk('title', {}, t.rosette).textContent = words('hall-vote-for', { name: labelOf(vote.candidate) });
    }
    t.g.classList.toggle('elected', !!plan.candidates.find((c) => c.id === id)?.elected);
    t.g.querySelector(':scope > title').textContent = describe(id);
  }
}
// What a thing's hover says: every fact about it that holds, in the world's words.
// Whoever the world says contradicts itself is marked in red where they stand (a banner, a shop, a person): the world's own checks, never the picture's.
function markClashes() {
  const bad = new Set(plan.clashes);
  for (const el of svg.querySelectorAll('[data-thing]')) el.classList.toggle('clash', bad.has(el.dataset.thing));
}

function describe(id) {
  const lines = [labelOf(id)];
  for (const m of view.isA.filter((x) => x.individual === id)) lines.push(`is a ${m.words || classLabel(m.class)}${m.stated ? '' : ' (concluded)'}`);
  for (const l of view.links.filter((x) => x.subject === id)) lines.push(`${l.words || l.property} ${labelOf(l.object)}${l.stated ? '' : ' (concluded)'}`);
  for (const v of view.values.filter((x) => x.individual === id)) lines.push(`${v.words || v.property}: ${v.value}`);
  return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------ the celebration
// Whoever the world says is ELECTED is celebrated where they stand (fireworks bursting over them and stars about their head) and over their row on the board.
// It is the world's conclusion drawn, never a thing the picture decides: the polls close with June ahead and June's sky lights up; wind the clock back and it goes.
function celebrate() {
  clear(layers.party);
  const rank = [['#ffd84a', '#ff6b6b'], ['#7cc4f2', '#ffd84a'], ['#ff8fd0', '#9fe870']];
  const burst = (cx, cy, r, delay, k) => {
    const g = mk('g', { class: 'firework', transform: `translate(${cx.toFixed(0)} ${cy.toFixed(0)})`, style: `--fw-delay:${delay}s` }, layers.party), [c1, c2] = rank[k % rank.length], inner = mk('g', { class: 'fw-burst' }, g);
    for (let a = 0; a < 16; a++) {
      const t = (a / 16) * Math.PI * 2, c = a % 2 ? c1 : c2;
      mk('line', { x1: Math.cos(t) * r * 0.35, y1: Math.sin(t) * r * 0.35, x2: Math.cos(t) * r, y2: Math.sin(t) * r, stroke: c, 'stroke-width': 4, 'stroke-linecap': 'round' }, inner);
      mk('circle', { cx: Math.cos(t) * r * 1.12, cy: Math.sin(t) * r * 1.12, r: 3.4, fill: c }, inner);
    }
    return g;
  };
  const star = (cx, cy, size, delay) => mk('path', { class: 'star-twinkle', transform: `translate(${cx.toFixed(0)} ${cy.toFixed(0)}) scale(${size})`, style: `animation-delay:${delay}s`, fill: '#ffd84a', stroke: '#b8860b', 'stroke-width': 1,
    d: 'M0 -10l2.9 6.4l7 .8l-5.2 4.7l1.5 6.9l-6.2 -3.6l-6.2 3.6l1.5 -6.9l-5.2 -4.7l7 -.8z' }, layers.party);
  plan.candidates.forEach((c, i) => {
    if (!c.elected) return;
    const t = things.get(c.id), row = BOARD.y + 54 + plan.candidates.indexOf(c) * BOARD.row;
    if (t) {
      const hx = t.tx, hy = t.ty - HEAD * t.ts;
      [[-64, -34, 26], [66, -40, 28], [0, -78, 32]].forEach(([dx, dy, r], k) => burst(hx + dx, hy + dy, r, -k * 0.55, k));
      [[-40, -12], [42, -18], [-24, -46], [28, -50], [0, -62], [-52, -50], [54, -44]].forEach(([dx, dy], k) => star(hx + dx, hy + dy, 0.9 + (k % 3) * 0.25, -k * 0.37));
    }
    [[BOARD.x + 100, row - 2], [BOARD.x + 250, row - 2]].forEach(([x, y], k) => star(x, y, 1.0 + k * 0.15, -k * 0.5));
  });
}

// ------------------------------------------------------------------------------------------------ ballots flying into the box
const flights = [];
let votesBefore = null;
function noteVotes() {
  const now = new Set(plan.votes.map((v) => `${v.voter}|${v.candidate}`));
  if (votesBefore) for (const k of now) if (!votesBefore.has(k)) {
    const [voter, candidate] = k.split('|'), t = things.get(voter);
    if (!t) continue;
    const g = mk('g', { class: 'flight' }, layers.papers);
    mk('rect', { class: 'ballot-paper', x: -9, y: -6, width: 18, height: 12, rx: 1.5 }, g);
    mk('path', { d: 'M-4 0l2.5 2.5l5 -5', stroke: colorOf(candidate), 'stroke-width': 2, fill: 'none' }, g);
    flights.push({ g, from: { x: t.x, y: t.y - HEAD * t.s + 30 }, to: { x: BOX.x, y: BOX.y - 52 }, start: performance.now(), candidate });
  }
  votesBefore = now;
}
function paintFlights(now) {
  for (let i = flights.length - 1; i >= 0; i--) {
    const f = flights[i], u = Math.min(1, (now - f.start) / 1100);
    if (u < 1) {
      const x = f.from.x + (f.to.x - f.from.x) * u, y = f.from.y + (f.to.y - f.from.y) * u - Math.sin(u * Math.PI) * 120;
      f.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u * 540).toFixed(0)}) scale(${(1.4 - u * 0.6).toFixed(2)})`);
      continue;
    }
    if (!f.popped) {
      f.popped = true; f.g.remove();
      const row = svg.querySelector(`.board-row[data-candidate="${CSS.escape(f.candidate)}"]`);
      if (row) { const bb = row.getBBox(), p = mk('text', { class: 'plus-one', x: bb.x + bb.width - 70, y: bb.y + 30 }, layers.papers); p.textContent = '+1'; f.pop = p; f.popAt = now; }
    }
    if (!f.pop || now - f.popAt > 1200) { f.pop?.remove(); flights.splice(i, 1); continue; }
    const v = (now - f.popAt) / 1200;
    f.pop.setAttribute('transform', `translate(0 ${(-v * 26).toFixed(1)})`); f.pop.setAttribute('opacity', (1 - v).toFixed(2));
  }
}

// ------------------------------------------------------------------------------------------------ pointing, picking, dragging
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { look(); tellParent(); } });
// The world's own + ⚙ ? in the corner (the graph's bar, framed: ../street/scene/worldbar.js, the same on every visualizer).
const Bar = worldBar({ engine, onChanged: () => { look(); tellParent(); } });
// What is stated, what follows and what is defined (scene/factsbar.js): while something is picked (the Kettle, the notice, a voter, a candidate), the facts that name it; a line pointed at is lit on the picture.
// (Pick and Links are made below this line and read through functions, as the other visualizers do.)
const Facts = factsBar({ tools: await loadTools(), words, view: () => view, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), watch: true });
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
const linksOf = (id) => view.links.filter((l) => l.subject === id || l.object === id).map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded' }));
// What the pointer is on has its links drawn, else the one picked; a click picks (a person, a building, a banner, a notice), the graph beside the stop
// picks the same one, both ways, and the card is the thing's pencil's (../street/scene/pick.js, the same in every visualizer).
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (on) => {
  if (!on) return Links.show([], null);
  const lines = linksOf(on);
  Links.show(lines, [on, ...lines.flatMap((l) => [l.s, l.o])]);
} });
const point = (id) => Pick.point(id), pick = (id) => Pick.pick(id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, selector, not = null) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find((el) => el && (not === null || el.dataset.person !== not)) || null;
function wire(id, t) {
  t.g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  t.g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
  t.g.addEventListener('pointerdown', (e) => startDrag(id, t, e));
}
// The buildings, the banners and the notices are pointed at, and a click picks them.
svg.addEventListener('pointerover', (e) => { if (drag) return; const el = e.target.closest?.('.static-thing'); if (el && Pick.hovered() !== el.dataset.thing) point(el.dataset.thing); });
svg.addEventListener('pointerout', (e) => { if (drag) return; const el = e.target.closest?.('.static-thing'); if (el && !el.contains(e.relatedTarget)) point(null); });
// (a press on a person is the scene's until it ends, so the click after it is the scene's own: that press picked, or was a drag)
svg.addEventListener('click', (e) => {
  if (e.target === svg || e.target.closest?.('.person, .pencil')) return;
  const el = e.target.closest?.('.static-thing');
  if (el) pick(el.dataset.thing); else if (Pick.picked()) pick(null);
});

let drag = null;
const hint = mk('text', { class: 'drop-hint' }, layers.drag);
// Where a voter is dropped: a candidate's row on the board, or the candidate in person.
function candidateAt(e, voter) {
  const row = under(e, '[data-candidate]');
  if (row) return row.dataset.candidate;
  const person = under(e, '[data-person]', voter)?.dataset.person;
  return person && plan.candidates.some((c) => c.id === person) ? person : null;
}
function startDrag(id, t, e) {
  if (e.button !== 0 || drag || e.target.closest('.pencil')) return;
  e.preventDefault(); e.stopPropagation();
  drag = { id, t, pointer: e.pointerId, start: toSvg(e), from: { x: t.x, y: t.y }, moved: false };
  svg.setPointerCapture(e.pointerId);
}
svg.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  const p = toSvg(e), dx = p.x - drag.start.x, dy = p.y - drag.start.y;
  if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; drag.t.g.classList.add('dragging'); point(null); layers.drag.insertBefore(drag.t.g, hint); }
  if (!drag.moved) return;
  drag.t.x = drag.from.x + dx; drag.t.y = drag.from.y + dy;
  const c = candidateAt(e, drag.id), w = c || !isResident(drag.id) ? null : wardAt(e, drag.id);
  for (const el of svg.querySelectorAll('[data-candidate]')) el.classList.toggle('drop', el.dataset.candidate === c);
  for (const [id, t] of things) t.g.classList.toggle('drop', id === c && id !== drag.id);
  lightWard(w);
  hint.textContent = c ? (c === drag.id ? words('hall-drop-self') : words('hall-drop', { voter: labelOf(drag.id), candidate: labelOf(c) })) : w ? words('hall-drop-lives', { who: labelOf(drag.id), ward: labelOf(w) }) : '';
  hint.setAttribute('x', (p.x + 18).toFixed(1)); hint.setAttribute('y', (p.y - 24).toFixed(1));
});
async function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { id, t, moved } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
  t.g.classList.remove('dragging'); hint.textContent = '';
  (t.where === 'chamber' ? layers.seated : layers.people).append(t.g);
  drag = null;
  if (!moved) { if (e.type === 'pointerup') pick(id); return; }
  const c = e.type === 'pointerup' ? candidateAt(e, id) : null, w = e.type === 'pointerup' && !c && isResident(id) ? wardAt(e, id) : null;
  lightWard(null);
  if (c && c !== id) { try { await voteFor(id, c); } catch (err) { console.error(err); say(err.message); } }
  else if (c === id) say(words('hall-drop-self'));
  else if (w) { try { await moveTo(id, plan.terms.livesIn, w); } catch (err) { console.error(err); say(err.message); } }
}
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

// Where a resident, a business or somebody waiting in the list is dropped: a ward's banner, or the ground of its half of the square.
function wardAt(e, who = null) {
  const el = under(e, '[data-ward]');
  if (!el) return null;
  const w = el.dataset.ward;
  const stands = plan.residents.find((r) => r.id === who)?.ward ?? plan.businesses.find((b) => b.id === who)?.ward ?? null;
  return who !== null && stands === w ? null : w;
}
const isResident = (id) => plan.residents.some((r) => r.id === id);
const lightWard = (ward) => { for (const el of svg.querySelectorAll('[data-ward]')) el.classList.toggle('drop', ward !== null && el.dataset.ward === ward); };
// A thing is put in the ward it was dropped on and in no other: that link stated, any other of its stated links of the same kind taken back.
async function moveTo(subject, property, ward) {
  const mine = view.links.filter((l) => l.property === property && l.subject === subject);
  const ops = mine.filter((l) => l.stated && l.object !== ward).map((l) => ({ op: 'unstate', subject, property, object: l.object }));
  if (!mine.some((l) => l.object === ward)) ops.push({ op: 'state', subject, property, object: ward });
  if (!ops.length) return;
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}
// A business is picked up by its shopfront and carried to a ward (a press that does not move is the click that picks it).
let carry = null;
svg.addEventListener('pointerdown', (e) => {
  const el = e.target.closest?.('.business');
  if (!el || e.button !== 0 || drag || carry || e.target.closest('.pencil')) return;
  carry = { id: el.dataset.business, el, pointer: e.pointerId, start: toSvg(e), moved: false };
});
svg.addEventListener('pointermove', (e) => {
  if (!carry || e.pointerId !== carry.pointer) return;
  const p = toSvg(e), dx = p.x - carry.start.x, dy = p.y - carry.start.y;
  if (!carry.moved && Math.hypot(dx, dy) > 5) { carry.moved = true; point(null); svg.setPointerCapture(e.pointerId); carry.el.classList.add('carried-away'); layers.drag.insertBefore(carry.el, hint); }
  if (!carry.moved) return;
  carry.el.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
  const w = wardAt(e, carry.id);
  lightWard(w);
  hint.textContent = w ? words('hall-drop-business', { business: labelOf(carry.id), ward: labelOf(w) }) : '';
  hint.setAttribute('x', (p.x + 18).toFixed(1)); hint.setAttribute('y', (p.y - 24).toFixed(1));
});
async function endCarry(e) {
  if (!carry || e.pointerId !== carry.pointer) return;
  const { id, moved, el } = carry;
  carry = null;
  if (!moved) return;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  const w = e.type === 'pointerup' ? wardAt(e, id) : null;
  lightWard(null); hint.textContent = ''; el.remove();          // (the carried shopfront goes; the next drawing puts it where the world has it)
  try { if (w) await moveTo(id, plan.terms.inWard, w); } catch (err) { console.error(err); say(err.message); }
  seen = ''; await look();          // (drawn again where the world puts it: a drop on no ward, or a refused one, sets it back)
}
svg.addEventListener('pointerup', endCarry);
svg.addEventListener('pointercancel', endCarry);

// A voter votes for the candidate they were dropped on, and for nobody else: their vote stated, any other vote of theirs taken back (only a stated one can be).
async function voteFor(voter, candidate) {
  const T = plan.terms, mine = view.links.filter((l) => l.property === T.votesFor && l.subject === voter);
  const ops = mine.filter((l) => l.stated && l.object !== candidate).map((l) => ({ op: 'unstate', subject: voter, property: T.votesFor, object: l.object }));
  if (!mine.some((l) => l.object === candidate)) ops.push({ op: 'state', subject: voter, property: T.votesFor, object: candidate });
  if (!ops.length) return;
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
// Somebody waiting in the list is dragged onto a ward (they live there, and the world concludes the rest); a press that does not move opens their card.
function fromList(b, e) {
  e.preventDefault();
  const id = b.dataset.unknown, start = { x: e.clientX, y: e.clientY }, ghost = b.cloneNode(true);
  ghost.className = 'unknown ghost'; ghost.hidden = true; document.body.append(ghost);
  let moved = false;
  const wardUnder = (ev) => { const el = document.elementsFromPoint(ev.clientX, ev.clientY).map((x) => x.closest?.('[data-ward]')).find(Boolean); return el ? el.dataset.ward : null; };
  const move = (ev) => {
    if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 5) { moved = true; ghost.hidden = false; }
    if (!moved) return;
    ghost.style.left = `${ev.clientX - 16}px`; ghost.style.top = `${ev.clientY - 16}px`;
    lightWard(wardUnder(ev));
  };
  const up = async (ev) => {
    for (const t of ['pointermove', 'pointerup', 'pointercancel']) document.removeEventListener(t, t === 'pointermove' ? move : up);
    ghost.remove(); lightWard(null);
    if (!moved) return Card.show(id, b);
    const w = ev.type === 'pointerup' ? wardUnder(ev) : null;
    try { if (w) await moveTo(id, plan.terms.livesIn, w); } catch (err) { console.error(err); say(err.message); }
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}

function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('hall-carried'), headingTitle: words('hall-carried-title'),
    itemTitle: (p) => words('hall-carried-item', { name: p.label }), onPress: (b, e) => { if (e.button === 0) fromList(b, e); },
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('hall-carried-kinds-title'))}">${esc(words('hall-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
async function look() {
  const res = await fetch('/api/world', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/world answered ${res.status}`);
  view = next; lookedAt = Date.now();
  // (what is drawn again is what the plan says, the links and the classes: a value that only counts the clock down, seconds until a rule takes effect, is
  // in the notes under the picture and in each hover, and must not redraw the whole square every look while the world's clock runs)
  const p = townHallPlan(view, BINDINGS), key = JSON.stringify([p, view.links, view.isA, view.world?.Label, view.texts?.['hall-title']]);
  Card.lookAgain();
  Facts.render();
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });      // (what the world holds, in words, under the picture: widgets/notes.js)
  if (key === seen) return pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el) });
  Bar.lookAgain();                                   // (the world changed: the bar's counts and who could join with it)
  seen = key; plan = p;
  $('title').textContent = words('hall-title');
  $('lede').textContent = words('hall-lede');
  document.title = `${words('hall-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? noneWords() : '';
  placesNow = places();
  drawStatic(); syncPeople(); carriedList(); noteVotes(); celebrate();
  markClashes();
  Pick.sync((id) => things.has(id) || !!svg.querySelector(`.static-thing[data-thing="${CSS.escape(id)}"]`));
  pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el) });
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
setInterval(guard, 2500);

// ------------------------------------------------------------------------------------------------ the scene's motion
const scene = { svg, layers, defs, people, anchorOf, L: null };
function anchorOf(id) {
  const t = things.get(id);
  if (t) return { x: t.x, y: t.y - HEAD * t.s, r: 17 * t.s + 2 };
  const el = svg.querySelector(`.static-thing[data-thing="${CSS.escape(id)}"]`);
  if (!el) return null;
  if (el.classList.contains('capitol')) return { x: CX, y: 120, r: 40 };
  // (its box in its own units, carried through its own transform into the scene's)
  const b = el.getBBox(), m = svg.getScreenCTM().inverse().multiply(el.getScreenCTM()), pt = svg.createSVGPoint();
  pt.x = b.x + b.width / 2; pt.y = b.y + Math.min(b.height / 2, 40);
  const c = pt.matrixTransform(m);
  return { x: c.x, y: c.y, r: 14 };
}
Links.install(scene);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  for (const c of svg.querySelectorAll('.cloud')) {
    const x = ((Number(c.dataset.x) + (now / 1000) * Number(c.dataset.speed)) % (W + 160)) - 80;
    c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
  }
  // The world's own clock on the pediment (the engine's reading of it, moved on at its speed while it runs).
  const t = worldNow();
  if (t !== null) for (const clock of svg.querySelectorAll('.clock')) {
    const d = new Date(t), m = d.getUTCMinutes() + d.getUTCSeconds() / 60, h = (d.getUTCHours() % 12) + m / 60;
    clock.querySelector('.minute').setAttribute('transform', `rotate(${(m * 6).toFixed(1)})`);
    clock.querySelector('.hour').setAttribute('transform', `rotate(${(h * 30).toFixed(1)})`);
    clock.querySelector('title').textContent = words(clock.classList.contains('big') ? 'hall-square-clock' : 'hall-clock', { time: clockTime(d, { seconds: false }) });
    const digital = clock.parentElement.querySelector('.digital');
    if (digital) digital.textContent = clockWords(t);
  }
  for (const el of svg.querySelectorAll('[data-countdown]')) el.textContent = fmtLeft(closeLeft(el.dataset.countdown));
  for (const [id, th] of things) {
    let walking = false;
    if (drag?.t !== th) {
      const d = Math.hypot(th.tx - th.x, th.ty - th.y), step = Math.min(d, dt * 150);
      if (d > 0.3) { th.x += ((th.tx - th.x) / d) * step; th.y += ((th.ty - th.y) / d) * step; walking = true; } else { th.x = th.tx; th.y = th.ty; }
      th.s += (th.ts - th.s) * Math.min(1, dt * 5);
    }
    const bob = walking ? Math.abs(Math.sin(now / 120)) * -2 : Math.sin(now / 760 + id.length) * 0.6;
    th.g.setAttribute('transform', `translate(${th.x.toFixed(1)} ${(th.y - HEAD * th.s + bob).toFixed(1)}) scale(${th.s.toFixed(3)})`);
    const swing = walking ? Math.sin(now / 120) * 24 : 0;
    th.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing.toFixed(1)})`);
    th.parts.legR.setAttribute('transform', `translate(4 33) rotate(${(-swing).toFixed(1)})`);
    // the mayor knocks the gavel now and then; somebody elected waves
    const c = plan?.councillors.find((x) => x.id === id), knock = c?.mayor && th.where === 'chamber' ? Math.max(0, Math.sin(now / 260)) ** 8 * 50 : 0;
    const waving = th.g.classList.contains('elected') && !walking ? -150 + Math.sin(now / 170) * 20 : null;
    th.parts.armR.setAttribute('transform', `translate(9 17) rotate(${(waving ?? (walking ? -swing : -20 - knock)).toFixed(1)})`);
    th.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${(walking ? swing : 12).toFixed(1)})`);
  }
  paintFlights(now);
  Links.paint();
  requestAnimationFrame(frame);
}

// For the tests: the plan, where each person stands now and is meant to be, and what is drawn on hover.
window.townHall = {
  plan: () => plan,
  at: (id) => { const t = things.get(id); return t ? { x: t.x, y: t.y, tx: t.tx, ty: t.ty, where: t.where } : null; },
  point, pick: (id) => { if (Pick.picked() !== (id ?? null)) pick(id); }, picked: () => Pick.picked(),
  // light exactly the chosen facts, [[subject, property, object], ...], and nothing else, until lightLinks([]) lets them go (street/widgets/links.js)
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  // the three counts' lists (street/scene/factsbar.js): open('stated' | 'follows' | 'defined') opens one, pin(key) keeps a line lit, all() is what they hold
  facts: { open: (kind) => Facts.open(kind), place: (side) => Facts.place(side), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  voteFor: (voter, candidate) => voteFor(voter, candidate),
  moveTo: (subject, ward) => moveTo(subject, plan.businesses.some((b) => b.id === subject) ? plan.terms.inWard : plan.terms.livesIn, ward),
};
guard().then(() => requestAnimationFrame(frame));
