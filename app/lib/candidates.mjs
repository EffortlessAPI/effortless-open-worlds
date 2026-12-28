// Candidate rows. A formula can decide whether a fact holds, but only for a fact
// that is a row. So every fact a rule could conclude over the cast is a row of
// Statements, every way a rule could conclude it is a row of Firings, and every
// pair the disjoint rule watches is a row of DisjointChecks. This module is the
// ONE place those rows come from: the rulebook file's own candidates are what it
// produces for the seed cast (testing/app/app.test.mjs proves it), and the
// app calls it whenever a thing, a property, its wiring or a literal value is
// added or removed.
//
// It reads only stored rows (Things and their SubClassOf, Properties, PropertyAxioms, FiringKinds,
// Graphs, Statements) and decides nothing about which facts hold: a rule
// application is a row whether or not its premises hold, and the rulebook's
// formulas say in which round it fires.

// A fact's key is what it says: its subject, its property and its object (a thing, or else a value). The admin's
// new row shows the key made from those parts, and a row sent with no key is given it (keyFor).
export const KEY_PARTS = { Statements: { parts: [['Subject'], ['Property'], ['ObjectThing', 'ObjectValue']], separator: '|' } };
const statementId = (s, p, o) => [s, p, o].join(KEY_PARTS.Statements.separator);
// How the admin's new row of a table starts: a fact typed in there is one somebody is stating, so it is listed and
// stated unless its boxes are cleared (unlisted and switched off it is in no list, and looked as if it was not added).
export const NEW_ROW = { Statements: { IsListed: true, IsStated: true } };
// A changed row that the reader did not make: a candidate the rules read (a rule application, a disjointness check),
// or a candidate fact added or taken away with a thing, a property or an axiom. Undo and Redo describe a change by
// the rows that are not these.
export const DERIVED_TABLES = new Set(['Firings', 'DisjointChecks']);
// (a fact nobody stated and no list shows: one the rules read, made by the generator below)
export const isCandidateStatement = (row) => !row.IsStated && !row.IsListed;
export const isDerivedEntry = (e) => DERIVED_TABLES.has(e.table)
  || (e.table === 'Statements' && (e.before === null || e.after === null) && isCandidateStatement(e.before ?? e.after));
// The rows as they stand with no rule application and no check in them (Firings, DisjointChecks: the part of the candidates that is most of them, and that only the rounds of
// reasoning read), the candidate facts kept: what numbers the next fact takes, and which statement is the one current value of its property, are read from these.
// The rows as they stand with no candidate in them: what was stated, what a list shows, and everything that is no candidate. What says which facts are in
// effect (Statements.IsInEffect: stated, and the latest value of a one-value property) reads only these, so the engine that answers it is handed these and
// does not compute the cube of the world's candidates to say it (a world of twelve: 5,300 candidate rows, 170 ms of every change).
export const withoutRuleApplications = (data) => ({ ...data, ...Object.fromEntries([...DERIVED_TABLES].map((name) => [name, []])) });
export const withoutCandidates = (data) => ({ ...data, Statements: data.Statements.filter((r) => !isCandidateStatement(r)),
  ...Object.fromEntries([...DERIVED_TABLES].map((name) => [name, []])) });
// The key of a row of a table whose key is made from its parts; null when a part is still blank.
export function keyFor(table, values) {
  const made = KEY_PARTS[table];
  if (!made) return null;
  const said = made.parts.map((names) => names.map((n) => values[n]).find((v) => v != null && String(v) !== ''));
  return said.some((v) => v === undefined) ? null : said.join(made.separator);
}

