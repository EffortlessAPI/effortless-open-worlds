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
import { engineArt } from './engine.js';
import { worldNowOf, steadyReadAt, clockFace, paintClockFace, daylight } from '../street/scene/clock.js';
import { clockTime as clockTimeOf } from '../time-words.js';
import { passed, clockText, minutesText } from '../street/scene/countdown.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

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
// The shape of the place the picture is shown in: in a stop's frame, the part of the frame on the screen less its header band (12 px: railway.css
// caps the picture there), so the drawing fills it. The stop's page scrolls its header off, so unscrolled its frame runs past the window's foot by the
// header's height: the picture is drawn for what shows (it stood 42 px past the foot, Old Bess's tag in the depot under it). A page of its own scrolls,
// and is drawn WIDE. Read from the windows, never from what stands above the picture, so a line of words appearing over it never moves the stations.
function aspectOfPlace() {
  if (!document.documentElement.classList.contains('in-frame')) return WIDE / H;
  const frame = window.frameElement, shows = frame ? window.parent.innerHeight - Math.max(0, frame.getBoundingClientRect().top) : window.innerHeight;
  const wide = svg.parentElement.getBoundingClientRect().width, tall = Math.min(window.innerHeight, shows) - 12;
  return wide > 0 && tall > 0 ? wide / tall : WIDE / H;
}
const CAR = { express: ['coach', 'coach'], freight: ['wagon', 'wagon', 'van'], train: ['coach'] };
const PAINT = { express: ['#c8432f', '#f3e6c9'], freight: ['#2f6a4c', '#7b553a'], train: ['#3567b8', '#d7e3f4'] };
// The picture's light: one sun, high on the right. Every lit face is a lighter tone of its colour toward the right and the top, every shade a darker tone of
// the same colour (never black ink), and every shadow falls down and to the left, as one illustrated scene rather than shapes laid side by side.
const rgbOf = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => `#${rgbOf(a).map((v, i) => Math.round(v + (rgbOf(b)[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
const shade = (c, t) => mix(c, '#14202b', t), tint = (c, t) => mix(c, '#ffffff', t);
const ROOF = { terminus: '#b4553d', junction: '#4d7a52', station: '#3d6890' };
const RAIL = '#56606b', SLEEPER = '#6f5641', BALLAST = '#c6b99f', BALLAST_EDGE = '#9d907a', IRON = '#2a3038';
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const ptsOf = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

const svg = $('railway');
const layers = {};
for (const name of ['back', 'river', 'bridges', 'trees', 'tracks', 'stations', 'signals', 'trains', 'smoke', 'night', 'links', 'link-words', 'tags', 'ui']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  // (the landscape's gradients, in the drawing's own units where bands of it must meet without a seam)
  const gradient = (id, stops, at = { x1: 0, y1: 0, x2: 0, y2: 1 }) => {
    const gr = mk('linearGradient', { id, ...at }, defs);
    for (const [offset, colour, opacity = 1] of stops) mk('stop', { offset, 'stop-color': colour, 'stop-opacity': opacity }, gr);
  };
  gradient('rw-sky', [['0', '#86bde8'], ['0.32', '#b9dbf2'], ['0.48', '#e6f0ef'], ['1', '#f8eed8']]);
  gradient('rw-dusk', [['0', '#7a6aa8', 0.5], ['0.45', '#ef9a6a', 0.85], ['0.8', '#ffc27a', 1]]);
  gradient('rw-haze', [['0', '#eef4f3', 0], ['1', '#eef4f3', 0.75]]);
  gradient('rw-hills-far', [['0', '#b9d89c'], ['1', '#a2c886']], { gradientUnits: 'userSpaceOnUse', x1: 0, y1: 262, x2: 0, y2: 400 });
  gradient('rw-hills-near', [['0', '#a8d08b'], ['1', '#8fbf75']], { gradientUnits: 'userSpaceOnUse', x1: 0, y1: 318, x2: 0, y2: 430 });
  gradient('rw-meadow', [['0', '#9ccb7e'], ['0.45', '#8ec072'], ['1', '#74a85b']], { gradientUnits: 'userSpaceOnUse', x1: 0, y1: 372, x2: 0, y2: 640 });
  gradient('rw-wall', [['0', '#e6d6b6'], ['0.35', '#f1e4c8'], ['1', '#f8eedb']], { x1: 0, y1: 0, x2: 1, y2: 0 });
  const sunlight = mk('radialGradient', { id: 'rw-sunlight', gradientUnits: 'userSpaceOnUse', cx: 900, cy: 74, r: 560 }, defs);
  for (const [offset, opacity] of [['0', 0.9], ['0.12', 0.55], ['0.45', 0.16], ['1', 0]]) mk('stop', { offset, 'stop-color': '#fff4d2', 'stop-opacity': opacity }, sunlight);
  const glow = mk('filter', { id: 'rw-glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  mk('feGaussianBlur', { stdDeviation: 3.2, result: 'b' }, glow);
  const merge = mk('feMerge', {}, glow); mk('feMergeNode', { in: 'b' }, merge); mk('feMergeNode', { in: 'SourceGraphic' }, merge);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let sky = null, skyAt = null;      // (the sky's moving parts, and the instant of the world's it shows)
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
  // (the lake at the river's head lies in the near hills: its bank starts below the far hills' lowest crest, 318, never up against the mountains; owner, 2026-12-25)
  // (where the world has a bridge of its own on a line up in the hills, the river comes down under that one too)
  const high = plan.bridges.map((b) => plan.tracks.find((t) => t.key === b.track)).filter((t) => t && (place[t.a].row > 0) !== (place[t.b].row > 0))
    .map((t) => wayOf(at.get(t.a), at.get(t.b))).map((w) => (w[0].y < w[2].y ? w : [...w].reverse()))[0];
  const headX = high ? high[0].x + (high[1].x - high[0].x) * 0.44 : xr + 120;
  const bez = high ? [[headX, 350], [headX + 6, 400], [xr + 46, 500], [xr - 50, H + 20]] : [[xr + 120, 348], [xr + 40, 404], [xr + 40, 520], [xr - 50, H + 20]];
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
  // A bridge of the world's own stands where its track crosses the river, or half way along it where it does not.
  for (const own of plan.bridges) {
    const here = bridges.find((b) => b.track === own.track && !b.own), t = tracks.find((x) => x.key === own.track);
    if (here) { here.own = own; continue; }
    const m = partWay(t.pts, 0.5);
    bridges.push({ x: m.x, y: m.y, angle: m.ang, track: own.track, own });
  }
  // the depot: in the meadow below the line, in the widest stretch clear of every station and of the river (the line now runs to both edges of the
  // picture: at its old place, the right end, it stood on Hollow End's platform with its track across the river), high enough that a train's tag
  // under it is inside the picture
  const depot = plan.trains.some((t) => !t.at) ? depotPlace(W, at, river) : null;
  L = { W, rows, cols, at, place, river, tracks, bridges, depot };
}
const DEPOT_Y = H - 70;
function depotPlace(W, at, river) {
  const y = DEPOT_Y, near = river.reduce((a, p) => (Math.abs(p.y - y) < Math.abs(a.y - y) ? p : a), river[0]);
  const blocked = [...[...at.values()].map((p) => [p.x - 95, p.x + 95]), [near.x - 75, near.x + 75]].sort((a, b) => a[0] - b[0]);
  let best = [0, 0], from = 30;
  for (const [l, r] of [...blocked, [W - 30, W]]) { if (l - from > best[1] - best[0]) best = [from, l]; from = Math.max(from, r); }
  const w = Math.max(160, Math.min(300, best[1] - best[0] - 20));
  return { x: (best[0] + best[1]) / 2 - w / 2, y, w };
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
// Drawn back to front, as one scene under one light: the sky and its sun, two ranges of mountains (the far one paler, in the haze), the hills, the
// meadow; then the river, its bridges, the trees, the track, the stations. Nothing here moves but the clouds, the sun, the ripples and the grazing sheep.
function drawStatic() {
  for (const n of ['back', 'river', 'bridges', 'trees', 'tracks', 'stations', 'signals', 'ui']) clear(layers[n]);
  svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
  const back = layers.back, W = L.W, sunX = W - 230;
  mk('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#rw-sky)' }, back);
  const light = defs.querySelector('#rw-sunlight');
  light.setAttribute('cx', sunX);
  mk('rect', { x: 0, y: 0, width: W, height: 360, fill: 'url(#rw-sunlight)' }, back);
  // (the sun turns about its own middle: the class is on a group of its own inside the one that puts it in the sky, since a turn composed with the group's
  // own translate swung it round the corner of the picture, out of the sky for most of a minute)
  const sunAt = mk('g', { transform: `translate(${sunX} 74)` }, back), sun = mk('g', { class: 'sun' }, sunAt);
  mk('circle', { r: 31, fill: '#fff6d8', opacity: 0.6 }, sun);
  mk('circle', { r: 23, fill: '#ffe7a0' }, sun);
  mk('circle', { r: 19, fill: '#fff1c4' }, sun);
  // the evening's colour low in the sky, the night over it and its stars: each as strong as the world's hour has it (paintSky)
  const dusk = mk('rect', { class: 'dusk', x: 0, y: 0, width: W, height: 420, fill: 'url(#rw-dusk)', opacity: 0 }, back);
  const dark = mk('rect', { class: 'dark-sky', x: 0, y: 0, width: W, height: 420, fill: '#101c3d', opacity: 0 }, back), stars = mk('g', { class: 'stars', opacity: 0 }, back);
  for (let i = 0; i < Math.floor(W / 14); i++) mk('circle', { cx: (hash(i + 71) * W).toFixed(1), cy: (hash(i + 73) * 230).toFixed(1), r: (0.7 + hash(i + 75) * 1.1).toFixed(2), fill: '#fff' }, stars);
  clear(layers.night);
  sky = { W, sun: sunAt, light, dusk, dark, stars, land: mk('rect', { class: 'night-falls', x: 0, y: 0, width: W, height: H, fill: '#1d2f5c', opacity: 0 }, layers.night) };
  paintSky();
  for (let i = 0; i < 4; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(5 + i * 2.5), 'data-x': String(((i * 0.29 + 0.07) % 1) * W), 'data-y': String(40 + (i % 2) * 34 + i * 6) }, back);
    const k = mk('g', { transform: `scale(${[1, 0.78, 1.18, 0.9][i]})` }, c);
    mk('ellipse', { cx: 22, cy: 9, rx: 42, ry: 7.5, fill: '#d9e5f1' }, k);                                       // its underside, in its own shade
    for (const [dx, dy, r] of [[0, 1, 14], [20, -8, 19], [42, 0, 14], [26, 3, 15]]) mk('circle', { cx: dx, cy: dy, r, fill: '#e9f0f7' }, k);
    for (const [dx, dy, r] of [[3, -2, 11], [24, -11, 15], [45, -3, 9.5]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff' }, k);  // lit from the sun's side
  }
  // Mountains: a far range pale in the haze, then a nearer one, each peak lit on the sun's side and in shade on the other, snow on the tops.
  const peak = (x, base, h, w, c) => {
    const top = base - h, ridge = (k) => [x + w * 0.06 * (k / 0.55), top + h * k];
    mk('polygon', { points: ptsOf([[x - w, base], [x, top], [x + w * 0.95, base]]), fill: c.lit }, back);
    mk('polygon', { points: ptsOf([[x - w, base], [x, top], ridge(0.55), [x + w * 0.2, base]]), fill: c.shade }, back);
    // a few gullies down its faces, so it reads as rock rather than a flat shape
    const gully = (x0, y0, x1, y1) => `M${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x0 + x1) / 2 + 6).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    mk('path', { d: gully(x + w * 0.2, top + h * 0.3, x + w * 0.36, base - h * 0.08) + gully(x + w * 0.42, top + h * 0.55, x + w * 0.6, base - h * 0.04), fill: 'none', stroke: c.shade, 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.5 }, back);
    mk('path', { d: gully(x - w * 0.28, top + h * 0.38, x - w * 0.42, base - h * 0.06), fill: 'none', stroke: shade(c.shade, 0.12), 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.45 }, back);
    const s = 0.3, sy = top + h * s, jag = [[x + w * 0.95 * s, sy], [x + w * 0.17, sy - h * 0.07], [x + w * 0.06, sy + h * 0.03]];
    mk('polygon', { points: ptsOf([[x, top], ...jag, [x - w * 0.1, sy - h * 0.06], [x - w * 0.19, sy + h * 0.02], [x - w * s, sy]]), fill: c.snowShade }, back);
    mk('polygon', { points: ptsOf([[x, top], ...jag, ridge(s + 0.03)]), fill: c.snow }, back);
  };
  for (let x = -90, k = 0; x < W + 160; x += 175 + hash(k + 7) * 70, k++) peak(x, 304, 150 + hash(k + 3) * 60, 150 + hash(k + 5) * 40, { lit: '#c5d2e3', shade: '#b4c3d8', snow: '#f4f7fb', snowShade: '#e2e9f2' });
  mk('rect', { x: 0, y: 176, width: W, height: 132, fill: 'url(#rw-haze)' }, back);
  for (let x = -30, k = 0; x < W + 160; x += 210 + hash(k + 11) * 80, k++) peak(x, 318, 100 + hash(k + 13) * 55, 140 + hash(k + 17) * 40, { lit: '#a3b6ce', shade: '#8a9fbc', snow: '#fbfdff', snowShade: '#d9e2ee' });
  // The hills, then the valley's meadow, each band's crest catching the light.
  const hills = (fill, base, height, step, phase, rim) => {
    const crest = [];
    for (let x = -step; x <= W + step; x += step / 8) crest.push([x, base - height * (0.5 + 0.5 * Math.sin((x / step) * 2.2 + phase))]);
    mk('polygon', { points: ptsOf([[-step, H], ...crest, [W + step, H]]), fill }, back);
    mk('polyline', { points: ptsOf(crest), fill: 'none', stroke: rim, 'stroke-width': 2, opacity: 0.6 }, back);
  };
  hills('url(#rw-hills-far)', 318, 58, 300, 0.6, '#d4e9be');
  hills('url(#rw-hills-near)', 352, 34, 210, 2.1, '#c9e3ae');
  hills('url(#rw-meadow)', 384, 12, 260, 4.0, '#bcdc9e');
  // the meadow's grain: soft patches of lighter and darker grass, and tufts (one path for all of them)
  for (let i = 0; i < Math.ceil(W / 70); i++) {
    const light = i % 3 !== 0;
    mk('ellipse', { cx: i * 70 + hash(i + 21) * 60, cy: 396 + hash(i + 23) * 240, rx: 50 + hash(i + 25) * 70, ry: 7 + hash(i + 27) * 12, fill: light ? '#b4d992' : '#5f9449', opacity: light ? 0.26 : 0.12 }, back);
  }
  let tufts = '';
  for (let i = 0; i < Math.ceil(W / 16); i++) {
    const x = i * 16 + hash(i + 31) * 14, y = 392 + hash(i + 33) * 244;
    tufts += `M${(x - 3).toFixed(1)} ${y.toFixed(1)}l1.6 -4.6M${x.toFixed(1)} ${y.toFixed(1)}v-5.6M${(x + 3).toFixed(1)} ${y.toFixed(1)}l-1.4 -4.4`;
  }
  mk('path', { d: tufts, fill: 'none', stroke: '#5f9248', 'stroke-width': 1, 'stroke-linecap': 'round', opacity: 0.3 }, back);
  // A hill under every station up in the hills, so it stands on one: in shade on the left, lit on the right.
  for (const s of plan.stations) {
    const p = L.at.get(s.id);
    if (p.y < BASE - 10) {
      mk('ellipse', { cx: p.x, cy: p.y + 60, rx: 150, ry: 76, fill: '#88b96e' }, back);
      mk('ellipse', { cx: p.x + 14, cy: p.y + 50, rx: 120, ry: 54, fill: '#9fcb83' }, back);
      mk('path', { d: `M${p.x - 100} ${p.y + 12}Q${p.x + 14} ${p.y - 16} ${p.x + 128} ${p.y + 22}`, fill: 'none', stroke: '#c3e0a6', 'stroke-width': 2, opacity: 0.6 }, back);
    }
  }
  // Fields in the meadow: patches of crops with their furrows, hedged.
  for (let i = 0; i < Math.ceil(W / 380); i++) {
    const x = 40 + i * 380 + (i % 2) * 90, y = 560 + (i % 3) * 14, fx = mk('g', { transform: `translate(${x} ${y}) skewX(-18)` }, back), ripe = i % 2;
    mk('rect', { x: -3, y: 3, width: 156, height: 54, rx: 9, fill: '#55803f', opacity: 0.18 }, fx);
    mk('rect', { width: 150, height: 52, rx: 8, fill: ripe ? '#e2cd8b' : '#b8d58b' }, fx);
    let furrows = '';
    for (let k = 1; k < 6; k++) furrows += `M8 ${(k * 8.7).toFixed(1)}H142`;
    mk('path', { d: furrows, stroke: ripe ? '#c9ad66' : '#9cbd6c', 'stroke-width': 1.2, opacity: 0.85 }, fx);
    mk('rect', { width: 150, height: 52, rx: 8, fill: 'none', stroke: '#6f9a55', 'stroke-width': 2.6, opacity: 0.75 }, fx);
  }
  drawRiver();
  drawBridges();
  // (the track out of service first, so where a piece in service runs along the same platform its rails lie on top)
  const tracks = [...L.tracks].sort((a, b) => !!b.closed - !!a.closed);
  drawBed(tracks);
  drawParapets();
  for (const t of tracks) drawTrack(t);
  for (const s of plan.stations) drawStation(s);
  for (const b of plan.boxes) drawBox(b);
  drawSignals();
  drawStationClock();
  if (L.depot) drawDepot();
  drawTrees();
  if (plan.none) {
    const sign = mk('g', { class: 'no-railway', transform: `translate(${W / 2} 300)` }, layers.stations);
    mk('rect', { x: -5, y: 30, width: 10, height: 150, fill: '#6b4a2b' }, sign);
    mk('rect', { x: -217, y: -38, width: 440, height: 80, rx: 12, fill: '#1c2a3a', opacity: 0.16 }, sign);
    mk('rect', { x: -220, y: -42, width: 440, height: 80, rx: 12, fill: '#fffdf5', stroke: '#2c3a48', 'stroke-width': 1.6 }, sign);
    const t = mk('text', { class: 'no-railway-words', y: -10 }, sign); t.textContent = view.world?.Label ?? '';
    const u = mk('text', { class: 'no-railway-sub', y: 18 }, sign); u.textContent = words('railway-none', { world: view.world?.Label ?? '', station: classLabel(plan.terms.station) }).split(':')[0];
  }
}

