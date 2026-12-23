// The Railway (see index.html): a line of stations in a valley, drawn from the world's own answer (GET /api/world). What it draws is plan.js's, from the terms
// the catalog binds to its widgets (GET /api/visualizers/Railway); this file draws the plan and keeps it moving: the trains run along the track to where they
// head (when the world says they can get there), puffing smoke, the river flows, the clouds drift, a signal arm drops and rises. Nothing is stored here and
// nothing about the facts is decided here: which station can reach which is the world's conclusion (a station picked lights what the world says it can
// reach). A change to the world (any page, the graph beside a stop) is picked up within a couple of seconds.
//
// Shared with the Street and the Garage, never copied: the drawing helpers (../street/scene/svg.js), one individual's card (../street/scene/card.js), the
// links drawn on hover (the LinksOnHover widget, ../street/widgets/links.js) and the list of what is not drawn (the Unknowns widget's unknownsInto).
import { mk, esc, clear } from '../street/scene/svg.js';
import { pencil } from '../street/scene/pencil.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { notesInto } from '../street/widgets/notes.js';
import Links from '../street/widgets/links.js';
import { factsBar, lightFacts, loadTools } from '../street/scene/factsbar.js';
import { picking, pencils } from '../street/scene/pick.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { railwayPlan, mapOf, riverOf } from './plan.js';
import { worldNowOf, steadyReadAt, clockFace, paintClockFace } from '../street/scene/clock.js';
import { passed, clockText } from '../street/scene/countdown.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the Railway draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/Railway'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/Railway answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
const H = 640, COL = 230, ROW = 150, BASE = 476, SPEED = 74, WAIT = 2.6, CALL = 1.1;
// Every piece of track is double: two lines LINE either side of the way between the stations, and a train runs on the line on its left, so two trains
// going opposite ways pass each other (owner, 2026-12-22: "the tracks need to have 2 tracks, otherwise the trains are just crashing into each other").
const LINE = 9;
// The picture is as wide as the place it is shown in (the drawing takes the shape of the frame: owner, 2026-12-22, take 7: "There is almost 3 inches off the
// tracks to the right, and 2" off the left side"), never narrower than WIDE, and the line is spread across all of it, its first station EDGE of the width
// from the left and its last as far from the right (a column is never narrower than COL), so the track between stations is long and a train has room to
// turn round at the end of a line ("make all of the tracks longer ... have the trains actually travel somewhere").
const WIDE = 1120, EDGE = 0.085;
// The trains are drawn at TRAIN of their size, so more of them fit on the line ("make the trains just slightly smaller so that more of them fit").
const TRAIN = 0.8;
// The shape of the place the picture is shown in: in a stop's frame, the frame less its header band (12 px: railway.css caps the picture there), so the
// drawing fills it; a page of its own scrolls, and is drawn WIDE. Read from the window, never from what stands above the picture, so a line of words
// appearing over it never moves the stations.
function aspectOfPlace() {
  if (!document.documentElement.classList.contains('in-frame')) return WIDE / H;
  const wide = svg.parentElement.getBoundingClientRect().width, tall = window.innerHeight - 12;
  return wide > 0 && tall > 0 ? wide / tall : WIDE / H;
}
const CAR = { express: ['coach', 'coach'], freight: ['wagon', 'wagon', 'van'], train: ['coach'] };
const PAINT = { express: ['#d23b2f', '#f6e7c8'], freight: ['#2f6b45', '#7a4f2c'], train: ['#2f6fd6', '#cfe0ff'] };

const svg = $('railway');
const layers = {};
for (const name of ['back', 'river', 'bridges', 'trees', 'tracks', 'stations', 'trains', 'smoke', 'links', 'link-words', 'tags', 'ui']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const sky = mk('linearGradient', { id: 'rw-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#86c8ff' }, sky); mk('stop', { offset: '0.55', 'stop-color': '#e3f3ff' }, sky); mk('stop', { offset: '1', 'stop-color': '#fff6dc' }, sky);
  const meadow = mk('linearGradient', { id: 'rw-meadow', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#9ccf7f' }, meadow); mk('stop', { offset: '1', 'stop-color': '#7fb866' }, meadow);
  const glow = mk('filter', { id: 'rw-glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  mk('feGaussianBlur', { stdDeviation: 3.2, result: 'b' }, glow);
  const merge = mk('feMerge', {}, glow); mk('feMergeNode', { in: 'b' }, merge); mk('feMergeNode', { in: 'SourceGraphic' }, merge);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, L = null, seen = '', kept = {}, keptRiver = null, readAt = 0, clockEls = null;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? id;
const ruleLabel = (id) => view.rules?.find((r) => r.RuleId === id)?.Label ?? id;
const rulesWords = (ids) => ids.map(ruleLabel).join(', ');

// Where everything stands: each station at its place on the map (mapOf: a column a piece of track, a branch a row up into the hills), the river through
// the middle of the line, and a bridge wherever a piece of track crosses it.
function layout() {
  const place = mapOf(plan, kept);
  kept = place;
  const cols = Math.max(0, ...Object.values(place).map((p) => p.col)), rows = Math.max(0, ...Object.values(place).map((p) => p.row));
  const fit = Math.max(WIDE, H * aspectOfPlace()), X0 = Math.round(fit * EDGE);
  const col = Math.max(COL, (fit - 2 * X0) / Math.max(1, cols)), W = Math.max(fit, 2 * X0 + cols * col);
  // (a station up in the hills stands half a column along from the one below it, so the track down to that one never runs through a station)
  const at = new Map(plan.stations.map((s) => [s.id, { x: X0 + (place[s.id].col + (place[s.id].row ? 0.5 : 0)) * col, y: BASE - place[s.id].row * ROW }]));
  // The river runs down from the hills across the line, between two columns (riverOf: drawn first where no branch crosses it, as near the middle as can be;
  // then kept beside the station it was drawn beside, so the line grows without the river moving under it).
  const river0 = riverOf(plan, place, keptRiver);
  keptRiver = river0.right;
  const xr = river0.gap != null ? X0 + (river0.gap + 0.5) * col : W * 0.55;
  const bez = [[xr + 120, 292], [xr + 40, 380], [xr + 40, 520], [xr - 50, H + 20]];
  const river = [];
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, u = 1 - t;
    river.push({ x: u ** 3 * bez[0][0] + 3 * u * u * t * bez[1][0] + 3 * u * t * t * bez[2][0] + t ** 3 * bez[3][0], y: u ** 3 * bez[0][1] + 3 * u * u * t * bez[1][1] + 3 * u * t * t * bez[2][1] + t ** 3 * bez[3][1] });
  }
  const tracks = plan.tracks.map((t) => ({ ...t, A: at.get(t.a), B: at.get(t.b), pts: wayOf(at.get(t.a), at.get(t.b)) }));
  const bridges = [];
  for (const t of tracks) for (const [a, b] of segments(t.pts)) for (let i = 1; i < river.length; i++) {
    const c = cross(a, b, river[i - 1], river[i]);
    if (c) bridges.push({ ...c, angle: Math.atan2(b.y - a.y, b.x - a.x), track: t.key });
  }
  // the depot: in the meadow at the right end of the map, clear of the river and the line, high enough that a train's tag under it is inside the picture
  const depot = plan.trains.some((t) => !t.at) ? { x: W - 360, y: H - 80, w: 300 } : null;
  L = { W, rows, cols, at, place, river, tracks, bridges, depot };
}
// The way a piece of track runs between two stations: straight when they stand level; from a station up in the hills, down the hillside and then along
// the lower station's platform for its last KNEE, so it comes in level and never runs through the station's house (owner, 2026-12-22, the triangle: the
// spur came down through Hollow End's house, and Old Bess with it).
const KNEE = 100;
function wayOf(A, B) {
  if (Math.abs(A.y - B.y) < 1) return [A, B];
  const [hi, lo] = A.y < B.y ? [A, B] : [B, A], run = Math.min(KNEE, Math.abs(hi.x - lo.x) * 0.6);
  return [A, { x: lo.x + Math.sign(hi.x - lo.x || 1) * run, y: lo.y }, B];
}
const segments = (pts) => pts.slice(1).map((b, i) => [pts[i], b]);
// A point a fraction f of the way along a way, and the unit normal of the way there.
function partWay(pts, f) {
  const lens = cumulative(pts), at = f * lens[lens.length - 1];
  let i = 1; while (i < pts.length - 1 && lens[i] < at) i++;
  const a = pts[i - 1], b = pts[i], seg = (lens[i] - lens[i - 1]) || 1, u = (at - lens[i - 1]) / seg;
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, nx: -(b.y - a.y) / seg, ny: (b.x - a.x) / seg, ang: Math.atan2(b.y - a.y, b.x - a.x) };
}
// A way moved sideways by k (to its left as drawn from its first point), its corners mitred.
function sideways(pts, k) {
  const ns = segments(pts).map(([a, b]) => { const l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x: -(b.y - a.y) / l, y: (b.x - a.x) / l }; });
  return pts.map((p, i) => {
    const n0 = ns[Math.max(0, i - 1)], n1 = ns[Math.min(ns.length - 1, i)], mx = n0.x + n1.x, my = n0.y + n1.y, ml = Math.hypot(mx, my) || 1;
    const scale = k / Math.max(0.5, (mx / ml) * n1.x + (my / ml) * n1.y);
    return { x: p.x + (mx / ml) * scale, y: p.y + (my / ml) * scale };
  });
}
const pathOf = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('');
// Where two segments cross, if they do.
function cross(a, b, c, d) {
  const r = { x: b.x - a.x, y: b.y - a.y }, s = { x: d.x - c.x, y: d.y - c.y }, den = r.x * s.y - r.y * s.x;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c.x - a.x) * s.y - (c.y - a.y) * s.x) / den, u = ((c.x - a.x) * r.y - (c.y - a.y) * r.x) / den;
  return t > 0.05 && t < 0.95 && u >= 0 && u <= 1 ? { x: a.x + t * r.x, y: a.y + t * r.y } : null;
}
const distToSeg = (p, a, b) => {
  const vx = b.x - a.x, vy = b.y - a.y, len2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / len2));
  return Math.hypot(p.x - a.x - t * vx, p.y - a.y - t * vy);
};

