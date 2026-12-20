// The Railway's plan: what of a world it draws. Pure: the world's own answer (GET /api/town) and the catalog's bindings of the Railway's widgets
// (GET /api/visualizers/Railway: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of its widgets, as the
// catalog binds it (towns/administration.town.json: `RailStation binds station=Station`, ...). It concludes nothing either: which stations are stations, which
// pieces of track hold either way, which station can reach which and which train can get where it heads are the world's answer (stated, or concluded by a
// rule that is on), read as they are.
//
//   RailStation  a station (station), drawn as what it most specifically is: a junction, a terminus (its buffers) or a plain station
//   RailTrack    a piece of track between two stations (track), drawn once whichever way it is said; a piece that holds only one way says so (a ONE WAY sign)
//   Reach        the stations a station can reach (reaches): lit when it is picked
//   RailTrain    a train (train), drawn as an express, a freight train or a plain train, at the station it is at (at), heading for the station it heads to
//                (heads), with the time it departs (departs); it runs there only when the world says it can get there (gets)
//   Signalling   a signal box (box) beside the station it controls (runs)
//
// Each individual is drawn as ONE thing, the first of: station, train, signal box. Whatever is none of them is carried: kept in the world as it is, listed
// at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function railwayPlan(view, bindings) {
  const term = (widget, role) => {
    const t = bindings?.[widget]?.roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}`);
    return t;
  };
  const T = {
    station: term('RailStation', 'station'), junction: term('RailStation', 'junction'), terminus: term('RailStation', 'terminus'),
    track: term('RailTrack', 'track'), reaches: term('Reach', 'reaches'),
    train: term('RailTrain', 'train'), express: term('RailTrain', 'express'), freight: term('RailTrain', 'freight'), at: term('RailTrain', 'at'),
    headsTo: term('RailTrain', 'heads'), canGetTo: term('RailTrain', 'gets'), departs: term('RailTrain', 'departs'),
    box: term('Signalling', 'box'), controls: term('Signalling', 'runs'),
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
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? String(v[v.length - 1].value) : null; };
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
  for (const t of tracks.values()) t.oneWay = !t.ab || !t.ba;

  // Where each station can reach: the world's own conclusion, read as it is.
  const reach = Object.fromEntries(stations.map((s) => [s.id, objects(T.reaches, s.id).filter((o) => station.has(o))]));
  const reachRules = Object.fromEntries(stations.map((s) => [s.id, [...new Set(linksOf(T.reaches).filter((l) => l.subject === s.id && station.has(l.object)).flatMap((l) => (l.stated ? ['stated'] : l.rules ?? [])))]]));

  const trains = claim(T.train).map((id) => {
    const at = objects(T.at, id).find((x) => station.has(x)) ?? null, headsTo = objects(T.headsTo, id).find((x) => station.has(x)) ?? null;
    const gets = objects(T.canGetTo, id).filter((x) => station.has(x));
    const t = { ...face(id), kind: is(id, T.express) ? 'express' : is(id, T.freight) ? 'freight' : 'train', at, headsTo, departs: valueOf(T.departs, id), gets,
      // the world says whether it can get where it heads; a train that is there already has nowhere to go
      canGet: !!(at && headsTo && headsTo !== at && gets.includes(headsTo)), there: !!(at && headsTo === at), route: null };
    if (t.canGet) t.route = routeOf(at, headsTo);
    return t;
  });
  // The way along the track the drawing runs a train: only when the world says it can get there, and only over track that holds. (Whether it can get there
  // is the world's conclusion; the route is the picture's: the fewest pieces of track, the first station of the world's order first.)
  function routeOf(from, to) {
    const next = new Map(stations.map((s) => [s.id, []]));
    for (const t of tracks.values()) { if (t.ab) next.get(t.a).push(t.b); if (t.ba) next.get(t.b).push(t.a); }
    const back = new Map([[from, null]]), queue = [from];
    while (queue.length) {
      const x = queue.shift();
      if (x === to) break;
      for (const y of next.get(x)) if (!back.has(y)) { back.set(y, x); queue.push(y); }
    }
    if (!back.has(to)) return null;
    const path = [];
    for (let x = to; x !== null; x = back.get(x)) path.unshift(x);
    return path;
  }
  const boxes = view.individuals.filter((i) => !taken.has(i.id) && is(i.id, T.box)).map((i) => ({ ...face(i.id), controls: objects(T.controls, i.id).find((x) => station.has(x)) ?? null }))
    .filter((b) => b.controls);
  for (const b of boxes) taken.add(b.id);

  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { terms: T, stations, tracks: [...tracks.values()], reach, reachRules, trains, boxes, carried, carriedKinds: [...kinds.values()], none: stations.length === 0, drawn: [...taken] };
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
  let start = Math.max(-1, ...Object.values(place).map((p) => p.col)) + 1;
  const visit = (id, col, row) => {
    put(id, col, row);
    let k = 0;
    for (const n of next.get(id)) if (!place[n]) { visit(n, place[id].col + 1, place[id].row + (k ? k : 0)); k += 1; }
  };
  // A line not yet placed begins at its first terminus (or its first station), after everything placed so far.
  for (const id of order) {
    if (place[id]) continue;
    const line = [], seen = new Set([id]), queue = [id];
    while (queue.length) { const x = queue.shift(); line.push(x); for (const y of next.get(x)) if (!seen.has(y)) { seen.add(y); queue.push(y); } }
    const ends = line.filter((x) => plan.stations.find((s) => s.id === x).kind === 'terminus' && next.get(x).length <= 1);
    const first = (ends.length ? ends : line).sort((x, y) => order.indexOf(x) - order.indexOf(y))[0];
    // a station of this line that was placed before stays where it was, and the rest of the line grows from it
    const anchor = line.find((x) => place[x]);
    if (anchor) { for (const x of line) if (place[x]) for (const n of next.get(x)) if (!place[n]) visit(n, place[x].col + 1, place[x].row); continue; }
    visit(first, start, 0);
    start = Math.max(...Object.values(place).map((p) => p.col)) + 1;
  }
  return place;
}
