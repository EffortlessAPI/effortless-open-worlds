// The Railway's plan: what of a world it draws. Pure: the world's own answer (GET /api/world) and the catalog's bindings of the Railway's widgets
// (GET /api/visualizers/Railway: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of its widgets, as the
// catalog binds it (worlds/administration.world.json: `RailStation binds station=Station`, ...). It concludes nothing either: which stations are stations, which
// pieces of track hold either way, which station can reach which and which train can get where it heads are the world's answer (stated, or concluded by a
// rule that is on), read as they are.
//
//   RailStation  a station (station), drawn as what it most specifically is: a junction, a terminus (its buffers) or a plain station
//   RailTrack    a piece of track between two stations (track), drawn once whichever way it is said; a piece that holds only one way says so (a ONE WAY sign).
//                A piece the world says is out of service (closed; owner, 2026-12-22: "mark the track in between as being OUT OF SERVICE rather than deleting
//                it entirely") is drawn where it lies, barred: no train runs on it, and no reach is lit over it (it is no track to the world's rules either)
//   Reach        the stations a station can reach (reaches): lit when it is picked
//   RailTrain    a train (train), drawn as an express, a freight train or a plain train, at the station it is at (at), heading for the station it heads to
//                (heads), with the time it departs (departs); it runs there only when the world says it can get there (gets), by the shortest way over
//                the track, and back. A train the world says has not left yet (left: false, a value the world works out from its
//                departure and its own clock) waits at its platform, with the seconds it has left (wait); one the world says nothing of either way runs
//   Signalling   a signal box (box) beside the station it controls (runs)
//   RailEngine   the engine at the front of a train (pulledBy) and the one at its back (pushedBy), each in its own paint (paint) and as big as it is heavy
//                (weighs); a train the world names no engine of is drawn with the engine of its kind, as before
//   RailBridge   a bridge (bridge) where the track it carries crosses the river (carries: a station at each end of that track), the crack in it as long as it
//                is (crack) and the sign that says what it takes (takes); a train that goes over a bridge (over) goes that way round
//   RailSignal   the signal beside a train: at stop for a train that must not go (barred) or that somebody holds (onHold, hold), at go for one that may (clear)
//   OnBoard      who drives a train (drivenBy) and how many children are on it (children)
//
// Each individual is drawn as ONE thing, the first of: station, train, signal box, engine, bridge. Whatever is none of them is carried: kept in the world as it is, listed
// at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function railwayPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const may = (widget, role) => bindings?.[widget]?.roles?.[role] ?? null;      // (a term the widget supports, not one it requires: a catalog may leave it out)
  const T = {
    station: term('RailStation', 'station'), junction: term('RailStation', 'junction'), terminus: term('RailStation', 'terminus'),
    track: term('RailTrack', 'track'), closed: bindings?.RailTrack?.roles?.closed ?? null /* (a term the widget supports, not one it requires: a catalog may leave it out) */, reaches: term('Reach', 'reaches'),
    train: term('RailTrain', 'train'), express: term('RailTrain', 'express'), freight: term('RailTrain', 'freight'), at: term('RailTrain', 'at'),
    headsTo: term('RailTrain', 'heads'), canGetTo: term('RailTrain', 'gets'), departs: term('RailTrain', 'departs'), left: term('RailTrain', 'left'), wait: term('RailTrain', 'wait'),
    box: term('Signalling', 'box'), controls: term('Signalling', 'runs'),
    engine: term('RailEngine', 'engine'), pulledBy: term('RailEngine', 'pulledBy'), pushedBy: may('RailEngine', 'pushedBy'), weighs: may('RailEngine', 'weighs'), paint: may('RailEngine', 'paint'),
    bridge: term('RailBridge', 'bridge'), carries: term('RailBridge', 'carries'), over: may('RailBridge', 'over'), crack: may('RailBridge', 'crack'), takes: may('RailBridge', 'takes'),
    barred: term('RailSignal', 'barred'), clear: may('RailSignal', 'clear'), onHold: may('RailSignal', 'onHold'), hold: may('RailSignal', 'hold'),
    drivenBy: term('OnBoard', 'drivenBy'), children: may('OnBoard', 'children'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classes = new Map();
  for (const m of view.isA) { if (!classes.has(m.individual)) classes.set(m.individual, []); classes.get(m.individual).push(m); }
  const is = (id, c) => (classes.get(id) ?? []).some((m) => m.class === c);
  const taken = new Set();
  const claim = (c) => view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; });
  const linksOf = (property) => view.links.filter((l) => l.property === property && l.subject !== l.object);
  const objects = (property, subject) => linksOf(property).filter((l) => l.subject === subject).map((l) => l.object);
  const rawOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id && x.value != null && x.value !== ''); return v.length ? v[v.length - 1].value : null; };
  const valueOf = (property, id) => { const v = rawOf(property, id); return v == null ? null : String(v); };
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });

  // The stations, each as what it most specifically is, and whether the world STATES it is a station of some kind or only concludes it.
  const stations = claim(T.station).map((id) => ({ ...face(id), kind: is(id, T.junction) ? 'junction' : is(id, T.terminus) ? 'terminus' : 'station',
    stated: (classes.get(id) ?? []).some((m) => m.stated && [T.station, T.junction, T.terminus].includes(m.class)),
    why: [...new Set((classes.get(id) ?? []).filter((m) => m.class === T.station).flatMap((m) => m.rules ?? []))] }));
  const station = new Map(stations.map((s) => [s.id, s]));

  // A piece of track between two stations, once whichever way it is said: each way that holds, stated or concluded and by which rules.
  const tracks = new Map();
  for (const l of linksOf(T.track)) {
    if (!station.has(l.subject) || !station.has(l.object)) continue;
    const [a, b] = [l.subject, l.object].sort((x, y) => stations.findIndex((s) => s.id === x) - stations.findIndex((s) => s.id === y));
    const key = `${a}|${b}`;
    if (!tracks.has(key)) tracks.set(key, { key, a, b, ab: null, ba: null });
    tracks.get(key)[l.subject === a ? 'ab' : 'ba'] = { stated: !!l.stated, rules: l.rules ?? [] };
  }
  for (const t of tracks.values()) { t.oneWay = !t.ab || !t.ba; t.closed = false; }
  // A piece out of service, where no track in service lies between the same two stations: drawn there, barred, never run on.
  for (const l of T.closed ? linksOf(T.closed) : []) {
    if (!station.has(l.subject) || !station.has(l.object)) continue;
    const [a, b] = [l.subject, l.object].sort((x, y) => stations.findIndex((s) => s.id === x) - stations.findIndex((s) => s.id === y));
    const key = `${a}|${b}`;
    if (tracks.has(key) && !tracks.get(key).closed) continue;
    if (!tracks.has(key)) tracks.set(key, { key, a, b, ab: null, ba: null, oneWay: false, closed: true });
    tracks.get(key)[l.subject === a ? 'ab' : 'ba'] = { stated: !!l.stated, rules: l.rules ?? [] };
  }

  // Where each station can reach: the world's own conclusion, read as it is.
  const reach = Object.fromEntries(stations.map((s) => [s.id, objects(T.reaches, s.id).filter((o) => station.has(o))]));
  const reachRules = Object.fromEntries(stations.map((s) => [s.id, [...new Set(linksOf(T.reaches).filter((l) => l.subject === s.id && station.has(l.object)).flatMap((l) => (l.stated ? ['stated'] : l.rules ?? [])))]]));

  const numberOf = (property, id) => { const v = property ? rawOf(property, id) : null; return v == null || !Number.isFinite(Number(v)) ? null : Number(v); };
  const yes = (v) => v === true || String(v).toLowerCase() === 'true';
  // The engines, as the world says each looks; and the bridges that carry a piece of track of this map.
  const engineOf = (id) => ({ ...face(id), tons: numberOf(T.weighs, id), paint: T.paint ? valueOf(T.paint, id) : null });
  const isEngine = (id) => !!T.engine && is(id, T.engine);
  const bridges = (T.bridge ? view.individuals.filter((i) => !taken.has(i.id) && is(i.id, T.bridge)) : []).map((i) => {
    const ends = [...new Set(objects(T.carries, i.id).filter((x) => station.has(x)))];
    const track = [...tracks.values()].find((t) => ends.includes(t.a) && ends.includes(t.b)) ?? null;
    return { ...face(i.id), track: track?.key ?? null, crack: numberOf(T.crack, i.id), takes: numberOf(T.takes, i.id) };
  }).filter((b) => b.track);
  const bridge = new Map(bridges.map((b) => [b.id, b]));

  const trains = claim(T.train).map((id) => {
    const at = objects(T.at, id).find((x) => station.has(x)) ?? null, headsTo = objects(T.headsTo, id).find((x) => station.has(x)) ?? null;
    const gets = objects(T.canGetTo, id).filter((x) => station.has(x));
    // whether it has left is the world's yes or no (a blank says nothing), and the seconds left the world's number
    const said = rawOf(T.left, id), left = said == null ? null : said === true || String(said).toLowerCase() === 'true', wait = rawOf(T.wait, id);
    const t = { ...face(id), kind: is(id, T.express) ? 'express' : is(id, T.freight) ? 'freight' : 'train', at, headsTo, departs: valueOf(T.departs, id), gets, left,
      waits: left === false, secondsLeft: wait == null ? null : Number(wait),
      // the world says whether it can get where it heads; a train that is there already has nowhere to go
      canGet: !!(at && headsTo && headsTo !== at && gets.includes(headsTo)), there: !!(at && headsTo === at), route: null };
    const engines = (property) => (property ? objects(property, id).filter(isEngine).map(engineOf) : []);
    t.front = engines(T.pulledBy)[0] ?? null; t.back = engines(T.pushedBy)[0] ?? null;
    t.over = (T.over ? objects(T.over, id) : []).filter((x) => bridge.has(x));
    // (whether it must not go, may go or is being held is the world's to say, each a class it is or is not in)
    t.barred = !!T.barred && is(id, T.barred); t.clear = !!T.clear && is(id, T.clear);
    t.held = (!!T.onHold && is(id, T.onHold)) || (!!T.hold && yes(rawOf(T.hold, id)));
    t.signalled = t.barred || t.held || t.clear;
    t.driver = T.drivenBy ? objects(T.drivenBy, id)[0] ?? null : null; t.children = numberOf(T.children, id);
    if (t.canGet) t.route = routeOver(at, headsTo, t.over.map((b) => bridge.get(b).track)) ?? routeOf(at, headsTo);
    return t;
  });
  // The way along the track the drawing runs a train: only when the world says it can get where it heads, and only over track in service. It is the
  // shortest walk over the track to where it heads (the fewest pieces of track, the first station of the world's order first where two walks are as short),
  // calling at the stations on the way and nowhere else (owner, 2026-12-22: Old Bess "not go to Millbrook, and instead just go up and down the mountain").
  // Whether it can get there is the world's conclusion; the walk is the picture's.
  // A train the world says goes over a bridge goes round by it: to one end of the track the bridge carries, over it, and on.
  function routeOver(from, to, keys) {
    const t = keys.map((k) => tracks.get(k)).find((x) => x && !x.closed);
    if (!t) return null;
    const ways = [[t.a, t.b, t.ab], [t.b, t.a, t.ba]].filter(([, , runs]) => runs).map(([x, y]) => {
      const there = from === x ? [x] : routeOf(from, x), on = y === to ? [y] : routeOf(y, to);
      return there && on && !there.includes(y) && !on.includes(x) ? [...there, ...on] : null;
    }).filter(Boolean);
    return ways.sort((a, b) => a.length - b.length)[0] ?? null;
  }
  function routeOf(from, to) {
    const next = new Map(stations.map((s) => [s.id, []]));
    for (const t of tracks.values()) { if (t.closed) continue; if (t.ab) next.get(t.a).push(t.b); if (t.ba) next.get(t.b).push(t.a); }
    for (const list of next.values()) list.sort((x, y) => stations.findIndex((s) => s.id === x) - stations.findIndex((s) => s.id === y));
    const back = new Map([[from, null]]), queue = [from];
    while (queue.length) { const x = queue.shift(); for (const y of next.get(x)) if (!back.has(y)) { back.set(y, x); queue.push(y); } }
    if (!back.has(to)) return null;
    const route = [];
    for (let x = to; x !== null; x = back.get(x)) route.unshift(x);
    return route;
  }
  const boxes = view.individuals.filter((i) => !taken.has(i.id) && is(i.id, T.box)).map((i) => ({ ...face(i.id), controls: objects(T.controls, i.id).find((x) => station.has(x)) ?? null }))
    .filter((b) => b.controls);
  for (const b of boxes) taken.add(b.id);
  for (const b of bridges) taken.add(b.id);
  for (const t of trains) for (const e of [t.front, t.back]) if (e) taken.add(e.id);

  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { terms: T, stations, tracks: [...tracks.values()], reach, reachRules, trains, boxes, bridges, carried, carriedKinds: [...kinds.values()], none: stations.length === 0, drawn: [...taken] };
}