// ------------------------------------------------------------------------------------------------ the landscape
function drawStatic() {
  for (const n of ['back', 'river', 'bridges', 'trees', 'tracks', 'stations', 'ui']) clear(layers[n]);
  svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
  const back = layers.back, W = L.W;
  mk('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#rw-sky)' }, back);
  const sun = mk('g', { class: 'sun', transform: `translate(${W - 230} 74)` }, back);
  for (let k = 0; k < 12; k++) mk('rect', { x: -2, y: -46, width: 4, height: 12, rx: 2, fill: '#ffd34d', transform: `rotate(${k * 30})` }, sun);
  mk('circle', { r: 26, fill: '#ffe27a', stroke: '#ffc93c', 'stroke-width': 3 }, sun);
  for (let i = 0; i < 4; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(5 + i * 2.5), 'data-x': String(((i * 0.29 + 0.07) % 1) * W), 'data-y': String(40 + (i % 2) * 34 + i * 6) }, back);
    for (const [dx, dy, r] of [[0, 0, 17], [20, -9, 22], [44, 0, 16], [22, 6, 17]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.93 }, c);
  }
  // Mountains far off with snow on top, then rolling hills, then the valley's meadow.
  const peaks = [];
  for (let x = -60, k = 0; x < W + 120; x += 150 + (k % 3) * 40, k++) peaks.push({ x, h: 150 + ((k * 53) % 70) });
  for (const p of peaks) {
    const base = 300, top = base - p.h;
    mk('polygon', { points: `${p.x - 140},${base} ${p.x},${top} ${p.x + 140},${base}`, fill: '#8aa4c4' }, back);
    mk('polygon', { points: `${p.x},${top} ${p.x + 140},${base} ${p.x + 40},${base}`, fill: '#7690b2' }, back);
    mk('path', { d: `M${p.x - 34} ${top + 40}L${p.x} ${top}L${p.x + 34} ${top + 40}L${p.x + 18} ${top + 32}L${p.x + 4} ${top + 44}L${p.x - 12} ${top + 30}Z`, fill: '#fbfdff' }, back);
  }
  const hills = (colour, base, height, step, phase) => {
    const pts = [`0,${H}`];
    for (let x = -step; x <= W + step; x += step / 4) pts.push(`${x.toFixed(1)},${(base - height * (0.5 + 0.5 * Math.sin((x / step) * 2.2 + phase))).toFixed(1)}`);
    pts.push(`${W},${H}`);
    mk('polygon', { points: pts.join(' '), fill: colour }, back);
  };
  hills('#b5d99a', 318, 58, 300, 0.6);
  hills('#a3d08a', 352, 34, 210, 2.1);
  mk('rect', { x: 0, y: 372, width: W, height: H - 372, fill: 'url(#rw-meadow)' }, back);
  // A hill under every station up in the hills, so it stands on one.
  for (const s of plan.stations) {
    const p = L.at.get(s.id);
    if (p.y < BASE - 10) { mk('ellipse', { cx: p.x, cy: p.y + 60, rx: 150, ry: 76, fill: '#93c77a' }, back); mk('ellipse', { cx: p.x - 20, cy: p.y + 52, rx: 110, ry: 52, fill: '#a3d08a' }, back); }
  }
  // Fields in the meadow: a few patches of crops with their furrows.
  for (let i = 0; i < Math.ceil(W / 380); i++) {
    const x = 40 + i * 380 + (i % 2) * 90, y = 560 + (i % 3) * 14, fx = mk('g', { transform: `translate(${x} ${y}) skewX(-18)` }, back);
    mk('rect', { width: 150, height: 52, rx: 6, fill: i % 2 ? '#e7cf7a' : '#c3dd86', stroke: '#8fae5c', 'stroke-width': 1.5 }, fx);
    for (let k = 1; k < 6; k++) mk('line', { x1: 6, x2: 144, y1: k * 8.7, y2: k * 8.7, stroke: i % 2 ? '#cfae4e' : '#9fbe63', 'stroke-width': 1.4 }, fx);
  }
  drawRiver();
  drawBridges();
  for (const t of L.tracks) drawTrack(t);
  for (const s of plan.stations) drawStation(s);
  for (const b of plan.boxes) drawBox(b);
  drawStationClock();
  if (L.depot) drawDepot();
  drawTrees();
  if (plan.none) {
    const sign = mk('g', { class: 'no-railway', transform: `translate(${W / 2} 300)` }, layers.stations);
    mk('rect', { x: -5, y: 30, width: 10, height: 150, fill: '#6b4a2b' }, sign);
    mk('rect', { x: -220, y: -42, width: 440, height: 80, rx: 12, fill: '#fffdf5', stroke: '#1c2a3a', 'stroke-width': 2.5 }, sign);
    const t = mk('text', { class: 'no-railway-words', y: -10 }, sign); t.textContent = view.world?.Label ?? '';
    const u = mk('text', { class: 'no-railway-sub', y: 18 }, sign); u.textContent = words('railway-none', { world: view.world?.Label ?? '', station: classLabel(plan.terms.station) }).split(':')[0];
  }
}

