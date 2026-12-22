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
//                (heads), with the time it departs (departs); it runs there only when the world says it can get there (gets), and calls on the way at every
//                station the world says it can get to. A train the world says has not left yet (left: false, a value the world works out from its
//                departure and its own clock) waits at its platform, with the minutes it has to go (wait); one the world says nothing of either way runs
//   Signalling   a signal box (box) beside the station it controls (runs)
//
// Each individual is drawn as ONE thing, the first of: station, train, signal box. Whatever is none of them is carried: kept in the world as it is, listed
// at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function railwayPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const T = {
    station: term('RailStation', 'station'), junction: term('RailStation', 'junction'), terminus: term('RailStation', 'terminus'),
    track: term('RailTrack', 'track'), closed: bindings?.RailTrack?.roles?.closed ?? null /* (a term the widget supports, not one it requires: a catalog may leave it out) */, reaches: term('Reach', 'reaches'),
    train: term('RailTrain', 'train'), express: term('RailTrain', 'express'), freight: term('RailTrain', 'freight'), at: term('RailTrain', 'at'),
    headsTo: term('RailTrain', 'heads'), canGetTo: term('RailTrain', 'gets'), departs: term('RailTrain', 'departs'), left: term('RailTrain', 'left'), wait: term('RailTrain', 'wait'),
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

  const trains = claim(T.train).map((id) => {
    const at = objects(T.at, id).find((x) => station.has(x)) ?? null, headsTo = objects(T.headsTo, id).find((x) => station.has(x)) ?? null;
    const gets = objects(T.canGetTo, id).filter((x) => station.has(x));
    // whether it has left is the world's yes or no (a blank says nothing), and the minutes to go the world's number
    const said = rawOf(T.left, id), left = said == null ? null : said === true || String(said).toLowerCase() === 'true', wait = rawOf(T.wait, id);
    const t = { ...face(id), kind: is(id, T.express) ? 'express' : is(id, T.freight) ? 'freight' : 'train', at, headsTo, departs: valueOf(T.departs, id), gets, left,
      waits: left === false, minutes: wait == null ? null : Number(wait),
      // the world says whether it can get where it heads; a train that is there already has nowhere to go
      canGet: !!(at && headsTo && headsTo !== at && gets.includes(headsTo)), there: !!(at && headsTo === at), route: null };
    if (t.canGet) t.route = routeOf(at, headsTo, gets);
    return t;
  });
  // The way along the track the drawing runs a train: only when the world says it can get where it heads, and only over track that holds. It calls at every
  // station the world says the train can get to (the chain's conclusions, read as they are) and ends where it heads: the shortest walk over the track that
  // does, so a branch is run up and back on the way. (Whether it can get there, and where else it can get, is the world's conclusion; the walk is the
  // picture's: the fewest pieces of track, the first station of the world's order first where two walks are as short.)
  function routeOf(from, to, visit) {
    const next = new Map(stations.map((s) => [s.id, []]));
    for (const t of tracks.values()) { if (t.closed) continue; if (t.ab) next.get(t.a).push(t.b); if (t.ba) next.get(t.b).push(t.a); }
    const ways = new Map();       // station -> the fewest pieces of track from it to each station it reaches over the track: { station: [path] }
    const waysFrom = (a) => {
      if (ways.has(a)) return ways.get(a);
      const back = new Map([[a, null]]), queue = [a];
      while (queue.length) { const x = queue.shift(); for (const y of next.get(x)) if (!back.has(y)) { back.set(y, x); queue.push(y); } }
      const out = new Map();
      for (const y of back.keys()) { const path = []; for (let x = y; x !== null; x = back.get(x)) path.unshift(x); out.set(y, path); }
      ways.set(a, out);
      return out;
    };
    if (!waysFrom(from).has(to)) return null;
    // the stations to call at between, in the world's order: those the world says it can get to that the track reaches
    const calls = stations.map((s) => s.id).filter((id) => id !== from && id !== to && visit.includes(id) && waysFrom(from).has(id));
    const cost = (a, b) => (waysFrom(a).has(b) ? waysFrom(a).get(b).length - 1 : Infinity);
    // The shortest order of the calls (every order of them, kept small by remembering the best way to each set: Held and Karp's), then the walk itself.
    const n = calls.length, full = (1 << n) - 1;
    const best = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity)), prev = Array.from({ length: 1 << n }, () => new Array(n).fill(-1));
    for (let i = 0; i < n; i++) best[1 << i][i] = cost(from, calls[i]);
    for (let mask = 1; mask <= full; mask++) for (let i = 0; i < n; i++) {
      if (!(mask & (1 << i)) || best[mask][i] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        if (mask & (1 << j)) continue;
        const m = mask | (1 << j), c = best[mask][i] + cost(calls[i], calls[j]);
        if (c < best[m][j]) { best[m][j] = c; prev[m][j] = i; }
      }
    }
    const order = [];
    if (n) {
      let last = -1, least = Infinity;
      for (let i = 0; i < n; i++) { const c = best[full][i] + cost(calls[i], to); if (c < least) { least = c; last = i; } }
      for (let mask = full, i = last; i !== -1; ) { order.unshift(calls[i]); const p = prev[mask][i]; mask &= ~(1 << i); i = p; }
    }
    const route = [from];
    for (const stop of [...order, to]) route.push(...waysFrom(route[route.length - 1]).get(stop).slice(1));
    return route;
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

// Where the river crosses the line: a gap between two columns (`gap`, the gap after that column), and the station on the line just right of it
// (`right`). Drawn the first time where no branch up into the hills crosses it, as near the middle as can be (a little to the right of the middle
// when there is no line). After that it stays by the station it was drawn beside (`keptRight`), so a station laid into the line, or a branch added,
// moves nothing across the river: the bridge is where it was. Pure, so the test can run it on made-up plans.
export function riverOf(plan, place, keptRight = null) {
  const cols = Math.max(0, ...Object.values(place).map((p) => p.col));
  if (keptRight && place[keptRight] && place[keptRight].col >= 1) return { gap: place[keptRight].col - 1, right: keptRight };
  const branchy = (g) => plan.tracks.filter((t) => { const [p, q] = [place[t.a], place[t.b]]; return Math.min(p.col, q.col) <= g && Math.max(p.col, q.col) > g && (p.row || q.row); }).length;
  const gaps = Array.from({ length: cols }, (_, g) => g).sort((a, b) => branchy(a) - branchy(b) || Math.abs(a + 0.5 - cols / 2) - Math.abs(b + 0.5 - cols / 2) || b - a);
  if (!gaps.length) return { gap: null, right: null };
  const right = plan.stations.find((s) => place[s.id]?.col === gaps[0] + 1 && place[s.id]?.row === 0)?.id ?? null;
  return { gap: gaps[0], right };
}
