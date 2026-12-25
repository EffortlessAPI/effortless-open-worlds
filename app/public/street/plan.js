// Who lives where, and who goes to which school, worked out from what the world says (see index.html). This is the
// page's whole "application logic": it asks which facts hold (who is whose parent, who is married to whom, who attends
// which school, whether a school is big) and arranges the world's day from them. It decides nothing about the facts
// themselves, and it holds no rule of the ontology.
//
//   plan(world) -> { toSchool, people, unknowns, households, nowhere, schools, structures, homeOf, homeFacts, spouseOf, parents, friends, siblings, attends }
// where `world` is the world's own answer (GET /api/world): who is in it (individuals), the links that hold between them
// (links: property, subject, object), who is of which class (isA: class, individual), the values each says (values:
// property, individual, value), the classes the world works out (definitions) and its one world row (world). The street
// asks by property and by class; it names no table, and whether a fact was stated or concluded is not its business: a
// link that holds, holds.
//
// Where people live is the world's, never this page's (2026-12-25): a home is a House of the world, with its number and street stated of it (`has house
// number`, `is on street`), and whoever `lives at` it lives there. That link the world concludes: a home somebody states (`has home`: owner, 2026-12-13,
// "we can put anyone in the same house by just explicitly setting their address"), and, for somebody who states none, the home their spouse states, or, for a
// child who is nobody's parent, each home a parent keeps house at (the rules of the platform's rulebook, worked out on every engine). The street draws each home
// the world has, in the world's order, with the number and street it states on its plate, and in it whoever lives there; somebody who lives at two homes (a
// child of parents who live apart) is drawn at the first of them in the world's order and says so; somebody the world says lives nowhere stands on the empty lot
// beside the houses, under "where they live is not known". The page numbers no house, joins nobody, and gives no reason of its own: what it shows of why
// somebody lives where they do is the facts the world gives (`homeFacts`), in the world's own words (WorldTexts).
// Friends (whoever is a friend of somebody, as the world says) go to the park every afternoon and play there until it is time to go home; a juggler (the
// world's class Juggler) goes to the spot beside it instead. Siblings (`siblings`: `is sibling of` holds, from either end) who live in one house fight each night.
// A person's favorite color (`has favorite color`) is on their `people` row, for the street to colour the outside of their picture with.
//
// What the street can draw (owner, 2026-12-13: "The UI just shows what it is given ... it has no understanding of what gives someone a sibling, or what
// makes someone a juggler, or a bus rider"): every drawing above is a feature of the world's StreetFeatures catalog (StreetFeatureId), and which are off is the
// world's (each row's SwitchField names a field of the one world row; street.js reads it and its gear writes it): `plan(world, { off })` takes the ids of the features switched off. An off
// feature is not drawn and has no effect on this plan (no friends, no juggler, no fights, no colour, no house plates, no cap, no big school, no bus, no empty
// sign, nobody at school); the fact stays in the world and on the graph, and the street decides nothing about it. With no `off`, everything is drawn.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.StreetPlan = factory(); })(this, function () {
  // Which words the street reads is the platform's catalog's, never this file's: `options.bindings` is the street's widgets with the terms each reads
  // (GET /api/visualizers/Street: { widget: { requires, supports, roles: { role: term id } } }). A role names a term (a class or a property of the world); a widget
  // whose REQUIRED terms the world does not have is inactive: its roles name nothing, so it draws nothing and what it would have drawn stays in the lists of unknowns.
  function plan(world, options = {}) {
    const bindings = options.bindings;
    if (!bindings || typeof bindings !== 'object') throw new Error('plan needs the street\'s bindings (the catalog\'s widgets and the terms each reads)');
    for (const part of ['individuals', 'links', 'isA', 'values']) if (!Array.isArray(world[part])) throw new Error(`The world's answer has no ${part}`);
    const switchedOff = new Set(options.off || []);
    const has = new Set([...(world.classes || []).map((c) => c.id), ...(world.definitions || []).map((d) => d.ClassDefinitionId), ...(world.properties || []).map((p) => p.PropertyId)]);
    const inactive = Object.keys(bindings).filter((w) => (bindings[w].requires || []).some((t) => !has.has(t)));
    // the term a widget reads in a role: null when the widget is inactive (the world lacks a term it requires)
    const term = (widget, role) => {
      const b = bindings[widget];
      if (!b || !b.roles || !(role in b.roles)) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}`);
      return inactive.includes(widget) ? null : b.roles[role];
    };
    // the term of a role whatever the widget's state: for the classes a drawing is made of, which other widgets' roles are gated by their own
    const T = { person: term('Dwelling', 'person'), student: term('Dwelling', 'student'), partner: term('Dwelling', 'partner'), parent: term('Dwelling', 'parent'), home: term('Dwelling', 'home'), livesAt: term('Dwelling', 'lives'),
      hasHome: term('Dwelling', 'stated'), number: term('Dwelling', 'number'), street: term('Dwelling', 'street'),
      building: term('Place', 'building'), school: term('Place', 'school'), lane: term('Lane', 'street'), attends: term('DailyTrip', 'goesTo'), teaches: term('DailyTrip', 'teacher'),
      bigStudent: term('Ride', 'bigStudent'), friend: term('Gathering', 'friend'), sibling: term('Quarrel', 'sibling'), big: term('Sign', 'big'), empty: term('Sign', 'empty'),
      cap: term('Badge', 'student'), grade: term('Badge', 'grade'), color: term('Ring', 'color'), juggler: term('Act', 'juggler') };
    // The classes the street has a drawing for: a person, a student (a person with a cap), a school, a building; and the ones the world works out, which it draws as marks
    // on those. Anything stated to be of another class is in the world and is listed as what it is, never drawn as a person, a house or a school.
    const DRAWN = [T.person, T.student, T.school, T.building, T.home].filter(Boolean);
    const draws = (feature) => !switchedOff.has(feature);
    const worldRow = world.world || {}, definitions = world.definitions || [];
    // A class the world works out (Big school, Empty building) is computed from the facts whatever any switch says (a school with 5 students, 2 being enough, IS a big school);
    // the PAGES show it only while its switch (a field of the world row, named by the class's own row) is on: it is the UI that checks what is on (owner, 2026-12-13).
    const hidden = new Set(definitions.filter((d) => d.SwitchField && worldRow[d.SwitchField] === false).map((d) => d.ClassDefinitionId));
    const shows = (cls) => !hidden.has(cls);
    // Asking the world: the links of a property that hold, who is of a class, and what each says in a property with a value (the last said is the current one).
    const holds = (property) => (property ? world.links.filter((l) => l.property === property) : []);
    const is = (cls) => new Set(cls ? world.isA.filter((m) => m.class === cls).map((m) => m.individual) : []);
    const valuesOf = (property) => new Map(property ? world.values.filter((v) => v.property === property).map((v) => [v.individual, v.value]) : []);
    const individuals = world.individuals;
    const schoolIds = is(T.school), isPerson = is(T.person), isStudent = is(T.student), isCap = is(T.cap);
    // A home is a House of the world (stated, or concluded: what somebody has as their home is one); it is drawn as a house, never as a person or a building.
    const homeIds = is(T.home);
    // A place somebody attends that nothing says is a school yet (a rule concludes it) is no house and no person: it is said so.
    const attending = holds(T.attends);
    const attended = new Set(attending.map((l) => l.object));
    // What the street draws is a person, a school or a building; a class it has no drawing for (a Bandstand) is shown by the kind it is: a Building, or unknown.
    const drawn = new Set([...DRAWN, ...definitions.map((d) => d.ClassDefinitionId)]);
    // A class is named by its label, never its id: the world's classes carry theirs, and a class the platform concludes that this world does not hold (Empty building) has
    // its words on each membership the world answers with (`isA[].words`).
    const classLabel = new Map([...world.isA.filter((m) => m.words).map((m) => [m.class, m.words]), ...(world.classes || []).map((c) => [c.id, c.label])]);
    const typesOf = new Map();
    for (const m of world.isA) if (!drawn.has(m.class)) (typesOf.get(m.individual) || typesOf.set(m.individual, []).get(m.individual)).push(classLabel.get(m.class) || m.class);
    // A building is what the world says holds as `isA Building` (a Library is one because the class Library is a kind of Building and the Subclass rule concludes it:
    // owner, 2026-12-19, "If something isA building - then it should put it at the bottom next to schools"; the street never decides it of a class it does not know).
    // A school is a building too, and is drawn as the school it is.
    const buildingIds = new Set([...is(T.building)].filter((id) => !schoolIds.has(id)));
    const unknown = individuals.filter((p) => attended.has(p.id) && !schoolIds.has(p.id) && !buildingIds.has(p.id));
    const places = new Set([...unknown, ...individuals.filter((p) => buildingIds.has(p.id))].map((p) => p.id));
    // Somebody is a person on the street only when the world says `isA Person` or `isA Student` holds (stated, or concluded by a rule: the Domain and range rule, the Subclass rule,
    // so a Teacher, a kind of Person, is one). Whatever else is in the world (nothing known, an unfamiliar kind, a link and no class) waits beside the street, in `unknowns`, until
    // something concludes what it is (owner, 2026-12-19: "If it is not any of those things - then it's unknown"). No house for them (owner, 2026-12-17).
    const unknowns = individuals.filter((p) => !schoolIds.has(p.id) && !places.has(p.id) && !homeIds.has(p.id) && !isPerson.has(p.id) && !isStudent.has(p.id));
    const unknownIds = new Set(unknowns.map((p) => p.id));
    const people = individuals.filter((p) => !schoolIds.has(p.id) && !places.has(p.id) && !homeIds.has(p.id) && !unknownIds.has(p.id));
    const person = new Map(people.map((p) => [p.id, p]));
    const label = (id) => (person.get(id) || individuals.find((p) => p.id === id) || { label: id }).label;
    const both = (l) => l.subject !== l.object && person.has(l.subject) && person.has(l.object);

    // A parent is one whose link holds (stated, or concluded by a rule that is on): the street follows the rules.
    const parentsOf = new Map(people.map((p) => [p.id, []]));
    for (const l of holds(T.parent)) if (both(l) && !parentsOf.get(l.object).includes(l.subject)) parentsOf.get(l.object).push(l.subject);
    // Married, from whichever end it is said.
    const spouses = new Map(people.map((p) => [p.id, []]));
    const pair = (map, a, b) => { if (!map.get(a).includes(b)) map.get(a).push(b); if (!map.get(b).includes(a)) map.get(b).push(a); };
    for (const l of holds(T.partner)) if (both(l)) pair(spouses, l.subject, l.object);
    // Friends: whoever the world says is a friend of somebody (a friend link that holds from them: stated, or mirrored by the Symmetric rule when it is on).
    // They are the ones who go and play after school.
    const friendOf = new Map(people.map((p) => [p.id, new Set()]));
    for (const l of draws('friendsPlay') ? holds(T.friend).filter(both) : []) friendOf.get(l.subject).add(l.object);
    // What a person says about themselves in a property with a value.
    const said = (property) => new Map([...valuesOf(property)].filter(([who]) => person.has(who)).map(([who, v]) => [who, String(v).trim().replace(/\s+/g, ' ')]).filter(([, text]) => text));
    const colorOf = draws('favoriteColor') ? said(T.color) : new Map();
    // The one who juggles: of the world's class Juggler (is juggler stated true). They go to the spot beside the park every afternoon.
    const jugglers = new Set(draws('juggler') ? [...is(T.juggler)].filter((id) => person.has(id)) : []);
    // Siblings: two people of whom `is sibling of` holds (from either end: a sibling of mine is one I am a sibling of). A parent in
    // common is not enough (owner, 2026-12-13: "the sibling fight only happens if isSibling is true"). They fight, each night.
    const siblingsOf = new Map(people.map((p) => [p.id, new Set()]));
    for (const l of draws('siblingFights') ? holds(T.sibling) : []) if (both(l)) { siblingsOf.get(l.subject).add(l.object); siblingsOf.get(l.object).add(l.subject); }
    const attends = new Map();
    // Going to school is a feature too (goToSchool): off, nobody goes, so nobody walks or rides to a school and no bus runs; the schools and the facts stay.
    for (const l of draws('goToSchool') ? attending : []) if (schoolIds.has(l.object) && person.has(l.subject) && !attends.has(l.subject)) attends.set(l.subject, l.object);

    // The homes: every House of the world, in the world's order, each with the number and street it states (the plate, while the street draws them), and
    // whoever the world says lives at it (`lives at`, stated or concluded). Somebody who lives at several is drawn at the first of them in the world's order and
    // is a guest of the others; somebody who lives at none is `nowhere` (the empty lot).
    const order = new Map(individuals.map((p, i) => [p.id, i]));
    const houses = individuals.filter((p) => homeIds.has(p.id));
    const valueOf = (property) => valuesOf(property);
    const numbers = valueOf(T.number), streets = valueOf(T.street);
    const homeLinks = holds(T.livesAt).filter((l) => person.has(l.subject) && homeIds.has(l.object));
    const homesOf = new Map(people.map((p) => [p.id, [...new Set(homeLinks.filter((l) => l.subject === p.id).map((l) => l.object))].sort((a, b) => order.get(a) - order.get(b))]));
    // What the world gives of why: each person's homes, each said to be theirs (a home stated: has home) or worked out (lives at, by which rules), with the other
    // facts that hold between them and that house, in the world's words (lives at their spouse's home, lives at a parent's home: the rules' own kinds).
    // (A lives at is always a conclusion: the one a stated home makes is the Subproperty rule's.)
    const statedHome = new Set(holds(T.hasHome).filter((l) => l.stated).map((l) => `${l.subject}>${l.object}`));
    const between = (who, house) => world.links.filter((l) => l.subject === who && l.object === house && l.property !== T.livesAt && l.property !== T.hasHome)
      .map((l) => ({ property: l.property, stated: !!l.stated, rules: l.rules ?? [], words: l.words ?? null }));
    const homeFacts = Object.fromEntries(people.map((p) => [p.id, {
      at: homeLinks.filter((l) => l.subject === p.id).map((l) => ({ house: l.object, stated: statedHome.has(`${l.subject}>${l.object}`), rules: l.rules ?? [], words: l.words ?? null, by: between(p.id, l.object) })),
    }]));
    const text = (v) => (v === undefined || v === null || String(v).trim() === '' ? null : String(v).trim());
    const households = houses.map((h) => {
      const number = text(numbers.get(h.id)), street = text(streets.get(h.id));
      const members = people.filter((p) => homesOf.get(p.id)[0] === h.id).map((p) => p.id);
      const guests = people.filter((p) => homesOf.get(p.id).slice(1).includes(h.id)).map((p) => p.id);
      return { id: h.id, house: h.id, label: h.label, members, guests, number, street, address: draws('address') ? [number, street].filter(Boolean).join(' ') || null : null };
    });
    const nowhere = people.filter((p) => !homesOf.get(p.id).length).map((p) => p.id);
    const homeOf = new Map();
    households.forEach((h, i) => h.members.forEach((m) => homeOf.set(m, i)));
    for (const m of nowhere) homeOf.set(m, households.length);          // (the empty lot, after the last house)
    const spouseOf = Object.fromEntries([...spouses].map(([k, v]) => [k, v]));
    const isBig = is(T.big), atBig = is(T.bigStudent), isEmpty = is(T.empty);
    // How many students make a school big: the setting the big school's own row names (a field of the world row).
    // A teacher goes to the school of the students they teach (owner, 2026-12-19: "Teachers always walk to school"): on foot, whatever the school's bus does.
    const teaches = new Map();
    if (draws('goToSchool')) for (const l of holds(T.teaches)) if (person.has(l.subject) && !attends.has(l.subject) && !teaches.has(l.subject) && schoolIds.has(l.object)) teaches.set(l.subject, l.object);
    // Whoever is linked to a school or a building by any link at all (works at, plays at, ...) goes there by day, on foot, as a teacher goes to school (owner, 2026-12-19:
    // "People linked to any building should walk there during the day"; "Why are you working on the streets before asterisk is walking to work?"). A person with a school
    // of their own (attends, teaches) keeps it; the first link is the one that counts. The street names no property: a link whose other end is a school or a building is enough.
    const works = new Map();
    if (draws('goToSchool')) for (const l of world.links) {
      if (!person.has(l.subject) || attends.has(l.subject) || teaches.has(l.subject) || works.has(l.subject)) continue;
      if (schoolIds.has(l.object)) teaches.set(l.subject, l.object);
      else if (buildingIds.has(l.object)) works.set(l.subject, l.object);
    }
    const sizeField = String(definitions.find((d) => d.ClassDefinitionId === T.big)?.MinCountFrom || '').split('.').pop();
    // Why a building is empty is the world's own definition (owner, 2026-12-19: "what makes a building empty is something that can be configured in any specific world").
    const emptyMeaning = definitions.find((d) => d.ClassDefinitionId === T.empty)?.Meaning || null;
    const minSize = sizeField && worldRow[sizeField] != null ? worldRow[sizeField] : null;
    const schools = individuals.filter((p) => schoolIds.has(p.id)).map((s) => {
      const students = people.filter((p) => attends.get(p.id) === s.id).map((p) => p.id);
      const teachers = people.filter((p) => teaches.get(p.id) === s.id).map((p) => p.id);
      // big: drawn big (a bigger building, a parking lot, the BIG sign); bus: the big school's bus runs, and its children wear the bus badge. The bus
      // is the big school's, so with no big school there is none, and with nobody going to school none runs. empty: the EMPTY sign and a bare playground.
      const big = isBig.has(s.id) && shows(T.big) && draws('bigSchool');
      return { id: s.id, label: s.label, image: s.image ?? null, students, teachers, big, bus: big && draws('schoolBus') && draws('goToSchool'), minSize,
        empty: isEmpty.has(s.id) && shows(T.empty) && draws('emptySchool'), emptyMeaning };
    });
    const busOf = new Map(schools.map((s) => [s.id, s.bus]));
    // Every thing that is not a person is a structure on the street, in the cast's order: a school (a place that is known to be one) or,
    // until something says more, a plain building (a place somebody attends that is no school yet). A new kind of structure is a new
    // `kind` here and a way of drawing it in street.js (STRUCTURES).
    // A building is named by its narrower class: a Library, a Courthouse (the classes it is that are not Building itself).
    const kindOf = new Map(individuals.filter((p) => buildingIds.has(p.id)).map((p) => [p.id, world.isA.filter((m) => m.individual === p.id && m.class !== T.building && m.class !== T.school && !drawn.has(m.class)).map((m) => classLabel.get(m.class) || m.class)]));
    const structures = individuals.filter((p) => schoolIds.has(p.id) || places.has(p.id)).map((p) => (schoolIds.has(p.id)
      ? { id: p.id, kind: 'school', label: p.label }
      : { id: p.id, kind: 'building', label: p.label, types: kindOf.get(p.id) || [], workers: people.filter((q) => works.get(q.id) === p.id).map((q) => q.id),
        // Empty is the world's to say (`isA EmptyBuilding`: a building nobody attends), as it is for a school.
        empty: isEmpty.has(p.id) && shows(T.empty) && draws('emptySchool'), emptyMeaning }));
    const grades = valuesOf(T.grade);
    const gradeOf = (id) => { const g = grades.get(id); return g !== undefined && g !== null && g !== '' && Number.isFinite(Number(g)) ? Number(g) : null; };
    return { toSchool: draws('goToSchool'), inactive,
      structures,
      unknowns: unknowns.map((p) => ({ id: p.id, label: p.label, image: p.image ?? null, types: typesOf.get(p.id) || [] })),
      unknown: unknown.map((p) => ({ id: p.id, label: p.label, students: attending.filter((l) => l.object === p.id).map((l) => l.subject) })),
      people: people.map((p) => ({ id: p.id, label: p.label, image: p.image ?? null, bigSchool: atBig.has(p.id) && busOf.get(attends.get(p.id)) === true, student: isCap.has(p.id) && draws('studentCap'),
        color: colorOf.get(p.id) ?? null, grade: gradeOf(p.id), juggler: jugglers.has(p.id), homes: homesOf.get(p.id) })),
      households, nowhere, schools,
      homeOf: Object.fromEntries(homeOf), homeFacts, spouseOf, parents: Object.fromEntries(parentsOf), friends: Object.fromEntries([...friendOf].map(([k, v]) => [k, [...v]])), siblings: Object.fromEntries([...siblingsOf].map(([k, v]) => [k, [...v]])), attends: Object.fromEntries(attends) };
  }
  return { plan };
});
