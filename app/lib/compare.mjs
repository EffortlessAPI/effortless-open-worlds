// Two versions of a world compared: what is on record in one and not in the other, which rules and settings differ, and each
// conclusion that differs, under its cause (notes/comparing-versions.md).
//
// A version keeps its facts and its rules apart (__meta__ version-fact-tables: a mix is one version whole, with another's fact
// tables laid over it). So two versions A and B make four worlds: A's facts under A's rules (A itself), A's under B's, B's under
// A's, and B itself. A conclusion that goes where the facts go, whatever the rules, differs because of the facts; one that goes
// where the rules go differs because of the rules; one that only one of the four holds takes both; one that only one lacks would
// have followed from either. Nothing here knows a rule: each world is written as tables by the platform and computed by the
// engine the request names, like the world a page shows, and this module reads the four answers side by side.
//
// Three parts:
//   readingOf   what a version's own rows say, as far as a comparison (and a house's card) reads them: who is in it, what is
//               stated and current, its rules, kinds of fact, definitions and settings. From the default engine's computed rows.
//   sides       the facts side and the rules side of two readings: no world is computed for them.
//   createComparer   the bench the four worlds are laid and computed on (a workspace and a tables engine of its own, never the
//               live rows), with what is kept of them, and the answer.
import { Workspace } from './workspace.mjs';
import { createConcepts } from './concepts.mjs';
import { createTables } from './tables.mjs';
import { createTablesEngine } from './tables-engine.mjs';
import { contentHash } from './versions.mjs';
import { layTablesInto, CLOCK } from './layworld.mjs';

const said = (v) => v !== null && v !== undefined && v !== '';
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const inOrder = (rows) => [...rows].sort((a, b) => (Number(a.SortOrder) || 0) - (Number(b.SortOrder) || 0));
const list = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);

// ------------------------------------------------------------------ what a version's rows say
// tables: every table of the version as the default engine computed it (evaluateRows over its stored rows). Kept small on purpose
// (a reading is kept for every version a person has): of Statements only what is stated and current, with the engine's own labels.
// A fact is on record when the rulebook says so (Statements.IsOnRecord: stated, and the current one of its group, a property that keeps
// one value counting its latest), whether or not its kind of fact is in the ontology: that switch is the rules' side.
const STATED = ['StatementId', 'Subject', 'Property', 'ObjectThing', 'ObjectValue', 'IsListed', 'IsBuiltIn', 'IsDetail', 'IsStated', 'ActivationSeq', 'SortOrder', 'Graph'];
export function readingOf(tables) {
  if (tables.Graphs.length !== 1) throw new Error(`A version's Graphs table holds ${tables.Graphs.length} rows; it describes exactly one world`);
  const kind = new Map(tables.Properties.map((p) => [p.PropertyId, p]));
  return {
    world: tables.Graphs[0],
    things: inOrder(tables.Things), properties: inOrder(tables.Properties), rules: inOrder(tables.Rules),
    axioms: tables.PropertyAxioms, definitions: inOrder(tables.ClassDefinitions), features: inOrder(tables.StreetFeatures ?? []),
    stated: tables.Statements.filter((s) => s.IsOnRecord === true).sort((a, b) => (a.ActivationSeq - b.ActivationSeq) || (a.SortOrder - b.SortOrder))
      .map((s) => ({ row: Object.fromEntries(STATED.map((f) => [f, s[f] ?? null])), id: s.StatementId, subject: s.Subject, subjectLabel: s.SubjectLabel, property: s.Property, words: s.PropertyLabel,
        object: s.ObjectThing ?? null, objectLabel: said(s.ObjectThing) ? s.ObjectLabel : null, value: said(s.ObjectThing) ? null : s.ObjectValue,
        isA: kind.get(s.Property)?.PropertyKind === 'type', single: kind.get(s.Property)?.HasOneCurrentValue === true,
        // (a yes-or-no value said to be true is said by the kind's words alone: "Test drive is done")
        flag: kind.get(s.Property)?.Datatype === 'xsd:boolean' && String(s.ObjectValue) === 'true' })),
  };
}
// A reading as a card says it: a version of a house (routes/versions.mjs), or a world this build ships with (lib/shipped.mjs).
const filled = (v) => v !== null && v !== undefined && v !== '';
export function saysOfReading(r) {
  const world = r.world;
  const switched = r.definitions.filter((d) => filled(d.SwitchField));
  return {
    view: { features: r.features.map((f) => ({ id: f.StreetFeatureId, label: f.Label, on: world[f.SwitchField] !== false })), speed: world.StreetSpeed ?? null, noteClosed: world.StreetNoteIsClosed === true },
    rules: { on: r.rules.filter((x) => x.IsEnabled).map((x) => x.RuleId), off: r.rules.filter((x) => !x.IsEnabled).map((x) => x.RuleId), count: r.rules.length,
      all: r.rules.map((x) => ({ id: x.RuleId, label: x.Label, on: !!x.IsEnabled })),
      properties: r.properties.filter((x) => x.IsOutOfOntology !== true).map((x) => x.PropertyId), propertyCount: r.properties.length,
      defined: switched.map((d) => ({ id: d.ClassDefinitionId, field: d.SwitchField, on: world[d.SwitchField] === true })),
      settings: switched.filter((d) => filled(d.MinCountFrom) && world[d.SwitchField] === true).map((d) => { const field = String(d.MinCountFrom).split('.').pop(); return { id: d.ClassDefinitionId, label: d.Label, field, value: world[field] ?? null }; }) },
    // (type: the type of world, which says what its words call being in it; a world row that says none is a Town, as its field says)
    data: { type: world.WorldType || 'Town', people: r.things.filter((t) => t.Kind === 'individual').map((t) => ({ id: t.ThingId, label: t.Label, kind: t.NodeKind, image: t.PortraitImage ?? null })),
      facts: world.CountOfStatedFacts ?? null, concluded: world.CountOfConclusions ?? null,
      // (each kind of fact the version has on record, with how many: the kind's own count, Properties.CountOfStatedFacts)
      kinds: r.properties.filter((x) => Number(x.CountOfStatedFacts) > 0).map((x) => ({ id: x.PropertyId, label: x.Label, count: Number(x.CountOfStatedFacts) })) },
  };
}

