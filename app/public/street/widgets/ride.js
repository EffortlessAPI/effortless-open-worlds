// Ride: the school bus of a big school, its route round the street, its drawing from every angle, and the children who ride in it.
// Words kept here: a school's `bus` (plan.schools[].bus), its students. The route is the map's lanes, shared.
import { mk } from '../scene/svg.js';
import { LANE_Y, PARK_Y, DY } from '../scene/constants.js';
import { GO, ARRIVE, BELL, HOME_BY } from '../scene/clock.js';
import { route, rounded, uTurn } from '../scene/geometry.js';

let S;
let buses = [];                    // one per big school
// Where a bus is at the moment `at` of the day, and which way it points: in its place in front of the school, out of it (a little before the
// children come out), round the street, at the school's front, and backed into its place (it passes it, and reverses in, side on).
const DRIVE = 0.02;
function busAt(bus, at) {
  const parked = { x: bus.park.x, y: bus.park.y, hx: -1, hy: 0 };
  if (at < GO) return parked;
  if (at < ARRIVE) return bus.morning.at(at);
  if (at < ARRIVE + 0.014) return { x: bus.stop.x, y: bus.stop.y, hx: -1, hy: 0 };
  if (at < ARRIVE + 0.014 + DRIVE) return bus.in1.at(at);
  if (at < BELL - DRIVE) return parked;
  if (at < BELL) return bus.out.at(at);
  if (at < HOME_BY) return bus.afternoon.at(at);
  if (at < HOME_BY + DRIVE) return bus.in2.at(at);
  return parked;
}
const rideAt = (s, id, p) => { const slot = s.students.indexOf(id); return Math.abs(p.hx) >= Math.abs(p.hy)
  ? { x: p.x - 27 + (slot % 6) * 11, y: p.y - 7, mode: 'ride', s: 0.5, bus: s.id, slot }
  : { x: p.x - 9 + (slot % 3) * 9, y: p.y - 11, mode: 'ride', s: 0.45, bus: s.id, slot }; };