function drawRiver() {
  const g = mk('g', { class: 'river' }, layers.river), pts = L.river;
  const d = `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`;
  mk('ellipse', { cx: pts[0].x + 8, cy: pts[0].y + 2, rx: 46, ry: 16, fill: '#5aa6d6', stroke: '#3f86b8', 'stroke-width': 2 }, g);
  mk('path', { d, fill: 'none', stroke: '#c8b98f', 'stroke-width': 54, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);           // its banks
  mk('path', { d, fill: 'none', stroke: '#4f9fd1', 'stroke-width': 42, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  mk('path', { d, fill: 'none', stroke: '#76bde6', 'stroke-width': 24, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  for (const [w, o] of [[2, 0], [1.6, 9]]) mk('path', { class: 'ripple', d, fill: 'none', stroke: '#e8f6ff', 'stroke-width': w, 'stroke-dasharray': '14 26', 'stroke-dashoffset': o, opacity: 0.8, transform: `translate(${o ? -7 : 6} 0)` }, g);
}

// A stone bridge wherever the track crosses the river: a deck wider than the track, its parapets, and the arches' shadow on the water.
function drawBridges() {
  for (const b of L.bridges) {
    const g = mk('g', { class: 'bridge', 'data-track': b.track, transform: `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(b.angle * 180 / Math.PI).toFixed(1)})` }, layers.bridges);
    mk('rect', { x: -52, y: -23, width: 104, height: 54, rx: 6, fill: '#2c6f9a', opacity: 0.35 }, g);
    mk('rect', { x: -50, y: -27, width: 100, height: 54, rx: 4, fill: '#cbbba0', stroke: '#7d6a4f', 'stroke-width': 2 }, g);
    for (const y of [-27, 23]) mk('rect', { x: -50, y, width: 100, height: 4.5, rx: 2, fill: '#9a8565' }, g);
    for (let x = -42; x <= 42; x += 14) for (const y of [-29, 25]) mk('rect', { x: x - 2.5, y: y - 1, width: 5, height: 7, rx: 1, fill: '#8a7556' }, g);
  }
}

// A piece of track: ballast, and two lines of sleepers and rails (double track: LINE above); a wide invisible band to click it by; a ONE WAY sign when only one way holds; barriers at both ends and an
// OUT OF SERVICE board when the world says it is out of service (its rails dull: no train runs on it).
function drawTrack(t) {
  const g = mk('g', { class: 'track', 'data-track': t.key, 'data-a': t.a, 'data-b': t.b, 'data-one-way': t.oneWay ? 'yes' : 'no', 'data-closed': t.closed ? 'yes' : 'no' }, layers.tracks);
  const d = pathOf(t.pts), lens = cumulative(t.pts), len = lens[lens.length - 1] || 1, mid = partWay(t.pts, 0.5), nx = mid.nx, ny = mid.ny;
  const off = (k) => pathOf(sideways(t.pts, k));
  mk('path', { d, class: 'ballast', stroke: '#bfae94', 'stroke-width': 2 * LINE + 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  for (const side of [-LINE, LINE]) {
    mk('path', { d: off(side), class: 'sleepers', stroke: '#7a5633', 'stroke-width': 15, 'stroke-dasharray': '3.5 7.5' }, g);
    for (const k of [-4.2, 4.2]) mk('path', { class: 'rail', d: off(side + k), stroke: '#5d6874', 'stroke-width': 2.4 }, g);
  }
  mk('path', { d, class: 'lit-line', stroke: '#ffcf3a', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', opacity: 0 }, g);
  if (t.oneWay) {
    // the way that holds: from its subject to its object
    const mx = mid.x, my = mid.y, ang = (mid.ang + (t.ab ? 0 : Math.PI)) * 180 / Math.PI;
    const s = mk('g', { class: 'one-way', transform: `translate(${(mx + nx * 34).toFixed(1)} ${(my + ny * 34).toFixed(1)})` }, g);
    mk('rect', { x: -2, y: 0, width: 4, height: 18, fill: '#5d6874' }, s);
    mk('rect', { x: -32, y: -14, width: 64, height: 18, rx: 4, fill: '#1c4fa0', stroke: '#fff', 'stroke-width': 1.5 }, s);
    const w = mk('text', { y: -1.5 }, s); w.textContent = words('railway-one-way');
    mk('path', { d: 'M-14 -26h22v-5l10 8l-10 8v-5h-22z', fill: '#1c4fa0', stroke: '#fff', 'stroke-width': 1, transform: `rotate(${ang.toFixed(1)} 0 -23)` }, s);
  }
  if (t.closed) {
    // a barrier across the rails a little way out from each station, red and white
    for (const f of [0.16, 0.84]) {
      const q = partWay(t.pts, f), bar = mk('g', { class: 'barrier', transform: `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${(q.ang * 180 / Math.PI + 90).toFixed(1)})` }, g);
      mk('rect', { x: -24, y: -4, width: 48, height: 8, rx: 2, fill: '#fff', stroke: '#6e1a14', 'stroke-width': 1.2 }, bar);
      for (const x of [-20, -10, 0, 10, 18]) mk('rect', { x, y: -4, width: 5, height: 8, fill: '#d23b2f' }, bar);
    }
    // the board, on a post beside the track half way along
    const mx = mid.x, my = mid.y, text = words('railway-out-of-service'), bw = text.length * 7.4 + 20;
    const board = mk('g', { class: 'out-of-service', transform: `translate(${(mx - nx * 38).toFixed(1)} ${(my - ny * 38).toFixed(1)})` }, g);
    mk('rect', { x: -2, y: 0, width: 4, height: 22, fill: '#5d6874' }, board);
    mk('rect', { x: -bw / 2, y: -18, width: bw, height: 22, rx: 4, fill: '#d23b2f', stroke: '#fff', 'stroke-width': 2 }, board);
    const w = mk('text', { y: -2.5 }, board); w.textContent = text;
  }
  const how = t.closed ? null : t.oneWay ? words('railway-track-one-way')
    : t.ab.stated && t.ba.stated ? words('railway-track-both')
      : words('railway-track-mirrored', { rules: rulesWords([...new Set([...(t.ab.stated ? [] : t.ab.rules), ...(t.ba.stated ? [] : t.ba.rules)])]) });
  const hit = mk('path', { d, class: 'track-hit', stroke: 'transparent', 'stroke-width': 26, 'stroke-linecap': 'butt', 'stroke-linejoin': 'round', fill: 'none' }, g);
  // (the band stops short of each station, so a press on a station picks the station)
  hit.setAttribute('stroke-dasharray', `0 34 ${Math.max(0, len - 68).toFixed(1)} 34`);
  mk('title', {}, g).textContent = t.closed ? words('railway-track-closed-title', { a: labelOf(t.ab ? t.a : t.b), b: labelOf(t.ab ? t.b : t.a) })
    : words('railway-track-title', { a: labelOf(t.ab ? t.a : t.b), b: labelOf(t.ab ? t.b : t.a), how });
}

// A station: its house behind the track with the name board on its front, a platform in front of it, a lamp that lights when it can be reached, buffers at
// a terminus, a points lever and a diamond at a junction, and a pencil that opens its card.
function drawStation(s) {
  const p = L.at.get(s.id);
  const g = mk('g', { class: `thing station ${s.kind}${s.stated ? '' : ' concluded'}`, 'data-thing': s.id, 'data-station': s.id, 'data-kind': s.kind, transform: `translate(${p.x} ${p.y})` }, layers.stations);
  mk('ellipse', { class: 'pick-ring', cx: 0, cy: -24, rx: 78, ry: 66 }, g);
  // the house, behind the track and clear of the trains that stop at it
  const roof = s.kind === 'junction' ? '#2f6b45' : s.kind === 'terminus' ? '#9b2f1f' : '#2f5f8f';
  const house = mk('g', { class: 'house', transform: 'translate(0 -24)' }, g);
  mk('rect', { x: -22, y: -18, width: 6, height: 22, fill: '#9b927f' }, house); mk('rect', { x: 16, y: -18, width: 6, height: 22, fill: '#9b927f' }, house);   // its steps down to the track
  mk('rect', { x: -38, y: -66, width: 76, height: 50, rx: 3, fill: '#f3e3c3', stroke: '#7a5a36', 'stroke-width': 2 }, house);
  mk('path', { d: 'M-46 -64L0 -92L46 -64Z', fill: roof, stroke: '#3b2a1a', 'stroke-width': 2, 'stroke-linejoin': 'round' }, house);
  mk('rect', { x: 10, y: -98, width: 9, height: 16, fill: '#8a5a3c', stroke: '#3b2a1a', 'stroke-width': 1.5 }, house);
  mk('rect', { x: -8, y: -40, width: 16, height: 24, rx: 2, fill: '#6b4a2b' }, house);
  for (const x of [-30, 16]) { mk('rect', { x, y: -42, width: 14, height: 13, rx: 1.5, fill: '#ffe7a8', stroke: '#7a5a36', 'stroke-width': 1.5 }, house); mk('line', { x1: x + 7, x2: x + 7, y1: -42, y2: -29, stroke: '#7a5a36', 'stroke-width': 1 }, house); }
  const lamp = mk('g', { class: 'lamp', transform: 'translate(-54 -14)' }, g);
  mk('rect', { x: -1.5, y: -40, width: 3, height: 40, fill: '#3b3f46' }, lamp);
  mk('circle', { class: 'bulb', cy: -42, r: 6.5 }, lamp);
  // the name board on the house: a white board, dashed when the world only concludes that this is a station
  const name = String(s.label), bw = Math.max(64, name.length * 7.6 + 18);
  const board = mk('g', { class: 'board', transform: 'translate(0 -80)' }, g);
  mk('rect', { x: -bw / 2, y: -11, width: bw, height: 20, rx: 4 }, board);
  const t = mk('text', { y: 4 }, board); t.textContent = name;
  // the platform in front of the track
  mk('rect', { x: -56, y: 10, width: 112, height: 15, rx: 3, fill: '#ddd6c6', stroke: '#9b927f', 'stroke-width': 1.5 }, g);
  mk('rect', { x: -56, y: 10, width: 112, height: 3, fill: '#f4c430' }, g);
  for (const x of [-38, 26]) { mk('rect', { x, y: 15, width: 14, height: 4, rx: 1.5, fill: '#8a5a3c' }, g); }
  if (s.kind === 'terminus') {
    // buffers at the end the track does not go on from
    const away = awayFrom(s.id);
    if (away) {
      const bx = away.x * 46, by = away.y * 46, ang = Math.atan2(away.y, away.x) * 180 / Math.PI;
      const buf = mk('g', { class: 'buffers', transform: `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${ang.toFixed(1)})` }, g);
      for (const y of [-LINE, LINE]) mk('path', { d: `M-40 ${y}H0`, stroke: '#5d6874', 'stroke-width': 9, 'stroke-dasharray': '3.5 7' }, buf);
      mk('rect', { x: -2, y: -LINE - 11, width: 8, height: 2 * LINE + 22, rx: 2, fill: '#d23b2f', stroke: '#6e1a14', 'stroke-width': 1.5 }, buf);
      for (const y of [-LINE - 6, -LINE + 6, LINE - 6, LINE + 6]) mk('circle', { cx: -3, cy: y, r: 3.2, fill: '#f4f1e8', stroke: '#3b3f46', 'stroke-width': 1 }, buf);
    }
  }
  if (s.kind === 'junction') {
    const j = mk('g', { class: 'points', transform: 'translate(-18 -104)' }, g);          // a diamond on the gable
    mk('rect', { x: -9, y: -9, width: 18, height: 18, transform: 'rotate(45)', fill: '#f4c430', stroke: '#1c2a3a', 'stroke-width': 1.8 }, j);
    const jt = mk('text', { y: 4.5 }, j); jt.textContent = classLabel(plan.terms.junction).slice(0, 1).toUpperCase();
  }
  pencil(g, { x: +(bw / 2 + 4).toFixed(1), y: -92, r: 9, label: s.label, title: words('railway-open-card', { name: s.label }), open: (el) => Card.show(s.id, el) });
  mk('title', {}, g).textContent = describe(s.id);
}
// From a station, the way along which no track goes on (for a terminus' buffers): away from its one neighbour, or along the line when it has none.
function awayFrom(id) {
  const p = L.at.get(id), n = L.tracks.filter((t) => !t.closed && (t.a === id || t.b === id)).map((t) => (t.a === id ? t.pts[1] : t.pts[t.pts.length - 2]));
  if (n.length !== 1) return n.length ? null : { x: -1, y: 0 };
  const dx = p.x - n[0].x, dy = p.y - n[0].y, len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

// A signal box beside the station it controls: brick below, windows above, and a semaphore signal whose arm drops and rises.
function drawBox(b) {
  const p = L.at.get(b.controls);
  const g = mk('g', { class: 'thing signal-box', 'data-thing': b.id, 'data-box': b.id, transform: `translate(${p.x - 112} ${p.y - 34})` }, layers.stations);
  mk('rect', { x: -20, y: -26, width: 40, height: 30, fill: '#b6533a', stroke: '#6e2a1a', 'stroke-width': 1.6 }, g);
  mk('rect', { x: -22, y: -50, width: 44, height: 26, rx: 2, fill: '#cfe8ff', stroke: '#3b3f46', 'stroke-width': 1.8 }, g);
  for (const x of [-8, 6]) mk('line', { x1: x, x2: x, y1: -50, y2: -24, stroke: '#3b3f46', 'stroke-width': 1.4 }, g);
  mk('path', { d: 'M-28 -50L0 -66L28 -50Z', fill: '#3b5f3f', stroke: '#1c2a1a', 'stroke-width': 1.6 }, g);
  const sig = mk('g', { class: 'semaphore', transform: 'translate(-34 4)' }, g);
  mk('rect', { x: -2, y: -78, width: 4, height: 78, fill: '#e9edf1', stroke: '#5d6874', 'stroke-width': 1 }, sig);
  const arm = mk('g', { class: 'arm', transform: 'translate(0 -70)' }, sig);
  mk('rect', { x: -30, y: -4, width: 30, height: 8, rx: 1.5, fill: '#d23b2f', stroke: '#6e1a14', 'stroke-width': 1 }, arm);
  mk('rect', { x: -25, y: -3.2, width: 3, height: 6.4, fill: '#fff' }, arm);
  mk('title', {}, g).textContent = describe(b.id);
}

// The station clock (owner, 2026-12-22: "the town needs a train station clock somewhere on the screen so that the time is measured against that"): the
// world's own clock in a turret on the roof of the first station of the line, telling the time as the trains' tags say it (the shared clock face of
// ../street/scene/clock.js; painted every frame from the world's reading, frame below). On the roof, it is clear of the track, the trains and a signal box
// beside the next station. None in a world with no clock or no station.
function drawStationClock() {
  clockEls = null;
  const first = plan.stations[0];
  if (!first || !view.clock?.now) return;
  const p = L.at.get(first.id), g = mk('g', { class: 'station-clock', id: 'station-clock', transform: `translate(${p.x} ${p.y - 196})` }, layers.stations);
  mk('rect', { x: -5, y: 58, width: 10, height: 24, fill: '#7a5a36', stroke: '#3b2a1a', 'stroke-width': 1.5 }, g);       // the turret, down to the roof's ridge
  clockEls = clockFace(mk, g, { r: 32, digitsClass: 'station-clock-digits', faceClass: 'station-clock-face' });
  mk('title', {}, g).textContent = words('railway-clock-title');
}

function drawDepot() {
  const { x, y, w } = L.depot, g = mk('g', { class: 'depot', transform: `translate(${x} ${y})` }, layers.tracks);
  mk('path', { class: 'depot-track', d: `M0 0H${w}`, stroke: '#bfae94', 'stroke-width': 20, 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M0 0H${w}`, stroke: '#7a5633', 'stroke-width': 15, 'stroke-dasharray': '3.5 7.5' }, g);
  for (const k of [-4.2, 4.2]) mk('path', { d: `M0 ${k}H${w}`, stroke: '#5d6874', 'stroke-width': 2.4 }, g);
  mk('rect', { class: 'depot-shed', x: w - 70, y: -54, width: 80, height: 50, fill: '#8a6d4a', stroke: '#4a3522', 'stroke-width': 2 }, g);
  mk('path', { d: `M${w - 76} -52L${w - 30} -76L${w + 16} -52Z`, fill: '#5d6874', stroke: '#2c3138', 'stroke-width': 2 }, g);
  const t = mk('text', { class: 'depot-word', x: w - 30, y: -26 }, g); t.textContent = words('railway-depot');
  mk('title', {}, g).textContent = words('railway-depot-title');
}

// Trees on the hills and in the meadow, placed from the map's width (never by chance), never on the track, a station, the river or the depot.
function drawTrees() {
  const g = layers.trees, spots = [];
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < Math.floor(L.W / 26); i++) for (const band of [0, 1, 2]) {
    const n = i * 3 + band, x = i * 26 + hash(n) * 22, y = [330, 400, 520][band] + hash(n + 0.5) * [40, 80, 90][band];
    if (hash(n + 0.25) < [0.45, 0.62, 0.7][band]) continue;
    const p = { x, y };
    if (L.tracks.some((t) => segments(t.pts).some(([a, b]) => distToSeg(p, a, b) < 34))) continue;
    if ([...L.at.values()].some((s) => Math.abs(s.x - x) < 90 && y > s.y - 130 && y < s.y + 50)) continue;
    if (plan.boxes.some((b) => { const s = L.at.get(b.controls); return Math.abs(s.x - 120 - x) < 50 && Math.abs(s.y - 40 - y) < 70; })) continue;
    if (L.river.some((r) => Math.hypot(r.x - x, r.y - y) < 44)) continue;
    if (L.depot && y > L.depot.y - 90 && x > L.depot.x - 40 && x < L.depot.x + L.depot.w + 40) continue;
    if (y > 548 && y < 620) continue;           // (the fields)
    spots.push({ x, y, pine: band === 0 || hash(n + 0.75) < 0.3, s: 0.7 + hash(n + 0.9) * 0.6 });
  }
  spots.sort((a, b) => a.y - b.y);
  for (const t of spots) {
    const tree = mk('g', { class: 'tree', transform: `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) scale(${t.s.toFixed(2)})` }, g);
    mk('ellipse', { cx: 4, cy: 1, rx: 13, ry: 4, fill: '#000', opacity: 0.12 }, tree);
    mk('rect', { x: -2.5, y: -14, width: 5, height: 14, fill: '#6b4a2b' }, tree);
    if (t.pine) { mk('path', { d: 'M0 -46L-14 -14H14Z', fill: '#3f7f4a' }, tree); mk('path', { d: 'M0 -54L-10 -30H10Z', fill: '#4c9157' }, tree); }
    else { mk('circle', { cy: -26, r: 15, fill: '#5aa25e' }, tree); mk('circle', { cx: 7, cy: -32, r: 9, fill: '#6db86d' }, tree); }
  }
  // A few sheep grazing in the meadow, clear of the track and the river.
  for (let k = 0; k < Math.floor(L.W / 230); k++) {
    const p = { x: 70 + k * 230 + hash(k + 40) * 120, y: 528 + hash(k + 50) * 24 };
    if (L.tracks.some((t) => segments(t.pts).some(([a, b]) => distToSeg(p, a, b) < 50)) || L.river.some((r) => Math.hypot(r.x - p.x, r.y - p.y) < 60)) continue;
    if (L.depot && p.y > L.depot.y - 90 && p.x > L.depot.x - 40 && p.x < L.depot.x + L.depot.w + 40) continue;
    const sheep = mk('g', { class: 'sheep', transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})${k % 2 ? ' scale(-1 1)' : ''}` }, g);
    const bob = mk('g', { class: 'graze', style: `animation-delay: ${(-hash(k + 60) * 4).toFixed(2)}s` }, sheep);
    mk('ellipse', { cx: 0, cy: 2, rx: 13, ry: 3, fill: '#000', opacity: 0.12 }, sheep);
    for (const x of [-7, -2, 4, 8]) mk('rect', { x, y: -6, width: 2.4, height: 8, fill: '#3b3f46' }, sheep);
    for (const [x, y, r] of [[-6, -10, 6], [0, -12, 7], [6, -10, 6], [-2, -6, 6], [4, -6, 6]]) mk('circle', { cx: x, cy: y, r, fill: '#fbfbf7', stroke: '#d9d6cc', 'stroke-width': 0.8 }, sheep);
    mk('ellipse', { cx: 12, cy: -9, rx: 4.2, ry: 5, fill: '#3b3f46' }, bob);
    mk('circle', { cx: 13.5, cy: -10.5, r: 0.9, fill: '#fff' }, bob);
  }
}

// ------------------------------------------------------------------------------------------------ the trains
const trains = new Map();         // id -> { g, loco, cars: [g], tag, path, len, s, dir, wait, plan }
const people = new Map();         // what the links widget lights and steps back: every drawn thing (id -> { g })

function locoShape(g, kind) {
  const [main, trim] = PAINT[kind], ink = { stroke: '#1c2a3a', 'stroke-width': 1.6, 'stroke-linejoin': 'round' };
  mk('ellipse', { cx: 0, cy: 1, rx: 32, ry: 4, fill: '#000', opacity: 0.2 }, g);
  if (kind === 'express') {
    mk('path', { d: 'M-30 -4L-30 -26Q-30 -30 -26 -30L8 -30Q30 -30 34 -8L34 -4Z', fill: main, ...ink }, g);
    mk('path', { d: 'M-30 -14H31', stroke: trim, 'stroke-width': 4 }, g);
    mk('path', { d: 'M12 -28Q26 -27 30 -15L14 -15Z', fill: '#cfe8ff', ...ink, 'stroke-width': 1.2 }, g);
    for (const x of [-24, -12]) mk('rect', { x, y: -26, width: 8, height: 8, rx: 1.5, fill: '#cfe8ff', ...ink, 'stroke-width': 1 }, g);
    mk('rect', { x: -6, y: -36, width: 8, height: 7, rx: 1.5, fill: '#3b3f46' }, g);
  } else {
    mk('rect', { x: -30, y: -32, width: 20, height: 28, rx: 2, fill: main, ...ink }, g);                       // the cab
    mk('rect', { x: -26, y: -28, width: 12, height: 9, rx: 1.5, fill: '#cfe8ff', ...ink, 'stroke-width': 1 }, g);
    mk('path', { d: 'M-33 -32H-7', stroke: '#1c2a3a', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    mk('rect', { x: -10, y: -24, width: 40, height: 20, rx: 9, fill: main, ...ink }, g);                       // the boiler
    for (const x of [2, 16]) mk('line', { x1: x, x2: x, y1: -24, y2: -4, stroke: trim, 'stroke-width': 2 }, g);
    mk('path', { d: 'M16 -24V-36H24V-24', fill: '#2c3138', stroke: '#1c2a3a', 'stroke-width': 1.4 }, g);            // the chimney
    mk('rect', { x: 14, y: -39, width: 12, height: 4, rx: 1.5, fill: '#2c3138' }, g);
    mk('circle', { cx: 30, cy: -14, r: 3.4, fill: '#fff6b0', stroke: '#1c2a3a', 'stroke-width': 1 }, g);
    mk('path', { d: 'M30 -4L38 2H26Z', fill: '#5d6874' }, g);                                                         // the cow-catcher
  }
  const wheels = [];
  for (const x of kind === 'express' ? [-20, -4, 14, 26] : [-20, -2, 14]) {
    const w = mk('g', { class: 'wheel', transform: `translate(${x} -3)` }, g);
    mk('circle', { r: 6, fill: '#2c3138', stroke: '#111', 'stroke-width': 1 }, w);
    const spoke = mk('rect', { x: -0.8, y: -5, width: 1.6, height: 10, fill: '#9aa3ac' }, w);
    wheels.push(spoke);
  }
  mk('path', { d: 'M-20 -3H14', class: 'rod', stroke: '#c3cad1', 'stroke-width': 1.8 }, g);
  return { wheels, chimney: kind === 'express' ? { x: -2, y: -38 } : { x: 20, y: -40 } };
}
function carShape(g, kind, which) {
  const [main, trim] = PAINT[kind], ink = { stroke: '#1c2a3a', 'stroke-width': 1.5, 'stroke-linejoin': 'round' };
  mk('ellipse', { cx: 0, cy: 1, rx: 20, ry: 3.5, fill: '#000', opacity: 0.18 }, g);
  if (which === 'coach') {
    mk('rect', { x: -19, y: -26, width: 38, height: 22, rx: 4, fill: trim, ...ink }, g);
    mk('rect', { x: -19, y: -12, width: 38, height: 4, fill: main }, g);
    for (const x of [-14, -3, 8]) mk('rect', { x, y: -23, width: 7, height: 7, rx: 1, fill: '#cfe8ff', stroke: '#1c2a3a', 'stroke-width': 0.8 }, g);
    mk('path', { d: 'M-20 -26Q0 -31 20 -26', fill: 'none', stroke: main, 'stroke-width': 3 }, g);
  } else if (which === 'wagon') {
    mk('path', { d: 'M-18 -4L-20 -20H20L18 -4Z', fill: trim, ...ink }, g);
    mk('path', { d: 'M-17 -20Q-8 -28 0 -22Q8 -29 17 -20Z', fill: '#2c3138' }, g);
    for (const x of [-6, 6]) mk('line', { x1: x, x2: x, y1: -19, y2: -5, stroke: '#4a3020', 'stroke-width': 1.2 }, g);
  } else {
    mk('rect', { x: -17, y: -24, width: 34, height: 20, rx: 2, fill: '#a33a2a', ...ink }, g);
    mk('path', { d: 'M-19 -24Q0 -30 19 -24', fill: '#5d6874', stroke: '#1c2a3a', 'stroke-width': 1.2 }, g);
    mk('rect', { x: -5, y: -19, width: 10, height: 13, fill: '#7a2a1e' }, g);
  }
  for (const x of [-11, 11]) { mk('circle', { cx: x, cy: -3, r: 4.6, fill: '#2c3138', stroke: '#111', 'stroke-width': 1 }, g); mk('circle', { cx: x, cy: -3, r: 1.6, fill: '#9aa3ac' }, g); }
}

function makeTrain(t) {
  const g = mk('g', { class: `thing train ${t.kind}`, 'data-thing': t.id, 'data-train': t.id, 'data-kind': t.kind }, layers.trains);
  const cars = CAR[t.kind].map((which) => { const c = mk('g', { class: 'car' }, g); carShape(c, t.kind, which); return c; });
  const loco = mk('g', { class: 'loco' }, g);
  const shape = locoShape(loco, t.kind);
  const tag = mk('g', { class: 'train-tag' }, layers.tags);
  mk('rect', { class: 'tag-box', rx: 8 }, tag);
  mk('text', { class: 'tag-name', y: -2 }, tag);
  mk('text', { class: 'tag-where', y: 11 }, tag);
  mk('title', {}, g);
  return { g, loco, cars, tag, wheels: shape.wheels, chimney: shape.chimney, s: 0, dir: 1, wait: WAIT, turn: 0, puff: 0 };
}

// Where a train runs: from its station along the route the plan found (only when the world says it can get where it heads), there and back, in legs: a leg
// ends where the walk turns back (up a branch and down again), and the train turns round there as it does at the end. A train that cannot go is drawn
// standing at its station, facing the way its first piece of track goes, with what it cannot reach on its tag.
function legsOf(route) {
  const legs = [[route[0]]];
  for (let i = 1; i < route.length; i++) {
    legs[legs.length - 1].push(route[i]);
    if (i < route.length - 1 && route[i + 1] === route[i - 1]) legs.push([route[i]]);
  }
  return legs;
}
function journeyOf(t) {
  // (a train in the depot stands on the depot's track, its engine at the open end, facing out towards the line and its wagons behind it, clear of the shed)
  if (!t.at) { const d = L.depot; return [[{ x: d.x + 60, y: d.y }, { x: d.x + 20, y: d.y }]]; }
  // (every leg begins where the train turned round, or where it stands: the walk is split into legs exactly there, so the track behind it is the way it
  // came, or none. It stands there with its whole length on the track it leaves by, never hanging off past the station: Old Bess at the top of the
  // triangle, turning round at Pinecrest with track on to Hollow End beside her, hung her wagons up the hill into the sky)
  const ends = (leg) => Object.assign(leg, { deadStart: true });
  if (t.route) return [...legsOf(t.route), ...legsOf([...t.route].reverse())].map((leg) => ends(over(leg)));
  const first = L.tracks.find((x) => !x.closed && (x.a === t.at || x.b === t.at)) ?? L.tracks.find((x) => x.a === t.at || x.b === t.at), from = L.at.get(t.at);
  return [ends(first ? over([t.at, first.a === t.at ? first.b : first.a]) : Object.assign([from, { x: from.x + 120, y: from.y }], { stops: [0, 1] }))];
}
// The points of a walk from station to station, along each piece of track's way, and which of them are stations (where a train calls).
function over(ids) {
  const pts = [L.at.get(ids[0])], stops = [0];
  for (let i = 1; i < ids.length; i++) {
    const t = L.tracks.find((x) => (x.a === ids[i - 1] && x.b === ids[i]) || (x.b === ids[i - 1] && x.a === ids[i]));
    const way = t ? (t.a === ids[i - 1] ? t.pts : [...t.pts].reverse()) : [L.at.get(ids[i - 1]), L.at.get(ids[i])];
    pts.push(...way.slice(1)); stops.push(pts.length - 1);
  }
  return Object.assign(pts, { stops });
}
// How long a train is along the track, from the front of its engine to the end of its last car (the cars are drawn 46 and then 42 apart, frame below).
const lengthOf = (x) => (46 + (x.cars.length - 1) * 42 + 22) * TRAIN;
// A train begins a leg of its journey: the stations on the way are where it calls.
function onLeg(x, k) {
  x.leg = k; x.path = x.legs[k]; x.lens = cumulative(x.path); x.len = x.lens[x.lens.length - 1]; x.s = 0;
  x.calls = x.path.stops ? x.path.stops.slice(1, -1).map((i) => x.lens[i]) : x.lens.slice(1, -1);
  // (at the end of a line the engine is drawn a train's length out from the station, so no car stands past the buffers; it moves off once the train has
  // run that far: owner, 2026-12-22, of Old Bess "not on the line ... like off the tracks")
  x.minS = x.path.deadStart ? Math.min(lengthOf(x), x.len) : 0;
}
function syncTrains() {
  const want = new Map(plan.trains.map((t) => [t.id, `${t.kind}:${t.label}`]));
  for (const [id, x] of trains) if (want.get(id) !== x.sig) { x.g.remove(); x.tag.remove(); trains.delete(id); people.delete(id); }
  // Two trains standing at one station stand one behind the other.
  const standing = new Map();
  for (const t of plan.trains) {
    let x = trains.get(t.id);
    if (!x) { x = { ...makeTrain(t), sig: want.get(t.id) }; trains.set(t.id, x); people.set(t.id, x); wire(t.id, x.g); }
    const legs = journeyOf(t), key = JSON.stringify(legs);
    if (key !== x.pathKey) { x.pathKey = key; x.legs = legs; onLeg(x, 0); x.wait = WAIT; }
    x.runs = t.canGet && !!t.route && !t.waits;          // (a train the world says has not left yet waits at its platform, steam up)
    const k = standing.get(t.at ?? '') ?? 0; standing.set(t.at ?? '', k + 1);
    x.offset = x.runs ? 0 : -k * 120 * TRAIN;
    x.plan = t;
    x.g.classList.toggle('stuck', !t.canGet && !t.there);
    x.g.classList.toggle('waiting', t.canGet && t.waits);
    x.g.querySelector(':scope > title').textContent = describe(t.id);
    const name = x.tag.querySelector('.tag-name');
    name.textContent = `${t.label}${t.departs ? ` · ${words('railway-departs', { time: clockTime(t.departs) })}` : ''}`;
    // (the seconds left, the world's own number at this look: the frame counts them down at the clock's speed until the next, as the station clock runs on)
    x.left = t.canGet && t.waits && t.secondsLeft != null ? t.secondsLeft : null;
    tagWords(x);
    x.tag.classList.toggle('cannot', !!t.at && !!t.headsTo && !t.canGet && !t.there);
  }
}
// What a train's tag says under its name, and the tag's box round it. A train waiting for its departure says how long it has left, as a clock reads it,
// counted down between two looks by the world's clock (the shared countdown, ../street/scene/countdown.js: the Follows list counts the same value the same
// way, so the tag, the list and the station clock agree; owner, 2026-12-22: "We need one countdown of 'time left' that actually moves in the right direction").
function tagWords(x) {
  const t = x.plan, where = x.tag.querySelector('.tag-where'), name = x.tag.querySelector('.tag-name');
  let text;
  if (x.left != null) {
    const left = Math.max(0, Math.ceil(x.left - passed(view.clock, readAt)));
    if (left === x.shownLeft && x.tag.querySelector('.tag-where').textContent) return;
    x.shownLeft = left;
    text = words('railway-leaves-in', { station: labelOf(t.headsTo), left: clockText(left) });
  } else {
    text = !t.at ? words('railway-depot') : !t.headsTo ? words('railway-no-destination') : t.there ? words('railway-there', { station: labelOf(t.headsTo) })
      : t.canGet ? words('railway-heads', { station: labelOf(t.headsTo) }) : words('railway-cannot', { station: labelOf(t.headsTo) });
  }
  if (where.textContent === text) return;
  where.textContent = text;
  const w = Math.max(name.getComputedTextLength(), where.getComputedTextLength()) + 16;
  const box = x.tag.querySelector('.tag-box'); box.setAttribute('x', -w / 2); box.setAttribute('y', -14); box.setAttribute('width', w); box.setAttribute('height', 31);
}
// A time the world states as an instant is said as the world's clock says it (hours and minutes, UTC, as the clock on the band); any other text as it is.
const clockTime = (v) => (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(String(v)) && !Number.isNaN(Date.parse(String(v).replace(' ', 'T'))) ? new Date(Date.parse(String(v).replace(' ', 'T'))).toISOString().slice(11, 16) : String(v));
const cumulative = (pts) => { const out = [0]; for (let i = 1; i < pts.length; i++) out.push(out[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)); return out; };
// A point at arc length s along a path, and which way it faces there (before the start it goes on backwards, past the end forwards).
function along(pts, lens, s) {
  let i = 1;
  while (i < pts.length - 1 && lens[i] < s) i++;
  const a = pts[i - 1], b = pts[i], seg = lens[i] - lens[i - 1] || 1, u = (s - lens[i - 1]) / seg;
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, dx: (b.x - a.x) / seg, dy: (b.y - a.y) / seg };
}
// A point of a train's way moved onto the line on its left, LINE from the middle of the track (the depot has one line: a train there stays on it).
const onItsLine = (x, p) => (x.plan?.at ? { ...p, x: p.x + p.dy * LINE, y: p.y - p.dx * LINE } : p);
// Drawn facing +x; facing left it is mirrored, so it is never upside down.
const facing = (p, back) => {
  const dx = back ? -p.dx : p.dx, dy = back ? -p.dy : p.dy, ang = Math.atan2(dy, dx) * 180 / Math.PI;
  return dx < 0 ? `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(ang + 180).toFixed(1)}) scale(${-TRAIN} ${TRAIN})` : `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${TRAIN})`;
};

// A point of a train's own drawing (drawn facing +x), where it is in the scene now.
function toWorld(p, lx, ly) {
  const left = p.dx < 0, ang = Math.atan2(p.dy, p.dx) + (left ? Math.PI : 0), x = left ? -lx : lx;
  return { x: p.x + Math.cos(ang) * x - Math.sin(ang) * ly, y: p.y + Math.sin(ang) * x + Math.cos(ang) * ly };
}

// What a thing's hover says: every fact about it that holds, in the world's words.
function describe(id) {
  const lines = [labelOf(id)];
  const note = (f) => (f.stated ? '' : ` (${words('railway-concluded', { rules: rulesWords(f.rules ?? []) })})`);
  for (const m of view.isA.filter((x) => x.individual === id)) lines.push(`is a ${m.words || classLabel(m.class)}${note(m)}`);
  for (const l of view.links.filter((x) => x.subject === id)) lines.push(`${l.words || l.property} ${labelOf(l.object)}${note(l)}`);
  for (const v of view.values.filter((x) => x.individual === id)) lines.push(`${v.words || v.property}: ${v.value}`);
  return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------ picking a station, and where it can reach
// What is lit is the world's answer for the station picked (or pointed at): the stations it can reach, and the track between them. A train pointed at lights
// the stations the world says it can get to.
function lightUp() {
  const hovered = Pick.hovered(), picked = Pick.picked();
  const focus = hovered && (plan.reach[hovered] || plan.trains.some((t) => t.id === hovered)) ? hovered : picked;
  const train = plan.trains.find((t) => t.id === focus);
  const lit = new Set(train ? train.gets : focus ? plan.reach[focus] ?? [] : []);
  const from = train ? train.at : focus;
  for (const el of svg.querySelectorAll('.station')) {
    const id = el.dataset.station;
    el.classList.toggle('picked', id === picked);
    el.classList.toggle('origin', !!focus && id === from);
    el.classList.toggle('reached', lit.has(id));
    el.classList.toggle('unreached', !!focus && id !== from && !lit.has(id));
  }
  const on = new Set([...lit, from].filter(Boolean));
  for (const el of svg.querySelectorAll('.track')) el.classList.toggle('lit', !!focus && el.dataset.closed !== 'yes' && on.has(el.dataset.a) && on.has(el.dataset.b));
  const banner = $('reach'), head = $('reach-head'), why = $('reach-why');
  if (!plan.stations.length) { banner.hidden = true; return; }
  banner.hidden = false;
  if (!picked || !plan.reach[picked]) { head.textContent = words('railway-hint'); why.textContent = ''; banner.classList.remove('on'); return; }
  banner.classList.add('on');
  const n = (plan.reach[picked] ?? []).length, rules = (plan.reachRules[picked] ?? []).filter((r) => r !== 'stated');
  head.textContent = n ? words('railway-reach', { station: labelOf(picked), count: n }) : words('railway-reach-none', { station: labelOf(picked) });
  why.textContent = n ? (rules.length ? words('railway-reach-why', { rules: rulesWords(rules) }) : words('railway-reach-stated')) : '';
}

// ------------------------------------------------------------------------------------------------ pointing, clicking, dragging
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { look(); tellParent(); } });
// The world's own + ⚙ ? in the corner (the graph's bar, framed: ../street/scene/worldbar.js, the same on every visualizer).
const Bar = worldBar({ engine, onChanged: () => { look(); tellParent(); } });
// What is stated, what follows and what is defined (scene/factsbar.js): while something is picked, the facts that name it; a line pointed at is lit on the picture.
const Facts = factsBar({ tools: await loadTools(), words, view: () => view, readAt: () => readAt, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), watch: true });
const tellParent = () => { if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin); };
// The links drawn on hover are the thing's own, less where it can reach and what a train can get to: those light up the stations instead.
function linksOf(id) {
  const quiet = new Set([plan.terms.reaches, plan.terms.canGetTo]);
  return view.links.filter((l) => (l.subject === id || l.object === id) && !quiet.has(l.property)).map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded' }));
}
// What the pointer is on has its links drawn, else the one picked; a click picks (a station picked lights where it can reach), the graph beside the stop
// picks the same one, and the card is the thing's pencil's (../street/scene/pick.js, the same in every visualizer).
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (id) => {
  lightUp();
  if (!id) return Links.show([], null);
  const lines = linksOf(id);
  Links.show(lines, [id, ...lines.flatMap((l) => [l.s, l.o]), ...(plan.reach[id] ?? []), ...(plan.trains.find((t) => t.id === id)?.gets ?? [])]);
} });
const point = (id) => Pick.point(id), pick = (id) => Pick.pick(id);
const drawn = (id) => !!plan.reach[id] || plan.stations.some((s) => s.id === id) || plan.trains.some((t) => t.id === id) || plan.boxes.some((b) => b.id === id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
function wire(id, g) {
  g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
}
svg.addEventListener('pointerover', (e) => {
  if (drag) return;
  const el = e.target.closest?.('.station, .signal-box');
  if (el && Pick.hovered() !== el.dataset.thing) point(el.dataset.thing);
  const tr = e.target.closest?.('.track');
  for (const x of svg.querySelectorAll('.track.hover')) if (x !== tr) x.classList.remove('hover');
  if (tr && e.target.classList.contains('track-hit')) tr.classList.add('hover');
});
svg.addEventListener('pointerout', (e) => {
  if (drag) return;
  const el = e.target.closest?.('.station, .signal-box');
  if (el && !el.contains(e.relatedTarget)) point(null);
  const tr = e.target.closest?.('.track');
  if (tr && !tr.contains(e.relatedTarget)) tr.classList.remove('hover');
});

// Every change is made on the picture, one fact a gesture (owner, 2026-12-21: "the picture is the editor"):
//   a station dragged onto another   states track between them (or, when the world has other kinds of fact between two stations, asks which)
//   a station dragged onto open ground   brings somebody in at the end of new track from it (who could join, or a new name), and states that track
//   a train dragged onto a station   says it is at that station (the fact it was at before is taken back)
//   a thing of the list at the side dragged onto a station   asks which kind of fact joins the two, and states it
//   a piece of track clicked   takes it up (every way of it that is stated)
// What the menus offer is read from the world's answer (WorldTools: who could join, which kinds of fact a reader may state), never typed here.
let drag = null;
const Tools = window.WorldTools;
// The kinds of fact a reader may state between a station and something else: those the world keeps (Tools.linkable), less the ones it works out from
// others (a chain's, a subproperty's or a transitive property's: where a station can reach, where a train can get), the track's own first.
function statable() { return Tools.statable(view).sort((a, b) => (b.id === plan.terms.track) - (a.id === plan.terms.track)); }
const isStation = (cls) => cls === plan.terms.station;
// Between two stations: the kinds said of a station at both ends.
const betweenStations = () => statable().filter((k) => isStation(k.domain) && isStation(k.range));
// Between a station and something that is no station on this picture: each kind once, the way round its domain and range say (a kind said of nothing
// in particular is said of the thing dropped).
function betweenStationAnd(thing, station) {
  const out = [];
  for (const k of statable()) {
    if (isStation(k.domain) && isStation(k.range)) continue;
    if (isStation(k.range) || (!k.domain && !k.range)) out.push({ ...k, s: thing, o: station });
    else if (isStation(k.domain)) out.push({ ...k, s: station, o: thing });
  }
  return out;
}
const menu = $('rail-menu');
function closeMenu() { menu.hidden = true; menu.innerHTML = ''; }
// A small menu where the pointer let go: a heading and a button for each choice (each one change), and Cancel.
function openMenu(e, heading, items, extra = '') {
  const scene = menu.parentElement.getBoundingClientRect();
  menu.innerHTML = `<b>${esc(heading)}</b>${items.map((it, i) => `<button type="button" data-choice="${i}"${it.image ? ' class="with-face"' : ''}>${it.image ? `<img src="${esc(it.image)}" alt="">` : ''}${it.html}</button>`).join('')}${extra}<button type="button" class="linkish" data-cancel>${esc(words('link-cancel'))}</button>`;
  menu.hidden = false;
  const r = menu.getBoundingClientRect();
  menu.style.left = `${Math.max(4, Math.min(e.clientX - scene.left + 10, scene.width - r.width - 4))}px`;
  menu.style.top = `${Math.max(4, Math.min(e.clientY - scene.top + 10, scene.height - r.height - 4))}px`;
  menu.onclick = (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.cancel !== undefined) return closeMenu();
    const it = items[Number(b.dataset.choice)];
    if (!it) return;
    closeMenu();
    edit(it.ops).catch((err) => { console.error(err); say(err.message); });
  };
  const named = menu.querySelector('form[data-new]');
  if (named) named.onsubmit = (ev) => { ev.preventDefault(); const name = named.querySelector('input').value.trim(); if (!name) return; const ops = named.opsFor(name); closeMenu(); edit(ops).catch((err) => { console.error(err); say(err.message); }); };
  return menu;
}
const factHtml = (s, k, o) => `${esc(labelOf(s))} <i>${esc(k.label)}</i> ${esc(labelOf(o))}`;
// The line drawn from where a drag began to the pointer, with what letting go will do.
function band(from, words0) {
  const g = mk('g', { class: 'laying' }, layers.ui);
  return { g, line: mk('line', { x1: from.x, y1: from.y, x2: from.x, y2: from.y }, g), words: Object.assign(mk('text', {}, g), { textContent: words0 }) };
}
function bandTo(b, at) { b.line.setAttribute('x2', at.x); b.line.setAttribute('y2', at.y); b.words.setAttribute('x', at.x + 12); b.words.setAttribute('y', at.y - 12); }
function dropMarks(e, from) {
  const onto = under(e, '[data-station]')?.dataset.station ?? null;
  for (const el of svg.querySelectorAll('.station')) el.classList.toggle('drop', el.dataset.station === onto && onto !== from);
  return onto;
}

svg.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || drag) return;
  if (!menu.hidden && !e.target.closest?.('#rail-menu')) closeMenu();
  const train = e.target.closest?.('.train'), box = e.target.closest?.('.signal-box');
  if (box) return pick(box.dataset.thing);
  const hit = e.target.closest?.('.track-hit');
  if (hit && !train) { const tr = hit.closest('.track'); e.preventDefault(); return trackClicked(e, tr.dataset.a, tr.dataset.b).catch((err) => { console.error(err); say(err.message); }); }
  const st = e.target.closest?.('.station');
  if (!train && !st) return;
  e.preventDefault();
  drag = train ? { kind: 'train', from: train.dataset.train, pointer: e.pointerId, start: toSvg(e), moved: false, band: null }
    : { kind: 'station', from: st.dataset.station, pointer: e.pointerId, start: toSvg(e), moved: false, band: null };
  svg.setPointerCapture(e.pointerId);
});
svg.addEventListener('pointermove', (e) => {
  if (!drag || drag.kind === 'carried' || e.pointerId !== drag.pointer) return;
  const at = toSvg(e);
  if (!drag.moved && Math.hypot(at.x - drag.start.x, at.y - drag.start.y) > 6) {
    drag.moved = true; point(null);
    const A = drag.kind === 'train' ? trains.get(drag.from)?.at ?? drag.start : L.at.get(drag.from);
    drag.band = band(A, drag.kind === 'train' ? words('railway-put-train', { train: labelOf(drag.from) }) : words('railway-lay'));
  }
  if (!drag.moved) return;
  bandTo(drag.band, at);
  dropMarks(e, drag.kind === 'station' ? drag.from : null);
});
async function endDrag(e) {
  if (!drag || drag.kind === 'carried' || e.pointerId !== drag.pointer) return;
  const { kind, from, moved, band: b } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  b?.g.remove();
  for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
  drag = null;
  if (e.type !== 'pointerup') return;
  if (!moved) return pick(from);
  const onto = under(e, '[data-station]')?.dataset.station ?? null;
  try {
    if (kind === 'train') { if (onto) await putTrain(from, onto); return; }
    if (onto && onto !== from) return await linkStations(e, from, onto);
    if (!onto && !under(e, '.thing, .track, .pencil')) return newStation(e, from);
  } catch (err) { console.error(err); say(err.message); }
}
svg.addEventListener('pointerup', endDrag);
// A click on nothing lets the one picked go (a press on a station is the scene's until it ends, so the click after it is the scene's own).
svg.addEventListener('click', (e) => { if (e.target !== svg && !e.target.closest?.('.thing, .track, .pencil') && Pick.picked()) pick(null); });
svg.addEventListener('pointercancel', endDrag);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) closeMenu(); });