// ------------------------------------------------------------------ the two sides
// Each difference is one item: { side, kind, key, in: 'a' | 'b' | 'both', ...what a page says of it, rows }. `rows` is the difference as rows
// ([{ table, key, a, b, fields? }]: the stored row each version has, or null; with `fields`, only those fields of it), which is how one
// difference alone is tried on a version (decidedBy). Which side an item is on is the table its row is in: a fact table (factTables) travels
// with the facts in a mix, every other table with the rules.
//   facts side:  thing (somebody or something in the world), fact (a stated fact), value (a property that keeps one value, said differently),
//                class (a kind of thing the world brought, left out, or made a kind of something else)
//   rules side:  rule (a rule's switch), kind (a kind of fact in or out of the ontology, or one only one version has), property (what a kind of
//                fact says of itself), axiom, definition (a class the world works out), switch (a definition's switch), setting (the setting a
//                definition reads), clock (the world's clock), type (the type of world)
const PLAIN = ['SortOrder', 'PickGroup', 'Badge', 'Portrait', 'InputName', 'ValueNodeLabel', 'CurrentValueWording', 'RecordKind', 'RecordOrder', 'Lineage', 'InverseWording'];      // how a row is shown, never what it concludes
export function sides(A, B, { hub, factTables }) {
  const stored = (table, row) => (row ? Object.fromEntries(hub.tables[table].stored.map((f) => [f, row[f] ?? null])) : null);
  const differing = (table, a, b) => hub.tables[table].stored.filter((f) => !PLAIN.includes(f) && !same(a[f], b[f]));
  const side = (table) => (factTables.includes(table) ? 'facts' : 'rules');
  const items = [];
  const add = (table, item) => items.push({ side: side(table), ...item });
  const byKey = (rows, key) => new Map(rows.map((r) => [String(r[key]), r]));
  const each = (table, key, a, b, fn) => {
    const inA = byKey(a, key), inB = byKey(b, key);
    for (const [k, row] of inA) fn(k, row, inB.get(k) ?? null);
    for (const [k, row] of inB) if (!inA.has(k)) fn(k, null, row);
  };
  const rowsOf = (table, key, a, b, fields) => [{ table, key, a: stored(table, a), b: stored(table, b), ...(fields ? { fields } : {}) }];
  const only = (a, b) => (a && !b ? 'a' : b && !a ? 'b' : 'both');
  const label = new Map([...B.things, ...A.things].map((t) => [t.ThingId, t.Label]));
  const kindLabel = new Map([...B.properties, ...A.properties].map((p) => [p.PropertyId, p.Label]));

  // who and what is in the world, and the classes it brought
  each('Things', 'ThingId', A.things, B.things, (key, a, b) => {
    const t = a ?? b;
    if (t.Kind === 'individual') { if (!a || !b) add('Things', { kind: 'thing', key, in: only(a, b), label: t.Label, rows: rowsOf('Things', key, a, b) }); return; }
    if (!a || !b) { add('Things', { kind: 'class', key, in: only(a, b), what: 'only', label: t.Label, rows: rowsOf('Things', key, a, b) }); return; }
    const fields = differing('Things', a, b);
    if (fields.includes('IsOutOfOntology')) add('Things', { kind: 'class', key, in: 'both', what: 'uses', label: t.Label, a: a.IsOutOfOntology !== true, b: b.IsOutOfOntology !== true, rows: rowsOf('Things', key, a, b, ['IsOutOfOntology']) });
    const rest = fields.filter((f) => f !== 'IsOutOfOntology');
    if (rest.length) add('Things', { kind: 'class', key, in: 'both', what: 'said', label: t.Label, fields: rest, a: Object.fromEntries(rest.map((f) => [f, label.get(a[f]) ?? a[f] ?? null])), b: Object.fromEntries(rest.map((f) => [f, label.get(b[f]) ?? b[f] ?? null])), rows: rowsOf('Things', key, a, b, rest) });
  });
  // what is stated: a fact one has on record and the other has not; a property that keeps one value, said differently, is one line
  const factOf = (s) => ({ id: s.id, subject: { id: s.subject, label: s.subjectLabel }, property: s.property, words: s.words, isA: s.isA, flag: s.flag,
    object: s.object === null ? null : { id: s.object, label: s.objectLabel }, value: s.value });
  const statedA = new Map(A.stated.map((s) => [s.id, s])), statedB = new Map(B.stated.map((s) => [s.id, s]));
  const group = (s) => `${s.subject}|${s.property}`;
  const onlyA = A.stated.filter((s) => !statedB.has(s.id)), onlyB = B.stated.filter((s) => !statedA.has(s.id));
  const pairedB = new Set();
  let sameFacts = 0;
  for (const s of A.stated) if (statedB.has(s.id)) sameFacts += 1;
  for (const s of onlyA) {
    const other = s.single ? onlyB.find((o) => o.single && group(o) === group(s) && !pairedB.has(o.id)) : null;
    if (other) {
      pairedB.add(other.id);
      add('Statements', { kind: 'value', key: group(s), in: 'both', ...factOf(s), a: s.value ?? s.objectLabel, b: other.value ?? other.objectLabel,
        rows: [{ table: 'Statements', key: s.id, a: s.row, b: { ...s.row, IsStated: false } }, { table: 'Statements', key: other.id, a: { ...other.row, IsStated: false }, b: other.row }] });
    } else add('Statements', { kind: 'fact', key: s.id, in: 'a', ...factOf(s), rows: [{ table: 'Statements', key: s.id, a: s.row, b: { ...s.row, IsStated: false } }] });
  }
  for (const s of onlyB) if (!pairedB.has(s.id)) add('Statements', { kind: 'fact', key: s.id, in: 'b', ...factOf(s), rows: [{ table: 'Statements', key: s.id, a: { ...s.row, IsStated: false }, b: s.row }] });

  // the rules: each rule's switch
  each('Rules', 'RuleId', A.rules, B.rules, (key, a, b) => {
    if (a && b && (a.IsEnabled === true) === (b.IsEnabled === true)) return;
    add('Rules', { kind: 'rule', key, in: only(a, b), label: (a ?? b).Label, a: a ? a.IsEnabled === true : null, b: b ? b.IsEnabled === true : null, rows: rowsOf('Rules', key, a, b, a && b ? ['IsEnabled'] : undefined) });
  });
  // the kinds of fact: in or out of the ontology, one only one version has, and what a kind says of itself
  each('Properties', 'PropertyId', A.properties, B.properties, (key, a, b) => {
    const p = a ?? b;
    if (!a || !b) { add('Properties', { kind: 'kind', key, in: only(a, b), label: p.Label, a: a ? a.IsOutOfOntology !== true : null, b: b ? b.IsOutOfOntology !== true : null, rows: rowsOf('Properties', key, a, b) }); return; }
    const fields = differing('Properties', a, b);
    if (fields.includes('IsOutOfOntology')) add('Properties', { kind: 'kind', key, in: 'both', label: p.Label, a: a.IsOutOfOntology !== true, b: b.IsOutOfOntology !== true, rows: rowsOf('Properties', key, a, b, ['IsOutOfOntology']) });
    const rest = fields.filter((f) => f !== 'IsOutOfOntology');
    if (rest.length) add('Properties', { kind: 'property', key, in: 'both', label: p.Label, fields: rest, a: Object.fromEntries(rest.map((f) => [f, label.get(a[f]) ?? a[f] ?? null])), b: Object.fromEntries(rest.map((f) => [f, label.get(b[f]) ?? b[f] ?? null])), rows: rowsOf('Properties', key, a, b, rest) });
  });
  each('PropertyAxioms', 'PropertyAxiomId', A.axioms, B.axioms, (key, a, b) => {
    if (a && b && !differing('PropertyAxioms', a, b).length) return;
    const x = a ?? b;
    add('PropertyAxioms', { kind: 'axiom', key, in: only(a, b), axiom: x.Kind, label: kindLabel.get(x.Property) ?? x.Property, first: kindLabel.get(x.First) ?? x.First ?? null, second: kindLabel.get(x.Second) ?? x.Second ?? null,
      through: said(x.Through) ? label.get(x.Through) ?? x.Through : null, rows: rowsOf('PropertyAxioms', key, a, b) });
  });
  // the classes the world works out: the definition itself, its switch, and the setting it reads (a row names both fields of the world row)
  const worldKey = (r) => r.world[hub.tables.Graphs.key];
  const worldRows = (fields) => [{ table: 'Graphs', key: worldKey(A), a: stored('Graphs', A.world), b: stored('Graphs', B.world), fields }];
  const seen = new Set();
  each('ClassDefinitions', 'ClassDefinitionId', A.definitions, B.definitions, (key, a, b) => {
    const d = a ?? b;
    if (!a || !b || differing('ClassDefinitions', a, b).length) add('ClassDefinitions', { kind: 'definition', key, in: only(a, b), label: d.Label, a: a?.Meaning ?? null, b: b?.Meaning ?? null, rows: rowsOf('ClassDefinitions', key, a, b) });
    if (said(d.SwitchField) && !seen.has(d.SwitchField) && (A.world[d.SwitchField] === true) !== (B.world[d.SwitchField] === true)) {
      seen.add(d.SwitchField);
      add('Graphs', { kind: 'switch', key: d.SwitchField, in: 'both', label: d.Label, a: A.world[d.SwitchField] === true, b: B.world[d.SwitchField] === true, rows: worldRows([d.SwitchField]) });
    }
    const setting = said(d.MinCountFrom) ? String(d.MinCountFrom).split('.').pop() : null;
    if (setting && !seen.has(setting) && !same(A.world[setting], B.world[setting]) && (A.world[d.SwitchField] === true || B.world[d.SwitchField] === true)) {
      seen.add(setting);
      add('Graphs', { kind: 'setting', key: setting, in: 'both', label: d.Label, a: A.world[setting] ?? null, b: B.world[setting] ?? null, rows: worldRows([setting]) });
    }
  });
  // the world's clock (four fields of the world row, one clock), and the type of world
  if (CLOCK.some((f) => f in A.world || f in B.world) && CLOCK.some((f) => !same(A.world[f], B.world[f]))) {
    const clock = (w) => ({ instant: w.ClockInstant ?? null, setAt: w.ClockSetAt ?? null, running: w.ClockIsRunning === true, speed: w.ClockSpeed ?? null });
    add('Graphs', { kind: 'clock', key: 'clock', in: 'both', a: clock(A.world), b: clock(B.world), rows: worldRows(CLOCK) });
  }
  if (!same(A.world.WorldType, B.world.WorldType)) add('Graphs', { kind: 'type', key: 'WorldType', in: 'both', a: A.world.WorldType ?? null, b: B.world.WorldType ?? null, rows: worldRows(['WorldType']) });

  return { facts: items.filter((i) => i.side === 'facts'), rules: items.filter((i) => i.side === 'rules'), sameFacts };
}

