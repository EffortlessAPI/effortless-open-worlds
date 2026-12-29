// A world grown into a bigger world of the same terms (owner, 2026-12-25: "start with the Pizza-Bites world that doesn't have everything, build a bunch of
// pizzas and facts, and then upgrade them to the bigger world").
//
// Two world files in, one out (worlds/README.md, "Growing a world"). Pure: no rulebook, no rows, nothing of any one world or type of world. The world that
// grows keeps everything it has: who and what is in it, every fact in the order it was said, its closures, its name, its clock, its views, its own words for
// a class. What the bigger world has and it lacks is brought in: classes, kinds of fact, axioms, the classes it works out, its individuals with what it states
// of them, its rule switches, a setting the world does not say.
//
// A TERM IS ONE TERM. A class, a kind of fact, an axiom or a definition that both worlds have under one id has to be the same in both, or the world is not
// grown at all and every difference is said by name (GrowError.differences). The same means:
//   a class         is a kind of the same class (or of none, in both)
//   a kind of fact  is a link or a value in both, of the same datatype, with the same domain and range, one current value, symmetric, transitive, formula
//   an axiom        has the same kind and the same kinds of fact in the same places
//   a definition    says the same of its property and its classes
// Two things are no difference, because the bigger world only says MORE of a term there:
//   which classes a class shares no member with: each pair is a statement of its own, and both worlds' pairs hold (the small world cannot name a class it lacks)
//   a union: the small world's union is the bigger world's, over the classes the small world has (a vegetarian topping is a sauce, a cheese or a vegetable in
//            a kitchen with no herbs); grown, the definition is the bigger world's
// An id that is one kind of thing in one world and another in the other (a class here, an individual there) is a difference too.
//
// A FACT IS THE PERSON'S. Where both worlds hold one individual, the bigger world's facts about it are brought (a topping's spiciness, its price), except a
// value or a link that has one current value and that this world states already: what a person said stands.

export class GrowError extends Error {
  constructor(message, differences) { super(message); this.name = 'GrowError'; this.differences = differences; }
}

const list = (v) => (Array.isArray(v) ? v : []);
const split = (v) => String(v ?? '').split(',').map((x) => x.trim()).filter(Boolean);
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const said = (v) => (v === undefined || v === null || v === '' ? 'nothing' : Array.isArray(v) ? (v.length ? v.join(', ') : 'nothing') : String(v));

// What a kind of fact says, in the columns that make it the kind it is (a label is how it is read, a group where it is listed: neither is the term).
const PROPERTY_SAYS = [['kind', 'kind'], ['datatype', 'datatype'], ['domain', 'domain'], ['range', 'range'], ['formula', 'formula']];
const PROPERTY_FLAGS = [['single', 'has one current value'], ['symmetric', 'is symmetric'], ['transitive', 'is transitive'], ['working', 'is a working']];
const AXIOM_SAYS = ['kind', 'property', 'first', 'second', 'through', 'from'];
// What a definition says of who is a member (worlds/README.md, "Classes the world works out"): every column but how a page shows the class.
const DEFINITION_ONE = ['OnProperty', 'HasValue', 'SomeValuesFrom', 'AllValuesFrom', 'MinCount', 'MinCountFrom', 'OnClass', 'MaxCount', 'CompareValue', 'CompareOp', 'CompareToValue'];
const DEFINITION_FLAGS = ['OnInverse', 'IsClosedWorld'];
const DEFINITION_LISTS = ['IntersectionOf', 'NotIn'];
const axiomId = (a) => a.id ?? (['inverse', 'chain'].includes(a.kind) ? `${a.kind}:${a.property}` : `${a.kind}:${a.property}~${a.first}`);

// What `big` has that `small` lacks, without growing anything: the counts a page says before the gesture. Throws GrowError as `grown` does.
export const growth = (small, big, options) => grown(small, big, options).brought;

