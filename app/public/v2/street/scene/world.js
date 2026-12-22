// The world every widget stands in: sky, sun, mountains, snow, the road's U, plants and the strip of trees. No widget owns it.
import { mk } from './svg.js';
import { mix } from './clock.js';
import { DY, H } from './constants.js';

export function backdrop(S) {
  const { L, layers, defs } = S;
    const sky = mk('rect', { id: 'sky', x: 0, y: 0, width: L.W, height: 300, fill: '#8ecbff' }, layers.back);
    mk('circle', { id: 'sun', r: 22, fill: '#ffe27a' }, layers.back);
    // The ranges run past both ends of the street so a peak is never cut in half at an edge; they are clipped to the street's own width, or a small world (the
    // picture is fitted to the page, with room at its sides) showed mountains standing in the air beside it (owner, 2026-12-19: "the mountains overflow the world
    // when the world is empty").
    const ranges0 = defs.querySelector('#mountains-clip') || mk('rect', { x: 0, y: 0, height: 250 }, mk('clipPath', { id: 'mountains-clip' }, defs)).parentNode;
    ranges0.firstChild.setAttribute('width', L.W);           // one clip, made again for each street's width
    const mountains = mk('g', { id: 'mountains', 'clip-path': 'url(#mountains-clip)' }, layers.back);        // dimmed at night
    const ranges = [['#9fb3c8', 80, 150], ['#7f97b0', 110, 120]];
    ranges.forEach(([colour, step, height], r) => {
      const pts = [`0,250`];
      for (let x = -40, k = r * 3; x < L.W + step; x += step, k++) { const peak = height * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7))); pts.push(`${x + step / 2},${250 - peak}`, `${x + step},250`); }
      mk('polygon', { points: pts.join(' '), fill: colour }, mountains);
      for (let x = -40, k = r * 3; x < L.W + step; x += step, k++) { const peak = height * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7))); mk('polygon', { points: `${x + step / 2},${250 - peak} ${x + step / 2 - 16},${250 - peak + 26} ${x + step / 2 + 16},${250 - peak + 26}`, fill: '#fff' }, mountains); }
    });
    // The ground: snow everywhere under the mountains, and the street, a U: the road under the houses, the road down the right side, the road
    // under the second row (the second row's strips are the first's moved down by DY). Zebra stripes where the children cross, at the side of each building.
    mk('rect', { id: 'lawn', x: 0, y: 250, width: L.W, height: H - 250, fill: '#f4f8fb' }, layers.ground);
    const RX0 = L.RX - 26, RX1 = L.RX + 26;
    for (const dy of [0, DY]) {
      mk('rect', { class: 'sidewalk', x: 0, y: 286 + dy, width: L.W, height: 14, fill: '#dfe7ef' }, layers.ground);
      mk('rect', { class: 'sidewalk', x: 0, y: 352 + dy, width: L.W, height: 12, fill: '#dfe7ef' }, layers.ground);
      mk('rect', { class: 'road', x: 0, y: 300 + dy, width: RX1, height: 52, fill: '#4a5562' }, layers.ground);
      mk('line', { x1: 0, x2: L.RX, y1: 326 + dy, y2: 326 + dy, stroke: '#f4d35e', 'stroke-width': 3, 'stroke-dasharray': '26 18' }, layers.ground);
    }
    mk('rect', { class: 'road', x: RX0, y: 300, width: 52, height: 52 + DY, fill: '#4a5562' }, layers.ground);
    mk('line', { x1: L.RX, x2: L.RX, y1: 326, y2: 326 + DY, stroke: '#f4d35e', 'stroke-width': 3, 'stroke-dasharray': '26 18' }, layers.ground);
    for (const pad of L.pads) mk('ellipse', { class: 'road', cx: pad.x, cy: pad.y, rx: 44, ry: 29, fill: '#4a5562' }, layers.ground);          // where a bus turns round
}