// Two stations joined: track, laid at once when that is the one kind of fact the world has between two stations; else the reader says which.
function linkStations(e, a, b) {
  const kinds = betweenStations();
  if (kinds.length <= 1 && (!kinds.length || kinds[0].id === plan.terms.track)) return lay(a, b);
  // (a fact of the kind that is stated this way already is offered to be taken back: the same gesture undoes what it said)
  const said = (k) => view.links.some((l) => l.subject === a && l.property === k.id && l.object === b && l.stated);
  openMenu(e, words('link-menu-title', { s: labelOf(a), o: labelOf(b) }), kinds.map((k) => (said(k)
    ? { html: esc(words('railway-take-back', { fact: '\u0000' })).replace('\u0000', factHtml(a, k, b)), ops: [{ op: 'unstate', subject: a, property: k.id, object: b }] }
    : { html: factHtml(a, k, b), ops: [{ op: 'state', subject: a, property: k.id, object: b }] })));
}
// New track out of a station onto open ground: who is at its far end (somebody who could join, wearing their portrait, or a new name), brought in and
// joined to the station by the track, in one change. Whether the far end is a station is the world's to say (Domain and range).
function newStation(e, from) {
  const term = plan.terms.track, lay1 = (label) => ({ op: 'state', subject: from, property: term, objectNamed: label });
  const items = Tools.waiting(view).map((p) => ({ image: p.image, html: esc(p.label), ops: [Tools.joinOp(p.id), lay1(p.label)] }));
  const extra = `<form data-new><input type="text" placeholder="${esc(words('join-new-name'))}" aria-label="${esc(words('join-new-name'))}"></form>`;
  const m = openMenu(e, words('railway-new-station', { station: labelOf(from) }), items, extra);
  const form = m.querySelector('form[data-new]');
  form.opsFor = (name) => [Tools.newOp(name), lay1(name)];
}
// A train put at a station: that is where it is now (the stated fact of where it was is taken back with it).
function putTrain(id, station) {
  const term = plan.terms.at;
  if (view.links.some((l) => l.subject === id && l.property === term && l.object === station && l.stated)) return Promise.resolve();
  return edit([...view.links.filter((l) => l.subject === id && l.property === term && l.stated).map((l) => ({ op: 'unstate', subject: id, property: term, object: l.object })),
    { op: 'state', subject: id, property: term, object: station }]);
}
// Something of the list at the side dragged onto a station: which kind of fact joins them.
function dropOnStation(e, thing, station) {
  const kinds = betweenStationAnd(thing, station);
  if (!kinds.length) return;
  openMenu(e, words('link-menu-title', { s: labelOf(thing), o: labelOf(station) }), kinds.map((k) => ({ html: factHtml(k.s, k, k.o), ops: [{ op: 'state', subject: k.s, property: k.id, object: k.o }] })));
}
// A press on a thing of the list: let go where it was pressed, it opens its card (as before); dragged onto a station, it is joined to it.
function carriedPress(b, e) {
  if (e.button !== 0 || drag) return;
  e.preventDefault();
  const id = b.dataset.unknown, start = { x: e.clientX, y: e.clientY };
  drag = { kind: 'carried', from: id, pointer: e.pointerId, moved: false, band: null };
  const move = (ev) => {
    if (ev.pointerId !== drag?.pointer) return;
    if (!drag.moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 6) { drag.moved = true; drag.band = band(toSvg(e), words('railway-drop-thing', { name: labelOf(id) })); }
    if (drag.moved) { bandTo(drag.band, toSvg(ev)); dropMarks(ev, null); }
  };
  const up = (ev) => {
    if (ev.pointerId !== drag?.pointer) return;
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
    const moved = drag.moved;
    drag.band?.g.remove(); for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
    drag = null;
    if (ev.type !== 'pointerup') return;
    if (!moved) return Card.show(id, b);
    const onto = under(ev, '[data-station]')?.dataset.station ?? null;
    if (onto) dropOnStation(ev, id, onto);
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}

async function edit(ops) {
  if (!ops.length) return;
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}
// A piece of track taken up: every way of it that is stated is taken back (the way back that the Symmetric rule concluded goes with it).
function cut(a, b) {
  const term = plan.terms.track;
  return edit(view.links.filter((l) => l.property === term && l.stated && ((l.subject === a && l.object === b) || (l.subject === b && l.object === a)))
    .map((l) => ({ op: 'unstate', subject: l.subject, property: term, object: l.object })));
}
// A piece of track clicked. In a world that says nothing of track out of service, it is taken up at once (as it always was). In one that does, the reader
// says what it is now, in a menu of the facts it can be: track in service, or out of service (the one taken back and the other stated, in one change), or
// taken up altogether (owner, 2026-12-22: "mark the track in between as being OUT OF SERVICE rather than deleting it entirely").
function trackClicked(e, a, b) {
  const open = plan.terms.track, shut = plan.terms.closed, kinds = statable();
  const kind = (id) => kinds.find((k) => k.id === id);
  if (!shut || !kind(shut) || !kind(open)) return cut(a, b);
  const t = plan.tracks.find((x) => x.key === `${a}|${b}` || x.key === `${b}|${a}`);
  const isNow = t?.closed ? shut : open, other = t?.closed ? open : shut;
  const stated = view.links.filter((l) => l.property === isNow && l.stated && ((l.subject === a && l.object === b) || (l.subject === b && l.object === a)));
  const [s, o] = stated.length ? [stated[0].subject, stated[0].object] : [a, b];
  const unstate = stated.map((l) => ({ op: 'unstate', subject: l.subject, property: isNow, object: l.object }));
  openMenu(e, words('link-menu-title', { s: labelOf(s), o: labelOf(o) }), [
    { html: factHtml(s, kind(other), o), ops: [...unstate, { op: 'state', subject: s, property: other, object: o }] },
    { html: esc(words('railway-take-back', { fact: '\u0000' })).replace('\u0000', factHtml(s, kind(isNow), o)), ops: unstate },
  ]);
  return Promise.resolve();
}
// A piece of track laid from one station to another: stated that way, once, unless track holds between them already.
function lay(a, b) {
  const term = plan.terms.track;
  if (view.links.some((l) => l.property === term && ((l.subject === a && l.object === b) || (l.subject === b && l.object === a)))) return Promise.resolve();
  return edit([{ op: 'state', subject: a, property: term, object: b }]);
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('railway-carried'), headingTitle: words('railway-carried-title'),
    itemTitle: (p) => words('railway-carried-item', { name: p.label }), onPress: carriedPress,
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('railway-carried-kinds-title'))}">${esc(words('railway-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
async function look() {
  const res = await fetch('/api/world', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/world answered ${res.status}`);
  // (read as of the moment that keeps the world's time going on, never back: the station clock and the tags' time left move on from it together)
  readAt = steadyReadAt(view?.clock, readAt, next.clock, Date.now()); view = next;
  const p = railwayPlan(view, BINDINGS), key = JSON.stringify([p, view.links, view.isA, view.values, view.texts?.['railway-title'], view.rules?.map((r) => r.IsEnabled)]);
  Card.lookAgain();
  Facts.render();
  if (key === seen) return pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el), into: (el) => el.querySelector(':scope > .loco') });
  Bar.lookAgain();                                   // (the world changed: the bar's counts and who could join with it)
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });      // (what the world holds, in words, under the picture: widgets/notes.js)
  seen = key; plan = p;
  $('title').textContent = words('railway-title');
  $('lede').textContent = words('railway-lede');
  document.title = `${words('railway-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('railway-none', { world: view.world?.Label ?? '', station: classLabel(plan.terms.station) }) : '';
  layout(); drawStatic(); syncTrains(); carriedList();
  people.clear();
  for (const el of svg.querySelectorAll('.station, .signal-box')) people.set(el.dataset.thing, { g: el });
  for (const [id, x] of trains) people.set(id, x);
  Pick.sync(drawn);
  pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el), into: (el) => el.querySelector(':scope > .loco') });
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') guard(); });
setInterval(guard, 2500);
// (the place the picture is shown in changed shape: drawn again to fit it, every station where it was on the map)
let resized = 0;
window.addEventListener('resize', () => { clearTimeout(resized); resized = setTimeout(() => { seen = ''; guard(); }, 150); });

// ------------------------------------------------------------------------------------------------ the scene's motion
// The trains run there and back along their routes, calling at every station on the way, puffing (a train that cannot go stands, its fire banked); the river flows; the clouds drift; the signal
// arm drops when a train is near the box's station.
const scene = { svg, layers, defs, people, anchorOf, L: null };
function anchorOf(id) {
  const x = trains.get(id);
  if (x?.at) return { x: x.at.x, y: x.at.y - 18, r: 24 };
  const p = L?.at.get(id);
  if (p) return { x: p.x, y: p.y - 64, r: 34 };
  const b = plan?.boxes.find((o) => o.id === id);
  if (b) { const s = L.at.get(b.controls); return { x: s.x - 112, y: s.y - 70, r: 26 }; }
  return null;
}
Links.install(scene);
const puffs = [];
let last = performance.now(), held = false;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  for (const c of svg.querySelectorAll('.cloud')) {
    const x = ((Number(c.dataset.x) + (now / 1000) * Number(c.dataset.speed)) % (L ? L.W + 160 : 1200)) - 80;
    c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
  }
  for (const [, x] of trains) {
    if (!x.path) continue;
    let moving = false;
    if (x.runs && !held) {
      if (x.wait > 0) x.wait -= dt;
      else {
        // on to the next station of the leg, and a call there (a longer wait at the end of the leg, where it turns round)
        const stop = x.calls.find((c) => c > x.s + 0.01) ?? x.len;
        x.s = Math.min(stop, x.s + SPEED * dt); moving = true;
        if (x.s >= stop) x.wait = stop >= x.len ? WAIT : CALL;
      }
      if (x.s >= x.len && x.wait <= 0) { onLeg(x, (x.leg + 1) % x.legs.length); x.wait = 0; }
    }
    const s = Math.max(x.s, x.minS ?? 0) + (x.offset ?? 0);
    const head = onItsLine(x, along(x.path, x.lens, s));
    x.at = head;
    x.loco.setAttribute('transform', facing(head));
    x.cars.forEach((c, i) => c.setAttribute('transform', facing(onItsLine(x, along(x.path, x.lens, s - (46 + i * 42) * TRAIN)))));
    x.turn += moving ? dt * SPEED * 9 : 0;
    for (const w of x.wheels) w.setAttribute('transform', `rotate(${x.turn.toFixed(1)})`);
    const sideways = head.dx < 0 ? -1 : 1;
    x.tag.setAttribute('transform', `translate(${head.x.toFixed(1)} ${(head.y + 40).toFixed(1)})`);
    if (x.left != null) tagWords(x);
    // smoke from the chimney: often while it runs, now and then while it waits to go, none while it cannot
    x.puff -= dt;
    if (x.puff <= 0 && (x.runs || x.plan?.there || (x.plan?.canGet && x.plan?.waits))) {
      x.puff = moving ? 0.28 : 1.1;
      const { x: px, y: py } = toWorld(head, x.chimney.x * TRAIN, x.chimney.y * TRAIN);
      const el = mk('circle', { class: 'puff', cx: px.toFixed(1), cy: py.toFixed(1), r: 4 }, layers.smoke);
      puffs.push({ el, x: px, y: py, age: 0, drift: (moving ? -sideways * 14 : 4) });
    }
  }
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i];
    p.age += dt;
    if (p.age > 2.2) { p.el.remove(); puffs.splice(i, 1); continue; }
    p.el.setAttribute('cx', (p.x + p.drift * p.age).toFixed(1));
    p.el.setAttribute('cy', (p.y - 22 * p.age).toFixed(1));
    p.el.setAttribute('r', (4 + p.age * 7).toFixed(1));
    p.el.setAttribute('opacity', Math.max(0, 0.85 - p.age / 2.4).toFixed(2));
  }
  if (clockEls) { const now = worldNowOf(view.clock, readAt); if (now) paintClockFace(clockEls, now, clockTime(now)); }
  for (const arm of svg.querySelectorAll('.semaphore .arm')) arm.setAttribute('transform', `translate(0 -70) rotate(${(Math.sin(now / 2600) > 0.3 ? 40 : 0)})`);
  Links.paint();
  requestAnimationFrame(frame);
}

