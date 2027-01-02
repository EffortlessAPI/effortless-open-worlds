// A saved world is brought to the platform as it is now, when it is read.
//
// A version's rows never change once saved (they are named by their hash), and the platform moves on: a page gets another address, a
// table another name. So what a version's rows say in the platform's OLD words is said in today's as the rows are read out of the
// database (people.rowsOf, versions.rowsOf), by the upgrades below, in the order they were made. Each is small, says the date and the
// reason, and is held by a test with rows saved before it. Nothing is written back: the saved rows stay what they were, and a Save of the
// upgraded rows is a new version like any other.
//
// This is about a SAVED world's rows only. A page, a route or a file of before gets no alias here or anywhere: it is gone.
//
// rows: { <Table>: [row, ...] }, as a version keeps them. An upgrade returns the rows (it may change them in place).
import { taxonomyOf, TYPE_OF_BEFORE } from './taxonomy.mjs';

const statementId = (s) => [s.Subject, s.Property, s.ObjectThing ?? s.ObjectValue].join('|');

export const UPGRADES = [
  {
    since: '2026-12-22',
    what: 'the pages a view frames lost /v1/ (the previous app is gone): a catalog saved before states them as /v1/admin.html, /v1/concepts.html, /v1/editor.html',
    apply(rows) {
      for (const s of rows.Statements ?? []) {
        if (s.Property !== 'hasPage' || typeof s.ObjectValue !== 'string' || !s.ObjectValue.startsWith('/v1/')) continue;
        s.ObjectValue = s.ObjectValue.slice('/v1'.length);
        s.StatementId = statementId(s);
      }
      return rows;
    },
  },
  {
    since: '2026-12-22',
    what: 'the pages lost /v2/ (there is one app, at the site\'s own addresses): a catalog saved before states a visualizer\'s page as /v2/street/, /v2/graph.html?frame=graph ...',
    apply(rows) {
      for (const s of rows.Statements ?? []) {
        if (s.Property !== 'hasPage' || typeof s.ObjectValue !== 'string' || !s.ObjectValue.startsWith('/v2/')) continue;
        s.ObjectValue = s.ObjectValue.slice('/v2'.length);
        s.StatementId = statementId(s);
      }
      return rows;
    },
  },
  {
    since: '2026-12-22',
    what: 'a town became one type of world: the world row\'s TownId, TownDescription and TownSource are WorldId, WorldDescription and WorldSource, and a built-in world\'s portraits are keyed world:<id> (they were town:<id>)',
    apply(rows) {
      for (const g of rows.Graphs ?? []) {
        for (const [was, now] of [['TownId', 'WorldId'], ['TownDescription', 'WorldDescription'], ['TownSource', 'WorldSource']]) {
          if (was in g) { if (!(now in g)) g[now] = g[was]; delete g[was]; }
        }
      }
      const page = (v) => (typeof v === 'string' && v.startsWith('town:') ? `world:${v.slice('town:'.length)}` : v);
      for (const p of rows.Portraits ?? []) if ('Page' in p) p.Page = page(p.Page);
      for (const thing of rows.Things ?? []) if ('PortraitPage' in thing) thing.PortraitPage = page(thing.PortraitPage);
      return rows;
    },
  },
];

// A person's address of before, as the home it is now: one House a text names, whatever its case and spacing (the same words were one house), with the
// number it begins with and the street that follows (an address that begins with no number is a house with none, on the street it names).
export function homeOfAddress(text) {
  const label = String(text).trim().replace(/\s+/g, ' ');
  const found = /^(\d+)\s+(.+)$/.exec(label), number = found ? Number(found[1]) : null, street = found ? found[2] : label;
  const id = `Home${number ?? ''}${street.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('')}`;
  return { key: label.toLowerCase(), id: /^[A-Za-z]/.test(id) ? id : `Home${id}`, label, number, street };
}
// The kinds of fact a world with homes holds (a world that had addresses keeps them in its ontology): its homes, and the rules that conclude where people live.
export const HOME_KINDS = ['hasHome', 'livesAt', 'keepsHouseAt', 'spouseHome', 'parentHome', 'houseNumber', 'onStreet'];