// Where each station stands on the map: along the line from its first terminus, a column a piece of track, a branch a row higher up into the hills.
// `kept` are the places stations had before ({ id: { col, row } }): a station keeps its place when the track changes, so taking a piece up splits the line
// where it is and moves nothing. Pure, so the test can run it on made-up plans.
export function mapOf(plan, kept = {}) {
  const order = plan.stations.map((s) => s.id);
  const next = new Map(order.map((id) => [id, []]));
  for (const t of plan.tracks) { next.get(t.a).push(t.b); next.get(t.b).push(t.a); }
  for (const list of next.values()) list.sort((x, y) => order.indexOf(x) - order.indexOf(y));
  const place = {}, used = new Set();
  const free = (col, row) => !used.has(`${col}|${row}`);
  const put = (id, col, row) => { while (!free(col, row)) row += 1; place[id] = { col, row }; used.add(`${col}|${row}`); };
  for (const id of order) if (kept[id]) put(id, kept[id].col, kept[id].row);
  // A station laid into the line goes into the line: between two placed stations side by side that have no track between them any more (it is joined
  // to both), or next to the one it is joined to where the station that stood there has no track to it any more. Everything from there on moves one
  // column along, so the line still reads in order and nothing stands on top of anything.
  const joined = (a, b) => plan.tracks.some((t) => (t.a === a && t.b === b) || (t.a === b && t.b === a));
  const at = (col, row) => Object.keys(place).find((k) => place[k].col === col && place[k].row === row);
  const into = (id, col, row) => {
    for (const p of Object.values(place)) if (p.col >= col) p.col += 1;
    used.clear();
    for (const p of Object.values(place)) used.add(`${p.col}|${p.row}`);
    put(id, col, row);
  };
  for (const id of order) {
    if (place[id]) continue;
    const near = next.get(id).filter((n) => place[n]);
    for (const a of near) for (const b of near) {
      if (place[id] || place[a].row !== place[b].row || place[b].col !== place[a].col + 1 || joined(a, b)) continue;
      into(id, place[b].col, place[a].row);
    }
    if (place[id] || near.length !== 1) continue;
    const a = near[0], b = at(place[a].col + 1, place[a].row);
    if (b && !joined(a, b)) into(id, place[b].col, place[a].row);
  }
  let start = Math.max(-1, ...Object.values(place).map((p) => p.col)) + 1;
  const visit = (id, col, row) => {
    put(id, col, row);
    // A way round: a station next to this one and to the one the line goes on to stands up in the hills over the gap between the two, and the rest of
    // the branches here lean back the other way, so neither runs through the station down the line.
    const fresh = next.get(id).filter((n) => !place[n]), round = fresh.length > 1 ? fresh.slice(1).find((n) => next.get(fresh[0]).includes(n) && free(col, row + 1)) : null;
    if (round) {
      put(round, col, row + 1);
      for (const n of fresh.slice(1)) if (n !== round && !place[n] && col > 0 && free(col - 1, row + 1)) visit(n, col - 1, row + 1);
      visit(fresh[0], col + 1, row);
      for (const n of next.get(round)) if (!place[n]) grow(round, n);
    }
    let k = 0;
    for (const n of next.get(id)) if (!place[n]) { visit(n, place[id].col + 1, place[id].row + (k ? k : 0)); k += 1; }
  };
  // A station grown out of a placed one goes on along the line, a column further; where the line goes on there already, it rises a row into the hills
  // over the gap between the two (drawn half a column along), so track from it down to the next station closes a triangle and crosses nothing (owner,
  // 2026-12-22: "1, 2, up and over, and then down and over further. The right side will make a triangle").
  const grow = (x, n) => { const p = place[x]; if (!free(p.col + 1, p.row) && free(p.col, p.row + 1)) visit(n, p.col, p.row + 1); else visit(n, p.col + 1, p.row); };
  // A line not yet placed begins at its first terminus (or its first station), after everything placed so far.
  for (const id of order) {
    if (place[id]) continue;
    const line = [], seen = new Set([id]), queue = [id];
    while (queue.length) { const x = queue.shift(); line.push(x); for (const y of next.get(x)) if (!seen.has(y)) { seen.add(y); queue.push(y); } }
    const ends = line.filter((x) => plan.stations.find((s) => s.id === x).kind === 'terminus' && next.get(x).length <= 1);
    const first = (ends.length ? ends : line).sort((x, y) => order.indexOf(x) - order.indexOf(y))[0];
    // a station of this line that was placed before stays where it was, and the rest of the line grows from it
    const anchor = line.find((x) => place[x]);
    if (anchor) { for (const x of line) if (place[x]) for (const n of next.get(x)) if (!place[n]) grow(x, n); continue; }
    visit(first, start, 0);
    start = Math.max(...Object.values(place).map((p) => p.col)) + 1;
  }
  return place;
}

