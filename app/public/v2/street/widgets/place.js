// Place: a school or a building on the second row (walls, windows, door, flag, name), a school's playground and bus lot, the zebra crossing by it, and its pencil.
// Words kept here: school, building (plan.structures kinds). The windows are what people show at when they are inside.
import { mk, trim, ordinal } from '../scene/svg.js';
import { DY, DOOR_Y, WINDOW_ROW_Y } from '../scene/constants.js';

let S;
const signW = () => S.w.sign;
// The pencil of a school or any other building, as a person's has: pointed at (or pressed) it opens that individual's card right beside it, the town page's own.
function structurePencil(parent, id, label, x, y) {
  const pencil = mk('g', { class: 'pencil', transform: `translate(${x} ${y})` }, parent);
  mk('circle', { r: 10, fill: '#17635a', stroke: '#fff', 'stroke-width': 1.5 }, pencil);
  mk('path', { d: 'M-4 4 L-3 1 L2 -4 L4 -2 L-1 3 Z M1 -3 L3 -1', fill: '#fff', stroke: '#fff', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, pencil);
  mk('title', {}, pencil).textContent = `Edit ${label}`;
  let wait = null;
  const open = () => S.showCard(id, pencil);
  pencil.addEventListener('pointerenter', () => { clearTimeout(wait); wait = setTimeout(open, 220); });
  pencil.addEventListener('pointerleave', () => clearTimeout(wait));
  pencil.addEventListener('pointerdown', (e) => { e.stopPropagation(); clearTimeout(wait); open(); });
}
const STRUCTURES = {
  school(s) {
    // A small school is a small kind of building: one low floor, narrow, sandy. A big school is another kind: two floors, wider (layout),
    // brick red, a taller flagpole, the neon sign in the middle of the front. Each carries its name in white on the dark bar across its top.
    // A school nobody attends is the town's "Empty building" (Individuals.IsEmptyBuilding): shuttered, and it takes whoever is dropped on it.
    const st = signW().staging.get(s.id), growing = st?.kind === 'up' && performance.now() - st.at < signW().GROW_MS;
    const g = mk('g', { class: `school${s.big ? ' big' : ''}${s.empty ? ' empty' : ''}${growing ? ' grow' : ''}`, 'data-school': s.id }, S.layers.row2), top = s.big ? 122 : 186, roof = top - 14;
    if (growing) g.style.animationDelay = `-${Math.round(performance.now() - st.at)}ms`;
    if (s.empty) mk('title', {}, g).textContent = `${s.label}: an empty building, nobody attends yet. Drop somebody here and they will.`;
    mk('rect', { x: s.x, y: top, width: s.w, height: 252 - top, fill: s.big ? '#a8412f' : '#e3c27a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    mk('rect', { x: s.x - 6, y: roof, width: s.w + 12, height: 26, fill: '#1c2a3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    const sign = mk('text', { class: 'sign school-name', x: s.cx, y: roof + 18 }, g); sign.textContent = trim(s.label, Math.floor(s.w / 8));      // on the dark bar
    mk('rect', { x: s.cx - (s.big ? 16 : 12), y: DOOR_Y - (s.big ? 44 : 36), width: s.big ? 32 : 24, height: s.big ? 44 : 36, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    // Windows are big enough to show a face (owner, 2026-12-17). The lowest row is centred on WINDOW_ROW_Y, the line children walk along behind the wall.
    // A grade a student of this school has is written under one window of that row, and its students stand at that window all day, not in the yard.
    const WW = 30, WH = 28, lowY = WINDOW_ROW_Y - WH / 2, rows = s.big ? [top + 17, lowY] : [lowY];
    s.windowRects = [];
    const clearOf = (s.big ? 38 : signW().emptyNeonShows(s) ? 46 : 26) + 4;          // the middle of the front is kept clear for a sign
    const lower = [];
    for (const wy of rows) for (let wx = s.x + 14; wx < s.x + s.w - 32; wx += 44) if (Math.abs(wx + WW / 2 - s.cx) > clearOf) {
      mk('rect', { class: 'window', x: wx, y: wy, width: WW, height: WH }, g); s.windowRects.push({ x: wx, y: wy, width: WW, height: WH });
      if (s.empty) signW().boardUp(g, wx, wy, WW, WH);
      if (wy === lowY) lower.push(wx + WW / 2);
    }
    s.windowRects.push({ x: s.cx - (s.big ? 16 : 12), y: DOOR_Y - (s.big ? 44 : 36), width: s.big ? 32 : 24, height: s.big ? 44 : 36 });          // the front door is a place to be seen too
    const gradeOf = (m) => (S.plan.people.find((q) => q.id === m) || {}).grade ?? null;
    const grades = [...new Set(s.students.map(gradeOf).filter((v) => v !== null))].sort((a, b) => a - b);
    s.gradeWindows = new Map();
    if (lower.length) grades.forEach((gr, i) => {
      const wx = lower[Math.min(i, lower.length - 1)];
      s.gradeWindows.set(gr, wx);
      const t = mk('text', { class: 'grade-label', x: wx, y: s.big ? lowY - 3 : WINDOW_ROW_Y + WH / 2 + 10, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, fill: s.big ? '#ffffff' : '#1c2a3a' }, g); t.textContent = ordinal(gr);          // white on the big school's brick
    });
    const count = mk('text', { class: 'student-count', x: s.x - 2, y: roof - 6, 'font-size': 12, 'font-weight': 700, fill: '#1c2a3a' }, g);
    count.textContent = `Students: ${s.students.length}`;
    if (s.minSize != null) { count.classList.add('why-target'); count.dataset.whySchool = s.id; }
    mk('line', { x1: s.cx, x2: s.cx, y1: roof, y2: roof - 40, stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    mk('polygon', { points: `${s.cx},${roof - 40} ${s.cx + 30},${roof - 31} ${s.cx},${roof - 22}`, fill: s.big ? '#d83a2e' : '#4b32c3' }, g);
    playground(g, s.x + s.w + 10, s.play / 150, { equipment: !s.empty });          // an empty school's yard is bare (owner, 2026-12-13)
    structurePencil(g, s.id, s.label, s.x + s.w + 4, roof - 2);
    if (s.big) parkingLot(g, s.lotX - 48);          // in front of the school, to the left of the front door
    signW().neon(g, s, s.big ? top + 44 : top + 12);
    signW().emptyNeon(g, s, DOOR_Y - 34);
  },
  // A building is neither a small nor a big school: a stone hall with a pediment and four columns, its name on a plaque of its own over the pediment. A building with no purpose
  // (nothing says what it is for) is empty: shuttered, with a CLOSED board.
  building(b) {
    const g = mk('g', { class: `building${b.empty ? ' empty' : ''}`, 'data-building': b.id }, S.layers.row2);
    const left = b.x - 4, right = b.x + b.w + 4, top = 196, base = 252;
    mk('polygon', { class: 'pediment', points: `${left - 6},${top} ${b.cx},${top - 40} ${right + 6},${top}`, fill: '#bdb6a6', stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
    mk('circle', { cx: b.cx, cy: top - 16, r: 7, fill: '#e9e4d6', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    mk('rect', { x: left, y: top, width: right - left, height: 10, fill: '#a39b88', stroke: '#1c2a3a', 'stroke-width': 2 }, g);                 // the entablature
    mk('rect', { x: b.x, y: top + 10, width: b.w, height: base - top - 10, fill: '#ece7d9', stroke: '#1c2a3a', 'stroke-width': 2 }, g);          // the hall
    const cols = 4, gap = (b.w - 20) / (cols - 1);
    for (let k = 0; k < cols; k++) mk('rect', { class: 'column', x: b.x + 10 - 4 + k * gap, y: top + 10, width: 8, height: base - top - 10, fill: '#f8f5ec', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    mk('rect', { x: b.cx - 12, y: DOOR_Y - 34, width: 24, height: 34, rx: 2, fill: '#5b6b7d', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    b.windowRects = [{ x: b.cx - 12, y: DOOR_Y - 34, width: 24, height: 34 }];          // whoever works here is inside the wall, and shows at the windows and the open door
    for (const wx of [b.x + b.w * 0.25, b.x + b.w * 0.75]) { mk('rect', { class: 'window', x: wx - 10, y: top + 22, width: 20, height: 24 }, g); b.windowRects.push({ x: wx - 10, y: top + 22, width: 20, height: 24 }); if (b.empty) signW().boardUp(g, wx - 10, top + 22, 20, 24); }
    mk('rect', { x: left - 10, y: base, width: right - left + 20, height: 6, fill: '#a39b88', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);               // the steps
    // The name on a plaque of its own (a background and a border), standing over the pediment.
    const name = trim(b.label, 26), pw = Math.min(b.w + 40, name.length * 8 + 22), py = top - 74;
    mk('rect', { class: 'plaque', x: b.cx - pw / 2, y: py, width: pw, height: 24, rx: 6, fill: '#fffdf6', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    const sign = mk('text', { class: 'sign', x: b.cx, y: py + 16 }, g); sign.textContent = name;
    // The EMPTY sign is the town's isEmpty (the building is of the class EmptyBuilding), the same neon as a school's, over the door.
    signW().emptyNeon(g, b, top + 46);
    mk('title', {}, g).textContent = b.empty ? `${b.label}: an empty building. ${b.emptyMeaning || ''}` : `${b.label}: ${b.types?.length ? `a ${b.types.join(' and a ')}, ` : ''}a building.`;
    structurePencil(g, b.id, b.label, b.x + b.w + 2, top - 70);
  },
};
function playground(parent, x0, k = 1, { equipment = true } = {}) {
  const g = mk('g', { class: `playground${equipment ? '' : ' bare'}`, transform: `translate(${x0} 252) scale(${k}) translate(${-x0} -252)` }, parent), ink = { stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linecap': 'round' };
  mk('title', {}, g).textContent = equipment ? 'The playground' : 'The playground of an empty school: its swings, slide and seesaw are gone until somebody attends it';
  mk('rect', { x: x0, y: 236, width: 150, height: 16, fill: '#e9d9a8' }, g);                         // the sand
  for (let i = 0; i <= 10; i++) mk('line', { x1: x0 + i * 15, x2: x0 + i * 15, y1: 238, y2: 252, ...ink, 'stroke-width': 1.5 }, g);
  mk('line', { x1: x0, x2: x0 + 150, y1: 242, y2: 242, ...ink, 'stroke-width': 1.5 }, g);           // the fence
  if (!equipment) return g;
  // swings
  mk('polyline', { points: `${x0 + 8},236 ${x0 + 28},204 ${x0 + 48},236`, fill: 'none', ...ink }, g);
  mk('line', { x1: x0 + 28, x2: x0 + 28, y1: 204, y2: 204, ...ink }, g);
  mk('line', { x1: x0 + 14, x2: x0 + 42, y1: 206, y2: 206, ...ink }, g);
  for (const sx of [x0 + 20, x0 + 36]) { mk('line', { x1: sx, x2: sx, y1: 206, y2: 226, ...ink, 'stroke-width': 1 }, g); mk('rect', { x: sx - 5, y: 226, width: 10, height: 3, fill: '#d83a2e', stroke: '#1c2a3a', 'stroke-width': 1 }, g); }
  // slide
  mk('rect', { x: x0 + 70, y: 208, width: 16, height: 28, fill: '#f6c21a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
  mk('polygon', { points: `${x0 + 86},212 ${x0 + 112},236 ${x0 + 104},236 ${x0 + 86},222`, fill: '#4b9bd8', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
  mk('line', { x1: x0 + 70, x2: x0 + 86, y1: 208, y2: 208, ...ink }, g);
  // seesaw
  mk('polygon', { points: `${x0 + 122},236 ${x0 + 128},226 ${x0 + 134},236`, fill: '#6b4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
  mk('line', { x1: x0 + 114, x2: x0 + 142, y1: 230, y2: 222, ...ink, 'stroke-width': 3 }, g);
  return g;
}
function parkingLot(parent, x0) {
  const g = mk('g', { class: 'parking-lot' }, parent);
  mk('title', {}, g).textContent = 'The school bus parks here when it is not in use';
  mk('rect', { x: x0, y: 256, width: 96, height: 30, rx: 3, fill: '#5c6672', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
  for (const x of [x0 + 3, x0 + 93]) mk('line', { x1: x, x2: x, y1: 258, y2: 284, stroke: '#f4f8fb', 'stroke-width': 2 }, g);
  mk('line', { x1: x0 + 3, x2: x0 + 93, y1: 258, y2: 258, stroke: '#f4f8fb', 'stroke-width': 1.5, 'stroke-dasharray': '10 6' }, g);
  const word = mk('text', { class: 'lot-sign', x: x0 + 48, y: 283 }, g); word.textContent = 'BUS';
}
// Where the j-th child at a playground (its sand begins at x0, on the line y0, as big as k times the drawing of it) is at the moment `sec`: on a swing, on the
// slide, on the seesaw, or running about.
function playAt(j, sec, x0, y0, k) {
  const ph = j * 1.9;
  const at = (lx, ly) => ({ x: x0 + lx * k, y: y0 + (ly - 252) * k, s: 0.5 + 0.12 * k });
  const lerp = (a, b, f) => a + (b - a) * f;
  switch (j % 6) {
    case 0: case 1: { const a = Math.sin(sec * 2.3 + ph); return at((j % 6 ? 36 : 20) + a * 8, 213 + (1 - Math.cos(a)) * 6); }            // a swing
    case 2: {                                                                                                                              // ladder, slide, walk back
      const c = (((sec + ph) % 6) + 6) % 6 / 6;
      if (c < 0.3) return at(78, lerp(228, 198, c / 0.3));
      if (c < 0.5) return at(lerp(88, 112, (c - 0.3) / 0.2), lerp(200, 226, (c - 0.3) / 0.2));
      return at(lerp(112, 78, (c - 0.5) / 0.5), 228);
    }
    case 3: return at(114, 214 + Math.sin(sec * 2 + ph) * 5);                                                                              // the seesaw, one end
    case 4: return at(142, 206 - Math.sin(sec * 2 + ph - 0.2) * 5);                                                                        // and the other
    default: return at(75 + Math.sin(sec * 0.9 + ph) * 58, 234 + Math.sin(sec * 1.7 + ph) * 4);                                           // running about
  }
}

export default {
  id: 'place',
  roles: { requires: ['an individual that is a School, or a Building'], supports: ['sign', 'trip', 'gathering'] },
  install(scene) { S = scene; },
  drawGround() {
    const { L, layers } = S;
    for (const st of [...L.schools, ...L.buildings]) {
      const z = mk('g', { class: 'zebra' }, layers.ground);
      for (let yy = 304; yy < 350; yy += 9) mk('rect', { x: st.zx - 15, y: yy, width: 30, height: 5, fill: '#fff', opacity: 0.92 }, z);
    }
  },
  draw() {
    const { L, defs } = S;
    for (const st of [...L.schools, ...L.buildings]) STRUCTURES[st.kind](st);
    // Inside a school somebody is behind its wall: they show only where there is a window (or the open front door), in the street's own coordinates.
    for (const old of [...defs.querySelectorAll('clipPath[id^="in-"], clipPath[id^="bus-clip-"]')]) old.remove();
    [...L.schools, ...L.buildings].forEach((st, i) => {
      st.clipId = `in-${i}`;
      const c = mk('clipPath', { id: st.clipId }, defs);
      for (const r of st.windowRects || []) mk('rect', { ...r, y: r.y + DY }, c);
    });
  },
  playground, playAt, STRUCTURES,
};
