// The Garage's plan: what of a world it draws, and where each thing stands. Pure: the world's own answer (GET /api/town) and the catalog's bindings of
// the Garage's widgets (GET /api/visualizers/Garage: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of
// its widgets, as the catalog binds it (towns/administration.town.json: `Workshop binds garage=Garage`, ...). It concludes nothing either: who is of which
// class and which links hold are the world's answer (stated, or concluded by a rule that is on), read as they are.
//
//   Workshop       a garage (garage) and the bays it has (bay, hasBay); a mechanic with nothing to repair stands at the bench of the garage they work at (worksAt)
//   ParkedVehicle  a vehicle (vehicle), drawn as what it most specifically is (truck, car, or a plain vehicle), in the bay it is parked in (parkedIn) or out in
//                  the lot, with its plate and its problem on a tag (plate, problem)
//   Repair         a mechanic (mechanic) at the vehicle they are repairing (repairs), with the tool they use in hand (uses, tool)
//   Hoist          a vehicle repaired by somebody who uses a car lift (lift) is up on the lift
//   WaitingRoom    a customer (customer) waits by the bay the world says they wait by (waitsBy), or in the lot
//
// Each individual is drawn as ONE thing, the first of: garage, bay, vehicle, mechanic, customer, a tool a drawn mechanic uses. Whatever is none of them is
// carried: kept in the world as it is, listed at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function garagePlan(view, bindings) {
  const term = (widget, role) => {
    const t = bindings?.[widget]?.roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}`);
    return t;
  };
  const T = {
    garage: term('Workshop', 'garage'), bay: term('Workshop', 'bay'), hasBay: term('Workshop', 'hasBay'), worksAt: term('Workshop', 'worksAt'), closed: term('Workshop', 'closed'),
    vehicle: term('ParkedVehicle', 'vehicle'), car: term('ParkedVehicle', 'car'), truck: term('ParkedVehicle', 'truck'), parkedIn: term('ParkedVehicle', 'parkedIn'),
    plate: term('ParkedVehicle', 'plate'), problem: term('ParkedVehicle', 'problem'), brandNew: term('ParkedVehicle', 'brandNew'),
    mechanic: term('Repair', 'mechanic'), repairs: term('Repair', 'repairs'), uses: term('Repair', 'uses'), tool: term('Repair', 'tool'),
    lift: term('Hoist', 'lift'), customer: term('WaitingRoom', 'customer'), waitsBy: term('WaitingRoom', 'waitsBy'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classes = new Map();
  for (const m of view.isA) { if (!classes.has(m.individual)) classes.set(m.individual, new Set()); classes.get(m.individual).add(m.class); }
  const is = (id, c) => classes.get(id)?.has(c) === true;
  const taken = new Set();
  const claim = (c) => view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; });
  const objects = (property, subject) => view.links.filter((l) => l.property === property && l.subject === subject).map((l) => l.object);
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? String(v[v.length - 1].value) : null; };
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });

  // (closed: the world concludes nobody works there, a class the catalog binds; the page counts nobody)
  const garages = claim(T.garage).map((id) => ({ ...face(id), bays: [], closed: is(id, T.closed) }));
  const bayIds = claim(T.bay);
  const bayOf = new Map();
  for (const g of garages) for (const b of objects(T.hasBay, g.id)) if (bayIds.includes(b) && !bayOf.has(b)) { bayOf.set(b, g.id); g.bays.push(b); }
  for (const g of garages) g.bays.sort((a, b) => bayIds.indexOf(a) - bayIds.indexOf(b));
  const bays = bayIds.map((id) => ({ ...face(id), garage: bayOf.get(id) ?? null, vehicle: null, waiting: [] }));
  const bay = new Map(bays.map((b) => [b.id, b]));

  // A vehicle is drawn as what it most specifically is: a truck, a car, or a plain vehicle when the world says neither.
  const vehicles = claim(T.vehicle).map((id) => {
    const v = { ...face(id), kind: is(id, T.truck) ? 'truck' : is(id, T.car) ? 'car' : 'vehicle', plate: valueOf(T.plate, id), problem: valueOf(T.problem, id), brandNew: valueOf(T.brandNew, id) === 'true', bay: null, crowded: null, mechanics: [], lift: null };
    // In the first bay it is parked in that holds no other vehicle; a bay that holds one already leaves it in the lot (and says so).
    for (const b of objects(T.parkedIn, id)) {
      if (!bay.has(b)) continue;
      if (bay.get(b).vehicle) { v.crowded = v.crowded ?? b; continue; }
      bay.get(b).vehicle = id; v.bay = b; break;
    }
    return v;
  });
  const vehicle = new Map(vehicles.map((v) => [v.id, v]));
  const mechanics = claim(T.mechanic).map((id) => {
    const m = { ...face(id), repairs: objects(T.repairs, id).find((x) => vehicle.has(x)) ?? null, garage: objects(T.worksAt, id).find((x) => garages.some((g) => g.id === x)) ?? null, tool: null, toolKind: null };
    if (m.repairs) vehicle.get(m.repairs).mechanics.push(id);
    return m;
  });
  const customers = claim(T.customer).map((id) => {
    const c = { ...face(id), bay: objects(T.waitsBy, id).find((x) => bay.has(x)) ?? null };
    if (c.bay) bay.get(c.bay).waiting.push(id);
    return c;
  });
  // The tool a mechanic uses is in their hand; a car lift a mechanic uses raises the vehicle they repair, when it is in a bay.
  const tools = [];
  for (const m of mechanics) {
    const t = objects(T.uses, m.id).find((x) => who.has(x) && !taken.has(x) && (is(x, T.tool) || is(x, T.lift)));
    if (!t) continue;
    taken.add(t); tools.push({ ...face(t), user: m.id, kind: is(t, T.lift) ? 'lift' : 'tool' });
    m.tool = t; m.toolKind = is(t, T.lift) ? 'lift' : 'tool';
    const v = m.repairs && vehicle.get(m.repairs);
    if (m.toolKind === 'lift' && v?.bay && !v.lift) v.lift = { tool: t, by: m.id };
  }
  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { terms: T, garages, bays, vehicles, mechanics, customers, tools, carried, carriedKinds: [...kinds.values()], none: garages.length === 0,
    lot: vehicles.filter((v) => !v.bay).map((v) => v.id), drawn: [...taken] };
}