// The river: narrow far up the valley and wide in front of us, sandy banks, deep water with a lighter run down its middle, and the light on it.
const riverWidth = (i) => 16 + 28 * (i / (L.river.length - 1));
function drawRiver() {
  const g = mk('g', { class: 'river' }, layers.river), pts = L.river, n = pts.length;
  const band = (extra) => {
    const side = (k) => pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, h = (riverWidth(i) / 2 + extra) * k;
      return [p.x - ((b.y - a.y) / l) * h, p.y + ((b.x - a.x) / l) * h];
    });
    return `M${ptsOf([...side(1), ...side(-1).reverse()]).replace(/ /g, 'L')}Z`;
  };
  const lake = { cx: pts[0].x + 8, cy: pts[0].y + 2 };
  mk('ellipse', { ...lake, rx: 52, ry: 19, fill: '#d6c9a1' }, g);                                // the banks
  mk('path', { d: band(8), fill: '#d6c9a1' }, g);
  mk('path', { d: band(10.5), fill: 'none', stroke: '#6f9f57', 'stroke-width': 1.6, opacity: 0.45 }, g);
  mk('ellipse', { ...lake, rx: 46, ry: 15, fill: '#4a92c4' }, g);                                // the water
  mk('path', { d: band(0), fill: '#4a92c4' }, g);
  mk('path', { d: band(-5), fill: '#5fa6d4' }, g);
  mk('ellipse', { cx: lake.cx + 6, cy: lake.cy - 2, rx: 30, ry: 8, fill: '#7dbde3' }, g);
  const d = `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`;
  mk('path', { d, fill: 'none', stroke: '#8fcbec', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.55, transform: 'translate(4 -1)' }, g);
  for (const [w, o] of [[1.8, 0], [1.4, 9]]) mk('path', { class: 'ripple', d, fill: 'none', stroke: '#eef8ff', 'stroke-width': w, 'stroke-dasharray': '14 26', 'stroke-dashoffset': o, opacity: 0.75, transform: `translate(${o ? -6 : 5} 0)` }, g);
}

