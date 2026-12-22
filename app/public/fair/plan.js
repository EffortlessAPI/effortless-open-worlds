// The Fair's plan: what of a world it draws, and where each thing is. Pure: the world's own answer (GET /api/world) and the catalog's bindings of the
// Fair's widgets (GET /api/visualizers/Fair: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of its
// widgets, as the catalog binds it (worlds/administration.world.json: `Midway binds ride=Ride`, ...). It concludes nothing either: who is of which class
// and which links hold are the world's answer (stated, or concluded by a rule that is on), read as they are.
//
//   Midway      a ride (ride), drawn as what it most specifically is (a wheel, a coaster, a carousel, or a plain ride tent), carrying the riders the
//               world says it is ridden by (riders), with its height board (minHeight, maxHeight) and a BUSY sign while it is of the busy class (busy);
//               how long a ride on it lasts (rideSeconds); a rider the world says is too short or too tall to ride (tooShort, tooTall: classes the
//               world concludes, from a comparison of heights the page never makes) is not put on it: they stand in a line beside it under a sign;
//               so does a rider the world says has no start time on a ride that has a length (noStart: a class it concludes over the facts in
//               hand), whom the ride does not let on until a start is said. Who IS on a ride is one class the world concludes (onRide: riding,
//               and none of those flags nor finished the ride), and a ride seats exactly those, so every red flag keeps a rider off the same way
//               and a BUSY ride counts them
//   Concession  a vendor (vendor), drawn as a hot dog stand, a cotton candy cart or a plain booth; whoever bought from one (boughtFrom) holds what it sells
//   RideQueue   whoever is queuing for a ride or a vendor (queuesFor) stands in its line
//   Onlookers   whoever is watching a ride (watches) stands at its fence and waves
//   Fairgoer    a person (person) of their height (height); those who are with each other (isWith) walk the green together; a thrill seeker (thrill)
//               wears a badge; a person dragged onto a ride rides it (rides) from the time the world says they started (startedAt): the world
//               works out when the ride ends (endsAt), the seconds left on it at the world's own clock (secondsLeft) and whether they are still on
//               the ride (rideIsOn: yes, no, or not known for a rider who never started), and concludes who is still riding (stillRiding) and who
//               has finished (finished); a rider who has finished steps off onto the green, and the rides
//               they have ridden (hasRidden, and the one they finished) are listed
//
// Where a person is, is the first of: turned away beside a ride they are riding and are too short or too tall for, in a ride that carries them, in a
// line, at the fence of a ride they watch, on the green with the people they are
// with. Each individual is drawn as ONE thing, the first of: ride, vendor, person. Whatever is none of them is carried: kept in the world as it is,
// listed at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export const SEATS = { wheel: 8, coaster: 4, carousel: 6, ride: 4 };