export function plants(S) {
  const { L, layers } = S;
    const g = mk('g', { id: 'plants' }, layers.ground), keep = [];
    for (const st of [...L.schools, ...L.buildings]) {
      // Plants may stand behind a building (it hides them), but not over its roof, sign or flag.
      const tall = st.kind === 'school' ? (st.big ? 168 : 112) : 82;
      keep.push({ x0: st.x - 14, x1: st.x + st.w + 14 + (st.play ? st.play + 16 : 0), y0: 252 + DY - tall, y1: 252 + DY + 70 });
      keep.push({ x0: st.cx - 18, x1: st.cx + 18, y0: 252 + DY - tall - 60, y1: 252 + DY });          // the flag
      keep.push({ x0: st.zx - 22, x1: st.zx + 22, y0: 340, y1: 252 + DY + 70 });
    }
    let seed = (Math.floor(L.W) % 997) + 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const pick = (list) => list[Math.floor(rnd() * list.length)];
    const y0 = 380, y1 = 252 + DY + 24, x0 = 10, x1 = L.RX - 40;
    // Groves: a few centres, each a soft patch; a spot is planted with the chance the groves around it give, so the yard has woods and clearings.
    const groves = Array.from({ length: Math.max(3, Math.round((x1 - x0) / 170)) }, () => ({ x: x0 + rnd() * (x1 - x0), y: y0 + rnd() * (y1 - y0), r: 45 + rnd() * 70, w: 0.6 + rnd() * 0.5 }));
    const density = (x, y) => Math.min(0.95, 0.07 + groves.reduce((d, c) => d + c.w * Math.exp(-((x - c.x) ** 2 + ((y - c.y) * 1.6) ** 2) / (2 * c.r * c.r)), 0));
    const spots = [];
    for (let y = y0; y < y1; y += 17) for (let x = x0 + rnd() * 18; x < x1; x += 16 + rnd() * 18) {
      const px = x + (rnd() - 0.5) * 12, py = y + (rnd() - 0.5) * 12, d = density(px, py);
      if (rnd() > d || keep.some((r) => px > r.x0 && px < r.x1 && py > r.y0 && py < r.y1)) continue;
      if (spots.some((o) => Math.abs(o.px - px) < 13 && Math.abs(o.py - py) < 7)) continue;          // no two on one spot
      // In a wood the trees are tall and close; in the open it is bushes, a bare tree, a rock or a tuft.
      const r = rnd(), kind = d > 0.45 ? (r < 0.55 ? 'spruce' : r < 0.8 ? 'fir' : r < 0.9 ? 'bush' : 'bare') : (r < 0.25 ? 'spruce' : r < 0.4 ? 'bare' : r < 0.65 ? 'bush' : r < 0.82 ? 'tuft' : 'rock');
      spots.push({ px, py, kind, k: (0.55 + 0.35 * (py - y0) / (y1 - y0)) * (0.75 + rnd() * 0.55) });
    }
    const greens = ['#2f6b4f', '#2a5f47', '#36785a', '#24543f', '#3d7f5c', '#2c6650'];
    const jag = (cx, top, bottom, half, teeth) => {     // one tier of a conifer: a triangle with a sawn lower edge
      const pts = [`${cx},${top}`];
      for (let i = 0; i <= teeth; i++) { const t = i / teeth, x = cx + half - 2 * half * t; pts.push(`${(x).toFixed(1)},${(bottom - (i % 2 ? 4 + rnd() * 3 : 0)).toFixed(1)}`); }
      return pts.join(' ');
    };
    const snowCap = (cx, top, half, depth) => {          // snow lying on a tier: its top, with a ragged lower edge
      const pts = [`${cx},${top}`, `${(cx + half).toFixed(1)},${(top + depth).toFixed(1)}`];
      for (let i = 1; i < 5; i++) { const t = i / 5; pts.push(`${(cx + half - 2 * half * t).toFixed(1)},${(top + depth - (i % 2 ? 2 + rnd() * 3 : -1 - rnd() * 2)).toFixed(1)}`); }
      pts.push(`${(cx - half).toFixed(1)},${(top + depth).toFixed(1)}`);
      return pts.join(' ');
    };
    for (const { px, py, kind, k } of spots.sort((a, b) => a.py - b.py)) {
      const at = mk('g', { transform: `translate(${px.toFixed(1)} ${py.toFixed(1)})`, 'data-plant': kind }, g);
      const p = mk('g', { transform: `scale(${(rnd() < 0.5 ? -k : k).toFixed(2)} ${k.toFixed(2)}) rotate(${((rnd() - 0.5) * 6).toFixed(1)} 0 36)` }, at);
      const shadow = (rx) => mk('ellipse', { cx: 4, cy: 37, rx, ry: rx * 0.22, fill: '#9fb3c8', opacity: 0.45 }, p);
      if (kind === 'spruce' || kind === 'fir') {
        const fir = kind === 'fir', h = (fir ? 44 : 56) + rnd() * 28, w = (fir ? 50 : 34) + rnd() * 14, tiers = 3 + Math.floor(rnd() * (fir ? 2 : 3)), green = pick(greens);
        shadow(w * 0.55);
        mk('rect', { x: -2.5, y: 26, width: 5, height: 11, fill: pick(['#6b4a2b', '#5a3d22', '#7a5533']) }, p);
        const top = 28 - h;
        for (let i = 0; i < tiers; i++) {
          const t0 = top + (h * 0.78 * i) / tiers - (i ? 4 : 0), t1 = top + (h * 0.78 * (i + 1)) / tiers + 10, half = (w / 2) * (0.45 + 0.55 * (i + 1) / tiers);
          mk('polygon', { points: jag(0, t0, t1, half, 6 + 2 * Math.floor(rnd() * 2)), fill: green }, p);
          mk('polygon', { points: jag(0, t0 + 2, t1, half * 0.5, 4), fill: '#000', opacity: 0.12, transform: `translate(${(half * 0.45).toFixed(1)} 0)` }, p);     // the side away from the sun
          if (rnd() < 0.85) mk('polygon', { points: snowCap(0, t0, half * (0.55 + rnd() * 0.25), (t1 - t0) * (0.3 + rnd() * 0.25)), fill: '#fff' }, p);
        }
      } else if (kind === 'bare') {
        const h = 40 + rnd() * 22, trunk = pick(['#5a3d22', '#6b4a2b', '#4c3420']);
        shadow(13);
        const branch = (x, y, len, ang, width, depth) => {
          const x2 = x + Math.sin(ang) * len, y2 = y - Math.cos(ang) * len;
          mk('line', { x1: x.toFixed(1), y1: y.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: trunk, 'stroke-width': width.toFixed(1), 'stroke-linecap': 'round' }, p);
          if (depth > 2 && rnd() < 0.7) mk('line', { x1: (x - 0.5).toFixed(1), y1: (y - 0.8).toFixed(1), x2: (x2 - 0.5).toFixed(1), y2: (y2 - 0.8).toFixed(1), stroke: '#fff', 'stroke-width': (width * 0.35).toFixed(1), 'stroke-linecap': 'round' }, p);
          if (depth > 0) for (let i = 0; i < 2 + (rnd() < 0.3 ? 1 : 0); i++) branch(x2, y2, len * (0.6 + rnd() * 0.2), ang + (i ? 1 : -1) * (0.3 + rnd() * 0.5), width * 0.62, depth - 1);
        };
        branch(0, 37, h * 0.42, (rnd() - 0.5) * 0.15, 5.5, 3);
      } else if (kind === 'bush') {
        const n = 3 + Math.floor(rnd() * 3), w = 22 + rnd() * 18, green = pick(greens);
        shadow(w * 0.7);
        const blobs = Array.from({ length: n }, (_, i) => ({ x: -w / 2 + (w * (i + 0.5)) / n + (rnd() - 0.5) * 5, r: 7 + rnd() * 6 }));
        for (const b of blobs) mk('circle', { cx: b.x.toFixed(1), cy: (35 - b.r * 0.8).toFixed(1), r: b.r.toFixed(1), fill: green }, p);
        for (const b of blobs) mk('circle', { cx: (b.x + b.r * 0.35).toFixed(1), cy: (35 - b.r * 0.6).toFixed(1), r: (b.r * 0.7).toFixed(1), fill: '#000', opacity: 0.1 }, p);
        for (const b of blobs) if (rnd() < 0.8) mk('ellipse', { cx: (b.x - b.r * 0.15).toFixed(1), cy: (35 - b.r * 1.55).toFixed(1), rx: (b.r * 0.75).toFixed(1), ry: (b.r * 0.32).toFixed(1), fill: '#fff' }, p);
      } else if (kind === 'rock') {
        const w = 10 + rnd() * 10;
        shadow(w * 0.6);
        mk('path', { d: `M${-w / 2} 37 Q${-w / 2} ${30 - rnd() * 4} ${-w / 6} ${27 - rnd() * 4} Q${w / 4} ${25 - rnd() * 3} ${w / 2} 37 Z`, fill: pick(['#8b949c', '#7d868f', '#9aa2a9']) }, p);
        mk('path', { d: `M${-w / 3} ${30} Q${-w / 8} ${26} ${w / 4} ${28}`, stroke: '#fff', 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }, p);
      } else {
        for (let i = 0; i < 4 + Math.floor(rnd() * 4); i++) {
          const x = (rnd() - 0.5) * 12;
          mk('path', { d: `M${x.toFixed(1)} 37 q${((rnd() - 0.5) * 6).toFixed(1)} -${(5 + rnd() * 7).toFixed(1)} ${((rnd() - 0.5) * 8).toFixed(1)} -${(7 + rnd() * 7).toFixed(1)}`, stroke: pick(['#5f7f4a', '#6e8a52', '#4f6e3f', '#8a7a4a']), 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }, p);
        }
      }
    }
}

