// The Garage's plan: what of a world it draws, and where each thing stands. Pure: the world's own answer (GET /api/world) and the catalog's bindings of
// the Garage's widgets (GET /api/visualizers/Garage: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of
// its widgets, as the catalog binds it (worlds/administration.world.json: `Workshop binds garage=Garage`, ...). It concludes nothing either: who is of which
// class and which links hold are the world's answer (stated, or concluded by a rule that is on), read as they are.
//
//   Workshop       a garage (garage) and the bays it has (bay, hasBay); a mechanic with nothing to repair stands at the bench of the garage they work at (worksAt)
//   ParkedVehicle  a vehicle (vehicle), drawn as what it most specifically is (truck, car, or a plain vehicle), in the bay it is parked in (parkedIn) or out in
//                  the lot, with its plate and its problem on a tag (plate, problem)
//   Repair         a mechanic (mechanic) at the vehicle they are repairing (repairs), with the tool they use in hand (uses, tool)
//   Hoist          a vehicle repaired by somebody who uses a car lift (lift) is up on the lift, and so is a vehicle stated to be up on one (raisedOn), whoever
//                  repairs it or nobody; a vehicle the world concludes is ready to go (JobClock's readyToGo) comes down off it. A lift the world says a bay has
//                  (hasLift) belongs to that bay: it is drawn there, with or without a vehicle, and raises only a vehicle parked in that bay; a lift with no bay
//                  stated raises the vehicle of whoever uses it, wherever it is parked
//   JobClock       a job on the world's clock: how many minutes it was quoted (quoted), when it was dropped off and promised by (droppedOff, promisedBy), how
//                  many seconds past the promise the world's clock is (pastPromise, the world's minutes made seconds: below zero, still to come), whether it is late (late), the minutes of
//                  work in its steps (work), when the world expects it ready (expectedReady); a vehicle the world concludes is not safe to drive (notSafe),
//                  ready to go (readyToGo) or ready to go but with no plate (plateHold)
//   Supplier       a parts supplier (vendor), drawn to the right of the lot; a mechanic the world says is fetching parts from one (fetchesFrom) is at its counter
//   WaitingRoom    a customer (customer) waits by the bay the world says they wait by (waitsBy), or in the lot; one the world concludes is stressed or
//                  fuming (stressed, fuming) is drawn so
//
// Each individual is drawn as ONE thing, the first of: garage, bay, vehicle, mechanic, customer, a tool a drawn mechanic uses. Whatever is none of them is
// carried: kept in the world as it is, listed at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function garagePlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                  // (a widget the catalog does not say the Garage implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says the Garage implements`);
    return t;
  };
  const T = {
    garage: term('Workshop', 'garage'), bay: term('Workshop', 'bay'), hasBay: term('Workshop', 'hasBay'), worksAt: term('Workshop', 'worksAt'), closed: term('Workshop', 'closed'),
    vehicle: term('ParkedVehicle', 'vehicle'), car: term('ParkedVehicle', 'car'), truck: term('ParkedVehicle', 'truck'), parkedIn: term('ParkedVehicle', 'parkedIn'),
    plate: term('ParkedVehicle', 'plate'), problem: term('ParkedVehicle', 'problem'), brandNew: term('ParkedVehicle', 'brandNew'),
    mechanic: term('Repair', 'mechanic'), repairs: term('Repair', 'repairs'), uses: term('Repair', 'uses'), tool: term('Repair', 'tool'),
    vendor: term('Supplier', 'vendor'), fetchesFrom: term('Supplier', 'fetchesFrom'),
    lift: term('Hoist', 'lift'), raisedOn: term('Hoist', 'raisedOn'), hasLift: term('Hoist', 'hasLift'), customer: term('WaitingRoom', 'customer'), waitsBy: term('WaitingRoom', 'waitsBy'),
    stressed: term('WaitingRoom', 'stressed'), fuming: term('WaitingRoom', 'fuming'),
    quoted: term('JobClock', 'quoted'), droppedOff: term('JobClock', 'droppedOff'), promisedBy: term('JobClock', 'promisedBy'), pastPromise: term('JobClock', 'pastPromise'),
    late: term('JobClock', 'late'), work: term('JobClock', 'work'), notSafe: term('JobClock', 'notSafe'), readyToGo: term('JobClock', 'readyToGo'),
    plateHold: term('JobClock', 'plateHold'), expectedReady: term('JobClock', 'expectedReady'),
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
  const number = (property, id) => { const v = valueOf(property, id); return v === null || v === '' || !Number.isFinite(Number(v)) ? null : Number(v); };

  // (closed: the world concludes nobody works there, a class the catalog binds; the page counts nobody)
  const garages = claim(T.garage).map((id) => ({ ...face(id), bays: [], closed: is(id, T.closed) }));
  const vendors = T.vendor ? claim(T.vendor).map((id) => face(id)) : [];
  const bayIds = claim(T.bay);
  const bayOf = new Map();
  for (const g of garages) for (const b of objects(T.hasBay, g.id)) if (bayIds.includes(b) && !bayOf.has(b)) { bayOf.set(b, g.id); g.bays.push(b); }
  for (const g of garages) g.bays.sort((a, b) => bayIds.indexOf(a) - bayIds.indexOf(b));
  const bays = bayIds.map((id) => ({ ...face(id), garage: bayOf.get(id) ?? null, vehicle: null, waiting: [], lift: null }));
  const bay = new Map(bays.map((b) => [b.id, b]));

  // A vehicle is drawn as what it most specifically is: a truck, a car, or a plain vehicle when the world says neither.
  const vehicles = claim(T.vehicle).map((id) => {
    const v = { ...face(id), kind: is(id, T.truck) ? 'truck' : is(id, T.car) ? 'car' : 'vehicle', plate: valueOf(T.plate, id), problem: valueOf(T.problem, id), brandNew: valueOf(T.brandNew, id) === 'true', bay: null, crowded: null, mechanics: [], lift: null,
      // (the job on the world's clock: the world's own values and classes, read as they are; null where the world says nothing)
      job: { quoted: number(T.quoted, id), droppedOff: valueOf(T.droppedOff, id), promisedBy: valueOf(T.promisedBy, id), pastPromise: number(T.pastPromise, id) == null ? null : number(T.pastPromise, id) * 60,
        late: valueOf(T.late, id) === 'true', work: number(T.work, id), notSafe: is(id, T.notSafe), readyToGo: is(id, T.readyToGo), plateHold: is(id, T.plateHold),
        expectedReady: valueOf(T.expectedReady, id) } };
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
    const m = { ...face(id), repairs: objects(T.repairs, id).find((x) => vehicle.has(x)) ?? null, garage: objects(T.worksAt, id).find((x) => garages.some((g) => g.id === x)) ?? null,
      fetching: T.fetchesFrom ? objects(T.fetchesFrom, id).find((x) => vendors.some((q) => q.id === x)) ?? null : null, tool: null, toolKind: null };
    if (m.repairs) vehicle.get(m.repairs).mechanics.push(id);
    return m;
  });
  const customers = claim(T.customer).map((id) => {
    const c = { ...face(id), bay: objects(T.waitsBy, id).find((x) => bay.has(x)) ?? null, mood: is(id, T.fuming) ? 'fuming' : is(id, T.stressed) ? 'stressed' : null };
    if (c.bay) bay.get(c.bay).waiting.push(id);
    return c;
  });
  // A vehicle stated to be up on a car lift is up on it, in its bay, whoever repairs it.
  // A lift the world says a bay has is that bay's: drawn there whoever stands at it, and it raises only a vehicle parked in that bay.
  const tools = [], raised = new Set(), liftBay = new Map();
  if (T.hasLift) for (const b of bays) {
    const t = objects(T.hasLift, b.id).find((x) => who.has(x) && is(x, T.lift) && !taken.has(x));
    if (!t) continue;
    taken.add(t); liftBay.set(t, b.id); b.lift = t; tools.push({ ...face(t), user: null, kind: 'lift', bay: b.id });
  }
  const fits = (lift, v) => !liftBay.has(lift) || liftBay.get(lift) === v.bay;
  for (const v of vehicles) {
    const t = objects(T.raisedOn, v.id).find((x) => who.has(x) && is(x, T.lift) && !raised.has(x) && fits(x, v));
    if (!t || !v.bay) continue;
    raised.add(t); taken.add(t); if (!tools.some((x) => x.id === t)) tools.push({ ...face(t), user: null, kind: 'lift', bay: null });
    v.lift = { tool: t, by: null };
  }
  // The tool a mechanic uses is in their hand; a car lift a mechanic uses raises the vehicle they repair, when it is in a bay.
  for (const m of mechanics) {
    const t = objects(T.uses, m.id).find((x) => who.has(x) && (!taken.has(x) || raised.has(x) || liftBay.has(x)) && (is(x, T.tool) || is(x, T.lift)));
    if (!t) continue;
    const had = tools.find((x) => x.id === t);
    if (had) { if (had.user === null) had.user = m.id; } else { taken.add(t); tools.push({ ...face(t), user: m.id, kind: is(t, T.lift) ? 'lift' : 'tool', bay: null }); }
    m.tool = t; m.toolKind = is(t, T.lift) ? 'lift' : 'tool';
    const v = m.repairs && vehicle.get(m.repairs);
    if (m.toolKind === 'lift' && v?.bay && fits(t, v) && (!v.lift || (v.lift.tool === t && v.lift.by === null))) v.lift = { tool: t, by: m.id };
  }
  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return { terms: T, garages, vendors, bays, vehicles, mechanics, customers, tools, carried, carriedKinds: [...kinds.values()], none: garages.length === 0,
    lot: vehicles.filter((v) => !v.bay).map((v) => v.id), drawn: [...taken] };
}