UPGRADES.push({
  since: '2026-12-25',
  what: 'a home is a thing of the world: a person\'s address (has address, a text of the person) is a House they have home, with its number and street (has house number, is on street); people who said the same words have one home',
  // A saved world's rows: each address a House individual (after the world's last individual), its facts stated, and each person's has home in place of their address.
  apply(rows) {
    const statements = rows.Statements ?? [], said = statements.filter((s) => s.Property === 'hasAddress');
    if (!said.length && !(rows.Properties ?? []).some((p) => p.PropertyId === 'hasAddress')) return rows;
    const current = new Map();
    for (const s of said) if (s.IsStated === true && s.ObjectValue != null && String(s.ObjectValue).trim() && (!current.has(s.Subject) || (s.ActivationSeq ?? 0) > (current.get(s.Subject).ActivationSeq ?? 0))) current.set(s.Subject, s);
    const homes = new Map();
    for (const s of current.values()) { const h = homeOfAddress(s.ObjectValue); if (!homes.has(h.key)) homes.set(h.key, h); }
    const things = rows.Things ?? [], fields = Object.keys(things[0] ?? { ThingId: null, Label: null, Kind: null, SortOrder: null });
    let order = Math.max(0, ...things.map((t) => Number(t.SortOrder) || 0));
    for (const h of homes.values()) if (!things.some((t) => t.ThingId === h.id)) things.push({ ...Object.fromEntries(fields.map((f) => [f, null])), ThingId: h.id, Label: h.label, Kind: 'individual', SortOrder: ++order, IsCarried: false });
    const graph = statements[0]?.Graph ?? 'world', template = Object.fromEntries(Object.keys(statements[0] ?? {}).map((f) => [f, null]));
    let seq = Math.max(0, ...statements.map((s) => Number(s.ActivationSeq) || 0)), sort = Math.max(0, ...statements.map((s) => Number(s.SortOrder) || 0));
    const fact = (subject, property, object, value, like = null) => {
      const s = { ...template, Graph: graph, Subject: subject, Property: property, ObjectThing: object, ObjectValue: value == null ? null : String(value), IsListed: true, IsBuiltIn: like?.IsBuiltIn ?? false, IsDetail: false, IsStated: true,
        ActivationSeq: like?.ActivationSeq ?? ++seq, SortOrder: like?.SortOrder ?? ++sort };
      s.StatementId = statementId(s);
      return s;
    };
    const kept = statements.filter((s) => s.Property !== 'hasAddress');
    for (const h of homes.values()) kept.push(fact(h.id, 'isA', 'House'), ...(h.number != null ? [fact(h.id, 'houseNumber', null, h.number)] : []), fact(h.id, 'onStreet', null, h.street));
    for (const [who, s] of current) kept.push(fact(who, 'hasHome', homeOfAddress(s.ObjectValue).id, null, s));
    rows.Statements = kept;
    if (rows.Properties) {
      rows.Properties = rows.Properties.filter((p) => p.PropertyId !== 'hasAddress');
      for (const p of rows.Properties) if (HOME_KINDS.includes(p.PropertyId)) p.IsOutOfOntology = false;
    }
    return rows;
  },
  // A world file of before (its facts say has address): the same, said as a file's individuals and facts, with its homes' kinds in the world.
  file(file) {
    const facts = Array.isArray(file.facts) ? file.facts : [];
    if (!facts.some((f) => Array.isArray(f) && f[1] === 'hasAddress')) return file;
    const current = new Map();
    for (const f of facts) if (f[1] === 'hasAddress' && f[2] != null && String(f[2]).trim()) current.set(f[0], f[2]);
    const homes = new Map();
    for (const text of current.values()) { const h = homeOfAddress(text); if (!homes.has(h.key)) homes.set(h.key, h); }
    const individuals = [...(file.individuals ?? [])], ids = new Set(individuals.map((i) => i.id));
    for (const h of homes.values()) if (!ids.has(h.id)) individuals.push({ id: h.id, label: h.label });
    const out = [];
    let placed = false;
    for (const f of facts) {
      if (f[1] !== 'hasAddress') { out.push(f); continue; }
      if (placed) continue;
      placed = true;
      for (const h of homes.values()) out.push([h.id, 'isA', 'House'], ...(h.number != null ? [[h.id, 'houseNumber', h.number]] : []), [h.id, 'onStreet', h.street]);
      for (const [who, text] of current) out.push([who, 'hasHome', homeOfAddress(text).id]);
    }
    const uses = { ...(file.uses ?? {}) };
    for (const k of ['livesAt', 'keepsHouseAt', 'spouseHome', 'parentHome']) if (uses[k] !== false) uses[k] = true;
    return { ...file, individuals, facts: out, uses };
  },
});