// How many individuals a world may have and still be reasoned step by step in the stored rulebook (__meta__ step-by-step-reasoning-up-to; owner,
// 2026-12-19: "we should only need to store the full reasoning for a small subset of the things"). Up to it, every fact a rule could conclude is a
// row here, every way a rule could conclude it is a row of Firings, and the rulebook reasons in rounds: what her page shows, card by card. Past it
// there are no candidate rows at all: Statements holds what was stated (and what was stated and switched off), Firings and DisjointChecks are
// empty, and the world's tables, which the platform writes from those facts and computes on every engine, are where its conclusions are. The
// candidates grow with the cube of the world's size (65 individuals: 600,000 rows, a file of 128 MB), the tables with what holds
// (testing/scale/scale.test.mjs).
export function stepByStepUpTo(ws) {
  const row = ws.rows('__meta__').find((r) => r.MetaKey === 'step-by-step-reasoning-up-to');        // (rows: whatever hands the generator a rulebook has them)
  const n = Number(row?.StringValue);
  if (!row || !Number.isInteger(n) || n < 0) throw new Error('The rulebook says nothing of how big a world is reasoned step by step: __meta__ step-by-step-reasoning-up-to (a whole number) is missing or not a number');
  return n;
}
// A chain through a class (PropertyAxioms.Through: the Family Fair's "is riding" holds through a turn that is on the ride, a class the world works
// out from its clock) has a premise the stored rulebook cannot hold: whether the individual between the two links is of the class, which the world's
// tables compute and the step-by-step form never does (it computes no derived value). So such a chain has no candidate rows, and a world in which one
// has something to go through (a fact of either of its links, or of a kind of fact either follows from, is stated) is reasoned from its tables, however
// small: what its pages show is the tables' (owner, 2026-12-22, of the Fair: step by step until its first turn; notes/the-fair-turns-and-its-board.md).
const said = (v) => v != null && v !== '';
const throughChains = (ws) => ws.rows('PropertyAxioms').filter((a) => a.Kind === 'chain' && said(a.Through));
// A chain FROM a class (PropertyAxioms.From: where people live when nobody states it, "a spouse who states no home lives at the home of the one they are married
// to"; rulebook-to-ontology's ChainFrom) holds only where the individual it begins at is of the class, which is a class the world's tables work out (often in
// the closed world: "has no home stated"). The step-by-step form holds no candidates for it, nor for the kinds only it makes true (onlyByAClassChain), as it
// holds none for a kind a world carries: what such a chain concludes is the world's tables' alone, and the world stays step by step (her page keeps its rounds
// when a child with no home stated is added: the street's homes are the tables' answer, GET /api/world). Unlike a chain THROUGH a class, whose head is a kind
// the step-by-step form reasons about (the Fair's riding), nothing the step-by-step form shows contradicts it.
const isTwoLink = (a) => a.Kind === 'chain' && said(a.Second) && !said(a.Through) && !said(a.From);
function goesThroughSomething(ws) {
  const chains = throughChains(ws);
  if (!chains.length) return false;
  const axioms = ws.rows('PropertyAxioms');
  const feeding = new Set(chains.flatMap((c) => [c.First, c.Second]));
  for (let grew = true; grew;) {          // (a link of the chain follows from its inverse's facts, and from a narrower kind's)
    grew = false;
    for (const a of axioms) {
      const from = a.Kind === 'inverse' && feeding.has(a.Property) ? a.First : a.Kind === 'subproperty' && feeding.has(a.First) ? a.Property : null;
      if (from && !feeding.has(from)) { feeding.add(from); grew = true; }
    }
  }
  return ws.rows('Statements').some((s) => s.IsStated === true && feeding.has(s.Property));
}

