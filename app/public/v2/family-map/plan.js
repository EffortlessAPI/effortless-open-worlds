// The Family Map's plan: who of a world lives where on the map, which places are drawn in which part of it (the city, the country, by the lake), who is
// visiting where and so rides in which car, whether a place is open for visits now, and who is an ancestor of whom. Pure: the world's own answer (GET
// /api/world) and the catalog's bindings of the map's widgets (GET /api/visualizers/FamilyMap: widgets) in, the plan out. It names no class and no
// property: every term it reads is a role of one of its widgets, as the catalog binds it (worlds/administration.world.json: `Homes binds livesIn=livesIn`,
// ...). It concludes nothing: who is a person, what is a building, where somebody lives, whether a place is open now and the year somebody's oldest
// ancestor was born are the world's answer (stated, or concluded by a rule that is on, or worked out by a formula on the world's own clock), read as they are.
//
//   Homes          a person (person), a place (place: a building), who lives where (livesIn), and the kinds of place each part of the map holds (city,
//                  country, lake: a place of none of them stands in a part of its own, "elsewhere")
//   Visit          who is visiting which place (visiting): they ride there, from where they live, in the car of their home
//   VisitingHours  when a place's visiting hours begin and end (from, until) and whether it is open for visits now (open: worked out by the world)
//   OldestAncestor the year somebody's oldest ancestor was born (oldest: worked out by the world), and the year each person was born (born)
//   Lineage        who is an ancestor and a grandparent of whom (ancestorOf, grandparentOf): what lights when somebody is picked
//   Generations, Couples   the links a person dropped on another may be said to have (parentOf, spouseOf)
//
// WHO IS DRAWN WHERE. A place is drawn when the world says it is a building (place) and it is a place somebody lives in or visits, or of one of the map's
// kinds of place. Whoever lives in a drawn place stands in front of it (a pet too: it lives there); a person who lives nowhere the map draws waits on the
// cloud of those not on the map; whatever else the world holds is listed at the side as not drawn. Somebody visiting a drawn place rides there in the car
// of their home and stands beside it once the car is there (the page's drawing), and a visitor who is no person stays in the car.
export const REGIONS = ['city', 'country', 'lake', 'elsewhere'];