// For the tests: the plan, where each station and train is drawn now, what is lit and what is drawn on hover.
window.railway = {
  plan: () => plan,
  stationAt: (id) => L?.at.get(id) ?? null,
  now: () => (view ? worldNowOf(view.clock, readAt) : null),        // the world's time as the station clock tells it, to the second
  trainAt: (id) => { const x = trains.get(id); return x?.at ? { x: x.at.x, y: x.at.y, s: x.s, runs: !!x.runs, len: x.len, leg: x.leg, legs: x.legs.length, wait: x.wait, journey: x.pathKey, length: lengthOf(x) } : null; },
  // a train put at a point of its journey (a leg and how far along it, as trainAt gives them): a page opened again carries on from where another left off
  place: (id, leg, s, wait = 0) => { const x = trains.get(id); if (!x?.legs?.[leg]) return false; onLeg(x, leg); x.s = Math.min(s, x.len); x.wait = wait; return true; },
  picked: () => Pick.picked(),
  lit: () => [...svg.querySelectorAll('.station.reached')].map((el) => el.dataset.station).sort(),
  point, pick: (id) => { if (Pick.picked() !== (id ?? null)) pick(id); },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  cut: (a, b) => cut(a, b), lay: (a, b) => lay(a, b),
  // light exactly the chosen facts, [[subject, property, object], ...], and nothing else, until lightLinks([]) lets them go (street/widgets/links.js)
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  // the three counts' lists (street/scene/factsbar.js): open('stated' | 'follows' | 'defined') opens one, pin(key) keeps a line lit (a fact's key is 'subject|property|object'), facts() is what they hold
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  hold: (on) => { held = !!on; return held; },          // the trains stand where they are (a test clicks the track where none is)
};
guard().then(() => requestAnimationFrame(frame));