// ---- What a candidate fact can be about. A candidate is a row only where nothing STATED rules its fact out (2026-12-25; a world's homes, and a house is no
// person). An individual stated to be of a class rules out every class disjoint with it (Things.DisjointWith, either way, with their kinds); a fact of a
// property cannot be said of an individual its property's domain is ruled out for, nor link to one its range is ruled out for. A property's domain and range
// are its own, its broader kinds', its inverse's turned round, a symmetric one's both ways, and a chain's (its first link's domain, its last link's range): the
// classes a rule would conclude its two ends to be. Such a fact could only hold in a world that contradicts itself (the rules would make a house a Person),
// so it has no row; and an individual of whom such a fact IS stated has every candidate it would have had, so that the rules conclude from it as they always
// did. Without this, a world's four homes made Bremen 1,946 statements and 7,872 rule applications, where the build's tools time out (measured 2026-12-25).
function whatEachCanBe(ws) {
  const things = ws.rows('Things'), props = ws.rows('Properties'), axioms = ws.rows('PropertyAxioms');
  const type = props.find((p) => p.PropertyKind === 'type')?.PropertyId;
  const domain = new Map(props.map((p) => [p.PropertyId, new Set(said(p.DomainClass) ? [p.DomainClass] : [])]));
  const range = new Map(props.map((p) => [p.PropertyId, new Set(said(p.RangeClass) ? [p.RangeClass] : [])]));
  const add = (map, id, from) => { const s = map.get(id); if (!s || !from) return false; const n = s.size; for (const c of from) s.add(c); return s.size > n; };
  for (let grew = true; grew;) {
    grew = false;
    for (const p of props) if (p.IsSymmetric === true) { grew = add(domain, p.PropertyId, range.get(p.PropertyId)) || grew; grew = add(range, p.PropertyId, domain.get(p.PropertyId)) || grew; }
    for (const a of axioms) {
      if (a.Kind === 'inverse') { grew = add(domain, a.Property, range.get(a.First)) || grew; grew = add(range, a.Property, domain.get(a.First)) || grew; }
      else if (a.Kind === 'subproperty') { grew = add(domain, a.Property, domain.get(a.First)) || grew; grew = add(range, a.Property, range.get(a.First)) || grew; }
      else if (a.Kind === 'chain') { grew = add(domain, a.Property, domain.get(a.First)) || grew; grew = add(range, a.Property, range.get(said(a.Second) ? a.Second : a.First)) || grew; }
    }
  }
  const classes = things.filter((t) => t.Kind === 'class');
  const broader = (c) => { const out = []; for (let at = classes.find((t) => t.ThingId === c), seen = new Set(); at && !seen.has(at.ThingId); at = classes.find((t) => t.ThingId === at.SubClassOf)) { seen.add(at.ThingId); out.push(at.ThingId); } return out; };
  const list = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);
  const disjoint = new Map(classes.map((t) => [t.ThingId, new Set()]));
  for (const t of classes) for (const o of list(t.DisjointWith)) { disjoint.get(t.ThingId)?.add(o); disjoint.get(o)?.add(t.ThingId); }
  const stated = ws.rows('Statements').filter((s) => s.IsStated === true);
  const statedClasses = new Map();
  for (const s of stated) if (s.Property === type && s.ObjectThing) (statedClasses.get(s.Subject) || statedClasses.set(s.Subject, new Set()).get(s.Subject)).add(s.ObjectThing);
  const ruled = new Map();
  for (const [who, cs] of statedClasses) {
    const mine = new Set([...cs].flatMap(broader)), out = new Set();
    for (const c of classes) if (broader(c.ThingId).some((b) => [...mine].some((m) => disjoint.get(m)?.has(b)))) out.add(c.ThingId);
    if (out.size) ruled.set(who, out);
  }
  const clash = (who, cs) => [...cs].some((c) => ruled.get(who)?.has(c));
  // What a stated fact can lead the rules to say of its two ends: its own domain and range, and those of every kind it leads to with the same end (a chain's
  // first link leads to the chain's kind from the same subject, its last link to the same object; a narrower kind to its broader; an inverse turned round).
  // Wider than the domain and range above, on purpose: a fact a chain needs another link for may still be the start of a contradiction.
  const leadsDomain = new Map([...domain].map(([p, s]) => [p, new Set(s)])), leadsRange = new Map([...range].map(([p, s]) => [p, new Set(s)]));
  for (let grew = true; grew;) {
    grew = false;
    for (const p of props) if (p.IsSymmetric === true) { grew = add(leadsDomain, p.PropertyId, leadsRange.get(p.PropertyId)) || grew; grew = add(leadsRange, p.PropertyId, leadsDomain.get(p.PropertyId)) || grew; }
    for (const a of axioms) {
      if (a.Kind === 'inverse') {
        grew = add(leadsDomain, a.Property, leadsRange.get(a.First)) || grew; grew = add(leadsRange, a.Property, leadsDomain.get(a.First)) || grew;
        grew = add(leadsDomain, a.First, leadsRange.get(a.Property)) || grew; grew = add(leadsRange, a.First, leadsDomain.get(a.Property)) || grew;
      } else if (a.Kind === 'subproperty') { grew = add(leadsDomain, a.Property, leadsDomain.get(a.First)) || grew; grew = add(leadsRange, a.Property, leadsRange.get(a.First)) || grew; }
      else if (a.Kind === 'chain') { grew = add(leadsDomain, a.First, leadsDomain.get(a.Property)) || grew; grew = add(leadsRange, said(a.Second) ? a.Second : a.First, leadsRange.get(a.Property)) || grew; }
    }
  }
  // An individual of whom a fact is stated that leads the rules to a class its classes rule out: nothing is ruled out for it. The world is on its way to
  // contradicting itself (a house said to be somebody's ancestor), and the rows that let the rules say so, and the check that finds it, must be there.
  for (const s of stated) {
    if (s.Property === type) { if (s.ObjectThing && clash(s.Subject, [s.ObjectThing])) ruled.delete(s.Subject); continue; }
    if (clash(s.Subject, leadsDomain.get(s.Property) ?? [])) ruled.delete(s.Subject);
    if (s.ObjectThing && clash(s.ObjectThing, leadsRange.get(s.Property) ?? [])) ruled.delete(s.ObjectThing);
  }
  return {
    ruledOut: (who) => ruled.get(who) ?? new Set(),
    canBeSubject: (who, p) => !clash(who, domain.get(p) ?? []),
    canBeObject: (who, p) => !clash(who, range.get(p) ?? []),
    canBe: (who, c) => !ruled.get(who)?.has(c),
  };
}