// ------------------------------------------------------------------ the conclusions of the four worlds, side by side
// One world's answer (tablesEngine.facts) as what holds in it, by a key that is the same in every world: a link, a class membership and a
// stated value are there or not (true); a value a formula computes is its value. The key of a fact that can be stated is the id the stored
// rulebook gives the statement (subject|property|object), so a reading says whether it is on record.
function holdings(facts, typeProperty) {
  const held = new Map();
  for (const l of facts.links) held.set(`${l.subject}|${l.property}|${l.object}`, { kind: 'link', term: l.property, subject: l.subject, object: l.object, words: l.words, stated: l.stated, value: true });
  for (const c of facts.classes) held.set(`${c.individual}|${typeProperty}|${c.class}`, { kind: 'class', term: c.class, subject: c.individual, object: c.class, words: c.words, stated: c.stated, value: true });
  for (const v of facts.values) {
    if (v.derived) held.set(`${v.individual}|${v.property}|=`, { kind: 'value', term: v.property, subject: v.individual, words: v.words, derived: true, stated: false, value: v.value });
    else held.set(`${v.individual}|${v.property}|${v.value}`, { kind: 'value', term: v.property, subject: v.individual, words: v.words, said: v.value, stated: true, value: true });
  }
  for (const c of facts.checks) held.set(`check|${c.kind}|${c.terms}|${c.subject}|${c.object ?? ''}`, { kind: 'check', term: c.kind, terms: c.terms, subject: c.subject, object: c.object ?? null, stated: false, value: true });
  return held;
}
// The cause of one difference, read off the four worlds (aa and bb differ; ab is A's facts under B's rules, ba B's facts under A's).
function causeOf(aa, ab, ba, bb) {
  if (ab === undefined || ba === undefined) return null;                    // a pairing that could not be laid: no cause can be told
  if (same(ab, aa) && same(ba, bb)) return 'facts';
  if (same(ab, bb) && same(ba, aa)) return 'rules';
  if (!same(ab, ba)) return 'both';
  // (ab and ba agree, with one of the two versions: a yes-or-no conclusion that only one world holds takes both; one that only one world lacks follows from either)
  const holds = (v) => v !== null && v !== false;
  const lone = same(ab, aa) ? bb : aa;                                       // the world that stands alone against the other three
  return holds(lone) ? 'both' : 'either';
}
export function conclusions({ aa, ab, ba, bb }, A, B) {
  const typeProperty = [...A.properties, ...B.properties].find((p) => p.PropertyKind === 'type')?.PropertyId ?? 'isA';
  const H = Object.fromEntries(Object.entries({ aa, ab, ba, bb }).map(([k, w]) => [k, w.error ? null : holdings(w, typeProperty)]));
  const onRecord = { a: new Set(A.stated.map((s) => s.id)), b: new Set(B.stated.map((s) => s.id)) };
  const label = new Map([...B.things, ...A.things].map((t) => [t.ThingId, t.Label]));
  const definitions = new Map([...B.definitions, ...A.definitions].map((d) => [d.ClassDefinitionId, d]));
  const properties = new Map([...B.properties, ...A.properties].map((p) => [p.PropertyId, p]));
  const cell = (world, key) => (H[world] === null ? undefined : H[world].get(key)?.value ?? null);
  // (the values each version has on record of one thing in one kind of fact: an engine may spell a value its own way, a time above all, so a stated value
  // is matched to the record by whose it is and of which kind, never by its spelling)
  const valuesSaid = (R) => { const m = new Map(); for (const s of R.stated) if (s.object === null) { const g = `${s.subject}|${s.property}`; m.set(g, [...(m.get(g) ?? []), s.id].sort()); } return m; };
  const saidIn = { a: valuesSaid(A), b: valuesSaid(B) };
  const lines = [];
  let sameCount = 0;
  for (const key of new Set([...H.aa.keys(), ...H.bb.keys()])) {
    const inA = H.aa.get(key), inB = H.bb.get(key), e = inA ?? inB;
    const a = inA?.value ?? null, b = inB?.value ?? null;
    if (same(a, b)) { if (!(inA?.stated && inB?.stated)) sameCount += 1; continue; }
    // a fact on record in one version and not in the other is the facts side's own line, not a conclusion
    const stated = (inA ?? inB).stated === true;
    if (e.kind === 'value' && !e.derived) { const g = `${e.subject}|${e.term}`; if (!same(saidIn.a.get(g) ?? [], saidIn.b.get(g) ?? [])) continue; }
    else if (stated && e.kind !== 'check' && !(onRecord.a.has(key) && onRecord.b.has(key)) && (inA ? onRecord.a.has(key) : onRecord.b.has(key))) continue;
    const cells = { aa: a, ab: cell('ab', key), ba: cell('ba', key), bb: b };
    const p = properties.get(e.term);
    lines.push({ key, kind: e.kind, term: e.term, words: e.kind === 'class' ? definitions.get(e.term)?.Label ?? label.get(e.term) ?? e.words : e.words,
      subject: { id: e.subject, label: label.get(e.subject) ?? e.subject }, object: e.object === null || e.object === undefined ? null : { id: e.object, label: e.kind === 'class' ? definitions.get(e.object)?.Label ?? label.get(e.object) ?? e.object : label.get(e.object) ?? e.object },
      ...(e.kind === 'value' && !e.derived ? { said: e.said } : {}), ...(e.kind === 'check' ? { terms: e.terms } : {}),
      defined: e.kind === 'class' && definitions.has(e.term), working: p?.IsAWorking === true, onRecord: stated,
      holds: e.derived ? null : inA ? 'a' : 'b', a, b, cells, cause: causeOf(cells.aa, cells.ab, cells.ba, cells.bb),
      order: [e.kind === 'class' ? (definitions.has(e.term) ? 0 : 1) : e.kind === 'link' ? 2 : e.kind === 'check' ? 3 : 4, Number((definitions.get(e.term) ?? p)?.SortOrder) || 0] });
  }
  const by = (x, y) => x.order[0] - y.order[0] || x.order[1] - y.order[1] || String(x.subject.label).localeCompare(String(y.subject.label)) || String(x.key).localeCompare(String(y.key));
  return { lines: lines.sort(by).map(({ order, ...l }) => l), same: sameCount };
}