let lit = -1;
export function lightTheGround(f) {
  if (Math.abs(f - lit) < 0.015) return;
  lit = f;
  const set = (sel, day, night) => { for (const el of document.querySelectorAll(sel)) el.setAttribute('fill', mix(night, day, f)); };
  set('#lawn', '#f4f8fb', '#1d2a44'); set('.sidewalk', '#dfe7ef', '#2a3856'); set('.road', '#4a5562', '#262d39'); set('#trees-bg', '#f8fbfd', '#1b2740');
  const dim = (id, lowest) => { const el = document.getElementById(id); if (el) el.style.filter = `brightness(${(lowest + (1 - lowest) * f).toFixed(2)})`; };
  dim('mountains', 0.4); dim('plants', 0.42);
}
export const resetLight = () => { lit = -1; };          // the ground is coloured for the hour again

export function trees(S) {
  const { L } = S;
  const t = document.getElementById('trees');
    t.setAttribute('viewBox', `0 0 ${L.W} 84`);
    while (t.firstChild) t.removeChild(t.firstChild);
    mk('rect', { id: 'trees-bg', x: 0, y: 0, width: L.W, height: 84, fill: '#f8fbfd' }, t);
    for (let x = 60; x < L.W; x += 170) {
      const g = mk('g', { transform: `translate(${x + ((x / 170) % 2) * 40} ${46 + ((x / 170) % 3) * 8})` }, t);
      mk('rect', { x: -4, y: 20, width: 8, height: 16, fill: '#6b4a2b' }, g);
      for (const [dy, w] of [[8, 30], [-6, 24], [-18, 17]]) mk('polygon', { points: `0,${dy - 18} ${-w / 2},${dy + 8} ${w / 2},${dy + 8}`, fill: '#2f6b4f' }, g);
      mk('polygon', { points: '0,-36 -7,-24 7,-24', fill: '#fff' }, g);
    }
}