// The kinds of link that only a chain from or through a class makes true (lives at their spouse's home, lives at a parent's home), and the kinds made true
// only by those. The step-by-step form holds no candidates for such a chain, so nothing could
// make one of their facts hold here: they have no candidate rows (a fact of one somebody states is a row, as every stated fact is).
function onlyByAClassChain(ws) {
  const axioms = ws.rows('PropertyAxioms'), out = new Set();
  const makers = (id) => [...axioms.filter((a) => (a.Kind === 'inverse' && a.Property === id) ).map((a) => a.First),
    ...axioms.filter((a) => a.Kind === 'subproperty' && a.First === id).map((a) => a.Property),
    ...axioms.filter((a) => a.Kind === 'chain' && a.Property === id && isTwoLink(a)).map(() => null)];
  for (const a of axioms) if (a.Kind === 'chain' && (said(a.From) || said(a.Through))) out.add(a.Property);
  for (const p of ws.rows('Properties')) if (p.IsSymmetric === true) out.delete(p.PropertyId);
  for (let grew = true; grew;) {
    grew = false;
    for (const p of ws.rows('Properties')) {
      if (out.has(p.PropertyId) || p.IsSymmetric === true) continue;
      const by = makers(p.PropertyId);
      if (by.length && by.every((m) => m !== null && (m === p.PropertyId || out.has(m)))) { out.add(p.PropertyId); grew = true; }
    }
  }
  // (a kind a class chain makes true that something else makes true too keeps its candidates)
  for (const id of [...out]) if (makers(id).some((m) => m === null || (m !== id && !out.has(m)))) out.delete(id);
  return out;
}

// How big a world is, for the step-by-step form: the most individuals that one kind of link a rule reads two facts of (a chain of two that concludes a kind the
// platform models, a transitive kind) can join, after what is ruled out (above). Those rules are what grows with the cube of the world; a world's homes, which no person-to-person link can join, do
// not make it bigger. A world with no such kind is as big as its individuals.
function sizeOf(ws) {
  const individuals = ws.rows('Things').filter((t) => t.Kind === 'individual').map((t) => t.ThingId);
  const props = ws.rows('Properties').filter((p) => p.PropertyKind === 'object' && p.IsCarried !== true);
  const known = new Set(props.map((p) => p.PropertyId));
  const none = onlyByAClassChain(ws);
  const read = new Set([...ws.rows('PropertyAxioms').filter((a) => isTwoLink(a) && [a.Property, a.First, a.Second].every((p) => known.has(p) && !none.has(p))).flatMap((a) => [a.Property, a.First, a.Second]),
    ...props.filter((p) => p.IsTransitive === true && !none.has(p.PropertyId)).map((p) => p.PropertyId)].filter((p) => known.has(p)));
  if (!read.size) return individuals.length;
  const can = whatEachCanBe(ws);
  return Math.max(...[...read].map((p) => individuals.filter((i) => can.canBeSubject(i, p) || can.canBeObject(i, p)).length));
}