// ------------------------------------------------------------------ the bench
// hubPath: this build's rulebook file. liveHub(): the rulebook the running app holds (the bench reads the same file again when it changed).
// defaultEngine(): the engine that computes rows that are not the live ones (evaluateRows), which says which stated facts are in effect.
// The rest is what the live tables engine is made with (core/rows.mjs), so the four worlds are computed by the very code that computes the world a page shows.
const SCHEMA = 'world_tables_compare';
const KEEP = 80, TRIALS = 8;
export function createComparer({ hubPath, liveHub, defaultEngine, projectDir, workDir, effortless, databaseUrl, engineRows, text }) {
  let bench = null, pinned = null;
  const kept = new Map();                   // a world's answer, by the rulebook file's hash, the hash of the rows it was laid as, and the engine
  // The bench: a workspace of the comparison's own holding this build's rows, and a tables engine over it.
  function benchNow() {
    if (bench && bench.ws.hub.hash === liveHub().hash) return bench;
    const ws = new Workspace(hubPath);
    let evaluated = null;
    const computed = async () => { if (!evaluated || evaluated.version !== ws.version) evaluated = { version: ws.version, tables: await defaultEngine().evaluateRows(ws.data) }; return evaluated.tables; };
    // (the stored rulebook's engine, as far as writing the tables asks it: which facts are in effect and the next numbers; computed rows as the default engine says them)
    const stored = { read: async (table, fields) => { const rows = (await computed())[table]; if (!rows) throw new Error(`The default engine computed no table ${table}`); return rows.map((r) => Object.fromEntries((fields ?? Object.keys(r)).map((f) => [f, r[f] ?? null]))); } };
    const concepts = createConcepts({ ws });
    const tablesEngine = createTablesEngine({ tables: createTables({ concepts, owl: null }), ws, projectDir, workDir, effortless, databaseUrl, engineRows, schema: SCHEMA, instant: () => pinned });
    bench = { ws, initial: ws.snapshot(), stored, computed, tablesEngine };
    kept.clear();
    return bench;
  }
  const factTables = () => { const row = bench.ws.get('__meta__', 'version-fact-tables'); if (!row?.JsonValue) throw new Error('The rulebook\'s __meta__ has no row version-fact-tables: it says which tables are the facts a version holds'); return JSON.parse(row.JsonValue); };
  const nextCandidate = () => Math.max(0, ...bench.ws.rows('Statements').map((r) => Number(r.SortOrder) || 0)) + 1;

  // One world laid on the bench: Y's rows whole (laid by `lay`, as the caller's versions are opened), X's fact tables over them when X is another
  // version, then any patch (one difference tried alone: the rows of an item of `sides`, as the other version has them). Returns the hash of what was laid.
  async function layWorld({ facts: X, rules: Y, lay, patch = null, as = null }) {
    const { ws, initial } = bench;
    ws.restore({ ...initial, data: structuredClone(initial.data) });
    await lay(ws, Y.rows);
    if (X !== Y) {
      const tables = factTables();
      const { lostStated } = await layTablesInto(ws, new Map(tables.filter((t) => Array.isArray(X.rows[t])).map((t) => [t, X.rows[t]])), nextCandidate);
      if (lostStated.length) throw new Error(text('compare-cannot-lay', { count: lostStated.length, facts: lostStated.slice(0, 4).join(', ') + (lostStated.length > 4 ? ', ...' : '') }));
    }
    if (patch) {
      for (const r of patch) {
        const to = r[as], had = ws.get(r.table, r.key);
        if (r.fields) { if (had) ws.patch(r.table, r.key, Object.fromEntries(r.fields.map((f) => [f, to?.[f] ?? null]))); }
        else if (to === null) { if (had) ws.remove(r.table, r.key); }
        else if (had) ws.patch(r.table, r.key, Object.fromEntries(Object.entries(to).filter(([f]) => f !== ws.table(r.table).key)));
        else ws.insert(r.table, to);
      }
      const { lostStated } = await layTablesInto(ws, new Map(), nextCandidate);
      if (lostStated.length) throw new Error(`the stated facts ${lostStated.slice(0, 4).join(', ')} are left with nothing to stand on`);
    }
    return contentHash(ws.hub, ws.data);
  }
  // That world's answer on one engine: laid, written as tables and computed, unless a world that says the same was computed before.
  async function worldOf(pairing, engineId) {
    const hash = await layWorld(pairing), key = `${bench.ws.hub.hash}:${hash}:${engineId}`;
    if (kept.has(key)) return kept.get(key);
    const f = await bench.tablesEngine.facts(bench.stored, engineId);
    const world = { hash, links: f.links, classes: f.classes, values: f.values, checks: f.checks, totals: f.totals, ms: f.ms, at: f.clock?.at ?? null, running: f.clock?.running === true };
    // (a world whose clock runs says something else every second: it is computed at the comparison's one instant and never kept)
    if (!world.running) { kept.set(key, world); if (kept.size > KEEP) kept.delete(kept.keys().next().value); }
    return world;
  }

  let line = Promise.resolve();
  const inTurn = (fn) => { const run = line.catch(() => {}).then(fn); line = run; return run; };

  // a, b: { rows (the version's stored rows, every table of this build), reading (readingOf them) }. engineId: the engine that computes the four.
  // lay(ws, rows): how one of the caller's versions is laid whole (a house as it is opened; a version of the open world as Switch lays it).
  // drawn: the terms the world's views draw (the catalog's widget bindings), or null.
  async function compare({ a, b, engineId, lay, drawn = null }) {
    return inTurn(async () => {
      benchNow();
      const started = Date.now();
      pinned = new Date(Math.floor(started / 1000) * 1000).toISOString();
      const world = async (X, Y) => { try { return await worldOf({ facts: X, rules: Y, lay }, engineId); } catch (e) { return { error: e.message }; } };
      const aa = await world(a, a), bb = await world(b, b);
      for (const [name, w] of [['first', aa], ['second', bb]]) if (w.error) throw new Error(`The ${name} of the two versions could not be computed: ${w.error}`);
      const differ = aa.hash !== bb.hash;
      const ab = differ ? await world(a, b) : aa, ba = differ ? await world(b, a) : bb;
      const record = sides(a.reading, b.reading, { hub: bench.ws.hub, factTables: factTables() });
      const found = conclusions({ aa, ab, ba, bb }, a.reading, b.reading);
      // (a fact on record in one version only, which the other version holds all the same: a rule concludes it there)
      const heldIn = { a: holdingsOf(aa, a.reading, b.reading), b: holdingsOf(bb, a.reading, b.reading) };
      for (const item of record.facts) if (item.kind === 'fact') item.concludedAnyway = heldIn[item.in === 'a' ? 'b' : 'a'].has(item.key);

      // The headline: what the world itself works out (a class one of its ClassDefinitions rows defines) and, when any of those is one its views draw, only those.
      const worked = found.lines.filter((l) => l.defined);
      const shown = drawn ? worked.filter((l) => drawn.has(l.term)) : [];
      const headline = (shown.length ? shown : worked).map((l) => ({ ...l, decidedBy: null }));
      // Which difference decides each: its cause names a side (both names the two); one difference there is the one; several are each tried alone, on the
      // version that holds the line (a value: on A), as the other version has that row. One that changes the line alone decides it.
      const trials = new Map();
      for (const h of headline) {
        const at = h.holds ?? 'a', from = at === 'a' ? a : b, to = at === 'a' ? 'b' : 'a';
        const items = h.cause === 'facts' ? record.facts : h.cause === 'rules' ? record.rules : h.cause === 'both' ? [...record.facts, ...record.rules] : [];
        if (!items.length) continue;
        if (items.length === 1) { h.decidedBy = { items: items.map((i) => i.key), how: 'alone' }; continue; }
        if (items.length > TRIALS) { h.decidedBy = { items: [], how: 'many', count: items.length }; continue; }
        const alone = [];
        for (const item of items) {
          const id = `${at}:${item.side}:${item.kind}:${item.key}`;
          if (!trials.has(id)) trials.set(id, await (async () => { try { return holdingsOf(await worldOf({ facts: from, rules: from, lay, patch: item.rows, as: to }, engineId), a.reading, b.reading); } catch (e) { return null; } })());
          const tried = trials.get(id);
          if (tried && !same(tried.get(h.key)?.value ?? null, at === 'a' ? h.a : h.b)) alone.push(item.key);
        }
        h.decidedBy = alone.length ? { items: alone, how: 'alone' } : { items: items.map((i) => i.key), how: 'together' };
      }
      const summary = (w, facts, rules) => (w.error ? { facts, rules, error: w.error } : { facts, rules, hash: w.hash, stated: w.totals.CountOfStatedFacts, concluded: w.totals.CountOfConclusions, contradictions: w.totals.CountOfContradictions, consistent: w.totals.IsConsistent !== false,
        holds: headline.filter((h) => h.holds !== null).map((h) => h.key).filter((key) => (holdingsOf(w, a.reading, b.reading).get(key)?.value ?? null) !== null) });
      return { engine: engineId, ms: Date.now() - started, at: [aa, ab, ba, bb].some((w) => w.running) ? pinned : null, same: !differ,
        // (isA: the words of the kind of fact that says what somebody is, for a line that says a class: "is a")
        isA: [...a.reading.properties, ...b.reading.properties].find((p) => p.PropertyKind === 'type')?.Label ?? null,
        record: { facts: record.facts.map(plain), same: record.sameFacts }, rules: { differ: record.rules.map(plain) },
        conclusions: { same: found.same, lines: found.lines }, headline,
        worlds: { aa: summary(aa, 'a', 'a'), ab: summary(ab, 'a', 'b'), ba: summary(ba, 'b', 'a'), bb: summary(bb, 'b', 'b') } };
    });
  }
  const plain = ({ rows, ...item }) => item;          // (an item's rows are how it is tried alone, here: a page reads the rest)
  const holdingsOf = (world, A, B) => holdings(world, [...A.properties, ...B.properties].find((p) => p.PropertyKind === 'type')?.PropertyId ?? 'isA');

  // What one version says on its own: how many facts it states and how many follow, as the world's tables count them (the count every page of the world
  // shows, and the comparison's own for that version). Computed as a world of a comparison is (the version's facts under its own rules), in the same line,
  // and kept the same way: by the hash of the rows it was laid as. v: { rows }; lay: how the version is laid whole.
  async function follows({ v, engineId, lay }) {
    return inTurn(async () => {
      benchNow();
      pinned = new Date(Math.floor(Date.now() / 1000) * 1000).toISOString();
      const w = await worldOf({ facts: v, rules: v, lay }, engineId);
      return { hash: w.hash, stated: w.totals.CountOfStatedFacts, concluded: w.totals.CountOfConclusions };
    });
  }

  return { compare, follows };
}