// Where the river crosses the line: a gap between two columns (`gap`, the gap after that column), and the station on the line just right of it
// (`right`). Drawn the first time where no branch up into the hills crosses it, as near the middle as can be (a little to the right of the middle
// when there is no line). After that it stays by the station it was drawn beside (`keptRight`), so a station laid into the line, or a branch added,
// moves nothing across the river: the bridge is where it was. Pure, so the test can run it on made-up plans.
export function riverOf(plan, place, keptRight = null) {
  const cols = Math.max(0, ...Object.values(place).map((p) => p.col));
  if (keptRight && place[keptRight] && place[keptRight].col >= 1) return { gap: place[keptRight].col - 1, right: keptRight };
  // (a bridge of the world's own stands on the line: the river runs under it)
  const own = (plan.bridges ?? []).map((b) => plan.tracks.find((t) => t.key === b.track)).filter((t) => t && !place[t.a]?.row && !place[t.b]?.row && Math.abs(place[t.a].col - place[t.b].col) === 1)
    .map((t) => (place[t.a].col > place[t.b].col ? t.a : t.b))[0];
  if (own) return { gap: place[own].col - 1, right: own };
  // (a branch crosses a gap where it is drawn: a station up in the hills stands half a column along, so one over the gap itself is in the river's way too)
  const drawn = (p) => p.col + (p.row ? 0.5 : 0);
  const branchy = (g) => plan.tracks.filter((t) => { const [p, q] = [place[t.a], place[t.b]]; return Math.min(drawn(p), drawn(q)) <= g + 0.5 && Math.max(drawn(p), drawn(q)) >= g + 0.5 && (p.row || q.row); }).length;
  const gaps = Array.from({ length: cols }, (_, g) => g).sort((a, b) => branchy(a) - branchy(b) || Math.abs(a + 0.5 - cols / 2) - Math.abs(b + 0.5 - cols / 2) || b - a);
  if (!gaps.length) return { gap: null, right: null };
  const right = plan.stations.find((s) => place[s.id]?.col === gaps[0] + 1 && place[s.id]?.row === 0)?.id ?? null;
  return { gap: gaps[0], right };
}