// Whether the world is reasoned step by step, and if not why: { stepByStep, individuals, upTo, why: null | 'size' | 'clock' }. The one reading of it.
// `individuals` is the world's size as sizeOf counts it.
export function stepByStepOf(ws) {
  const individuals = sizeOf(ws), upTo = stepByStepUpTo(ws);
  const why = individuals > upTo ? 'size' : goesThroughSomething(ws) ? 'clock' : null;
  return { stepByStep: why === null, individuals, upTo, why };
}
export const isStepByStep = (ws) => stepByStepOf(ws).stepByStep;

export function expectedCandidates(ws) {
  const things = ws.rows('Things');
  const individuals = things.filter((t) => t.Kind === 'individual').map((t) => t.ThingId);
  const stepByStep = isStepByStep(ws);
  const classes = things.filter((t) => t.Kind === 'class').map((t) => t.ThingId);
  const thingIds = new Set(things.map((t) => t.ThingId));
  const properties = ws.rows('Properties');
  const prop = new Map(properties.map((p) => [p.PropertyId, p]));
  const kinds = new Map(ws.rows('FiringKinds').map((k) => [k.FiringKindId, k]));
  const graph = ws.rows('Graphs')[0].GraphId;
  const typeProperties = properties.filter((p) => p.PropertyKind === 'type');
  if (typeProperties.length !== 1) throw new Error(`Expected exactly one property of kind 'type' (class membership), found ${typeProperties.length}`);
  const isA = typeProperties[0].PropertyId;
  const axioms = ws.rows('PropertyAxioms').filter((a) => prop.has(a.Property) && prop.has(a.First) && (a.Second == null || prop.has(a.Second)));
  const axiomsOf = (kind) => axioms.filter((a) => a.Kind === kind);

  // --- Statements: structural candidates, plus every stored fact whose parts still exist.
  const statements = new Map();
  const add = (s, p, o, value) => {
    const id = statementId(s, p, o ?? value);
    if (!statements.has(id)) statements.set(id, { StatementId: id, Graph: graph, Subject: s, Property: p, ObjectThing: o ?? null, ObjectValue: o == null ? value : null });
  };
  // A kind of link a world brought that the platform does not model (Properties.IsCarried) has no candidates: no rule reads it, so nothing could ever
  // switch one on but a person stating it, and stating a fact that has no row makes the row (explainer.stateFact). Only what is stated of it is a row
  // (kept below, as every stored fact is). A world may carry any number of such kinds at the cost of its facts alone; every candidate of a modelled
  // kind is a row each rule reads, and a world of 15 individuals with three carried kinds was 2,400 statements the build's tools timed out on (2026-12-17).
  if (stepByStep) {
    const can = whatEachCanBe(ws);       // (no candidate for a fact a stated fact rules out: a house is no person)
    const none = onlyByAClassChain(ws);      // (no candidates for a kind only a chain from or through a class makes true: above)
    for (const p of properties.filter((x) => x.PropertyKind === 'object' && x.IsCarried !== true && !none.has(x.PropertyId))) {
      for (const s of individuals) if (can.canBeSubject(s, p.PropertyId)) for (const o of individuals) if (s !== o && can.canBeObject(o, p.PropertyId)) add(s, p.PropertyId, o);
    }
    for (const s of individuals) for (const c of classes) if (can.canBe(s, c)) add(s, isA, c);
  }
  const kept = whatEachCanBe(ws), noCandidates = onlyByAClassChain(ws);
  for (const row of ws.rows('Statements')) {
    // A literal fact, or a fact a reader stated outside the structural set (say, about a class).
    const alive = prop.has(row.Property) && thingIds.has(row.Subject) && (row.ObjectThing == null || thingIds.has(row.ObjectThing));
    // (a link between two individuals that nobody ever stated or listed, and that a stated fact now rules out, a house as somebody's parent, goes: it comes back
    // when that fact is taken back. Every other row stays a row, so whatever a person may state has its row to switch on.)
    const said = row.IsStated === true || row.IsListed === true || Number(row.ActivationSeq) > 0 || row.ObjectThing == null || !['object', 'type'].includes(prop.get(row.Property)?.PropertyKind);
    const ruledOut = !said && (prop.get(row.Property)?.PropertyKind === 'type' ? !kept.canBe(row.Subject, row.ObjectThing) : !kept.canBeSubject(row.Subject, row.Property) || !kept.canBeObject(row.ObjectThing, row.Property) || noCandidates.has(row.Property));
    if (alive && !ruledOut) add(row.Subject, row.Property, row.ObjectThing, row.ObjectValue);
  }

  // --- Firings: every way the Properties wiring lets a rule conclude a candidate (none past the step-by-step size: the tables conclude).
  const firings = new Map(), checks = new Map();
  if (!stepByStep) return { Statements: statements, Firings: firings, DisjointChecks: checks };
  const fire = (kind, target, first, second) => {
    if (!statements.has(target) || !statements.has(first) || (second && !statements.has(second))) return;
    const k = kinds.get(kind);
    if (!k) throw new Error(`FiringKinds has no row ${kind}`);
    const id = second ? `${kind}:${first}+${second}>${target}` : `${kind}:${first}>${target}`;
    firings.set(id, { FiringId: id, Kind: kind, Rule: k.Rule, Target: target, First: first, Second: second ?? null });
  };
  // An axiom that reads one fact of a property and concludes one of another: the inverse (the same pair, turned
  // round) and the subproperty (the same pair, of the broader property).
  const others = (kind) => {
    const map = new Map();
    for (const a of axiomsOf(kind)) (map.get(a.Property) || map.set(a.Property, []).get(a.Property)).push(a.First);
    return map;
  };
  const inverseOf = others('inverse'), broaderOf = others('subproperty');
  // A class's broader class (Things.SubClassOf): the subclass rule reads "x is a C" and concludes "x is a D".
  const broaderClass = new Map(things.filter((t) => t.Kind === 'class' && t.SubClassOf && thingIds.has(t.SubClassOf)).map((t) => [t.ThingId, t.SubClassOf]));
  for (const r of statements.values()) {
    const p = prop.get(r.Property);
    const s = r.Subject, o = r.ObjectThing;
    if (o) for (const inverse of inverseOf.get(p.PropertyId) || []) fire('inverse', statementId(o, inverse, s), r.StatementId);
    if (p.IsSymmetric && o) fire('symmetric', statementId(o, p.PropertyId, s), r.StatementId);
    if (o) for (const broader of broaderOf.get(p.PropertyId) || []) fire('subproperty', statementId(s, broader, o), r.StatementId);
    if (p.DomainClass) fire('domain', statementId(s, isA, p.DomainClass), r.StatementId);
    if (p.RangeClass && o) fire('range', statementId(o, isA, p.RangeClass), r.StatementId);
    if (p.PropertyId === isA && o && broaderClass.has(o)) fire('subclass', statementId(s, isA, broaderClass.get(o)), r.StatementId);
  }
  // A rule that reads two facts that meet in the middle: a chain of two properties, and a transitive property,
  // which is the chain of itself with itself. No rule concludes that a thing is linked to itself (her page's
  // reasoner refuses those), so the two ends differ. The middle may be one of the ends: her reasoner does read
  // a link from a thing to itself when a reader stated one, and such a fact is a row only then (fire() skips
  // an application whose premise is no row).
  const twoLinks = [
    ...axiomsOf('chain').filter(isTwoLink).map((g) => ({ kind: 'chain', target: g.Property, first: g.First, second: g.Second })),
    ...properties.filter((p) => p.IsTransitive && p.PropertyKind === 'object').map((p) => ({ kind: 'transitive', target: p.PropertyId, first: p.PropertyId, second: p.PropertyId })),
  ];
  for (const g of twoLinks) {
    for (const a of individuals) for (const b of individuals) for (const c of individuals) {
      if (a !== c) fire(g.kind, statementId(a, g.target, c), statementId(a, g.first, b), statementId(b, g.second, c));
    }
  }

  // --- DisjointChecks: one per disjoint axiom and ordered pair, in the axiom's direction.
  for (const a of axiomsOf('disjoint')) {
    const rule = kinds.get('disjoint');
    if (!rule) throw new Error('FiringKinds has no row disjoint (the rule the disjointness checks answer to)');
    for (const s of individuals) for (const o of individuals) {
      if (s === o) continue;
      const first = statementId(s, a.Property, o);
      if (!statements.has(first) || !statements.has(statementId(s, a.First, o))) continue;      // (a pair a stated fact rules out has no rows to watch)
      const id = `${first}~${a.First}`;
      checks.set(id, { DisjointCheckId: id, Graph: graph, Rule: rule.Rule, First: first, Second: statementId(s, a.First, o) });
    }
  }
  // Two disjoint classes (Things.DisjointWith: a house is no person), one check per pair and individual, where both memberships are rows. The world's tables
  // check the same pairs (ERBCheckSources disjoint-classes), and HermiT reads them as owl:disjointWith: until 2026-12-25 a small world that said a house was
  // somebody's ancestor was consistent here and inconsistent to HermiT.
  const pairs = new Map();
  for (const t of things.filter((x) => x.Kind === 'class')) for (const o of String(t.DisjointWith ?? '').split(/,\s*/).filter(Boolean)) {
    const [c, d] = [t.ThingId, o].sort();
    if (c !== d && classes.includes(d)) pairs.set(`${c}~${d}`, [c, d]);
  }
  if (pairs.size) {
    const rule = kinds.get('disjoint');
    if (!rule) throw new Error('FiringKinds has no row disjoint (the rule the disjointness checks answer to)');
    for (const [c, d] of pairs.values()) for (const s of individuals) {
      const first = statementId(s, isA, c), second = statementId(s, isA, d);
      if (!statements.has(first) || !statements.has(second)) continue;      // (a membership a stated fact rules out has no row to watch)
      const id = `${first}~${d}`;
      checks.set(id, { DisjointCheckId: id, Graph: graph, Rule: rule.Rule, First: first, Second: second });
    }
  }
  return { Statements: statements, Firings: firings, DisjointChecks: checks };
}