// The garage worlds' terms are in the garages namespace (2026-12-25; owner: a domain's terms are minted in a namespace of the domain, never in towns). A garage is a
// world of type Garages; one saved before says it is a Town (its terms were towns:<term>). The ids of a term never changed, only the namespace the world's type gives them, so
// a saved world's rows are brought level by the type its world row says (and the namespace rows of its __meta__, when it kept them).
export const GARAGE_WORLDS = ['rosas-garage', 'anns-brakes'];
const GARAGES_NS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/garages#';
UPGRADES.push({
  since: '2026-12-25',
  what: 'a garage is a world of type Garages and its terms are garages:<term> (they were towns:<term>, the world a Town)',
  apply(rows) {
    for (const g of rows.Graphs ?? []) {
      if (GARAGE_WORLDS.includes(g.WorldId) && (!g.WorldType || g.WorldType === 'Town')) {
        g.WorldType = 'Garages';
        for (const m of rows.__meta__ ?? []) {
          if (m.MetaKey === 'model_namespace') m.StringValue = GARAGES_NS;
          if (m.MetaKey === 'model_iri') m.StringValue = GARAGES_NS.replace(/#$/, '');
          if (m.MetaKey === 'model_prefix') m.StringValue = 'garages';
        }
      }
    }
    return rows;
  },
  file(file) {
    return GARAGE_WORLDS.includes(file.id) && (!file.type || file.type === 'Town') ? { ...file, type: 'Garages' } : file;
  },
});

// A world stands on the taxonomy of its type only (2026-12-31, lib/taxonomy.mjs). Until then the town's kinds (is parent of, attends ...; Person, School ...; Big school)
// were laid under every world and switched out where the world did not use them: a pizzeria's saved rows hold a school, and 132 unstated candidate facts of each kind of
// family link between its pizzas. They are not the world's and go, with every row that names them. One the world did use (it is in its ontology, or a fact of it is stated)
// is the world's own from here on: kept, and marked as its own so that it goes out with the world's file.
UPGRADES.push({
  since: '2026-12-31',
  what: "a world that is no Town has no row of the town's taxonomy it never used (they were laid under every world, switched out)",
  apply(rows) {
    const type = rows.Graphs?.[0]?.WorldType || TYPE_OF_BEFORE;
    if (type === TYPE_OF_BEFORE || !Array.isArray(rows.Things) || !Array.isArray(rows.Properties)) return rows;
    const town = taxonomyOf(TYPE_OF_BEFORE), mine = taxonomyOf(type);
    const not = (name, key) => { const have = new Set(mine[name].map((r) => r[key])); return new Set(town[name].map((r) => r[key]).filter((id) => !have.has(id))); };
    const theirs = { classes: not('Things', 'ThingId'), kinds: not('Properties', 'PropertyId'), axioms: not('PropertyAxioms', 'PropertyAxiomId'), definitions: not('ClassDefinitions', 'ClassDefinitionId'), links: not('VocabularyLinks', 'VocabularyLinkId') };
    const statements = rows.Statements ?? [], typeKind = rows.Properties.find((p) => p.PropertyKind === 'type')?.PropertyId;
    const statedKinds = new Set(statements.filter((s) => s.IsStated === true).map((s) => s.Property));
    const statedClasses = new Set(statements.filter((s) => s.IsStated === true && s.Property === typeKind).map((s) => s.ObjectThing));
    const gone = { classes: new Set(), kinds: new Set() };
    rows.Properties = rows.Properties.filter((p) => {
      if (!theirs.kinds.has(p.PropertyId) || p.IsCarried === true) return true;
      if (p.IsOutOfOntology !== true || statedKinds.has(p.PropertyId)) { p.IsCarried = true; return true; }
      gone.kinds.add(p.PropertyId);
      return false;
    });
    // (a class a kind of fact that stays is said of, or one that stays is a kind of, stays with it)
    const needed = new Set(rows.Properties.flatMap((p) => [p.DomainClass, p.RangeClass]).filter(Boolean));
    for (let grew = true; grew;) { grew = false; for (const t of rows.Things) if (t.Kind === 'class' && t.SubClassOf && (needed.has(t.ThingId) || !theirs.classes.has(t.ThingId)) && !needed.has(t.SubClassOf)) { needed.add(t.SubClassOf); grew = true; } }
    rows.Things = rows.Things.filter((t) => {
      if (t.Kind !== 'class' || !theirs.classes.has(t.ThingId) || t.IsCarried === true) return true;
      if (t.IsOutOfOntology !== true || statedClasses.has(t.ThingId) || needed.has(t.ThingId)) { t.IsCarried = true; return true; }
      gone.classes.add(t.ThingId);
      return false;
    });
    // (each rule in the type's own words, where the row still says the town's: under one of the town's headings, lib/taxonomy.mjs Rules)
    const townGroups = new Set(town.PickGroups.map((g) => g.PickGroupId)), words = new Map(mine.Rules.map((r) => [r.RuleId, r]));
    if (Array.isArray(rows.Rules)) rows.Rules = rows.Rules.map((r) => (words.has(r.RuleId) && townGroups.has(r.PickGroup) ? { ...r, ...words.get(r.RuleId) } : r));
    for (const p of rows.Properties) if (p.PropertyKind === 'type' && townGroups.has(p.PickGroup)) p.PickGroup = null;
    if (!gone.kinds.size && !gone.classes.size) return rows;
    if (Array.isArray(rows.ClassDefinitions)) rows.ClassDefinitions = rows.ClassDefinitions.filter((d) => d.IsCarried === true || !theirs.definitions.has(d.ClassDefinitionId));
    const definitionsGone = new Set([...theirs.definitions].filter((id) => !(rows.ClassDefinitions ?? []).some((d) => d.ClassDefinitionId === id)));
    if (Array.isArray(rows.PropertyAxioms)) rows.PropertyAxioms = rows.PropertyAxioms.filter((a) => {
      if (a.IsCarried === true || !theirs.axioms.has(a.PropertyAxiomId)) return true;
      if ([a.Property, a.First, a.Second].some((id) => id != null && gone.kinds.has(id)) || [a.Through, a.From].some((id) => id != null && (gone.classes.has(id) || definitionsGone.has(id)))) return false;
      a.IsCarried = true;
      return true;
    });
    if (Array.isArray(rows.VocabularyLinks)) rows.VocabularyLinks = rows.VocabularyLinks.filter((l) => !theirs.links.has(l.VocabularyLinkId) || !((l.Thing != null && gone.classes.has(l.Thing)) || (l.Property != null && gone.kinds.has(l.Property))));
    if (Array.isArray(rows.Statements)) rows.Statements = rows.Statements.filter((s) => !gone.kinds.has(s.Property) && !(s.Property === typeKind && (gone.classes.has(s.ObjectThing) || definitionsGone.has(s.ObjectThing))));
    return rows;
  },
});

// A ride's limits are read from the boards in force (2027-01-01: a fair filled by hand said 0 cm with no board in force, and counted a board that ended before it
// began below nothing). The four formulas took every board that had ended off the total, begun or not. A world that holds one of them as it was worded before (the
// Fair's terms, taken in or started with) has it as it is now; one a person worded otherwise is theirs.
const FROM = '{{hasBoard.inForceFrom}} <= NOW()', UNTIL = '{{hasBoard.inForceUntil}} <= NOW()', CHECK_FROM = '{{hasRideBoard.inForceFrom}} <= {{checkDoneAt}}', CHECK_UNTIL = '{{hasRideBoard.inForceUntil}} <= {{checkDoneAt}}';
const less = (sum, from, ended) => `${sum}, ${from}) - ${sum}, ${ended})`;
const orNone = (sum) => `=IF(${sum} > 0, ${sum}, BLANK())`;
const MIN_FROM = `{{hasBoard.minHeight}} >= 0, ${FROM}`, MIN = 'SUM({{hasBoard.minHeight}}', MAX = 'SUM({{hasBoard.maxHeight}}', RIDE_MIN = 'SUM({{hasRideBoard.minHeight}}', RIDE_MAX = 'SUM({{hasRideBoard.maxHeight}}';
export const BOARD_FORMULAS = {          // [as it was, as it is]
  minHeightNow: [`=${less(MIN, FROM, UNTIL)}`, `=IF(${less('COUNT({{hasBoard}}', MIN_FROM, `${MIN_FROM}, ${UNTIL}`)} > 0, ${less(MIN, MIN_FROM, `${MIN_FROM}, ${UNTIL}`)}, BLANK())`],
  maxHeightNow: [orNone(less(MAX, FROM, UNTIL)), orNone(less(MAX, FROM, `${FROM}, ${UNTIL}`))],
  rideMinCm: [`=${less(RIDE_MIN, CHECK_FROM, CHECK_UNTIL)}`, `=${less(RIDE_MIN, CHECK_FROM, `${CHECK_FROM}, ${CHECK_UNTIL}`)}`],
  rideMaxLimit: [`=${less(RIDE_MAX, CHECK_FROM, CHECK_UNTIL)}`, `=${less(RIDE_MAX, CHECK_FROM, `${CHECK_FROM}, ${CHECK_UNTIL}`)}`],
};
const boardFormula = (id, formula) => (formula && BOARD_FORMULAS[id]?.[0] === formula ? BOARD_FORMULAS[id][1] : formula);
UPGRADES.push({
  since: '2027-01-01',
  what: "a ride's limits are worked out from the boards that have begun and not ended: one that ended before it began counts for nothing, and with no minimum in force there is none (it was 0)",
  apply(rows) { for (const p of rows.Properties ?? []) if (p.ValueFormula) p.ValueFormula = boardFormula(p.PropertyId, p.ValueFormula); return rows; },
  file(file) { return (file.properties ?? []).some((p) => boardFormula(p.id, p.formula) !== p.formula) ? { ...file, properties: file.properties.map((p) => (p.formula ? { ...p, formula: boardFormula(p.id, p.formula) } : p)) } : file; },
});

// A child too short for a ride rides it with a parent in line beside them, whether or not the ride has a number on the fair's map (2027-01-01). "The same ride" was two
// equal numbers, and a ride put up by hand has none: blank equals nothing, and a child with their parent right ahead of them was turned away. A ride with no number is
// known by what its turns say of it: how long its check, its ride and its way out take, and its minimum at their checks. Worded before, these two are as they are now.
const WITH = '{{parentHasTurn', THE_SAME = (id) => `${WITH}.${id}}} = {{${id}}}`, BESIDE = `${WITH}.checkDoneAt}} >= {{reachesFrontAt}}, ${WITH}.reachesFrontAt}} <= {{checkDoneAt}}`;
const BY_NUMBER = `COUNT(${WITH}}}, ${THE_SAME('turnRideNumber')}, ${BESIDE})`;
export const PARENT_FORMULAS = {          // [as it was, as it is]
  turnRideNumber: ['={{isTurnOn.rideNumber}}', '=SUM({{isTurnOn.rideNumber}})'],
  ridesWithAParent: [`=${BY_NUMBER} > 0`, `=IF({{turnRideNumber}} = 0, COUNT(${WITH}}}, ${['turnRideNumber', 'checkSeconds', 'turnRideSeconds', 'turnExitSeconds', 'rideMinCm'].map(THE_SAME).join(', ')}, ${BESIDE}), ${BY_NUMBER}) > 0`],
};
const parentFormula = (id, formula) => (formula && PARENT_FORMULAS[id]?.[0] === formula ? PARENT_FORMULAS[id][1] : formula);
UPGRADES.push({
  since: '2027-01-01',
  what: "a turn's rider rides with a parent on a ride with no number on the fair's map too: such a ride is known by its timings and its minimum",
  apply(rows) { for (const p of rows.Properties ?? []) if (p.ValueFormula) p.ValueFormula = parentFormula(p.PropertyId, p.ValueFormula); return rows; },
  file(file) { return (file.properties ?? []).some((p) => parentFormula(p.id, p.formula) !== p.formula) ? { ...file, properties: file.properties.map((p) => (p.formula ? { ...p, formula: parentFormula(p.id, p.formula) } : p)) } : file; },
});

export function upgraded(rows) {
  return UPGRADES.reduce((r, u) => u.apply(r), rows);
}
// A world file of before, in today's words: the upgrades that say how a file of their time says what they upgrade (an entry's `file`), in order.
export function upgradedFile(file) {
  return UPGRADES.reduce((f, u) => (u.file ? u.file(f) : f), file);
}