export function fairPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const T = {
    ride: term('Midway', 'ride'), wheel: term('Midway', 'wheel'), coaster: term('Midway', 'coaster'), carousel: term('Midway', 'carousel'),
    riders: term('Midway', 'riders'), minHeight: term('Midway', 'minHeight'), busy: term('Midway', 'busy'),
    maxHeight: term('Midway', 'maxHeight'), rideSeconds: term('Midway', 'rideSeconds'), tooShort: term('Midway', 'tooShort'), tooTall: term('Midway', 'tooTall'),
    noStart: term('Midway', 'noStart'), onRide: term('Midway', 'onRide'),
    vendor: term('Concession', 'vendor'), hotdog: term('Concession', 'hotdog'), candy: term('Concession', 'candy'), boughtFrom: term('Concession', 'boughtFrom'),
    queuesFor: term('RideQueue', 'queuesFor'), watches: term('Onlookers', 'watches'),
    person: term('Fairgoer', 'person'), isWith: term('Fairgoer', 'isWith'), height: term('Fairgoer', 'height'), rides: term('Fairgoer', 'rides'), thrill: term('Fairgoer', 'thrill'),
    startedAt: term('Fairgoer', 'startedAt'), hasRidden: term('Fairgoer', 'hasRidden'),
    endsAt: term('Fairgoer', 'endsAt'), secondsLeft: term('Fairgoer', 'secondsLeft'), stillRiding: term('Fairgoer', 'stillRiding'), finished: term('Fairgoer', 'finished'),
    rideIsOn: term('Fairgoer', 'rideIsOn'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classes = new Map();
  for (const m of view.isA) { if (!classes.has(m.individual)) classes.set(m.individual, new Set()); classes.get(m.individual).add(m.class); }
  const is = (id, c) => classes.get(id)?.has(c) === true;
  const taken = new Set();
  const claim = (c) => view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; });
  const objects = (property, subject) => view.links.filter((l) => l.property === property && l.subject === subject).map((l) => l.object);
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? v[v.length - 1].value : null; };
  const number = (v) => (v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));
  const yesNo = (v) => (v === true || v === 'true' ? true : v === false || v === 'false' ? false : null);     // a blank is not known (open world)
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });

  const rides = claim(T.ride).map((id) => ({ ...face(id), kind: is(id, T.wheel) ? 'wheel' : is(id, T.coaster) ? 'coaster' : is(id, T.carousel) ? 'carousel' : 'ride',
    minHeight: number(valueOf(T.minHeight, id)), maxHeight: number(valueOf(T.maxHeight, id)), rideSeconds: number(valueOf(T.rideSeconds, id)),
    busy: is(id, T.busy), riders: [], queue: [], watchers: [], tooShort: [], tooTall: [], noStart: [] }));
  const vendors = claim(T.vendor).map((id) => ({ ...face(id), kind: is(id, T.hotdog) ? 'hotdog' : is(id, T.candy) ? 'candy' : 'vendor', queue: [], customers: [] }));
  const ride = new Map(rides.map((r) => [r.id, r])), vendor = new Map(vendors.map((v) => [v.id, v]));
  const personIds = claim(T.person);
  const people = personIds.map((id) => ({ ...face(id), height: number(valueOf(T.height, id)), thrill: is(id, T.thrill), where: 'green', at: null, seat: null,
    holds: objects(T.boughtFrom, id).filter((v) => vendor.has(v)).map((v) => vendor.get(v).kind), rides: objects(T.rides, id), group: null,
    tooShort: is(id, T.tooShort), tooTall: is(id, T.tooTall), noStart: is(id, T.noStart), onRide: is(id, T.onRide), startedAt: valueOf(T.startedAt, id), ridden: objects(T.hasRidden, id).filter((r) => ride.has(r)),
    endsAt: valueOf(T.endsAt, id), secondsLeft: number(valueOf(T.secondsLeft, id)), stillRiding: is(id, T.stillRiding), finished: is(id, T.finished),
    rideIsOn: yesNo(valueOf(T.rideIsOn, id)), rode: null }));
  const person = new Map(people.map((p) => [p.id, p]));
  // Finished: whoever the world concludes has finished their ride (its end is behind the world's clock) is off it, on the green, and has ridden it.
  // (The class says their ride is over; the ride is the one they are riding: the page works out no time.)
  for (const q of people) {
    const at = q.finished && !q.tooShort && !q.tooTall && objects(T.rides, q.id).find((x) => ride.has(x));      // (one the ride turned away never rode it)
    if (at) { q.rode = at; if (!q.ridden.includes(at)) q.ridden.push(at); }
  }
  for (const v of vendors) v.customers = people.filter((p) => objects(T.boughtFrom, p.id).includes(v.id)).map((p) => p.id);

  // Turned away: whoever the world says is too short (or too tall) to ride, and is riding a ride, waits beside it under its sign and is not put on it.
  // (The class says they are riding SOME ride they do not fit; of several rides they are riding, the line is the first one's: the page compares no heights.)
  for (const q of people) {
    const turned = q.tooShort ? 'tooShort' : q.tooTall ? 'tooTall' : null;
    const at = turned && objects(T.rides, q.id).find((x) => ride.has(x));
    if (at) { q.where = turned === 'tooShort' ? 'too-short' : 'too-tall'; q.at = at; ride.get(at)[turned].push(q.id); }
  }
  // No start time: whoever the world says is riding a ride that has a length with no start said waits beside it under its sign, off it.
  // (The class says it of SOME ride they are riding that has a length; the line is the first such one: the page works out no time.)
  for (const q of people) {
    if (q.where !== 'green' || !q.noStart) continue;
    const on = objects(T.rides, q.id).filter((x) => ride.has(x)), at = on.find((x) => ride.get(x).rideSeconds) ?? on[0];
    if (at) { q.where = 'no-start'; q.at = at; ride.get(at).noStart.push(q.id); }
  }
  // In a ride: a ride carries whoever the world says it is ridden by AND is on the ride (onRide), one to a seat, in the order the world lists them (a
  // ride already full leaves the rest in its line). Whoever else it is ridden by is in a flag's line above, has stepped off as finished, or waits in its line.
  for (const r of rides) for (const p of objects(T.riders, r.id)) {
    const q = person.get(p);
    if (!q || !q.onRide || q.where !== 'green' || q.rode === r.id) continue;
    if (r.riders.length < SEATS[r.kind]) { q.where = 'riding'; q.at = r.id; q.seat = r.riders.length; r.riders.push(p); }
  }
  // In a line, for a ride or a vendor; then at the fence of a ride one watches.
  for (const q of people) {
    if (q.where !== 'green') continue;
    const line = objects(T.queuesFor, q.id).find((x) => ride.has(x) || vendor.has(x));
    if (line) { q.where = 'queue'; q.at = line; (ride.get(line) ?? vendor.get(line)).queue.push(q.id); continue; }
    const watched = objects(T.watches, q.id).find((x) => ride.has(x));
    if (watched) { q.where = 'watching'; q.at = watched; ride.get(watched).watchers.push(q.id); }
  }
  for (const r of rides) for (const p of objects(T.riders, r.id)) { const q = person.get(p); if (q && q.where === 'green' && q.rode !== r.id) { q.where = 'queue'; q.at = r.id; r.queue.push(p); } }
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
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { terms: T, rides, vendors, people, groups, carried, carriedKinds: [...kinds.values()], none: rides.length === 0 && vendors.length === 0, drawn: [...taken] };
}