// small: the world that grows (a world file, as worldfile.mjs writes one). big: the world it grows into. single(property): whether a kind of fact that
// neither file brings (one of the platform's) has one current value. Returns { file, brought }.
export function grown(small, big, { single = () => false } = {}) {
  const differences = [];
  const differ = (text) => differences.push(text);
  const here = small.name, there = big.name;
  if ((small.type ?? 'Town') !== (big.type ?? 'Town')) {
    throw new GrowError(`${here} is a world of type ${small.type ?? 'Town'} and ${there} of type ${big.type ?? 'Town'}: a world grows into a world of its own type, whose terms are in the same namespace`,
      [`type: ${small.type ?? 'Town'} here, ${big.type ?? 'Town'} in ${there}`]);
  }

  // An id is one kind of thing in both worlds.
  const kindsOf = (file) => new Map([...list(file.classes).map((c) => [c.id, 'a class']), ...list(file.definitions).map((d) => [d.ClassDefinitionId, 'a class the world works out']),
    ...list(file.properties).map((p) => [p.id, 'a kind of fact']), ...list(file.individuals).map((i) => [i.id, 'an individual'])]);
  const mine = kindsOf(small), theirs = kindsOf(big);
  for (const [id, kind] of mine) if (theirs.has(id) && theirs.get(id) !== kind) differ(`${id} is ${kind} here and ${theirs.get(id)} in ${there}`);

  // ---- classes: the bigger world's order, then this world's own
  const myClass = new Map(list(small.classes).map((c) => [c.id, c])), theirClass = new Map(list(big.classes).map((c) => [c.id, c]));
  for (const [id, c] of myClass) {
    const t = theirClass.get(id);
    if (t && (c.subClassOf ?? null) !== (t.subClassOf ?? null)) differ(`the class ${id} is a kind of ${said(c.subClassOf)} here and a kind of ${said(t.subClassOf)} in ${there}`);
  }
  const disjointOf = (id) => [...new Set([...list(myClass.get(id)?.disjointWith), ...list(theirClass.get(id)?.disjointWith)])];
  const classOut = (c) => { const { disjointWith: _, ...rest } = c; const apart = disjointOf(c.id); return apart.length ? { ...rest, disjointWith: apart } : rest; };
  const classes = [...list(big.classes).map((t) => classOut(myClass.get(t.id) ?? t)), ...list(small.classes).filter((c) => !theirClass.has(c.id)).map(classOut)];

  // ---- kinds of fact
  const myProperty = new Map(list(small.properties).map((p) => [p.id, p])), theirProperty = new Map(list(big.properties).map((p) => [p.id, p]));
  for (const [id, p] of myProperty) {
    const t = theirProperty.get(id);
    if (!t) continue;
    for (const [field, words] of PROPERTY_SAYS) if ((p[field] ?? null) !== (t[field] ?? null)) differ(`the ${words} of ${id} is ${said(p[field])} here and ${said(t[field])} in ${there}`);
    for (const [field, words] of PROPERTY_FLAGS) if ((p[field] === true) !== (t[field] === true)) differ(`${id} ${words} ${p[field] === true ? `here and not in ${there}` : `in ${there} and not here`}`);
  }
  const properties = [...list(big.properties).map((t) => myProperty.get(t.id) ?? t), ...list(small.properties).filter((p) => !theirProperty.has(p.id))];

  // ---- axioms
  const myAxiom = new Map(list(small.axioms).map((a) => [axiomId(a), a])), theirAxiom = new Map(list(big.axioms).map((a) => [axiomId(a), a]));
  for (const [id, a] of myAxiom) {
    const t = theirAxiom.get(id);
    if (t && AXIOM_SAYS.some((f) => (a[f] ?? null) !== (t[f] ?? null))) differ(`the axiom ${id} says ${AXIOM_SAYS.map((f) => a[f]).filter((x) => x != null).join(' ')} here and ${AXIOM_SAYS.map((f) => t[f]).filter((x) => x != null).join(' ')} in ${there}`);
  }
  const axioms = [...list(big.axioms).map((t) => myAxiom.get(axiomId(t)) ?? t), ...list(small.axioms).filter((a) => !theirAxiom.has(axiomId(a)))];

  // ---- the classes a world works out
  const myDefinition = new Map(list(small.definitions).map((d) => [d.ClassDefinitionId, d])), theirDefinition = new Map(list(big.definitions).map((d) => [d.ClassDefinitionId, d]));
  // (what the bigger world has and this one lacks: a union here is the bigger world's union less those)
  const lacking = new Set([...theirs.keys()].filter((id) => !mine.has(id)));
  const widened = new Set();
  for (const [id, d] of myDefinition) {
    const t = theirDefinition.get(id);
    if (!t) continue;
    for (const f of DEFINITION_ONE) if (String(d[f] ?? '') !== String(t[f] ?? '')) differ(`the class ${id} says ${f} ${said(d[f])} here and ${said(t[f])} in ${there}`);
    for (const f of DEFINITION_FLAGS) if ((d[f] === true) !== (t[f] === true)) differ(`the class ${id} says ${f} ${d[f] === true ? `here and not in ${there}` : `in ${there} and not here`}`);
    for (const f of DEFINITION_LISTS) if (!sameSet(split(d[f]), split(t[f]))) differ(`the class ${id} says ${f} ${said(split(d[f]))} here and ${said(split(t[f]))} in ${there}`);
    const union = split(d.UnionOf), wider = split(t.UnionOf);
    if (!sameSet(union, wider.filter((c) => !lacking.has(c)))) differ(`the class ${id} is a union of ${said(union)} here and of ${said(wider)} in ${there}`);
    else if (!sameSet(union, wider)) widened.add(id);
  }
  const definitions = [...list(big.definitions).map((t) => (widened.has(t.ClassDefinitionId) ? t : myDefinition.get(t.ClassDefinitionId) ?? t)), ...list(small.definitions).filter((d) => !theirDefinition.has(d.ClassDefinitionId))];

  if (differences.length) {
    throw new GrowError(`${here} cannot grow into ${there}: ${differences.length === 1 ? 'one term is' : `${differences.length} terms are`} not the same in both. ${differences.slice(0, 6).join('; ')}${differences.length > 6 ? `; and ${differences.length - 6} more` : ''}.`, differences);
  }

  // ---- who and what is in the world: this world's own first, as they stand, then the bigger world's
  const have = new Set(list(small.individuals).map((i) => i.id));
  const newcomers = list(big.individuals).filter((i) => !have.has(i.id));
  const individuals = [...list(small.individuals), ...newcomers];
  const taken = new Set([...individuals.map((i) => i.id), ...classes.map((c) => c.id), ...properties.map((p) => p.id), ...definitions.map((d) => d.ClassDefinitionId)]);
  const portraits = [];
  for (const p of [...list(small.portraits), ...list(big.portraits)]) if (!taken.has(p.id)) { taken.add(p.id); portraits.push(p); }

  // ---- the facts: every one of this world's, in the order it was said; then the bigger world's that it does not state
  const one = (id) => (myProperty.get(id) ?? theirProperty.get(id) ? (myProperty.get(id) ?? theirProperty.get(id)).single === true : single(id) === true);
  const key = (f) => JSON.stringify(f), stated = new Set(list(small.facts).map(key));
  const has = new Set(list(small.facts).map(([s, p]) => `${s}|${p}`));
  const facts = [...list(small.facts)];
  for (const f of list(big.facts)) {
    if (stated.has(key(f))) continue;
    if (one(f[1]) && has.has(`${f[0]}|${f[1]}`)) continue;                 // (one current value, and this world says one: what a person said stands)
    stated.add(key(f)); facts.push(f);
  }
  // (a closure is said of one individual: this world's of its own, the bigger world's of the ones it brings)
  const closed = [...list(small.closed), ...list(big.closed).filter(([who]) => !have.has(who))];

  // ---- the switches: a rule the bigger world needs is on; what this world says of a kind stands, and what it does not say is the bigger world's
  const rules = { ...(big.rules ?? {}), ...(small.rules ?? {}) };
  const switchedOn = Object.keys(big.rules ?? {}).filter((r) => big.rules[r] === true && small.rules?.[r] !== true);
  for (const r of switchedOn) rules[r] = true;
  const uses = { ...(big.uses ?? {}) };
  for (const [id, on] of Object.entries(small.uses ?? {})) uses[id] = on;
  // (a kind of fact this world brought and keeps out is out: a file says so by leaving it out of `uses`)
  for (const id of myProperty.keys()) if (small.uses?.[id] !== true) delete uses[id];
  const settings = { ...(big.settings ?? {}), ...(small.settings ?? {}) };
  const newSettings = Object.keys(big.settings ?? {}).filter((k) => !(k in (small.settings ?? {})));
  // (the gear's headings: this world's own, and the bigger world's for what is listed under none of them)
  const grouped = new Set(list(small.groups).flatMap((g) => list(g.picks)));
  const groups = list(small.groups).map((g) => ({ label: g.label, picks: [...list(g.picks)] }));
  for (const g of list(big.groups)) {
    const picks = list(g.picks).filter((p) => !grouped.has(p));
    if (!picks.length) continue;
    const mineOf = groups.find((x) => x.label === g.label);
    if (mineOf) mineOf.picks.push(...picks); else groups.push({ label: g.label, picks });
    for (const p of picks) grouped.add(p);
  }
  const questions = [...list(small.questions), ...list(big.questions).filter((q) => !list(small.questions).some((x) => key(x) === key(q)))];

  const file = { ...small, classes, properties, axioms, definitions, individuals, portraits, facts, closed, rules, uses, settings, groups, questions,
    // (what the grown world can grow into next is what the bigger world can)
    growsInto: list(big.growsInto).filter((id) => id !== small.id) };
  for (const k of ['classes', 'properties', 'axioms', 'definitions', 'portraits', 'closed', 'groups', 'questions', 'growsInto']) if (!file[k].length) delete file[k];
  const brought = {
    into: { id: big.id, name: there },
    classes: list(big.classes).filter((c) => !myClass.has(c.id)).map((c) => c.id),
    properties: list(big.properties).filter((p) => !myProperty.has(p.id)).map((p) => p.id),
    axioms: list(big.axioms).filter((a) => !myAxiom.has(axiomId(a))).map(axiomId),
    definitions: [...list(big.definitions).filter((d) => !myDefinition.has(d.ClassDefinitionId)).map((d) => d.ClassDefinitionId), ...widened],
    widened: [...widened],
    individuals: newcomers.map((i) => i.id),
    facts: facts.length - list(small.facts).length,
    rules: switchedOn, settings: newSettings,
  };
  return { file, brought };
}

// How much a growth brings, as the numbers a sentence says.
export const growthCounts = (brought) => ({ classes: brought.classes.length, properties: brought.properties.length, axioms: brought.axioms.length, definitions: brought.definitions.length,
  individuals: brought.individuals.length, facts: brought.facts, rules: brought.rules.length });
export const bringsNothing = (brought) => Object.values(growthCounts(brought)).every((n) => n === 0) && !brought.settings.length;
