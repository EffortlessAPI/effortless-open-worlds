// The Fair's plan: what of a world it draws, and where each thing is. Pure: the world's own answer (GET /api/world) and the catalog's bindings of the
// Fair's widgets (GET /api/visualizers/Fair: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of its
// widgets, as the catalog binds it (worlds/administration.world.json: `Midway binds ride=Ride`, ...). It concludes nothing either: who is of which class
// and which links hold, and every value of a turn, are the world's answer, read as they are.
//
//   Midway      a ride (ride), drawn as what it most specifically is (a wheel, a coaster, a carousel, or a plain ride tent), with its height board at the
//               front of its line at the limits in force now (minHeight, maxHeight: the ride's own values, worked out from its boards), its timings
//               (qualifySeconds, rideSeconds, exitSeconds), and a BUSY sign while it is of the busy class (busy); the fairground (park) is the fair itself,
//               drawn as its gate. A ride's height boards (board, hasBoard) are its history of limits, each with its own (boardMin, boardMax) and when it
//               is in force (boardFrom, boardUntil): drawn as the ride's post (the one in force now is what the post shows), listed on the dashboard
//   Turns       a go on a ride (turn): whose it is (of), on which ride (on), and the stage the world says it is in, a class each (queuing, qualifying,
//               riding, exiting, done, turnedAway), with the seconds left in that stage (left) and how long the stage lasts (length). A person stands
//               where their turn is: in the ride's line in the order of the turns ahead (ahead), at its height board being measured, in a seat, on the
//               way out, or beside the ride under the sign of why it turned them away (tooShort, tooTall, with the limit of its check: checkedMin,
//               checkedMax), or that it did and the world does not say why (neither class is in it), or of a turn with no time (noTime). A turn
//               that is over leaves its rider on the green. Of a person's turns the one drawn is the one they joined last (joined)
//   Concession  a vendor (vendor), drawn as a hot dog stand, a cotton candy cart or a plain booth; whoever bought from one (boughtFrom) holds what it sells
//   RideQueue   whoever is queuing for a vendor (queuesFor) stands in its line
//   Onlookers   whoever is watching a ride (watches) stands at its fence and waves
//   Fairgoer    a person (person) of their height (height); those who are with each other (isWith) walk the green together; a thrill seeker (thrill)
//               wears a badge; the rides they have ridden (hasRidden) are listed
//
// Each individual is drawn as ONE thing, the first of: ride, vendor, person; a turn is drawn as where its rider stands, and the fairground as the gate.
// Whatever is none of them is carried: kept in the world as it is, listed at the side, never drawn as something it is not.
export const SEATS = { wheel: 8, coaster: 4, carousel: 6, ride: 4 };
// The stages a turn can be in, as the plan names them (each a role of the Turns widget, bound to the class of turns in that stage).
export const STAGES = ['queuing', 'qualifying', 'riding', 'exiting', 'done', 'turnedAway'];

