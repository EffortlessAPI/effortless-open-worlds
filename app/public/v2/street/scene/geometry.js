// Paths over the map: along a polyline, a route with stops, rounded corners, a turning circle.
import { clamp01 } from './clock.js';

export const polyLength = (poly) => poly.slice(1).reduce((n, p, i) => n + Math.hypot(p.x - poly[i].x, p.y - poly[i].y), 0);
export function along(poly, f) {
  let left = clamp01(f) * polyLength(poly);
  for (let i = 1; i < poly.length; i++) {
    const d = Math.hypot(poly[i].x - poly[i - 1].x, poly[i].y - poly[i - 1].y);
    if (left <= d || i === poly.length - 1) { const k = d ? Math.min(1, left / d) : 1; return { x: poly[i - 1].x + (poly[i].x - poly[i - 1].x) * k, y: poly[i - 1].y + (poly[i].y - poly[i - 1].y) * k }; }
    left -= d;
  }
  return poly.at(-1);
}

// A route for a bus: the points it visits in order, along the street (a point with a `key` and `dwell` is a stop with people getting on or
// off; a point with `rev` is reached driving backwards), driven between u0 and u1. Every stop takes the same time, the drives take as
// long as their length. `at(u)` is where it is and which way its front points (hx, hy): the way it is going, or the opposite in reverse.
export function route(points, u0, u1) {
  const DWELL = 170;
  const raw = points.slice(1).reduce((n, p, i) => n + Math.hypot(p.x - points[i].x, p.y - points[i].y), 0) + points.filter((p) => p.dwell).length * DWELL;
  const scale = (u1 - u0) / (raw || 1);
  const heading = (a, b, rev) => { const d = Math.hypot(b.x - a.x, b.y - a.y) || 1, k = rev ? -1 : 1; return { hx: (k * (b.x - a.x)) / d, hy: (k * (b.y - a.y)) / d }; };
  const first = points.length > 1 ? heading(points[0], points[1], points[1].rev) : { hx: -1, hy: 0 };
  const frames = [{ u: u0, x: points[0].x, y: points[0].y, ...first }], dwells = new Map();
  let t = u0;
  points.forEach((p, i) => {
    if (i) { t += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) * scale; frames.push({ u: t, x: p.x, y: p.y, ...heading(points[i - 1], p, p.rev) }); }
    if (p.dwell) { const a = t, last = frames.at(-1); t += DWELL * scale; frames.push({ u: t, x: p.x, y: p.y, hx: last.hx, hy: last.hy }); dwells.set(p.key, [a, t]); }
  });
  return { frames, dwells, at(when) {
    if (when <= frames[0].u) return { x: frames[0].x, y: frames[0].y, hx: frames[0].hx, hy: frames[0].hy };
    for (let i = 1; i < frames.length; i++) if (when <= frames[i].u) {
      const [a, b] = [frames[i - 1], frames[i]], f = b.u === a.u ? 1 : (when - a.u) / (b.u - a.u);
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, hx: b.hx, hy: b.hy };
    }
    const e = frames.at(-1);
    return { x: e.x, y: e.y, hx: e.hx, hy: e.hy };
  } };
}
// Round the corners of a street route (the bus turns, it does not pivot): every corner is swung through a curve; stops (and the points
// of a turn-around) are left as they are.
export function rounded(points, r = 15) {
  const out = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i], a = points[i - 1], b = points[i + 1];
    const straight = (b.x - p.x) * (p.y - a.y) === (b.y - p.y) * (p.x - a.x);
    if (p.dwell || p.turn || straight) { out.push(p); continue; }
    const la = Math.hypot(p.x - a.x, p.y - a.y), lb = Math.hypot(b.x - p.x, b.y - p.y), k = Math.min(r, la / 2, lb / 2);
    const p1 = { x: p.x + ((a.x - p.x) * k) / la, y: p.y + ((a.y - p.y) * k) / la }, p2 = { x: p.x + ((b.x - p.x) * k) / lb, y: p.y + ((b.y - p.y) * k) / lb };
    out.push(p1);
    for (let t = 1; t < 6; t++) { const f = t / 6; out.push({ x: (1 - f) * (1 - f) * p1.x + 2 * (1 - f) * f * p.x + f * f * p2.x, y: (1 - f) * (1 - f) * p1.y + 2 * (1 - f) * f * p.y + f * f * p2.y }); }
    out.push(p2);
  }
  out.push(points.at(-1));
  return out;
}
// A half circle round the end of the street, from one lane to the other (the way a bus turns round): the points of it.
export function uTurn(x, yTop, yBottom, westward = true) {
  const cy = (yTop + yBottom) / 2, ry = (yBottom - yTop) / 2, rx = 30, pts = [];          // wider than it is tall: a turning circle at the end of the street
  for (let i = 0; i <= 14; i++) { const a = (-Math.PI / 2) + (westward ? -1 : 1) * (Math.PI * i) / 14; pts.push({ x: x + rx * Math.cos(a), y: cy + ry * Math.sin(a), turn: true }); }
  return pts;
}
