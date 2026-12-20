// Daily trip: where somebody is at a moment of the day and how they got there: home, on foot, on the bus, at school (in the playground or at a window), at the park.
// Words kept here: who goes to which school or building (plan.schools[].students, teachers). Where a person is drawn is the scene's actors.
import { DY, WALK_Y, CURB_Y, LAWN_Y, WINDOW_ROW_Y } from '../scene/constants.js';
import { ARRIVE, BELL, HOME_BY } from '../scene/clock.js';
import { polyLength, along } from '../scene/geometry.js';

let S;
const ride = () => S.w.ride;
const place = () => S.w.place;

function layoutWalks() {
  const { L } = S;
  const { schools, buildings } = L;
  const workplaces = [...schools, ...buildings.filter((b) => b.teachers.length)];
    L.teachers = new Set(workplaces.flatMap((s) => s.teachers));      // teachers go to school too, always on foot (and so does whoever works at a building)
    workplaces.forEach((s) => [...s.students, ...s.teachers].forEach((m) => L.school.set(m, s)));
    // Who walks and who rides
    const longest = [];
    for (const s of workplaces) for (const m of [...s.students, ...s.teachers]) {
      // Out of the house, along the sidewalk to the zebra crossing at the side of the school, across the street, down the alley beside the
      // building to the front, and along it to where they stand.
      const a = L.home.get(m).spots[m], b = s.spots[m];
      const walk = [a, { x: a.x, y: WALK_Y }, { x: s.zx, y: WALK_Y }, { x: s.zx, y: WALK_Y + DY }, { x: b.x, y: WALK_Y + DY }, b];
      L.paths.set(m, walk);
      longest.push(polyLength(walk));
    }
    L.pace = Math.max(300, ...longest) / 0.12;       // how far somebody walks in a whole day: the longest walk takes 0.12 of it
}
// Where somebody is at the moment u of the day, and how they got there: 'home', 'walk', 'ride' (on the bus), 'school' or 'park'. A friend who
// goes to a school goes to the park when the school is out (on foot, or on the school bus when it is a big school's), plays there, and walks home from it.
const PARK_HOME_BY = HOME_BY - 0.015;
function where(id, at) {
  const { L } = S;
  const g = L.players.get(id);
  if (!g || at < BELL) return routine(id, at);
  // A child of a big school goes to the park on the school bus (owner, 2026-12-18: "The kids all go to the park after school, but they currently ALL WALK, even those that go to a big
  // school"): they walk to the bus as they always do, ride it to its stop at the park, step off and walk the few steps to where they play, and walk home from it.
  const sch = L.school.get(id), bus = sch && !L.teachers.has(id) && L.buses.get(sch.id), pd = bus?.parkStop ? bus.afternoon.dwells.get('park') : null;
  if (pd) {
    const [sa, sb] = bus.afternoon.dwells.get('school'), [pa, pb] = pd, b = sch.spots[id];
    const toBus = sa + (sb - sa) * 0.6, off = Math.min(g.tOff, (pb - pa) * 0.9), start = pa + off, back = Math.max(start, PARK_HOME_BY - g.t2);
    if (at < toBus) return { ...along([b, { x: b.x, y: WALK_Y + DY }, { x: bus.stop.x, y: CURB_Y + DY }], (at - BELL) / (toBus - BELL)), mode: 'walk', s: 1 };
    if (at < pa) return ride().rideAt(sch, id, bus.afternoon.at(at));
    if (at < start) return { ...along(g.off, (at - pa) / off), mode: 'walk', s: 1 };
    if (at < back) return { ...g.path1.at(-1), mode: g.juggle ? 'juggle' : 'park', s: 1 };
    if (at < PARK_HOME_BY) return { ...along(g.path2, (at - back) / g.t2), mode: 'walk', s: 1 };
    return { ...L.home.get(id).spots[id], mode: 'home', s: 1 };
  }
  const start = BELL + g.t1, back = Math.max(start, PARK_HOME_BY - g.t2);
  if (at < start) return { ...along(g.path1, (at - BELL) / g.t1), mode: 'walk', s: 1 };
  if (at < back) return { ...g.path1.at(-1), mode: g.juggle ? 'juggle' : 'park', s: 1 };
  if (at < PARK_HOME_BY) return { ...along(g.path2, (at - back) / g.t2), mode: 'walk', s: 1 };
  return { ...L.home.get(id).spots[id], mode: 'home', s: 1 };
}
function routine(id, at) {
  const { L } = S;
  const home = L.home.get(id), a = home.spots[id], s = L.school.get(id);
  if (!s) return { ...a, mode: 'home', s: 1 };
  const b = s.spots[id], bus = L.buses.get(s.id);
  if (!bus || L.teachers.has(id)) {
    const path = L.paths.get(id), time = polyLength(path) / L.pace;
    if (at < ARRIVE - time) return { ...a, mode: 'home', s: 1 };
    if (at < ARRIVE) return { ...along(path, (at - (ARRIVE - time)) / time), mode: 'walk', s: 1 };
    if (at < BELL) return { ...b, mode: 'school', s: 1 };
    if (at < BELL + time) return { ...along([...path].reverse(), (at - BELL) / time), mode: 'walk', s: 1 };
    return { ...a, mode: 'home', s: 1 };
  }
  const slot = s.students.indexOf(id), ride = (p) => (Math.abs(p.hx) >= Math.abs(p.hy)
    ? { x: p.x - 27 + (slot % 6) * 11, y: p.y - 7, mode: 'ride', s: 0.5, bus: s.id, slot }            // side on: along the windows
    : { x: p.x - 9 + (slot % 3) * 9, y: p.y - 11, mode: 'ride', s: 0.45, bus: s.id, slot });         // end on: in the windscreen
  const [ma, mb] = bus.morning.dwells.get(home.i), [aa, ab] = bus.afternoon.dwells.get(home.i), [sa, sb] = bus.afternoon.dwells.get('school');
  const onTime = (a0, b0, f) => a0 + (b0 - a0) * f;
  if (at < onTime(ma, mb, 0.6)) return at < ma ? { ...a, mode: 'home', s: 1 } : { ...along([a, { x: a.x, y: WALK_Y }, { x: home.cx, y: CURB_Y }], (at - ma) / ((mb - ma) * 0.6)), mode: 'walk', s: 1 };
  if (at < ARRIVE) return ride(bus.morning.at(at));
  if (at < ARRIVE + 0.014) return { ...along([{ x: bus.stop.x, y: CURB_Y + DY }, { x: b.x, y: WALK_Y + DY }, b], (at - ARRIVE) / 0.014), mode: 'walk', s: 1 };
  if (at < BELL) return { ...b, mode: 'school', s: 1 };
  if (at < onTime(sa, sb, 0.6)) return { ...along([b, { x: b.x, y: WALK_Y + DY }, { x: bus.stop.x, y: CURB_Y + DY }], (at - BELL) / ((sb - sa) * 0.6)), mode: 'walk', s: 1 };
  if (at < aa) return ride(bus.afternoon.at(at));
  if (at < onTime(aa, ab, 0.85)) return { ...along([{ x: home.cx, y: CURB_Y }, { x: a.x, y: WALK_Y }, a], (at - aa) / ((ab - aa) * 0.85)), mode: 'walk', s: 1 };
  return { ...a, mode: 'home', s: 1 };
}
// At school the children play in the playground (the day's time at school is play): on the swings, up the ladder and down the slide, on the
// seesaw, or running about in the sand, each kind for the next child in turn. The place is in the playground's own coordinates (150 wide,
// its ground at 252), scaled with the playground, so a small school's smaller playground has them smaller and closer.
// The way in from the front of a school to its playground: to the front door, up inside, along behind the wall at the height of the
// windows, down at the far side and out of the wall into the playground. They go back the same way.
function schoolPath(s, b) {
  const row = 219 + DY, x0 = s.x + s.w + 10;
  return [{ x: b.x, y: b.y }, { x: s.cx, y: LAWN_Y + DY }, { x: s.cx, y: 232 + DY }, { x: s.cx, y: row }, { x: s.x + s.w - 14, y: row }, { x: s.x + s.w - 14, y: 240 + DY }, { x: s.x + s.w + 8, y: 244 + DY }, { x: x0 + 8, y: 238 + DY }];
}
// Where a student stands at their grade's window (inside the wall, the face in the window), or null: no grade, or no window for it.
function windowSpot(s, id) {
  const { plan } = S;
  const gr = (plan.people.find((q) => q.id === id) || {}).grade;
  const wx = gr == null ? undefined : s.gradeWindows?.get(gr);
  if (wx === undefined) return null;
  const mates = s.students.filter((m) => (plan.people.find((q) => q.id === m) || {}).grade === gr), k = mates.indexOf(id);
  return { x: wx + (k - (mates.length - 1) / 2) * 7, y: WINDOW_ROW_Y + DY, s: 0.5 };
}
function playSpot(id, sec) {
  const { L } = S;
  const s = L.school.get(id);
  return place().playAt(Math.max(0, s.students.indexOf(id)), sec, s.x + s.w + 10, 252 + DY, s.play / 150);
}

export default {
  id: 'trip',
  roles: { requires: ['attends / works at (plan.schools[].students, teachers)'], supports: ['ride', 'gathering'] },
  install(scene) { S = scene; },
  layout: layoutWalks, where, routine, schoolPath, windowSpot, playSpot,
};