// A school bus as a box seen from the street: a yellow body of faces drawn for the way it points (it turns through every angle: a side, a
// corner of it, the front, the rear), with its windows, lights and wheels on the faces that show. The ground is squashed (K) as a view from a
// little above squashes it. `geom(hx, hy)` gives the corners; `drawBus` draws it in a group of its own, every frame.
const BUS = { A: 40, B: 15, Z0: 4, Z1: 35, K: 0.55 };
function busGeom(hx, hy) {
  const n = Math.hypot(hx, hy) || 1, fx = hx / n, fy = hy / n, rx = -fy, ry = fx;      // forward and right, on the ground (x east, y toward the viewer)
  const P = (sf, sr, z) => ({ x: fx * BUS.A * sf + rx * BUS.B * sr, y: (fy * BUS.A * sf + ry * BUS.B * sr) * BUS.K - z });
  return { fx, fy, rx, ry, P };
}
function drawBus(g, hx, hy) {
  while (g.firstChild) g.removeChild(g.firstChild);
  const G = busGeom(hx, hy), { fx, fy, ry, P } = G, K = BUS.K, ink = '#1c2a3a';
  const quad = (pts, fill, extra = {}) => mk('polygon', { points: pts.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '), fill, stroke: ink, 'stroke-width': 1.4, 'stroke-linejoin': 'round', ...extra }, g);
  const wheel = (sf, sr) => { const c = P(sf, sr, 6); mk('ellipse', { cx: c.x, cy: c.y, rx: 6.2, ry: 6.8, fill: ink }, g); mk('ellipse', { cx: c.x, cy: c.y, rx: 2.4, ry: 2.6, fill: '#9aa5b1' }, g); };
  mk('polygon', { points: [[-1.05, -1.1], [1.05, -1.1], [1.05, 1.1], [-1.05, 1.1]].map(([sf, sr]) => { const q = P(sf, sr, 0); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(' '), fill: 'rgba(0,0,0,0.22)' }, g);     // its shadow
  // The faces that face the viewer, the far ones first.
  const faces = [];
  if (ry > 0.02) faces.push({ kind: 'side', sr: 1, d: ry * BUS.B * K });
  if (ry < -0.02) faces.push({ kind: 'side', sr: -1, d: -ry * BUS.B * K });
  if (fy > 0.02) faces.push({ kind: 'front', d: fy * BUS.A * K });
  if (fy < -0.02) faces.push({ kind: 'rear', d: -fy * BUS.A * K });
  faces.sort((a, b) => a.d - b.d);
  const { Z0, Z1 } = BUS, shade = { side: '#f6c21a', front: '#f2b90b', rear: '#dda70c' };
  for (const f of faces) {
    if (f.kind === 'side') {
      const sr = f.sr;
      quad([P(-1, sr, Z0), P(1, sr, Z0), P(1, sr, Z1 - 5), P(0.82, sr, Z1), P(-1, sr, Z1)], f.d > 0 ? shade.side : '#e6b10d');
      for (const z of [15, 11]) { const a = P(-1, sr, z), b = P(1, sr, z); mk('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: ink, 'stroke-width': 1.2 }, g); }
      for (let i = 0; i < 6; i++) { const s0 = -0.9 + i * 0.235, s1 = s0 + 0.19; quad([P(s0, sr, 20), P(s1, sr, 20), P(s1, sr, 31), P(s0, sr, 31)], '#cfe8ff', { 'stroke-width': 1 }); }
      quad([P(0.9, sr, 20), P(0.99, sr, 20), P(0.99, sr, 27), P(0.9, sr, 29)], '#cfe8ff', { 'stroke-width': 1 });      // the windscreen's edge
      wheel(-0.58, sr); wheel(0.6, sr);
      const b2 = P(1, sr, 5); mk('circle', { cx: b2.x, cy: b2.y, r: 2.2, fill: '#ffe27a', stroke: ink, 'stroke-width': 0.8 }, g);
    } else if (f.kind === 'front') {
      quad([P(1, -1, Z0), P(1, 1, Z0), P(1, 1, Z1), P(1, -1, Z1)], shade.front);
      quad([P(1, -0.82, 18), P(1, 0.82, 18), P(1, 0.82, 31), P(1, -0.82, 31)], '#cfe8ff', { 'stroke-width': 1.1 });
      { const a = P(1, 0, 18), b = P(1, 0, 31); mk('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: ink, 'stroke-width': 1.1 }, g); }
      for (const sr of [-0.72, 0.72]) { const c = P(1, sr, 11); mk('circle', { cx: c.x, cy: c.y, r: 3.3, fill: '#ffe27a', stroke: ink, 'stroke-width': 1 }, g); const r = P(1, sr, 38); mk('circle', { cx: r.x, cy: r.y, r: 2.3, fill: '#e53935', stroke: ink, 'stroke-width': 0.8 }, g); }
      quad([P(1, -0.34, 5), P(1, 0.34, 5), P(1, 0.34, 12), P(1, -0.34, 12)], ink);
      quad([P(1.02, -1.02, 2), P(1.02, 1.02, 2), P(1.02, 1.02, 6), P(1.02, -1.02, 6)], ink, { 'stroke-width': 0.6 });
      wheel(0.6, -1); wheel(0.6, 1);
    } else {
      quad([P(-1, -1, Z0), P(-1, 1, Z0), P(-1, 1, Z1), P(-1, -1, Z1)], shade.rear);
      quad([P(-1, -0.78, 20), P(-1, 0.78, 20), P(-1, 0.78, 31), P(-1, -0.78, 31)], '#cfe8ff', { 'stroke-width': 1.1 });
      for (const sr of [-0.82, 0.82]) { const c = P(-1, sr, 11); quad([P(-1, sr - 0.1, 9), P(-1, sr + 0.1, 9), P(-1, sr + 0.1, 14), P(-1, sr - 0.1, 14)], '#e53935', { 'stroke-width': 0.8 }); void c; const r = P(-1, sr, 38); mk('circle', { cx: r.x, cy: r.y, r: 2.3, fill: '#e53935', stroke: ink, 'stroke-width': 0.8 }, g); }
      quad([P(-1.02, -1.02, 2), P(-1.02, 1.02, 2), P(-1.02, 1.02, 6), P(-1.02, -1.02, 6)], ink, { 'stroke-width': 0.6 });
      wheel(-0.58, -1); wheel(-0.58, 1);
    }
  }
  quad([P(-1, -1, Z1), P(1, -1, Z1), P(1, 1, Z1), P(-1, 1, Z1)], '#ffd84a');                                    // the roof
  for (const sf of [0.8, -0.85]) { const l = P(sf, 0, Z1 + 2.5); mk('circle', { cx: l.x, cy: l.y, r: 2.4, fill: '#e53935', stroke: ink, 'stroke-width': 0.8 }, g); }
  return G;
}

// The buses first (the children who ride are in them): where each is and which way it points (it turns gradually, through every angle: it is
// drawn for the angle it has), and the windows the riders show at.
function drive(dt) {
    const busOf = new Map();
    for (const b of buses) {
      const p = busAt(b.bus, S.u), k = 1 - Math.exp(-dt * 9);
      b.h.x += (p.hx - b.h.x) * k; b.h.y += (p.hy - b.h.y) * k;
      b.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      const G = drawBus(b.body, b.h.x, b.h.y), pt = (q) => `${(p.x + q.x).toFixed(1)},${(p.y + q.y).toFixed(1)}`;
      b.g.dataset.heading = String(Math.round((Math.atan2(G.fy, G.fx) * 180) / Math.PI));
      // The windows that show: the side facing the viewer (six), or the windscreen / rear window when the bus is end on.
      const side = Math.abs(G.fx) >= 0.4, sr = G.ry >= 0 ? 1 : -1, wins = [], shield = [];
      for (let i = 0; i < 6; i++) { const s0 = -0.9 + i * 0.235, s1 = s0 + 0.19; wins.push([G.P(s0, sr, 20), G.P(s1, sr, 20), G.P(s1, sr, 31), G.P(s0, sr, 31)]); }
      const end = G.fy >= 0 ? 1 : -1, w = end > 0 ? 0.82 : 0.78;
      shield.push([G.P(end, -w, end > 0 ? 18 : 20), G.P(end, w, end > 0 ? 18 : 20), G.P(end, w, 31), G.P(end, -w, 31)]);
      b.windows.forEach((el, i) => {
        const quad = side ? wins[i] : (i === 0 ? shield[0] : null);
        if (quad) { el.setAttribute('points', quad.map(pt).join(' ')); el.setAttribute('display', 'inline'); } else el.setAttribute('display', 'none');
      });
      const centre = (quad) => ({ x: p.x + quad.reduce((a, q) => a + q.x, 0) / 4, y: p.y + quad.reduce((a, q) => a + q.y, 0) / 4 });
      b.seats = side ? wins.map(centre) : [-0.5, 0, 0.5].map((sr2) => ({ x: p.x + G.P(end, sr2, 25).x, y: p.y + G.P(end, sr2, 25).y }));
      b.side = side;
      b.tf = { x: p.x, y: p.y };
      busOf.set(b.bus.school.id, b);
    }
  return busOf;
}

// On the bus: in it, at its windows, carried exactly (not following it): they come to the window from where they were, then stay in it.
function carry(p, t, busOf, dt, alpha) {
  if (!(t.mode === 'ride' && busOf.has(t.bus) && p.cur)) return false;
        const b = busOf.get(t.bus), side = b.side;
        const pos = b.seats[t.slot % b.seats.length];
        if (!p.ride) p.ride = { k: 0, from: { x: p.cur.x, y: p.cur.y } };
        p.ride.k = Math.min(1, p.ride.k + dt * 4);
        const e = p.ride.k * p.ride.k * (3 - 2 * p.ride.k);
        p.cur = { x: p.ride.from.x + (pos.x - p.ride.from.x) * e, y: p.ride.from.y + (pos.y - p.ride.from.y) * e };
        const want = side ? 0.24 : 0.3;
        p.size = p.size === undefined ? want : p.size + (want - p.size) * alpha;
        // Shown only at the windows once they are at theirs: clipped for the last fifth of the way (until 2026-12-27), a child still up to 44 from any window
        // showed through one that was not theirs, flying in behind the moving bus.
        if (p.ride.k >= 1) p.wrap.setAttribute('clip-path', `url(#${b.clipId})`); else p.wrap.removeAttribute('clip-path');
        p.inside = false;
        p.parts.torso.setAttribute('opacity', '0');
        p.g.setAttribute('transform', `translate(${p.cur.x.toFixed(1)} ${p.cur.y.toFixed(1)}) scale(${p.size.toFixed(3)})`);
        p.g.querySelector('.name').style.display = 'none'; p.g.querySelector('.name-in').style.display = 'none';
        p.g.dataset.mode = 'ride';
  return true;
}

function layoutBuses() {
  const { L } = S;
  const { houses, schools, RX } = L;
    // A bus stays on the street, which is a U round the right side, and keeps to its right (the lanes are the halves of each road). It leaves its
    // place in front of the school (to the left of the front door), goes to the end of the street under the second row, turns round, goes
    // east, up the right side and west along the road under the houses (a stop at each house with a child, nearest the right side first),
    // to the end of it, turns round, and comes back the same way to the school's front. It passes its place, and backs into it, side on.
    const LAW = LANE_Y - 16, LAE = LANE_Y + 8, LBW = LAW + DY, LBE = LAE + DY, VS = RX - 13, VN = RX + 13;
    for (const s of schools.filter((z) => z.big && z.bus && z.students.length)) {          // the big school's bus (the plan says whether it runs: a feature the world can switch off)
      const stops = [...new Set(s.students.map((m) => L.home.get(m).i))].sort((p, q) => houses[q].cx - houses[p].cx);
      const park = { x: s.lotX, y: PARK_Y + DY }, stop = { x: s.lotX - 46, y: LBW };
      const endB = 72, endA = Math.max(72, houses[stops.at(-1)].cx - 70);          // (room at the west end for the bus to turn on its circle without leaving the picture)
      const toPark = s.students.some((m) => L.players.has(m));          // somebody of this school goes to the park after it: the afternoon bus stops there first
      const lap = (first, park = false) => rounded([first,
        { x: endB + 12, y: LBW }, ...uTurn(endB + 12, LBW, LBE), { x: VN, y: LBE }, { x: VN, y: LAW },
        ...(park ? [{ x: L.park.x0 + L.park.w / 2, y: LAW, key: 'park', dwell: true }] : []),
        ...stops.map((i) => ({ x: houses[i].cx, y: LAW, key: i, dwell: true })),
        { x: endA + 12, y: LAW }, ...uTurn(endA + 12, LAW, LAE), { x: VS, y: LAE }, { x: VS, y: LBW }, stop], 30);
      L.pads.push({ x: endB + 12 - 10, y: (LBW + LBE) / 2 }, { x: endA + 12 - 10, y: (LAW + LAE) / 2 });
      const toSchool = { ...stop };
      L.buses.set(s.id, {
        school: s, park, stop, parkStop: toPark,
        // the morning: out of the place, round the street, to the school's front (where the children get off)
        morning: route([park, { x: stop.x, y: LBW }, ...lap({ x: stop.x, y: LBW }).slice(1)], GO, ARRIVE),
        // the afternoon: from the school's front (where they get on) the same way round, to the school's front again
        afternoon: route(lap({ ...toSchool, key: 'school', dwell: true }, toPark).map((p, i) => (i === 0 ? { ...p, key: 'school', dwell: true } : p)), BELL, HOME_BY),
        out: route([park, { x: stop.x, y: LBW }], BELL - 0.02, BELL),
        in1: route([stop, { x: stop.x - 46, y: LBW }, { ...park, rev: true }], ARRIVE + 0.014, ARRIVE + 0.014 + 0.02),
        in2: route([stop, { x: stop.x - 46, y: LBW }, { ...park, rev: true }], HOME_BY, HOME_BY + 0.02),
      });
    }
}

function draw() {
  const { L, layers, defs } = S;
    buses = [...L.buses.values()].map((b) => {
      const g = mk('g', { class: 'bus', 'data-bus': b.school.id }, layers.buses), body = mk('g', { class: 'bus-body' }, g);
      const p0 = busAt(b, S.u);
      // The windows of the bus, in the street's coordinates, moved every frame: the children who ride in it show at them and nowhere else.
      const clip = mk('clipPath', { id: `bus-clip-${b.school.id}` }, defs), windows = [];
      for (let i = 0; i < 7; i++) windows.push(mk('polygon', { points: '0,0 0,0 0,0' }, clip));
      return { g, body, bus: b, clipId: `bus-clip-${b.school.id}`, windows, h: { x: p0.hx, y: p0.hy } };
    });
}

export default {
  id: 'ride',
  roles: { requires: ['a big school with students (plan.schools[].bus)'], supports: ['trip', 'badge'] },
  install(scene) { S = scene; },
  layout: layoutBuses, draw, drive, carry, busAt, rideAt, busGeom, drawBus,
};