// A stone bridge wherever the track crosses the river, at whatever angle it crosses: its deck reaches from bank to bank along the track, with a parapet
// on each side, its face toward us drops to the water with its arches in it (straight down, as a face we look at does on any slope), and its shadow lies
// on the water away from the sun.
// (a bridge's shape where it stands: along the track u, across it n, half its span from bank to bank, and half the width of its deck)
function bridgeShape(b) {
  let k = 1, best = Infinity;
  for (let i = 1; i < L.river.length; i++) { const d = distToSeg(b, L.river[i - 1], L.river[i]); if (d < best) { best = d; k = i; } }
  const r0 = L.river[k - 1], r1 = L.river[k], rl = Math.hypot(r1.x - r0.x, r1.y - r0.y) || 1, v = { x: (r1.x - r0.x) / rl, y: (r1.y - r0.y) / rl };
  const u = { x: Math.cos(b.angle), y: Math.sin(b.angle) }, n = { x: -u.y, y: u.x };
  const half = Math.min(120, (riverWidth(k) / 2 + 18) / Math.max(0.4, Math.abs(u.x * v.y - u.y * v.x))), hw = LINE + 18;
  return { u, n, half, hw, P: (s, t) => [b.x + s * u.x + t * n.x, b.y + s * u.y + t * n.y] };
}
// A bridge the world names is one individual, drawn as one: an iron girder on stone piers, with its name, the sign that says what it takes, and the crack in
// its ironwork as long as the world says it is. A bridge nobody has named is the stone one below.
const GIRDER = '#5d7285', GIRDER_DARK = '#3e5060', GIRDER_LIT = '#8fa4b6', STONE = '#b9aa8d', STONE_DARK = '#93866c';
function girderShape(b) {
  // (taken left to right, whichever way its track is written, so its girder's face is the side toward us)
  const s = bridgeShape(Math.cos(b.angle) < 0 ? { ...b, angle: b.angle + Math.PI } : b), half = Math.max(70, Math.min(96, s.half + 14));
  const P = (d, t) => [b.x + d * s.u.x + t * s.n.x, b.y + d * s.u.y + t * s.n.y];
  return { ...s, half, hw: LINE + 17, P };
}
function drawGirder(b) {
  const { u, half, hw, P } = girderShape(b), own = b.own;
  const g = mk('g', { class: 'bridge iron thing', 'data-thing': own.id, 'data-bridge': own.id, 'data-track': b.track }, layers.bridges);
  const line = (a, c) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  const deck = [P(-half, -hw), P(half, -hw), P(half, hw), P(-half, hw)];
  mk('polygon', { points: ptsOf(deck.map(([x, y]) => [x - 10, y + 34])), fill: '#1d4b6b', opacity: 0.26 }, g);
  // the piers, straight down into the banks and the water
  for (const d of [-half + 7, 0, half - 7]) {
    const [x, y] = P(d, hw), tall = d ? 40 : 46;
    mk('path', { d: `M${x - 8} ${y}H${x + 8}L${x + 11} ${y + tall}H${x - 11}Z`, fill: STONE }, g);
    mk('path', { d: `M${x - 8} ${y}H${x - 2}L${x - 3} ${y + tall}H${x - 11}Z`, fill: STONE_DARK, opacity: 0.55 }, g);
    mk('path', { d: `M${x - 9} ${y + 12}H${x + 9}M${x - 10} ${y + 24}H${x + 10}M${x - 10.5} ${y + 35}H${x + 10.5}M${x} ${y + 12}V${y + 24}M${x - 5} ${y}V${y + 12}M${x + 5} ${y + 24}V${y + 35}`, stroke: STONE_DARK, 'stroke-width': 0.8, opacity: 0.7, fill: 'none' }, g);
  }
  // the girder's face toward us: a plate between two flanges, stiffened, with its braces
  const face = mk('g', { class: 'girder' }, g), deep = 22, at = (d, dy) => { const [x, y] = P(d, hw); return [x, y + dy]; };
  mk('polygon', { points: ptsOf([at(-half, 0), at(half, 0), at(half, deep), at(-half, deep)]), fill: GIRDER, stroke: GIRDER_DARK, 'stroke-width': 1 }, face);
  const bays = 8;
  let braces = '', posts = '';
  for (let i = 0; i < bays; i++) { const d0 = -half + (i / bays) * 2 * half, d1 = -half + ((i + 1) / bays) * 2 * half; braces += line(at(d0, i % 2 ? deep - 3 : 3), at(d1, i % 2 ? 3 : deep - 3)); if (i) posts += line(at(d0, 2), at(d0, deep - 2)); }
  mk('path', { d: braces, stroke: GIRDER_DARK, 'stroke-width': 2.2, fill: 'none', opacity: 0.7 }, face);
  mk('path', { d: posts, stroke: GIRDER_LIT, 'stroke-width': 2, fill: 'none', opacity: 0.8 }, face);
  mk('path', { d: line(at(-half, 1.6), at(half, 1.6)), stroke: GIRDER_LIT, 'stroke-width': 3.2 }, face);
  mk('path', { d: line(at(-half, deep - 1.4), at(half, deep - 1.4)), stroke: GIRDER_DARK, 'stroke-width': 3 }, face);
  if (own.crack) {
    // the crack, up from the girder's foot, as long as its inches: four inches is most of the way up the face
    const reach = Math.min(30, own.crack * 4.6), steps = 6, pts = [];
    for (let i = 0; i <= steps; i++) { const f = i / steps, [x, y] = at(half * 0.36 + f * reach * 0.75 + (i % 2 ? 2.6 : -2.2) * (i && i < steps ? 1 : 0), deep + 1 - f * Math.min(deep + 1, reach)); pts.push([x, y]); }
    const c = mk('g', { class: 'crack', 'data-inches': own.crack }, face);
    mk('polyline', { points: ptsOf(pts), fill: 'none', stroke: '#f3dcb4', 'stroke-width': 5.4, 'stroke-linejoin': 'round', opacity: 0.55 }, c);
    mk('polyline', { points: ptsOf(pts), fill: 'none', stroke: '#1a1310', 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, c);
    mk('path', { d: line(pts[3], [pts[3][0] + 5, pts[3][1] + 3]) + line(pts[4], [pts[4][0] - 5, pts[4][1] + 1]), stroke: '#1a1310', 'stroke-width': 1.3 }, c);
  }
  mk('polygon', { points: ptsOf(deck), fill: '#8496a5', stroke: GIRDER_DARK, 'stroke-width': 1, 'stroke-linejoin': 'round' }, g);
  mk('title', {}, g).textContent = describe(own.id);
  // its name and its sign hang under the girder; beside it, up the hill, where the track slopes, since what is under a slope is the line below
  const name = String(own.label), bw = name.length * 7.2 + 18, slopes = Math.abs(u.y) > 0.25, [sx, sy] = P(0, -hw);
  const over = mk('g', { class: 'bridge-signs thing', 'data-thing': own.id }, layers.signals), [nx, ny] = slopes ? [sx + Math.sign(u.y) * (bw / 2 + 12), sy - 54] : P(0, hw);
  const plate = mk('g', { class: 'bridge-name', transform: `translate(${nx.toFixed(1)} ${(ny + 50).toFixed(1)})` }, over);
  mk('rect', { x: -bw / 2, y: -11, width: bw, height: 20, rx: 4 }, plate);
  mk('text', { y: 4 }, plate).textContent = name;
  if (own.takes != null) {
    // (hung at the end of its name, clear of the trains on the deck and of the other bridge)
    const sign = mk('g', { class: 'bridge-takes', 'data-tons': own.takes, transform: `translate(${(nx + bw / 2 + 21).toFixed(1)} ${(ny + 49).toFixed(1)})` }, over);
    mk('circle', { r: 19, fill: '#fff', stroke: '#c8352a', 'stroke-width': 5 }, sign);
    mk('text', { y: 4.6 }, sign).textContent = words('railway-takes', { tons: own.takes });
  }
}
function drawBridges() {
  for (const b of L.bridges) {
    if (b.own) { drawGirder(b); continue; }
    const g = mk('g', { class: 'bridge', 'data-track': b.track }, layers.bridges), { u, n, half, hw, P } = bridgeShape(b);
    const deck = [P(-half, -hw), P(half, -hw), P(half, hw), P(-half, hw)];
    mk('polygon', { points: ptsOf(deck.map(([x, y]) => [x - 9, y + 14])), fill: '#1d4b6b', opacity: 0.3 }, g);
    const front = n.y >= 0 ? hw : -hw, E1 = P(-half, front), E2 = P(half, front), drop = 14;
    mk('polygon', { points: ptsOf([E1, E2, [E2[0], E2[1] + drop], [E1[0], E1[1] + drop]]), fill: '#a8977a' }, g);
    const arches = Math.max(1, Math.round((2 * half) / 36)), aw = (half / arches) * 0.72;
    let holes = '';
    for (let j = 0; j < arches; j++) {
      const f = (j + 0.5) / arches, C = [E1[0] + (E2[0] - E1[0]) * f, E1[1] + (E2[1] - E1[1]) * f];
      holes += `M${(C[0] - aw * u.x).toFixed(1)} ${(C[1] - aw * u.y + drop).toFixed(1)}Q${C[0].toFixed(1)} ${(C[1] - 6).toFixed(1)} ${(C[0] + aw * u.x).toFixed(1)} ${(C[1] + aw * u.y + drop).toFixed(1)}Z`;
    }
    mk('path', { d: holes, fill: '#2b5876', opacity: 0.85 }, g);
    mk('polygon', { points: ptsOf(deck), fill: '#d8ccb2', stroke: '#9c8b6e', 'stroke-width': 1, 'stroke-linejoin': 'round' }, g);
  }
}
// The bridges' parapets, laid over the edge of the track's bed (and under its rails), so a bridge reads as a bridge where the track is on it.
function drawParapets() {
  const g = mk('g', { class: 'parapets' }, layers.tracks);
  for (const b of L.bridges) {
    if (b.own) {
      const { half, hw, P } = girderShape(b), line = (a, c) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
      for (const t of [-hw + 1.5, hw - 1.5]) { mk('path', { d: line(P(-half, t), P(half, t)), stroke: GIRDER_DARK, 'stroke-width': 4.4 }, g); mk('path', { d: line(P(-half, t - 1), P(half, t - 1)), stroke: GIRDER_LIT, 'stroke-width': 1.5 }, g); }
      continue;
    }
    const { half, hw, P } = bridgeShape(b), line = (a, c) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
    for (const t of [-hw + 3, hw - 3]) {
      mk('path', { d: line(P(-half, t), P(half, t)), stroke: '#b3a284', 'stroke-width': 6 }, g);
      mk('path', { d: line(P(-half, t - 1.6), P(half, t - 1.6)), stroke: '#efe6d3', 'stroke-width': 1.4 }, g);
    }
    for (const [s, t] of [[-half, -hw + 3], [half, -hw + 3], [-half, hw - 3], [half, hw - 3]]) { const [x, y] = P(s, t); mk('rect', { x: x - 4, y: y - 4, width: 8, height: 8, rx: 1.5, fill: '#a6957a' }, g); }
  }
}

// The bed under all the track: the ballast of every piece (its edge, then its top) and then every sleeper, before any rail, so where a hill line comes
// down onto the main line along a platform the two share one bed and read as track joining track. The sleepers are laid on one grid along each straight,
// so two pieces running along the same rails lay them in the same places, never twice as thick.
function drawBed(tracks) {
  const bed = mk('g', { class: 'track-bed' }, layers.tracks), closed = (t) => (t.closed ? 'yes' : 'no');
  for (const t of tracks) mk('path', { d: pathOf(t.pts), class: 'bed-edge', 'data-closed': closed(t), stroke: BALLAST_EDGE, 'stroke-width': 2 * LINE + 24, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, bed);
  for (const t of tracks) mk('path', { d: pathOf(t.pts), class: 'bed-top', 'data-closed': closed(t), stroke: BALLAST, 'stroke-width': 2 * LINE + 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, bed);
  for (const t of tracks) for (const side of [-LINE, LINE]) for (const [a, b] of segments(sideways(t.pts, side))) {
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, u = { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
    const flip = u.x < -1e-6 || (Math.abs(u.x) <= 1e-6 && u.y < 0) ? -1 : 1, along = flip * (a.x * u.x + a.y * u.y);
    const centre = flip > 0 ? -along : along, offset = ((((1.75 - centre) % 11) + 11) % 11).toFixed(2);
    mk('path', { d: pathOf([a, b]), class: 'sleepers', 'data-closed': closed(t), stroke: SLEEPER, 'stroke-width': 14, 'stroke-dasharray': '3.5 7.5', 'stroke-dashoffset': offset, fill: 'none' }, bed);
  }
}

// A piece of track: its rails (double track: LINE above) on the bed; its ballast again, seen only when it is pointed at; a wide invisible band to click it
// by; a ONE WAY sign when only one way holds; barriers at both ends and an OUT OF SERVICE board when the world says it is out of service (its rails dull:
// no train runs on it).
function drawTrack(t) {
  const g = mk('g', { class: 'track', 'data-track': t.key, 'data-a': t.a, 'data-b': t.b, 'data-one-way': t.oneWay ? 'yes' : 'no', 'data-closed': t.closed ? 'yes' : 'no' }, layers.tracks);
  const d = pathOf(t.pts), lens = cumulative(t.pts), len = lens[lens.length - 1] || 1, mid = partWay(t.pts, 0.5), nx = mid.nx, ny = mid.ny;
  const off = (k) => pathOf(sideways(t.pts, k));
  mk('path', { d, class: 'ballast', stroke: '#bfae94', 'stroke-width': 2 * LINE + 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  for (const side of [-LINE, LINE]) for (const k of [-4.2, 4.2]) mk('path', { class: 'rail', d: off(side + k), stroke: RAIL, 'stroke-width': 2.3 }, g);
  mk('path', { class: 'rail-shine', d: [-LINE, LINE].flatMap((side) => [-4.2, 4.2].map((k) => off(side + k - 0.7))).join(''), stroke: '#dfe4e9', 'stroke-width': 0.8, opacity: 0.85 }, g);
  mk('path', { d, class: 'lit-line', stroke: '#ffcf3a', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', opacity: 0 }, g);
  if (t.oneWay) {
    // the way that holds: from its subject to its object
    const mx = mid.x, my = mid.y, ang = (mid.ang + (t.ab ? 0 : Math.PI)) * 180 / Math.PI;
    const s = mk('g', { class: 'one-way', transform: `translate(${(mx + nx * 34).toFixed(1)} ${(my + ny * 34).toFixed(1)})` }, g);
    mk('ellipse', { cx: -3, cy: 18, rx: 8, ry: 2, fill: '#1b2a22', opacity: 0.2 }, s);
    mk('rect', { x: -1.5, y: 0, width: 3, height: 18, fill: '#4a535e' }, s);
    mk('rect', { x: -32, y: -14, width: 64, height: 18, rx: 4, fill: '#24589e', stroke: '#fff', 'stroke-width': 1.5 }, s);
    const w = mk('text', { y: -1.5 }, s); w.textContent = words('railway-one-way');
    mk('path', { d: 'M-14 -26h22v-5l10 8l-10 8v-5h-22z', fill: '#24589e', stroke: '#fff', 'stroke-width': 1, transform: `rotate(${ang.toFixed(1)} 0 -23)` }, s);
  }
  if (t.closed) {
    // a barrier across the rails a little way out from each station, red and white
    for (const f of [0.16, 0.84]) {
      const q = partWay(t.pts, f), bar = mk('g', { class: 'barrier', transform: `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${(q.ang * 180 / Math.PI + 90).toFixed(1)})` }, g);
      mk('rect', { x: -24, y: -1, width: 48, height: 8, rx: 2, fill: '#1b2a22', opacity: 0.18 }, bar);
      mk('rect', { x: -24, y: -4, width: 48, height: 8, rx: 2, fill: '#fff', stroke: '#7a2018', 'stroke-width': 1 }, bar);
      for (const x of [-20, -10, 0, 10, 18]) mk('rect', { x, y: -4, width: 5, height: 8, fill: '#c8352a' }, bar);
    }
    // the board, on a post beside the track half way along
    const mx = mid.x, my = mid.y, text = words('railway-out-of-service'), bw = text.length * 7.4 + 20;
    const board = mk('g', { class: 'out-of-service', transform: `translate(${(mx - nx * 38).toFixed(1)} ${(my - ny * 38).toFixed(1)})` }, g);
    mk('ellipse', { cx: -4, cy: 22, rx: 9, ry: 2.2, fill: '#1b2a22', opacity: 0.2 }, board);
    mk('rect', { x: -2, y: 0, width: 4, height: 22, fill: '#4a535e' }, board);
    mk('rect', { x: -bw / 2 - 2, y: -15.5, width: bw, height: 22, rx: 4, fill: '#1b2a22', opacity: 0.2 }, board);
    mk('rect', { x: -bw / 2, y: -18, width: bw, height: 22, rx: 4, fill: '#c8352a', stroke: '#fff', 'stroke-width': 2 }, board);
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
// a terminus, a points lever and a diamond at a junction, and a pencil that opens its card. The roof's colour says which kind of station it is.
function drawStation(s) {
  const p = L.at.get(s.id);
  const g = mk('g', { class: `thing station ${s.kind}${s.stated ? '' : ' concluded'}`, 'data-thing': s.id, 'data-station': s.id, 'data-kind': s.kind, transform: `translate(${p.x} ${p.y})` }, layers.stations);
  mk('ellipse', { class: 'pick-ring', cx: 0, cy: -24, rx: 78, ry: 66 }, g);
  // the house, behind the track and clear of the trains that stop at it (its steps first and its walls third: a test finds the walls as its third rect)
  const roof = ROOF[s.kind] ?? ROOF.station;
  const house = mk('g', { class: 'house', transform: 'translate(0 -24)' }, g);
  // (its forecourt down to the track: a paved back platform, its face to the rails, its edge lit)
  mk('rect', { x: -46, y: -18, width: 92, height: 21, rx: 1.5, fill: '#cdc1a8' }, house); mk('rect', { x: -46, y: -18, width: 92, height: 13, fill: '#e2dac8' }, house);
  mk('rect', { x: -38, y: -66, width: 76, height: 50, fill: 'url(#rw-wall)', stroke: '#9c8566', 'stroke-width': 1 }, house);
  mk('path', { d: 'M-46 -5.5H46', stroke: '#e6b43c', 'stroke-width': 1.8 }, house);
  mk('rect', { x: -44, y: -18, width: 6, height: 13, fill: '#1b2a22', opacity: 0.1 }, house);                     // the house's shadow on it, away from the sun
  mk('rect', { x: -38, y: -22, width: 76, height: 6, fill: '#cdbb98' }, house);                                  // the stone plinth
  mk('rect', { x: -38, y: -65, width: 76, height: 7, fill: '#5a4630', opacity: 0.16 }, house);                   // the shade under the eaves
  mk('rect', { x: -10, y: -42, width: 20, height: 26, rx: 1.5, fill: '#e9dcc0' }, house);                         // the door, in the roof's colour, in its frame
  mk('rect', { x: -7.5, y: -39.5, width: 15, height: 23.5, rx: 1, fill: shade(roof, 0.2) }, house);
  mk('path', { d: 'M-7.5 -28H7.5M0 -39.5V-16', stroke: shade(roof, 0.4), 'stroke-width': 0.9 }, house);
  mk('circle', { cx: 4.6, cy: -26, r: 1.1, fill: '#e6c46a' }, house);
  for (const x of [-30, 16]) {                                                                                    // the windows, lit warm inside
    mk('rect', { x: x - 1, y: -43, width: 16, height: 15, rx: 1.5, fill: '#fbf5e8', stroke: '#9c8566', 'stroke-width': 0.8 }, house);
    mk('rect', { x: x + 1, y: -41, width: 12, height: 11, fill: '#f6d68e' }, house);
    mk('path', { d: `M${x + 1} -41l6 0l-6 7z`, fill: '#fde9b8' }, house);
    mk('path', { d: `M${x + 7} -41V-30M${x + 1} -35.5H${x + 13}`, stroke: '#fbf5e8', 'stroke-width': 1.3 }, house);
    mk('rect', { x: x - 2, y: -28.5, width: 18, height: 2.5, rx: 0.8, fill: '#c9b58f' }, house);
  }
  // the roof, its slope away from the sun in shade, its slope toward it lit, a line of light along its edges; and its chimney
  mk('path', { d: 'M-48 -63L0 -93L0 -63Z', fill: shade(roof, 0.2) }, house);
  mk('path', { d: 'M0 -93L48 -63L0 -63Z', fill: roof }, house);
  mk('path', { d: 'M-32 -73H-16M-16 -83H-8M16 -73H32M8 -83H16', stroke: shade(roof, 0.35), 'stroke-width': 1, opacity: 0.55 }, house);
  mk('rect', { x: -49, y: -64.5, width: 98, height: 3.6, rx: 1, fill: shade(roof, 0.42) }, house);
  mk('path', { d: 'M-48 -63L0 -93L48 -63', fill: 'none', stroke: tint(roof, 0.35), 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, house);
  mk('rect', { x: 14, y: -98, width: 9, height: 18, fill: '#9c5640' }, house);
  mk('rect', { x: 19, y: -98, width: 4, height: 18, fill: '#b86a51' }, house);
  mk('rect', { x: 12.5, y: -101, width: 12, height: 3.4, rx: 1, fill: '#4b3b2e' }, house);
  const lamp = mk('g', { class: 'lamp', transform: 'translate(-54 -14)' }, g);
  mk('ellipse', { cx: -5, cy: 0.5, rx: 7, ry: 1.8, fill: '#1b2a22', opacity: 0.2 }, lamp);
  mk('rect', { x: -1.5, y: -40, width: 3, height: 40, fill: '#3a434d' }, lamp);
  mk('rect', { x: -3.5, y: -2.5, width: 7, height: 3, rx: 1, fill: '#3a434d' }, lamp);
  mk('circle', { class: 'bulb', cy: -42, r: 6.5 }, lamp);
  mk('path', { d: 'M-7.5 -47H7.5L3.5 -51.5H-3.5Z', fill: '#3a434d' }, lamp);
  // the name board on the house: a white board, dashed when the world only concludes that this is a station
  const name = String(s.label), bw = Math.max(64, name.length * 7.6 + 18);
  mk('rect', { x: -bw / 2 - 1.5, y: -88.5, width: bw, height: 20, rx: 4, fill: '#1c2a3a', opacity: 0.16 }, g);
  const board = mk('g', { class: 'board', transform: 'translate(0 -80)' }, g);
  mk('rect', { x: -bw / 2, y: -11, width: bw, height: 20, rx: 4 }, board);
  const t = mk('text', { y: 4 }, board); t.textContent = name;
  // the platform in front of the track: its paving, the yellow line along its edge, its face, two benches. Only where the track runs level past the
  // station: the branch up to a station in the hills arrives on a slope, and a flat strip lay across its rails like a stray slab (owner, 2026-12-25)
  if (p.y >= BASE - 1) {
    mk('rect', { x: -60, y: 15, width: 120, height: 12, rx: 2, fill: '#e4ddcc' }, g);
    mk('rect', { x: -60, y: 23, width: 120, height: 4, fill: '#b8ac94' }, g);
    mk('rect', { x: -60, y: 15, width: 120, height: 2.2, fill: '#e6b43c' }, g);
    for (const x of [-40, 24]) { mk('rect', { x, y: 18.5, width: 16, height: 3, rx: 1, fill: '#7b5b3e' }, g); mk('rect', { x: x + 1, y: 17, width: 14, height: 1.4, fill: '#9a7652' }, g); }
  }
  if (s.kind === 'terminus') {
    // buffers at the end the track does not go on from
    const away = awayFrom(s.id);
    if (away) {
      const bx = away.x * 46, by = away.y * 46, ang = Math.atan2(away.y, away.x) * 180 / Math.PI;
      const buf = mk('g', { class: 'buffers', transform: `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${ang.toFixed(1)})` }, g);
      for (const y of [-LINE, LINE]) {
        mk('path', { d: `M-40 ${y}H0`, stroke: SLEEPER, 'stroke-width': 14, 'stroke-dasharray': '3.5 7.5' }, buf);
        for (const k of [-4.2, 4.2]) mk('path', { d: `M-40 ${y + k}H0`, stroke: RAIL, 'stroke-width': 2.3 }, buf);
      }
      mk('rect', { x: -2, y: -LINE - 11, width: 8, height: 2 * LINE + 22, rx: 2, fill: '#c8432f', stroke: '#7a2418', 'stroke-width': 1 }, buf);
      mk('rect', { x: 2, y: -LINE - 10, width: 3, height: 2 * LINE + 20, rx: 1, fill: '#de6a52' }, buf);
      for (const y of [-LINE - 6, -LINE + 6, LINE - 6, LINE + 6]) mk('circle', { cx: -3, cy: y, r: 3.2, fill: '#ece7dc', stroke: '#3a434d', 'stroke-width': 1 }, buf);
    }
  }
  if (s.kind === 'junction') {
    const j = mk('g', { class: 'points', transform: 'translate(-18 -104)' }, g);          // a diamond on the gable
    mk('rect', { x: -9, y: -9, width: 18, height: 18, transform: 'rotate(45)', fill: '#e8b93a', stroke: '#2c3a48', 'stroke-width': 1.4 }, j);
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

// A signal box beside the station it controls: brick below, a glazed cabin above under a hipped roof, and a semaphore signal whose arm drops and rises.
function drawBox(b) {
  const p = L.at.get(b.controls);
  const g = mk('g', { class: 'thing signal-box', 'data-thing': b.id, 'data-box': b.id, transform: `translate(${p.x - 112} ${p.y - 34})` }, layers.stations);
  mk('ellipse', { cx: -10, cy: 4, rx: 30, ry: 3.6, fill: '#1b2a22', opacity: 0.16 }, g);
  mk('rect', { x: -20, y: -26, width: 40, height: 30, fill: '#a9553d' }, g);
  mk('rect', { x: 12, y: -26, width: 8, height: 30, fill: '#bd6a50' }, g);
  mk('path', { d: 'M-20 -19H20M-20 -12H20M-20 -5H20M-12 -26V-19M4 -26V-19M-4 -19V-12M12 -19V-12M-12 -12V-5M4 -12V-5', stroke: '#8a4330', 'stroke-width': 0.8, opacity: 0.7 }, g);
  mk('rect', { x: -6, y: -15, width: 10, height: 19, rx: 1, fill: '#5a3c2a' }, g);
  mk('rect', { x: -22, y: -50, width: 44, height: 26, rx: 1.5, fill: '#efe5cf', stroke: '#9c8566', 'stroke-width': 0.9 }, g);
  mk('rect', { x: -19, y: -47, width: 38, height: 14, fill: '#a7cbe0' }, g);
  mk('path', { d: 'M-17 -33L-9 -47M-3 -33L5 -47', stroke: '#fff', 'stroke-width': 2, opacity: 0.4 }, g);
  for (const x of [-8, 6]) mk('line', { x1: x, x2: x, y1: -47, y2: -33, stroke: '#efe5cf', 'stroke-width': 2 }, g);
  mk('path', { d: 'M-28 -50L-17 -64L17 -64L28 -50Z', fill: shade('#4d7a52', 0.2) }, g);
  mk('path', { d: 'M0 -64L17 -64L28 -50L0 -50Z', fill: '#4d7a52' }, g);
  mk('rect', { x: -29, y: -51.5, width: 58, height: 3, rx: 1, fill: shade('#4d7a52', 0.42) }, g);
  const sig = mk('g', { class: 'semaphore', transform: 'translate(-34 4)' }, g);
  mk('ellipse', { cx: -5, cy: 0, rx: 7, ry: 1.8, fill: '#1b2a22', opacity: 0.2 }, sig);
  mk('rect', { x: -1.7, y: -78, width: 3.4, height: 78, fill: '#ece6da', stroke: '#7d8794', 'stroke-width': 0.8 }, sig);
  mk('path', { d: 'M-3 -78H3L0 -85Z', fill: '#3a434d' }, sig);
  mk('rect', { x: -4, y: -3, width: 8, height: 3, rx: 1, fill: '#3a434d' }, sig);
  const arm = mk('g', { class: 'arm', transform: 'translate(0 -70)' }, sig);
  mk('rect', { x: -30, y: -4, width: 30, height: 8, rx: 1.5, fill: '#c8432f', stroke: '#7a2418', 'stroke-width': 0.8 }, arm);
  mk('rect', { x: -25, y: -3.2, width: 3, height: 6.4, fill: '#fff' }, arm);
  mk('title', {}, g).textContent = describe(b.id);
}

// The station clock (owner, 2026-12-22: "the town needs a train station clock somewhere on the screen so that the time is measured against that"): the
// world's own clock in a turret on the roof of the first station of the line, telling the time as the trains' tags say it (the shared clock face of
// ../street/scene/clock.js, in an iron case with a brass ring; painted every frame from the world's reading, frame below). On the roof, it is clear of
// the track, the trains and a signal box beside the next station. None in a world with no clock or no station.
function drawStationClock() {
  clockEls = null;
  const first = plan.stations[0];
  if (!first || !view.clock?.now) return;
  const p = L.at.get(first.id), g = mk('g', { class: 'station-clock', id: 'station-clock', transform: `translate(${p.x} ${p.y - 196})` }, layers.stations);
  mk('rect', { x: -4, y: 58, width: 8, height: 24, fill: '#4a3a2c' }, g);       // the turret, down to the roof's ridge
  mk('rect', { x: 0, y: 58, width: 4, height: 24, fill: '#5f4b39' }, g);
  mk('circle', { r: 37.5, fill: '#2b3744' }, g);
  mk('path', { d: 'M-7 -36L0 -45L7 -36Z', fill: '#2b3744' }, g);
  mk('circle', { r: 35.2, fill: 'none', stroke: '#c9a44e', 'stroke-width': 1.6 }, g);
  clockEls = clockFace(mk, g, { r: 32, digitsClass: 'station-clock-digits', faceClass: 'station-clock-face' });
  // (set to the time as it is made, never left for the next frame: a frame of the film caught the plate empty)
  const now = worldNowOf(view.clock, readAt); if (now) paintClockFace(clockEls, now, clockTime(now));
  mk('title', {}, g).textContent = words('railway-clock-title');
}

// The signal at a platform where a train waits that the world says may go or must not: red for a train that must not go and for one somebody is holding, green for
// one that is clear. What it shows is the world's conclusion. A press on it is the one thing the signal itself says: hold this train, or let it go.
// The arm above the lamps is a person's: it stands up while nobody is holding the train, and drops when somebody does (owner's film, 2027-01-01: a train that must not go is at red
// already, so putting it on hold as well showed nothing).
const armWas = new Map();
function drawSignals() {
  const at = new Map();
  for (const t of plan.trains) {
    if (!t.signalled || !t.at) continue;
    const k = at.get(t.at) ?? 0; at.set(t.at, k + 1);
    const p = L.at.get(t.at), stop = t.barred || t.held, x = p.x + 66 + k * 24, y = p.y - 20;
    const g = mk('g', { class: `signal ${stop ? 'stop' : 'go'}${t.held ? ' held' : ''}`, 'data-signal': t.id, 'data-shows': stop ? 'stop' : 'go', transform: `translate(${x} ${y})` }, layers.signals);
    mk('ellipse', { cx: -4, cy: 1, rx: 9, ry: 2.2, fill: '#1b2a22', opacity: 0.2 }, g);
    mk('rect', { x: -2, y: -44, width: 4, height: 45, fill: '#3a434d' }, g); mk('rect', { x: -6, y: -3, width: 12, height: 4, rx: 1, fill: '#3a434d' }, g);
    mk('rect', { x: -10.5, y: -82, width: 21, height: 40, rx: 8, fill: '#1f2933', stroke: '#0f161d', 'stroke-width': 1 }, g);
    mk('circle', { class: 'light red', cy: -71, r: 6.6 }, g); mk('circle', { class: 'light green', cy: -53.5, r: 6.6 }, g);
    mk('path', { d: 'M-8 -76Q0 -82.5 8 -76M-8 -58.5Q0 -65 8 -58.5', fill: 'none', stroke: '#0a0f14', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
    const arm = mk('g', { class: 'arm', transform: `translate(0 -93) rotate(${t.held ? 0 : -58})` }, mk('g', {}, g)), was = armWas.get(t.id);
    mk('rect', { x: -1.8, y: -99, width: 3.6, height: 18, fill: '#3a434d' }, arm.parentNode).after(arm);
    mk('path', { d: 'M-5 -4H27L23 0L27 4H-5Z', fill: '#e2452f', stroke: '#0f161d', 'stroke-width': 1 }, arm); mk('path', { d: 'M17 -4H21.5L18 0L21.5 4H17L13.5 0Z', fill: '#fff' }, arm); mk('circle', { r: 2.6, fill: '#f2c24b', stroke: '#0f161d', 'stroke-width': .8 }, arm);
    if (was !== undefined && was !== t.held && !matchMedia('(prefers-reduced-motion: reduce)').matches) arm.animate([{ transform: `translate(0px, -93px) rotate(${was ? 0 : -58}deg)` }, { transform: `translate(0px, -93px) rotate(${t.held ? 9 : -64}deg)`, offset: .6 }, { transform: `translate(0px, -93px) rotate(${t.held ? 0 : -58}deg)` }], { duration: 620, easing: 'ease-in' });
    armWas.set(t.id, t.held);
    mk('rect', { x: -14, y: -120, width: 34, height: 122, fill: 'transparent' }, g);
    mk('title', {}, g).textContent = plan.terms.hold ? words(t.held ? 'railway-signal-release' : 'railway-signal-hold', { train: t.label }) : t.label;
  }
}
function pressSignal(id) {
  const t = plan.trains.find((x) => x.id === id), property = plan.terms.hold;
  if (!t || !property) return Promise.resolve();
  const held = view.values.find((v) => v.individual === id && v.property === property && String(v.value).toLowerCase() === 'true');
  return edit([held ? { op: 'unstate', subject: id, property, value: held.value } : { op: 'state', subject: id, property, value: 'true' }]);
}

function drawDepot() {
  const { x, y, w } = L.depot, g = mk('g', { class: 'depot', transform: `translate(${x} ${y})` }, layers.tracks);
  mk('path', { d: `M0 0H${w}`, stroke: BALLAST_EDGE, 'stroke-width': 24, 'stroke-linecap': 'round' }, g);
  mk('path', { class: 'depot-track', d: `M0 0H${w}`, stroke: BALLAST, 'stroke-width': 20, 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M0 0H${w}`, stroke: SLEEPER, 'stroke-width': 14, 'stroke-dasharray': '3.5 7.5' }, g);
  for (const k of [-4.2, 4.2]) mk('path', { d: `M0 ${k}H${w}`, stroke: RAIL, 'stroke-width': 2.3 }, g);
  mk('path', { d: `M0 -4.9H${w}M0 3.5H${w}`, stroke: '#dfe4e9', 'stroke-width': 0.8, opacity: 0.85 }, g);
  mk('path', { d: `M${w - 78} -4L${w - 70} -54H${w - 82}L${w - 92} -4Z`, fill: '#1b2a22', opacity: 0.14 }, g);       // the shed's shadow, away from the sun
  mk('rect', { class: 'depot-shed', x: w - 70, y: -54, width: 80, height: 50, fill: '#8b6b4b', stroke: '#5a4430', 'stroke-width': 1 }, g);
  let planks = '';
  for (let px = w - 62; px < w + 10; px += 8) planks += `M${px} -53V-5`;
  mk('path', { d: planks, stroke: '#755a3e', 'stroke-width': 1, opacity: 0.8 }, g);
  mk('rect', { x: w - 6, y: -54, width: 16, height: 50, fill: '#a07e5a', opacity: 0.6 }, g);
  mk('path', { d: `M${w - 76} -52L${w - 30} -76L${w + 16} -52Z`, fill: '#5b6470' }, g);
  mk('path', { d: `M${w - 30} -76L${w + 16} -52H${w - 30}Z`, fill: '#717c88' }, g);
  mk('path', { d: `M${w - 76} -52L${w - 30} -76L${w + 16} -52`, fill: 'none', stroke: '#a3adb8', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, g);
  mk('rect', { x: w - 54, y: -38, width: 48, height: 17, rx: 2.5, fill: '#3a2c20' }, g);
  const t = mk('text', { class: 'depot-word', x: w - 30, y: -26 }, g); t.textContent = words('railway-depot');
  mk('title', {}, g).textContent = words('railway-depot-title');
}

// Trees on the hills and in the meadow, placed from the map's width (never by chance), never on the track, a station, the river or the depot: lit on the
// sun's side, their shadows to the left, the far ones paler in the haze.
function drawTrees() {
  const g = layers.trees, spots = [];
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
    spots.push({ x, y, far: band === 0, pine: band === 0 || hash(n + 0.75) < 0.3, s: 0.7 + hash(n + 0.9) * 0.6 });
  }
  spots.sort((a, b) => a.y - b.y);
  for (const t of spots) {
    const tree = mk('g', { class: 'tree', transform: `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) scale(${t.s.toFixed(2)})` }, g);
    mk('ellipse', { cx: -7, cy: 1, rx: 14, ry: 3.6, fill: '#1e3a22', opacity: t.far ? 0.09 : 0.16 }, tree);
    mk('rect', { x: -2, y: -14, width: 4, height: 14, fill: t.far ? '#7d6a55' : '#6b4f37' }, tree);
    if (t.pine) {
      const [dark, lit] = t.far ? ['#6e9878', '#88ae88'] : ['#3d6f48', '#558c59'];
      for (const [top, base, half] of [[-36, -12, 15], [-47, -24, 12], [-57, -35, 9]]) {
        mk('path', { d: `M0 ${top}L${-half} ${base}H${half}Z`, fill: dark }, tree);
        mk('path', { d: `M0 ${top}L${half} ${base}H${(half * 0.15).toFixed(1)}Z`, fill: lit }, tree);
      }
    } else {
      const [dark, lit, hi] = t.far ? ['#77a077', '#8fb88a', '#a7c99c'] : ['#4c8a4f', '#68a862', '#8cc276'];
      for (const [cx, cy, r] of [[0, -25, 14], [-8, -20, 10], [8, -19, 10]]) mk('circle', { cx, cy, r, fill: dark }, tree);
      for (const [cx, cy, r] of [[3, -29, 10], [9, -22, 7]]) mk('circle', { cx, cy, r, fill: lit }, tree);
      mk('circle', { cx: 6, cy: -32, r: 4, fill: hi }, tree);
    }
  }
  // A few sheep grazing in the meadow, clear of the track and the river.
  for (let k = 0; k < Math.floor(L.W / 230); k++) {
    const p = { x: 70 + k * 230 + hash(k + 40) * 120, y: 528 + hash(k + 50) * 24 };
    if (L.tracks.some((t) => segments(t.pts).some(([a, b]) => distToSeg(p, a, b) < 50)) || L.river.some((r) => Math.hypot(r.x - p.x, r.y - p.y) < 60)) continue;
    if (L.depot && p.y > L.depot.y - 90 && p.x > L.depot.x - 40 && p.x < L.depot.x + L.depot.w + 40) continue;
    const sheep = mk('g', { class: 'sheep', transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})${k % 2 ? ' scale(-1 1)' : ''}` }, g);
    const bob = mk('g', { class: 'graze', style: `animation-delay: ${(-hash(k + 60) * 4).toFixed(2)}s` }, sheep);
    mk('ellipse', { cx: k % 2 ? 4 : -4, cy: 2, rx: 14, ry: 2.8, fill: '#1e3a22', opacity: 0.15 }, sheep);
    for (const x of [-7, -2, 4, 8]) mk('rect', { x, y: -6, width: 2.2, height: 8, rx: 1, fill: '#3a3f46' }, sheep);
    for (const [x, y, r] of [[-6, -10, 6], [0, -12, 7], [6, -10, 6], [-2, -6, 6], [4, -6, 6]]) mk('circle', { cx: x, cy: y, r, fill: '#ece9e0' }, sheep);
    for (const [x, y, r] of [[1, -13.5, 5], [6.5, -11, 4], [-4.5, -11.5, 4]]) mk('circle', { cx: x, cy: y, r, fill: '#fbfaf5' }, sheep);
    mk('ellipse', { cx: 12, cy: -9, rx: 4.2, ry: 5, fill: '#3a3f46' }, bob);
    mk('circle', { cx: 13.5, cy: -10.5, r: 0.9, fill: '#fff' }, bob);
  }
}

// ------------------------------------------------------------------------------------------------ the trains
const trains = new Map();         // id -> { g, loco, cars: [g], tag, path, len, s, dir, wait, plan }
const people = new Map();         // what the links widget lights and steps back: every drawn thing (id -> { g })

// An engine and its cars, drawn facing +x with the rails at y = 0: each a body in its paint, a darker tone of it below and a line of light along its top,
// dark glass, an iron underframe, and wheels whose spokes turn as it runs (frame below). The engine is about 64 long and a car about 40.
function wheelOf(g, x, r) {
  const w = mk('g', { class: 'wheel', transform: `translate(${x} -3)` }, g);
  mk('circle', { r, fill: IRON }, w);
  mk('circle', { r: r - 1.4, fill: 'none', stroke: '#6b747e', 'stroke-width': 0.9 }, w);
  const spoke = mk('path', { d: `M${-(r - 1.6)} 0H${r - 1.6}M0 ${-(r - 1.6)}V${r - 1.6}`, stroke: '#9aa3ac', 'stroke-width': 1.1 }, w);
  mk('circle', { r: 1.4, fill: '#c3cad1' }, w);
  return spoke;
}
function locoShape(g, kind) {
  const [main, trim] = PAINT[kind], dark = shade(main, 0.3), edge = { stroke: shade(main, 0.5), 'stroke-width': 1, 'stroke-linejoin': 'round' };
  mk('ellipse', { cx: 0, cy: 1, rx: 33, ry: 3.6, fill: '#1b2a22', opacity: 0.2 }, g);
  if (kind === 'express') {
    mk('path', { d: 'M-31 -4H34L32 -1H-29Z', fill: IRON }, g);                                                              // the skirt
    mk('path', { d: 'M-30 -4L-30 -26Q-30 -30 -26 -30L8 -30Q30 -30 34 -8L34 -4Z', fill: main, ...edge }, g);
    mk('path', { d: 'M-29.5 -10.5H32.6Q33.6 -7.5 33.5 -4.5H-29.5Z', fill: dark }, g);
    mk('path', { d: 'M-30 -15.5H31.2', stroke: trim, 'stroke-width': 2.6 }, g);
    mk('path', { d: 'M-27 -28.4H8Q26.5 -28.4 31 -15', fill: 'none', stroke: tint(main, 0.45), 'stroke-width': 1.4, 'stroke-linecap': 'round' }, g);
    mk('path', { d: 'M12 -27.5Q25 -26.5 29.6 -18H13.5Z', fill: '#22364a' }, g);                                          // the windscreen
    mk('path', { d: 'M17 -26L22.5 -19', stroke: '#fff', 'stroke-width': 1.6, opacity: 0.35 }, g);
    for (const x of [-24, -12]) { mk('rect', { x, y: -26, width: 8, height: 7, rx: 1.5, fill: '#22364a' }, g); mk('path', { d: `M${x + 1.5} -20L${x + 5} -25`, stroke: '#fff', 'stroke-width': 1.2, opacity: 0.3 }, g); }
    mk('rect', { x: -6, y: -35, width: 9, height: 5.5, rx: 1.5, fill: '#3a434d' }, g);
    mk('circle', { cx: 31.6, cy: -8.5, r: 1.6, fill: '#fff3b0' }, g);
  } else {
    mk('rect', { x: -32, y: -7, width: 64, height: 3, fill: IRON }, g);                                                     // the running board
    mk('rect', { x: -30, y: -31, width: 20, height: 25, rx: 1.5, fill: main, ...edge }, g);                                // the cab
    mk('rect', { x: -29.5, y: -12, width: 19, height: 5.5, fill: dark }, g);
    mk('rect', { x: -26, y: -27, width: 12, height: 9, rx: 1.5, fill: '#f6d68e' }, g);                                     // the fire's glow in its window
    mk('path', { d: 'M-34 -32.5H-7', stroke: IRON, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    mk('rect', { x: -10, y: -24, width: 36, height: 18, rx: 8, fill: main, ...edge }, g);                                  // the boiler, rounded
    mk('path', { d: 'M-5 -10H21', stroke: dark, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    mk('path', { d: 'M-5 -21H21', stroke: tint(main, 0.4), 'stroke-width': 1.6, 'stroke-linecap': 'round' }, g);
    for (const x of [0, 11]) mk('path', { d: `M${x} -24V-6`, stroke: '#d9b25a', 'stroke-width': 1.5 }, g);
    mk('path', { d: 'M1 -24Q5 -31.5 9 -24Z', fill: main, ...edge }, g);                                                     // the steam dome
    mk('rect', { x: 22, y: -23, width: 8, height: 16, rx: 3, fill: IRON }, g);                                             // the smokebox
    mk('path', { d: 'M16.5 -23V-35H23.5V-23Z', fill: IRON }, g);                                                           // the chimney
    mk('rect', { x: 14.5, y: -39, width: 11, height: 4, rx: 1.5, fill: IRON }, g);
    mk('path', { d: 'M21 -34V-24', stroke: '#4a535e', 'stroke-width': 1.4 }, g);
    mk('circle', { cx: 30, cy: -14, r: 3, fill: '#fff3b0', stroke: IRON, 'stroke-width': 1 }, g);
    mk('rect', { x: 30, y: -9, width: 3, height: 5, fill: '#c8432f' }, g);                                                  // the buffer beam
    mk('path', { d: 'M30 -4L37 1.5H27Z', fill: '#4a535e' }, g);                                                             // the cow-catcher
  }
  const wheels = (kind === 'express' ? [-21, -10, 14, 25] : [-20, -2, 14]).map((x) => wheelOf(g, x, kind === 'express' ? 4.8 : 6));
  if (kind !== 'express') mk('path', { d: 'M-20 -3H14', class: 'rod', stroke: '#c3cad1', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, g);
  return { wheels, chimney: kind === 'express' ? { x: -2, y: -38 } : { x: 20, y: -40 } };
}
function carShape(g, kind, which) {
  const [main, trim] = PAINT[kind];
  mk('ellipse', { cx: 0, cy: 1, rx: 20, ry: 3.2, fill: '#1b2a22', opacity: 0.18 }, g);
  mk('rect', { x: -17, y: -7, width: 34, height: 3, fill: IRON }, g);                                                       // the underframe
  if (which === 'coach') {
    mk('rect', { x: -19, y: -25, width: 38, height: 19, rx: 3, fill: trim, stroke: shade(trim, 0.4), 'stroke-width': 1 }, g);
    mk('rect', { x: -18.5, y: -12.5, width: 37, height: 6, fill: main }, g);
    mk('path', { d: 'M-18.5 -7H18.5', stroke: shade(main, 0.3), 'stroke-width': 1.6 }, g);
    for (const x of [-14.5, -3.5, 7.5]) { mk('rect', { x, y: -21.5, width: 7, height: 6.5, rx: 1.2, fill: '#22364a' }, g); mk('path', { d: `M${x + 1.2} -16L${x + 4} -21`, stroke: '#fff', 'stroke-width': 1.1, opacity: 0.3 }, g); }
    mk('path', { d: 'M-20 -24Q0 -31 20 -24L20 -23H-20Z', fill: shade(main, 0.12) }, g);                                     // the roof
    mk('path', { d: 'M-15 -26.4Q0 -30.4 15 -26.4', fill: 'none', stroke: tint(main, 0.4), 'stroke-width': 1.1, 'stroke-linecap': 'round' }, g);
  } else if (which === 'wagon') {
    mk('path', { d: 'M-18 -5L-20 -21H20L18 -5Z', fill: trim, stroke: shade(trim, 0.4), 'stroke-width': 1, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: 'M-19.2 -16H19.2M-18.6 -11H18.6', stroke: shade(trim, 0.25), 'stroke-width': 0.8 }, g);
    mk('path', { d: 'M-17 -21Q-8 -28 0 -23Q8 -29 17 -21Z', fill: '#2b2f35' }, g);                                          // its load of coal
    mk('path', { d: 'M-6 -24.5l2.4 -1M6 -25.6l2.4 -0.8', stroke: '#6b737c', 'stroke-width': 1, 'stroke-linecap': 'round' }, g);
    mk('path', { d: 'M-20 -21H20', stroke: tint(trim, 0.3), 'stroke-width': 1.4 }, g);
    for (const x of [-6, 6]) mk('path', { d: `M${x} -20V-6`, stroke: shade(trim, 0.4), 'stroke-width': 1.2 }, g);
  } else {
    mk('rect', { x: -17, y: -24, width: 34, height: 18, rx: 2, fill: '#9c3b2c', stroke: '#6a281d', 'stroke-width': 1 }, g);
    mk('rect', { x: -16.5, y: -11, width: 33, height: 4.5, fill: '#842f22' }, g);
    mk('rect', { x: -5, y: -20, width: 10, height: 13, fill: '#80301f' }, g);                                               // its sliding door
    mk('path', { d: 'M-5 -20L5 -7M5 -20L-5 -7', stroke: '#b04a36', 'stroke-width': 1 }, g);
    mk('path', { d: 'M-19 -24Q0 -30 19 -24Z', fill: '#6d7682' }, g);
    mk('path', { d: 'M-14 -25.6Q0 -28.8 14 -25.6', fill: 'none', stroke: '#a3adb8', 'stroke-width': 1, 'stroke-linecap': 'round' }, g);
  }
  for (const x of [-11, 11]) wheelOf(g, x, 4.6);
}

// Somebody seen through a window: a head and its hair; whoever drives wears a cap.
const SKIN = ['#f0c6a0', '#c98e62', '#8d5a3b', '#e3ad82', '#a86a44'], HAIR = ['#3a2a20', '#1f1a18', '#6b3e22', '#b98a46', '#241c1a'];
function passenger(into, x, y, r, n, drives = false) {
  const g = mk('g', { class: drives ? 'driver' : 'child' }, into), up = y + r * 0.5;
  mk('circle', { cx: x, cy: up, r, fill: SKIN[n % 5] }, g);
  mk('path', { d: `M${x - r} ${up}A${r} ${r} 0 0 1 ${x + r} ${up}Q${x} ${up - r * 0.9} ${x - r} ${up}Z`, fill: drives ? '#22364a' : HAIR[(n * 3 + 1) % 5] }, g);
  if (drives) mk('path', { d: `M${x} ${up - r * 0.25}H${x + r * 1.5}`, stroke: '#22364a', 'stroke-width': r * 0.34, 'stroke-linecap': 'round' }, g);
}

function makeTrain(t) {
  const g = mk('g', { class: `thing train ${t.kind}`, 'data-thing': t.id, 'data-train': t.id, 'data-kind': t.kind }, layers.trains);
  const coaches = CAR[t.kind].filter((w) => w === 'coach').length * 3;
  let seat = 0;
  const cars = CAR[t.kind].map((which) => {
    const c = mk('g', { class: 'car' }, g); carShape(c, t.kind, which);
    // the children on board, a face at a window for each up to the windows there are
    if (which === 'coach') for (const x of [-11, 0, 11]) if (seat < Math.min(coaches, t.children ?? 0)) passenger(c, x, -17.4, 2.5, seat++);
    return c;
  });
  // An engine the world names is drawn as it says the engine looks (./engine.js), at the front and at the back; a train it names none of has its kind's.
  const own = (e, cls) => {
    const at = mk('g', { class: `${cls} engine`, 'data-thing': e.id, 'data-engine': e.id }, g), art = engineArt(e);
    at.innerHTML = art.svg;
    if (cls === 'loco' && t.driver) passenger(at, art.cab.x, art.cab.y, art.cab.r, 1, true);
    mk('title', {}, at).textContent = describe(e.id);
    return { id: e.id, g: at, front: art.front, back: art.back, tall: art.tall, chimney: art.chimney, paint: e.paint, wheels: [...at.querySelectorAll('.wheel .spoke')] };
  };
  const rear = t.back ? own(t.back, 'rear') : null, front = t.front ? own(t.front, 'loco') : null;
  const loco = front ? front.g : mk('g', { class: 'loco' }, g), legacy = front ? null : locoShape(loco, t.kind);
  const shape = front ? { wheels: front.wheels, chimney: front.chimney } : legacy;
  // its tag: a dark label under it, pointing up at it, a stripe of the train's own paint at its side, and its shadow on the ground
  const tag = mk('g', { class: 'train-tag' }, layers.tags);
  mk('rect', { class: 'tag-shadow', rx: 9 }, tag);
  mk('rect', { class: 'tag-box', rx: 9 }, tag);
  mk('path', { class: 'tag-tip', d: 'M-6 -13.5L0 -19.5L6 -13.5Z' }, tag);
  mk('rect', { class: 'tag-paint', rx: 1.5, fill: front?.paint ?? PAINT[t.kind][0] }, tag);
  mk('text', { class: 'tag-name', x: 2.5, y: -2 }, tag);
  mk('text', { class: 'tag-where', x: 2.5, y: 11 }, tag);
  mk('title', {}, g);
  // how far back from the front of the train's middle engine each of the rest stands
  const first = front ? front.back + 21 : 46, gaps = cars.map((_, i) => first + i * 42), last = gaps.length ? gaps[gaps.length - 1] : 0;
  return { g, loco, cars, tag, front, rear, gaps, rearGap: rear ? last + 21 + rear.front : 0, wheels: [...shape.wheels, ...(rear?.wheels ?? [])], chimney: shape.chimney, s: 0, dir: 1, wait: WAIT, turn: 0, puff: 0 };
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
const lengthOf = (x) => (x.rear ? x.rearGap + x.rear.back : (x.gaps[x.gaps.length - 1] ?? 0) + 22) * TRAIN;
// A train begins a leg of its journey: the stations on the way are where it calls.
function onLeg(x, k) {
  x.leg = k; x.path = x.legs[k]; x.lens = cumulative(x.path); x.len = x.lens[x.lens.length - 1]; x.s = 0;
  x.calls = x.path.stops ? x.path.stops.slice(1, -1).map((i) => x.lens[i]) : x.lens.slice(1, -1);
  // (at the end of a line the engine is drawn a train's length out from the station, so no car stands past the buffers; it moves off once the train has
  // run that far: owner, 2026-12-22, of Old Bess "not on the line ... like off the tracks")
  x.minS = x.path.deadStart ? Math.min(lengthOf(x), x.len) : 0;
}
function syncTrains() {
  const was = new Map(), enginesWere = new Map(), want = new Map(plan.trains.map((t) => [t.id, JSON.stringify([t.kind, t.label, t.front, t.back, t.driver, t.children])]));
  for (const [id, x] of trains) if (want.get(id) !== x.sig) {
    // (an engine changed: the train stays where it is on its way, with the other engine on it)
    was.set(id, { pathKey: x.pathKey, leg: x.leg, s: x.s, wait: x.wait, barred: x.barred });
    for (const e of [x.front, x.rear]) if (e?.at) enginesWere.set(e.id, { ...e.at, train: id });
    x.g.remove(); x.tag.remove(); x.signal?.remove(); trains.delete(id); people.delete(id);
  }
  // Two trains standing at one station stand one behind the other.
  const standing = new Map();
  for (const t of plan.trains) {
    let x = trains.get(t.id);
    if (!x) { x = { ...makeTrain(t), sig: want.get(t.id) }; trains.set(t.id, x); people.set(t.id, x); wire(t.id, x.g); for (const e of [x.front, x.rear]) if (e) wireEngine(e.id, e.g); }
    const legs = journeyOf(t), key = JSON.stringify(legs), before = was.get(t.id);
    if (key !== x.pathKey) {
      x.pathKey = key; x.legs = legs;
      if (before?.pathKey === key) { onLeg(x, before.leg); x.s = before.s; x.wait = before.wait; } else { onLeg(x, 0); x.wait = WAIT; }
    }
    // (an engine that has come from somewhere else on the map crosses to its new train, rather than being there at once)
    for (const e of [x.front, x.rear]) if (e && !e.at && enginesWere.has(e.id) && enginesWere.get(e.id).train !== t.id) { e.from = enginesWere.get(e.id); e.since = performance.now(); }
    // (a train the world says has not left yet waits at its platform, steam up; one that must not go, or that somebody is holding, stands at its signal)
    x.runs = t.canGet && !!t.route && !t.waits && !t.barred && !t.held;
    const barredWas = x.barred ?? before?.barred;
    if (barredWas !== undefined && barredWas !== t.barred) x.turned = performance.now();
    x.barred = t.barred;
    x.g.classList.toggle('barred', t.barred); x.g.classList.toggle('held', t.held && !t.barred);
    x.tag.classList.toggle('barred', t.barred); x.tag.classList.toggle('held', t.held && !t.barred);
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
  if (x.left != null && !t.barred && !t.held) {
    const left = Math.max(0, Math.ceil(x.left - passed(view.clock, readAt)));
    text = words('railway-leaves-in', { station: labelOf(t.headsTo), left: minutesText(left) });
  } else {
    text = t.barred ? classLabel(plan.terms.barred) : t.held ? classLabel(plan.terms.onHold) : !t.at ? words('railway-depot') : !t.headsTo ? words('railway-no-destination') : t.there ? words('railway-there', { station: labelOf(t.headsTo) })
      : t.canGet ? words('railway-heads', { station: labelOf(t.headsTo) }) : words('railway-cannot', { station: labelOf(t.headsTo) });
  }
  if (where.textContent === text && x.tagged === name.textContent) return;
  where.textContent = text; x.tagged = name.textContent;
  const w = Math.max(name.getComputedTextLength(), where.getComputedTextLength()) + 26;
  for (const [sel, dy] of [['.tag-box', 0], ['.tag-shadow', 2.5]]) { const box = x.tag.querySelector(sel); box.setAttribute('x', -w / 2); box.setAttribute('y', -14 + dy); box.setAttribute('width', w); box.setAttribute('height', 31); }
  const paint = x.tag.querySelector('.tag-paint'); paint.setAttribute('x', -w / 2 + 7); paint.setAttribute('y', -8.5); paint.setAttribute('width', 3); paint.setAttribute('height', 19);
}
// A time the world states as an instant is said as the world's clock says it (hours and minutes, UTC, as the clock on the band); any other text as it is.
// (a time as a person reads it: the app's one way of writing one, a 12-hour clock, ../time-words.js)
const clockTime = (v) => clockTimeOf(v, { seconds: false });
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
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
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
const drawn = (id) => !!plan.reach[id] || plan.stations.some((s) => s.id === id) || plan.trains.some((t) => [t.id, t.front?.id, t.back?.id].includes(id)) || plan.boxes.some((b) => b.id === id) || plan.bridges.some((b) => b.id === id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
// (an engine is pointed at as itself, inside its train: what is said of the engine lights, and leaving it for a coach points at the train again)
function wireEngine(id, g) {
  g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  g.addEventListener('pointerleave', (e) => { if (!drag && Pick.hovered() === id) point(e.relatedTarget?.closest?.('.train')?.dataset.train ?? null); });
}
function wire(id, g) {
  g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
}
svg.addEventListener('pointerover', (e) => {
  if (drag) return;
  const el = e.target.closest?.('.station, .signal-box, .bridge.iron, .bridge-signs');
  if (el && Pick.hovered() !== el.dataset.thing) point(el.dataset.thing);
  const tr = e.target.closest?.('.track');
  for (const x of svg.querySelectorAll('.track.hover')) if (x !== tr) x.classList.remove('hover');
  if (tr && e.target.classList.contains('track-hit')) tr.classList.add('hover');
});
svg.addEventListener('pointerout', (e) => {
  if (drag) return;
  const el = e.target.closest?.('.station, .signal-box, .bridge.iron, .bridge-signs');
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
  const signal = e.target.closest?.('.signal'), iron = e.target.closest?.('.bridge.iron, .bridge-signs');
  if (signal) { e.preventDefault(); return pressSignal(signal.dataset.signal).catch((err) => { console.error(err); say(err.message); }); }
  if (box) return pick(box.dataset.thing);
  if (iron) return pick(iron.dataset.thing);
  const hit = e.target.closest?.('.track-hit');
  if (hit && !train) { const tr = hit.closest('.track'); e.preventDefault(); return trackClicked(e, tr.dataset.a, tr.dataset.b).catch((err) => { console.error(err); say(err.message); }); }
  const st = e.target.closest?.('.station');
  if (!train && !st) return;
  e.preventDefault();
  const pulls = train ? e.target.closest?.('.engine') : null;
  drag = pulls ? { kind: 'engine', from: pulls.dataset.engine, train: train.dataset.train, rear: pulls.classList.contains('rear'), pointer: e.pointerId, start: toSvg(e), moved: false, band: null }
    : train ? { kind: 'train', from: train.dataset.train, pointer: e.pointerId, start: toSvg(e), moved: false, band: null }
    : { kind: 'station', from: st.dataset.station, pointer: e.pointerId, start: toSvg(e), moved: false, band: null };
  svg.setPointerCapture(e.pointerId);
});
svg.addEventListener('pointermove', (e) => {
  if (!drag || drag.kind === 'carried' || e.pointerId !== drag.pointer) return;
  const at = toSvg(e);
  if (!drag.moved && Math.hypot(at.x - drag.start.x, at.y - drag.start.y) > 6) {
    drag.moved = true; point(null);
    if (drag.kind === 'engine') { const e0 = trains.get(drag.train); drag.band = band((drag.rear ? e0?.rear : e0?.front)?.at ?? drag.start, words('railway-put-engine', { engine: labelOf(drag.from) })); bandTo(drag.band, at); return; }
    const A = drag.kind === 'train' ? trains.get(drag.from)?.at ?? drag.start : L.at.get(drag.from);
    drag.band = band(A, drag.kind === 'train' ? words('railway-put-train', { train: labelOf(drag.from) }) : words('railway-lay'));
  }
  if (!drag.moved) return;
  bandTo(drag.band, at);
  if (drag.kind === 'engine') { const on = trainUnder(e)?.dataset.train; for (const el of svg.querySelectorAll('.train')) el.classList.toggle('drop', !!on && el.dataset.train === on && on !== drag.train); return; }
  dropMarks(e, drag.kind === 'station' ? drag.from : null);
});
async function endDrag(e) {
  if (!drag || drag.kind === 'carried' || e.pointerId !== drag.pointer) return;
  const { kind, from, moved, band: b, train: off, rear } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  b?.g.remove();
  for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
  drag = null;
  if (e.type !== 'pointerup') return;
  if (!moved) return pick(from);
  const onto = under(e, '[data-station]')?.dataset.station ?? null;
  try {
    if (kind === 'engine') { const on = trainUnder(e)?.dataset.train; if (on && on !== off) return await swapEngines(from, off, rear, on); const to = under(e, '[data-station]')?.dataset.station; if (to) await putTrain(off, to); return; }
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
// (the train under the pointer, or the one whose engine or coach is a few steps from it: what is drawn has gaps between its wheels)
function trainUnder(e) {
  const on = under(e, '.train');
  if (on) return on;
  let best = null, near = 34;
  for (const part of svg.querySelectorAll('.train .loco, .train .rear, .train .car')) { const r = part.getBoundingClientRect(), d = Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY); if (d < near) { near = d; best = part.closest('.train'); } }
  return best;
}
// An engine let go on another train pulls that one, and the engine that pulled it takes this one's place: two trains exchange engines, said as four facts.
function swapEngines(engine, off, rear, on) {
  const mine = rear ? plan.terms.pushedBy : plan.terms.pulledBy, pulls = plan.terms.pulledBy, theirs = plan.trains.find((t) => t.id === on)?.front?.id ?? null;
  const said = (s, p, o) => view.links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
  if (!said(off, mine, engine) || (theirs && !said(on, pulls, theirs))) return Promise.resolve();
  return edit([{ op: 'unstate', subject: off, property: mine, object: engine }, ...(theirs ? [{ op: 'unstate', subject: on, property: pulls, object: theirs }] : []),
    { op: 'state', subject: on, property: pulls, object: engine }, ...(theirs ? [{ op: 'state', subject: off, property: mine, object: theirs }] : [])]);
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
  for (const el of svg.querySelectorAll('.station, .signal-box, .bridge.iron')) people.set(el.dataset.thing, { g: el });
  for (const [id, x] of trains) { people.set(id, x); for (const e of [x.front, x.rear]) if (e) people.set(e.id, { g: e.g }); }
  Pick.sync(drawn);
  pencils(svg, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el), into: (el) => el.querySelector(':scope > .loco') });
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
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
  for (const [, t] of trains) for (const e of [t.front, t.rear]) if (e?.id === id && e.at) return { x: e.at.x, y: e.at.y - 18, r: 24 };
  const iron = L?.bridges.find((b) => b.own?.id === id);
  if (iron) return { x: iron.x, y: iron.y + 20, r: 34 };
  const p = L?.at.get(id);
  if (p) return { x: p.x, y: p.y - 64, r: 34 };
  const b = plan?.boxes.find((o) => o.id === id);
  if (b) { const s = L.at.get(b.controls); return { x: s.x - 112, y: s.y - 70, r: 26 }; }
  return null;
}
Links.install(scene);
// The sky at the world's own hour: the sun up from behind the mountains in the morning, over the valley, and down behind them again, and the land dark at night. Where
// the clock is wound, the sky runs through the time between, days and nights of it, in a few seconds, and never stands still at one hour and then at another.
const WIND = 2.6;
function paintSky(dt = 0) {
  const now = view && sky ? worldNowOf(view.clock, readAt) : null;
  if (!now) return;
  const to = Date.parse(now);
  if (skyAt === null || Math.abs(to - skyAt.t) < 1000 * 60 * 3) skyAt = { t: to, from: to, age: WIND };
  else {
    if (skyAt.to === undefined || Math.abs(skyAt.to - to) > 1000 * 60 * 3) skyAt = { t: skyAt.t, from: skyAt.t, age: 0 };
    skyAt.to = to; skyAt.age = Math.min(WIND, skyAt.age + dt);
    const f = skyAt.age / WIND;
    skyAt.t = skyAt.from + (to - skyAt.from) * (f * f * (3 - 2 * f));
    if (f >= 1) skyAt = { t: to, from: to, age: WIND };
  }
  const d = new Date(skyAt.t), hour = d.getUTCHours() + d.getUTCMinutes() / 60, f = (hour - 6) / 12, day = daylight(hour);
  const x = sky.W * (0.6 + 0.34 * f), y = 72 + 250 * Math.min(1.4, Math.abs(2 * f - 1) ** 3);
  sky.sun.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); sky.sun.setAttribute('opacity', f > -0.06 && f < 1.06 ? 1 : 0);
  sky.light.setAttribute('cx', x.toFixed(1)); sky.light.setAttribute('cy', y.toFixed(1));
  const low = Math.max(0, 1 - Math.abs(hour - 6.6) / 1.5, 1 - Math.abs(hour - 17.6) / 1.7);
  sky.dusk.setAttribute('opacity', (low * 0.9).toFixed(3)); sky.dark.setAttribute('opacity', ((1 - day) ** 2 * 0.94).toFixed(3));
  sky.stars.setAttribute('opacity', Math.max(0, 1 - day * 2.5).toFixed(3)); sky.land.setAttribute('opacity', ((1 - day) ** 1.5 * 0.55).toFixed(3));
}
// The trains' tags, each under its engine, one below another where two would lie on top of each other (the one further along the line keeps its place).
function setTags(dt) {
  const laid = [];
  for (const x of [...trains.values()].filter((t) => t.at).sort((a, b) => b.at.x - a.at.x)) {
    const w = Number(x.tag.querySelector('.tag-box').getAttribute('width')) || 150;
    let drop = 0;
    for (let again = true; again;) { again = false; for (const o of laid) if (Math.abs(o.x - x.at.x) < (o.w + w) / 2 + 4 && Math.abs(o.y - (x.at.y + 40 + drop)) < 36) { drop = o.y + 37 - x.at.y - 40; again = true; } }
    laid.push({ x: x.at.x, y: x.at.y + 40 + drop, w });
    x.drop = x.drop === undefined ? drop : x.drop + (drop - x.drop) * Math.min(1, dt * 7);
    x.tag.setAttribute('transform', `translate(${x.at.x.toFixed(1)} ${(x.at.y + 40 + x.drop).toFixed(1)})`);
  }
}
const puffs = [];
// An engine where its train has it; one that came from another train crosses the ground between the two first, in an arc, over two seconds.
const CROSSING = 2000;
function place(e, g, p, now) {
  let at = p;
  if (e?.from) {
    const f = Math.min(1, (now - e.since) / CROSSING), k = f * f * (3 - 2 * f);
    at = { ...p, x: e.from.x + (p.x - e.from.x) * k, y: e.from.y + (p.y - e.from.y) * k - Math.sin(Math.PI * k) * 46 };
    if (f >= 1) e.from = null;
  }
  if (e) e.at = at;
  g.setAttribute('transform', facing(at));
}
// What a train shows the moment the world changes its mind about it: a ring that runs out from it, red or green; and while it must not go, a red light under it.
function glow(x, now) {
  const on = x.barred || x.turned;
  if (!on) { if (x.halo) { x.halo.remove(); x.halo = null; } return; }
  if (!x.halo) { x.halo = mk('g', { class: 'train-halo' }); x.g.insertBefore(x.halo, x.g.firstChild); x.under = mk('path', { class: 'under' }, x.halo); x.ring = mk('circle', { class: 'ring', r: 0 }, x.halo); }
  x.halo.classList.toggle('red', !!x.barred);
  const ends = [x.at, x.rear?.at ?? onItsLine(x, along(x.path, x.lens, Math.max(x.s, x.minS ?? 0) + (x.offset ?? 0) - lengthOf(x)))];
  x.under.setAttribute('d', x.barred ? `M${ends[0].x.toFixed(1)} ${(ends[0].y - 10).toFixed(1)}L${ends[1].x.toFixed(1)} ${(ends[1].y - 10).toFixed(1)}` : 'M0 0');
  const f = x.turned ? (now - x.turned) / 1100 : 1;
  if (f >= 1) x.turned = 0;
  x.ring.setAttribute('cx', ((ends[0].x + ends[1].x) / 2).toFixed(1)); x.ring.setAttribute('cy', ((ends[0].y + ends[1].y) / 2 - 12).toFixed(1));
  x.ring.setAttribute('r', (20 + 120 * Math.min(1, f)).toFixed(1)); x.ring.setAttribute('opacity', Math.max(0, 1 - f).toFixed(2));
}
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
    place(x.front, x.loco, head, now);
    x.cars.forEach((c, i) => c.setAttribute('transform', facing(onItsLine(x, along(x.path, x.lens, s - x.gaps[i] * TRAIN)))));
    if (x.rear) place(x.rear, x.rear.g, onItsLine(x, along(x.path, x.lens, s - x.rearGap * TRAIN)), now);
    glow(x, now);
    x.turn += moving ? dt * SPEED * 9 : 0;
    for (const w of x.wheels) w.setAttribute('transform', `rotate(${x.turn.toFixed(1)})`);
    const sideways = head.dx < 0 ? -1 : 1;
    if (x.left != null) tagWords(x);
    // smoke from the chimney: often while it runs, now and then while it waits to go, none while it cannot
    x.puff -= dt;
    if (x.puff <= 0 && (x.runs || x.plan?.there || (x.plan?.canGet && x.plan?.waits))) {
      x.puff = moving ? 0.28 : 1.1;
      // (an engine at each end: each puffs)
      for (const [at, chimney] of [[head, x.chimney], ...(x.rear?.at ? [[x.rear.at, x.rear.chimney]] : [])]) {
        const { x: px, y: py } = toWorld(at, chimney.x * TRAIN, chimney.y * TRAIN);
        const el = mk('circle', { class: 'puff', cx: px.toFixed(1), cy: py.toFixed(1), r: 4 }, layers.smoke);
        puffs.push({ el, x: px, y: py, age: 0, drift: (moving ? -sideways * 14 : 4) });
      }
    }
  }
  setTags(dt); paintSky(dt);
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