// Makes the three tables hold exactly the expected candidates: missing rows are
// added (a new fact starts unlisted and switched off, at the sort order given),
// rows whose things, properties or wiring are gone are removed.
export function syncCandidates(ws, nextSortOrder) {
  if (!Number.isInteger(nextSortOrder)) throw new Error('syncCandidates needs the sort order the next candidate fact takes (Graphs.NextCandidateSortOrder)');
  const expected = expectedCandidates(ws);
  // A stated fact whose subject, property or object is no longer there has no candidate row to stand on: it is removed with the
  // rest, and named here so that whoever laid other rows in (a version's rules over these facts) can refuse instead of losing it.
  const lostStated = ws.rows('Statements').filter((row) => row.IsStated && !expected.Statements.has(row.StatementId)).map((row) => row.StatementId);
  const result = { added: 0, removed: 0, nextSortOrder, lostStated };
  const keyOf = { Statements: 'StatementId', Firings: 'FiringId', DisjointChecks: 'DisjointCheckId' };
  // Dependents first when removing, dependencies first when adding.
  for (const name of ['Firings', 'DisjointChecks', 'Statements']) {
    const gone = ws.rows(name).map((row) => row[keyOf[name]]).filter((id) => !expected[name].has(id));
    result.removed += ws.removeMany(name, gone);
  }
  for (const name of ['Statements', 'Firings', 'DisjointChecks']) {
    const fresh = [...expected[name].values()].filter((row) => !ws.get(name, row[keyOf[name]]));
    const rows = name === 'Statements'
      ? fresh.map((row) => ({ ...row, IsListed: false, IsBuiltIn: false, IsDetail: false, IsStated: false, ActivationSeq: 0, SortOrder: result.nextSortOrder++ }))
      : fresh;
    result.added += ws.insertMany(name, rows);
  }
  return result;
}