export function fairPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const T = {
    ride: term('Midway', 'ride'), wheel: term('Midway', 'wheel'), coaster: term('Midway', 'coaster'), carousel: term('Midway', 'carousel'),
    riders: term('Midway', 'riders'), minHeight: term('Midway', 'minHeight'), busy: term('Midway', 'busy'), park: term('Midway', 'park'),
    maxHeight: term('Midway', 'maxHeight'), board: term('Midway', 'board'), hasBoard: term('Midway', 'hasBoard'), boardMin: term('Midway', 'boardMin'),
    boardMax: term('Midway', 'boardMax'), boardFrom: term('Midway', 'boardFrom'), boardUntil: term('Midway', 'boardUntil'), rideSeconds: term('Midway', 'rideSeconds'), qualifySeconds: term('Midway', 'qualifySeconds'), exitSeconds: term('Midway', 'exitSeconds'),
    turn: term('Turns', 'turn'), of: term('Turns', 'of'), on: term('Turns', 'on'), behind: term('Turns', 'behind'), joined: term('Turns', 'joined'), ahead: term('Turns', 'ahead'),
    stage: term('Turns', 'stage'), left: term('Turns', 'left'), length: term('Turns', 'length'), front: term('Turns', 'front'), checked: term('Turns', 'checked'),
    ends: term('Turns', 'ends'), out: term('Turns', 'out'), queuing: term('Turns', 'queuing'), qualifying: term('Turns', 'qualifying'), riding: term('Turns', 'riding'),
    exiting: term('Turns', 'exiting'), done: term('Turns', 'done'), turnedAway: term('Turns', 'turnedAway'), tooShort: term('Turns', 'tooShort'), tooTall: term('Turns', 'tooTall'),
    noTime: term('Turns', 'noTime'), checkedMin: term('Turns', 'checkedMin'), checkedMax: term('Turns', 'checkedMax'),
    vendor: term('Concession', 'vendor'), hotdog: term('Concession', 'hotdog'), candy: term('Concession', 'candy'), boughtFrom: term('Concession', 'boughtFrom'),
    queuesFor: term('RideQueue', 'queuesFor'), watches: term('Onlookers', 'watches'),
    person: term('Fairgoer', 'person'), isWith: term('Fairgoer', 'isWith'), height: term('Fairgoer', 'height'), rides: term('Fairgoer', 'rides'), thrill: term('Fairgoer', 'thrill'),
    hasRidden: term('Fairgoer', 'hasRidden'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classes = new Map();
  for (const m of view.isA) { if (!classes.has(m.individual)) classes.set(m.individual, new Set()); classes.get(m.individual).add(m.class); }
  const is = (id, c) => c != null && classes.get(id)?.has(c) === true;
  const taken = new Set();
  const claim = (c) => (c == null ? [] : view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; }));
  const objects = (property, subject) => view.links.filter((l) => l.property === property && l.subject === subject).map((l) => l.object);
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? v[v.length - 1].value : null; };
  const number = (v) => (v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));
  const instantOf = (v) => { const ms = Date.parse(String(v ?? '').replace(' ', 'T')); return Number.isFinite(ms) ? ms : -Infinity; };     // (for the order of a list)
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });

  const park = claim(T.park)[0] ?? null;
  // A ride's height boards are drawn as its post (they are the ride's, as its turns are): each with its limits and the moments the world was told.
  const boardIds = claim(T.board);
  const boardOf = (id) => ({ id, label: who.get(id).label ?? id, min: number(valueOf(T.boardMin, id)), max: number(valueOf(T.boardMax, id)),
    from: valueOf(T.boardFrom, id), until: valueOf(T.boardUntil, id) });
  const rides = claim(T.ride).map((id) => ({ ...face(id), kind: is(id, T.wheel) ? 'wheel' : is(id, T.coaster) ? 'coaster' : is(id, T.carousel) ? 'carousel' : 'ride',
    minHeight: number(valueOf(T.minHeight, id)), maxHeight: number(valueOf(T.maxHeight, id)), rideSeconds: number(valueOf(T.rideSeconds, id)),
    qualifySeconds: number(valueOf(T.qualifySeconds, id)), exitSeconds: number(valueOf(T.exitSeconds, id)),
    busy: is(id, T.busy), boards: objects(T.hasBoard, id).filter((b) => boardIds.includes(b)).map(boardOf).sort((a, b) => instantOf(a.from) - instantOf(b.from) || a.id.localeCompare(b.id)),
    riders: [], queue: [], check: [], exiting: [], watchers: [], tooShort: [], tooTall: [], noTime: [], unsaid: [] }));
  const vendors = claim(T.vendor).map((id) => ({ ...face(id), kind: is(id, T.hotdog) ? 'hotdog' : is(id, T.candy) ? 'candy' : 'vendor', queue: [], customers: [] }));
  const ride = new Map(rides.map((r) => [r.id, r])), vendor = new Map(vendors.map((v) => [v.id, v]));
  // The turns: each with its stage (the class the world says it is of), its values as the world gives them, and whose and on which ride.
  const turns = claim(T.turn).map((id) => {
    const stage = STAGES.find((s) => is(id, T[s])) ?? null;
    return { id, label: who.get(id).label ?? id, of: objects(T.of, id)[0] ?? null, on: objects(T.on, id).find((r) => ride.has(r)) ?? null, stage,
      noTime: is(id, T.noTime), tooShort: is(id, T.tooShort), tooTall: is(id, T.tooTall), joined: valueOf(T.joined, id), ahead: number(valueOf(T.ahead, id)),
      left: number(valueOf(T.left, id)), length: number(valueOf(T.length, id)), behind: objects(T.behind, id),
      min: number(valueOf(T.checkedMin, id)), max: number(valueOf(T.checkedMax, id)), front: valueOf(T.front, id), checked: valueOf(T.checked, id), ends: valueOf(T.ends, id), out: valueOf(T.out, id) };
  });
  const personIds = claim(T.person);
  const people = personIds.map((id) => ({ ...face(id), height: number(valueOf(T.height, id)), thrill: is(id, T.thrill), where: 'green', at: null, seat: null,
    holds: objects(T.boughtFrom, id).filter((v) => vendor.has(v)).map((v) => vendor.get(v).kind), group: null,
    ridden: objects(T.hasRidden, id).filter((r) => ride.has(r)), turn: null, turns: [] }));
  const person = new Map(people.map((p) => [p.id, p]));
  for (const t of turns) if (person.has(t.of)) person.get(t.of).turns.push(t);
  // (a person's turns in the order they joined: the time is the world's, compared as an instant; the one drawn is the last)
  const when = (t) => { const ms = Date.parse(String(t.joined ?? '').replace(' ', 'T')); return Number.isFinite(ms) ? ms : -1; };
  // (the last that has JOINED by the world's clock: a turn that joins later than now is nobody's turn yet. A world saved and opened again starts its clock at
  // the world's own time, so a turn made before the save can stand minutes ahead of one made after it, and drawn in its place it took the rider off a ride the
  // world says they are on: owner, 2026-12-31, "Why is ben not on the ride either?". With no clock to read, or no turn begun, it is the last, as before.)
  const nowMs = Date.parse(String(view.clock?.now ?? '').replace(' ', 'T'));
  const begun = (t) => !Number.isFinite(nowMs) || when(t) <= nowMs;
  for (const p of people) { p.turns.sort((a, b) => when(a) - when(b) || a.id.localeCompare(b.id)); p.turn = p.turns.filter(begun).pop() ?? p.turns[p.turns.length - 1] ?? null; }
  for (const v of vendors) v.customers = people.filter((p) => objects(T.boughtFrom, p.id).includes(v.id)).map((p) => p.id);

  // Where the turn puts its rider. (The plan orders, for drawing; the stage and every number are the world's.)
  const placed = { queuing: 'queue', qualifying: 'check', riding: 'riding', exiting: 'exiting' };
  for (const p of people) {
    const t = p.turn, r = t && ride.get(t.on);
    if (!r) continue;
    if (t.noTime) { p.where = 'no-time'; p.at = r.id; r.noTime.push(p.id); continue; }
    if (t.stage === 'turnedAway') {
      // (why is the world's word, never a guess: a world that holds neither class says only that they were turned away, and until 2027-01-01 this said too short)
      const why = t.tooShort ? 'tooShort' : t.tooTall ? 'tooTall' : 'unsaid';
      p.where = { tooShort: 'too-short', tooTall: 'too-tall', unsaid: 'turned-away' }[why]; p.at = r.id; r[why].push(p.id); continue;
    }
    const where = placed[t.stage];
    if (!where) continue;                                                     // (done: back on the green)
    p.where = where; p.at = r.id;
    ({ queue: r.queue, check: r.check, riding: r.riders, exiting: r.exiting })[where].push(p.id);
  }
  for (const r of rides) {
    const turnOf = (id) => person.get(id).turn;
    r.queue.sort((a, b) => (turnOf(a).ahead ?? 0) - (turnOf(b).ahead ?? 0));                  // the first in line nearest the board
    // a seat each, in the order they boarded; one on the way out keeps theirs until they are through the exit (the ride brings it home before they
    // step off, and nobody who boards after takes it from under them)
    const boarded = (a, b) => String(turnOf(a).checked).localeCompare(String(turnOf(b).checked)) || a.localeCompare(b);
    [...r.riders, ...r.exiting].sort(boarded).slice(0, SEATS[r.kind]).forEach((id, k) => { person.get(id).seat = k; });
    r.riders = r.riders.filter((id) => person.get(id).seat !== null).sort(boarded);
  }
  // In a vendor's line; then at the fence of a ride one watches.
  for (const q of people) {
    if (q.where !== 'green') continue;
    const line = objects(T.queuesFor, q.id).find((x) => vendor.has(x));
    if (line) { q.where = 'queue'; q.at = line; vendor.get(line).queue.push(q.id); continue; }
    const watched = objects(T.watches, q.id).find((x) => ride.has(x));
    if (watched) { q.where = 'watching'; q.at = watched; ride.get(watched).watchers.push(q.id); }
  }
  // On the green: those who are with each other walk together (a group is everybody reached by the links that hold, either way).
  const green = people.filter((p) => p.where === 'green').map((p) => p.id);
  const groups = [];
  for (const id of green) {
    if (person.get(id).group !== null) continue;
    const group = [], todo = [id];
    person.get(id).group = groups.length;
    while (todo.length) {
      const x = todo.shift(); group.push(x);
      for (const l of view.links) {
        if (l.property !== T.isWith) continue;
        const other = l.subject === x ? l.object : l.object === x ? l.subject : null;
        if (other && green.includes(other) && person.get(other).group === null) { person.get(other).group = groups.length; todo.push(other); }
      }
    }
    groups.push(group.sort((a, b) => green.indexOf(a) - green.indexOf(b)));
  }

  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  const turnIds = new Set(turns.map((t) => t.id));
  const derived = new Set((view.properties ?? []).filter((p) => p.ValueFormula != null && String(p.ValueFormula).trim() !== '').map((p) => p.PropertyId));
  const readPair = new Set(view.links.filter((l) => read.has(l.property)).map((l) => `${l.subject}|${l.object}`));
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    // (a worked-out value of something drawn, a ride's or a turn's or the park's, is the board's to show; a link of a turn or the park is drawn as where
    // its rider stands; and a link that is a read one read the other way (is ridden by, sold to) is drawn already)
    if (f.individual != null && taken.has(f.individual) && derived.has(f.property)) continue;
    if (f.subject != null && (turnIds.has(f.subject) || turnIds.has(f.object) || f.subject === park || readPair.has(`${f.object}|${f.subject}`))) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { terms: T, park, rides, vendors, people, turns, groups, carried, carriedKinds: [...kinds.values()], none: rides.length === 0 && vendors.length === 0, drawn: [...taken] };
}