export function familyMapPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const T = {
    person: term('Homes', 'person'), place: term('Homes', 'place'), livesIn: term('Homes', 'livesIn'),
    city: term('Homes', 'city'), country: term('Homes', 'country'), lake: term('Homes', 'lake'),
    visiting: term('Visit', 'visiting'), from: term('VisitingHours', 'from'), until: term('VisitingHours', 'until'), open: term('VisitingHours', 'open'),
    oldest: term('OldestAncestor', 'oldest'), born: term('OldestAncestor', 'born'),
    ancestorOf: term('Lineage', 'ancestorOf'), grandparentOf: term('Lineage', 'grandparentOf'),
    parentOf: term('Generations', 'parentOf'), spouseOf: term('Couples', 'spouseOf'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i, n) => [i.id, { ...i, n }]));
  const order = (ids) => [...new Set(ids)].filter((id) => who.has(id)).sort((a, b) => who.get(a).n - who.get(b).n);
  const of = (cls) => new Set(view.isA.filter((m) => m.class === cls).map((m) => m.individual));
  const isPerson = of(T.person), isPlace = of(T.place);
  const kindOf = { city: of(T.city), country: of(T.country), lake: of(T.lake) };
  const linksOf = (property) => view.links.filter((l) => l.property === property && l.subject !== l.object && who.has(l.subject) && who.has(l.object));
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? v[v.length - 1].value : null; };

  // Where each lives and whom each visits: the first link of the kind the world holds for them (in the world's order of the places).
  const firstOf = (property) => {
    const out = new Map();
    for (const l of linksOf(property)) if (isPlace.has(l.object)) { const was = out.get(l.subject); if (!was || who.get(l.object).n < who.get(was.object).n) out.set(l.subject, l); }
    return out;
  };
  const homeOf = firstOf(T.livesIn), visitOf = firstOf(T.visiting);
  const placeIds = order([...isPlace].filter((id) => [...homeOf.values(), ...visitOf.values()].some((l) => l.object === id) || kindOf.city.has(id) || kindOf.country.has(id) || kindOf.lake.has(id)));
  const regionOf = (id) => REGIONS.find((r) => kindOf[r]?.has(id)) ?? 'elsewhere';
  const places = placeIds.map((id) => {
    const from = valueOf(T.from, id), until = valueOf(T.until, id), open = valueOf(T.open, id);
    return {
      id, label: who.get(id).label ?? id, image: who.get(id).image ?? null, region: regionOf(id),
      hours: from != null || until != null ? { from, until } : null, open: open == null ? null : open === true || open === 'true',
      residents: order([...homeOf.values()].filter((l) => l.object === id).map((l) => l.subject)),
      visitors: order([...visitOf.values()].filter((l) => l.object === id && homeOf.get(l.subject)?.object !== id).map((l) => l.subject)),
    };
  });
  const drawnPlace = new Set(placeIds);
  const residents = new Set(places.flatMap((p) => p.residents)), visitors = new Set(places.flatMap((p) => p.visitors));
  const people = order([...residents, ...visitors, ...[...isPerson].filter((id) => !isPlace.has(id))]).map((id) => {
    const home = homeOf.get(id), visit = visitOf.get(id);
    return {
      id, label: who.get(id).label ?? id, image: who.get(id).image ?? null, isPerson: isPerson.has(id),
      home: home && drawnPlace.has(home.object) ? home.object : null, homeState: home ? (home.stated ? 'stated' : 'concluded') : null,
      visiting: visit && drawnPlace.has(visit.object) && visit.object !== home?.object ? visit.object : null,
      born: valueOf(T.born, id), oldest: valueOf(T.oldest, id),
    };
  });
  // A visitor rides in the car of their home; a person with no home on the map waits on the cloud.
  const trips = [];
  for (const p of people) {
    if (!p.visiting || !p.home) continue;
    let trip = trips.find((t) => t.home === p.home);
    if (!trip) trips.push(trip = { home: p.home, place: p.visiting, riders: [] });
    trip.riders.push(p.id);
  }
  const cloud = people.filter((p) => !p.home && !p.visiting).map((p) => p.id);
  const drawn = new Set([...placeIds, ...people.filter((p) => p.home || p.visiting || p.isPerson).map((p) => p.id)]);
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });
  const carried = view.individuals.filter((i) => !drawn.has(i.id)).map((i) => face(i.id));
  // The lineage of every person drawn, as the world holds it: who is their ancestor and grandparent, and whose they are.
  const lineage = Object.fromEntries(people.filter((p) => p.isPerson).map((p) => {
    const up = (property) => order(view.links.filter((l) => l.property === property && l.object === p.id && isPerson.has(l.subject)).map((l) => l.subject));
    const down = (property) => order(view.links.filter((l) => l.property === property && l.subject === p.id && isPerson.has(l.object)).map((l) => l.object));
    return [p.id, { ancestors: up(T.ancestorOf), grandparents: up(T.grandparentOf), descendants: down(T.ancestorOf) }];
  }));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  const inOntology = (property) => view.properties?.some((p) => p.PropertyId === property && p.IsOutOfOntology !== true) === true;
  return {
    terms: T, places, regions: REGIONS.filter((r) => places.some((p) => p.region === r)), people, trips, cloud, lineage,
    lineageIn: { ancestorOf: inOntology(T.ancestorOf) }, carried, carriedKinds: [...kinds.values()], none: !places.some((p) => p.residents.length),
  };
}

// Where each place stands across the map: the parts of the map left to right (city, country, by the lake, elsewhere), each as wide as the people who stand
// in it need, its places spread out in it. Pure. Returns { width, regions: [{ region, x0, x1 }], place: Map(id -> x), slots: Map(person id -> x) } where a
// place's residents stand in a row in front of it and its visitors beside them, on its right.
export function mapLayout(plan, { slot = 64, gap = 70, margin = 40, minWidth = 1500, roomFor = 1 } = {}) {
  const widthOf = (p) => Math.max(200, (p.residents.length + Math.max(roomFor, p.visitors.length)) * slot + 40);
  const regions = [], place = new Map(), slots = new Map();
  let at = margin;
  for (const region of plan.regions) {
    const ps = plan.places.filter((p) => p.region === region);
    const x0 = at;
    for (const p of ps) {
      const w = widthOf(p);
      place.set(p.id, at + w / 2 - (Math.max(roomFor, p.visitors.length) * slot) / 2);
      const first = place.get(p.id) - ((p.residents.length - 1) * slot) / 2;
      p.residents.forEach((id, i) => slots.set(id, first + i * slot));
      const after = first + p.residents.length * slot + 12;
      p.visitors.forEach((id, i) => slots.set(`visit:${id}`, after + i * slot));
      at += w + gap / 2;
    }
    regions.push({ region, x0: x0 - margin / 2, x1: at - gap / 4 });
    at += gap / 2;
  }
  const width = Math.max(minWidth, at + margin);
  // Spread the parts over the whole width when the map is wider than they need.
  const extra = width - (at + margin);
  if (extra > 0 && regions.length) {
    const each = extra / regions.length;
    regions.forEach((r, i) => {
      const by = each * i + each / 2;
      for (const p of plan.places.filter((x) => x.region === r.region)) {
        place.set(p.id, place.get(p.id) + by);
        for (const id of [...p.residents, ...p.visitors.map((v) => `visit:${v}`)]) if (slots.has(id)) slots.set(id, slots.get(id) + by);
      }
      r.x0 += each * i; r.x1 += each * (i + 1);
    });
  }
  return { width, regions, place, slots };
}
