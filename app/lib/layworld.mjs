// A world laid over this build's rulebook files, as their version 1.
//
// A world is what a version says of the world: its facts and its rules (the tables version 1's __meta__ names as
// version-fact-tables and version-rule-tables: the cast, the stated facts, the rule switches, the properties, the
// settings). Everything else of a rulebook (the words of the pages, the stops, the layout, the schema) is the
// build's. So a world saved under one build opens under another: its rows are laid over this build's fields, and a
// field the world's rows do not have (it was added since) keeps what this build's own row says.
//
// It is done to the rulebook FILE, because the file is what everything reads: the app at its start, its three
// engines, its rulebook editors. The candidate rows the rules read are made by the app's one generator (candidates.mjs).
//
// Two callers: a copy of the site that is handed the world it is to run (notes/service-plan.md), and the tests, which start
// from a world of their own (testing/fixtures/) and never from whatever version 1 was last made.
import { Workspace } from './workspace.mjs';
import { syncCandidates } from './candidates.mjs';
import { taxonomyOf, TYPE_OF_BEFORE } from './taxonomy.mjs';

const LISTS = ['version-fact-tables', 'version-rule-tables'];
// The world's clock: fields of the one world row (Graphs), set together (routes/discuss.mjs setClock).
export const CLOCK = ['ClockInstant', 'ClockSetAt', 'ClockIsRunning', 'ClockSpeed'];

// The tables that are the world, as this build's rulebook names them.
export function worldTables(ws) {
  return LISTS.flatMap((key) => {
    const row = ws.get('__meta__', key);
    if (!row) throw new Error(`${ws.hubPath}: its __meta__ has no row ${key}, which says which tables are a world's`);
    return JSON.parse(row.JsonValue);
  });
}

// The rows of __meta__ that are how a world is SHOWN (__meta__ version-view-meta: world-views, the world's own list of views), a part of a saved world
// beside its facts and rules: __meta__ is no world table, so they are laid here, as the world has them. A world that has no such row (saved before it was,
// or a world file that names no views) is laid with no value, and a world that names no views is shown in the views its type suggests (catalog.mjs).
// (They are __meta__ rows and not a table so that every engine runs them as it is: an engine is generated from the rulebook's tables.)
export function viewMeta(ws) {
  const row = ws.get('__meta__', 'version-view-meta');
  return row ? JSON.parse(row.JsonValue) : [];
}
export function layViewMeta(ws, world) {
  for (const key of viewMeta(ws)) {
    if (!ws.get('__meta__', key)) throw new Error(`${ws.hubPath}: __meta__ version-view-meta names ${key}, and its __meta__ has no row ${key}`);
    const theirs = (Array.isArray(world.__meta__?.data) ? world.__meta__.data : []).find((r) => r.MetaKey === key);
    const value = theirs?.JsonValue ?? null;
    if (ws.get('__meta__', key).JsonValue !== value) ws.patch('__meta__', key, { JsonValue: value });
  }
}

// Rows of a world that name a thing or a property the world does not have are no part of it: a competency question about somebody who is not in the world, a
// link of theirs to another vocabulary. They go, as they do when an individual leaves the world (explainer.removeThings). A world can come to hold such rows by
// a mix (the rules of one version over the facts of another); on 2026-12-14 a version saved from such a mix could not be opened again
// ("CompetencyQuestions.Object: Things has no row Martin"). The stated facts are not dropped here: a fact with nothing to stand on is refused, by name
// (syncCandidates' lostStated). Returns what was dropped, as "<table> <key>".
const CAST = ['Things', 'Properties'], CANDIDATES = ['Statements', 'Firings', 'DisjointChecks'];
export function dropOrphans(ws, tables) {
  const dropped = [];
  for (const name of tables) {
    if (CAST.includes(name) || CANDIDATES.includes(name)) continue;
    const t = ws.table(name), links = t.fields.filter((f) => f.type === 'relationship' && CAST.includes(f.relatedTo));
    if (!links.length) continue;
    const orphans = ws.rows(name).filter((row) => links.some((f) => row[f.name] !== null && row[f.name] !== '' && !ws.get(f.relatedTo, row[f.name])));
    if (!orphans.length) continue;
    ws.removeMany(name, orphans.map((row) => row[t.key]));
    dropped.push(...orphans.map((row) => `${name} ${row[t.key]}`));
  }
  return dropped;
}

// Every term of a world has an address in the namespace of the world's TYPE: __meta__ `type-namespaces` is { <WorldType>: { iri, prefix } }, and the
// world row (Graphs.WorldType) says which. The three rows the OWL export reads (model_namespace, model_iri, model_prefix) are set from it each time a
// world is laid, so a Town keeps towns: and an Administration world is exported as admin: (2026-12-19). __meta__ is no world table (worldTables), so it is set here.
export function layNamespace(ws) {
  const row = ws.get('__meta__', 'type-namespaces');
  if (!row) throw new Error(`${ws.hubPath}: its __meta__ has no row type-namespaces, which says the namespace of each type of world`);
  const type = ws.rows('Graphs')[0]?.WorldType || TYPE_OF_BEFORE, namespaces = JSON.parse(row.JsonValue), ns = namespaces[type];
  if (!ns?.iri || !ns?.prefix) throw new Error(`__meta__ type-namespaces has no namespace for the world type ${type} (it has ${Object.keys(namespaces).join(', ')})`);
  const wanted = { model_namespace: ns.iri, model_iri: ns.iri.replace(/#$/, ''), model_prefix: ns.prefix };
  for (const [key, value] of Object.entries(wanted)) if (ws.get('__meta__', key)?.StringValue !== value) ws.patch('__meta__', key, { StringValue: value });
}

// A world describes exactly one world (its one Graphs row), and every row that names a world names that one. Rows put together from two versions
// (a mix, a house dropped on another, facts pulled from a version) may name the world each came from: a version saved while the world row's id was
// "world" (until 2026-12-21) and one saved after, "world". Each such row is the world's of the rows it is laid into. rows: { table: [rows] }.
export function oneWorld(ws, rows) {
  const worlds = rows.Graphs ?? ws.rows('Graphs');
  if (worlds.length !== 1) throw new Error(`A world describes exactly one world, and these rows have ${worlds.length} Graphs rows`);
  const id = worlds[0][ws.table('Graphs').key];
  for (const name of Object.keys(ws.tables)) {
    const links = ws.table(name).fields.filter((f) => f.type === 'relationship' && f.relatedTo === 'Graphs').map((f) => f.name);
    if (!links.length || !Array.isArray(rows[name])) continue;
    if (rows[name].some((r) => links.some((f) => r[f] != null && r[f] !== id))) rows[name] = rows[name].map((r) => (links.some((f) => r[f] != null && r[f] !== id) ? { ...r, ...Object.fromEntries(links.filter((f) => r[f] != null).map((f) => [f, id])) } : r));
  }
  return rows;
}

// Tables of another version laid over the rows of a workspace, with the candidate rows the rules read brought in line: a mix (one version's facts under
// another's rules), a house dropped on another, and each of the four worlds a comparison of two versions computes (lib/compare.mjs) are laid by this one
// function, so what is compared is what opens. sources: a Map of table -> rows; nextCandidate(): the sort order the next candidate fact takes, asked once
// the rows are laid. Returns what syncCandidates says (lostStated: the stated facts left with nobody or no property to stand on, which the caller refuses).
export async function layTablesInto(ws, sources, nextCandidate) {
  ws.replaceAll(oneWorld(ws, Object.fromEntries(Object.keys(ws.tables).map((name) => [name, sources.get(name) ?? ws.rows(name)]))));
  dropOrphans(ws, worldTables(ws));                // what names somebody or something the mix does not have goes
  return syncCandidates(ws, await nextCandidate());
}

// A world laid over the rows of a workspace (ws), in memory: the same as layWorld below without the files. The front lays an admin's house into its own
// running rows this way (routes/front.mjs: an admin's worlds run in the site itself, and its files stay the build's). Returns what was laid.
export function layWorldInto(ws, world) {
  const tables = worldTables(ws);
  const missing = tables.filter((name) => !Array.isArray(world[name]?.data));
  if (missing.length) throw new Error(`The world to lay has no rows for ${missing.join(', ')}: a world is the rows of ${tables.join(', ')}`);
  const rows = { ...ws.data };
  // The platform's own classes (Person, Building, School, Student: rows of Things no world brought) are this BUILD's, whatever the world's rows say of
  // them and whether or not the world has them: a world saved before the platform had Building, and School as a kind of it (2026-12-19), is laid with
  // both, as a world file is (worldfile.mjs takes them from the build too). Without it such a world had a class definition that names a class it lacks.
  // (The platform's own, here and below, is the taxonomy of the world's TYPE, lib/taxonomy.mjs: a town's rows are laid under a town and under no other type.)
  const taxonomy = taxonomyOf(world.Graphs?.data?.[0]?.WorldType || TYPE_OF_BEFORE);
  const platformClasses = taxonomy.Things.map((thing) => ({ ...thing }));
  for (const name of tables) {
    const t = ws.table(name);
    rows[name] = world[name].data.map((theirs) => {
      const ours = ws.get(name, theirs[t.key]);
      // (a field the world's rows do not have keeps the row's value here, a field added since; but whether a class is in its world is the world's
      // own, never the world laid before it: a world saved before classes could be switched out has every class in)
      return Object.fromEntries(t.stored.map((f) => [f, f in theirs ? theirs[f] : name === 'Things' && f === 'IsOutOfOntology' ? null : ours ? ours[f] : null]));
    });
  }
  {
    const t = ws.table('Things'), mine = new Map(platformClasses.map((c) => [c[t.key], c]));
    let last = Math.max(0, ...rows.Things.map((thing) => Number(thing.SortOrder) || 0));
    // (whether the world includes the class, IsOutOfOntology, is the world's own say: the world's row's, and a class the world has no row for is in)
    const worlds = (f) => f === 'SortOrder' || f === 'IsOutOfOntology';
    rows.Things = rows.Things.map((thing) => (mine.has(thing[t.key]) ? Object.fromEntries(t.stored.map((f) => [f, worlds(f) ? thing[f] ?? null : mine.get(thing[t.key])[f] ?? null])) : thing));
    const has = new Set(rows.Things.map((thing) => thing[t.key]));
    for (const c of platformClasses) if (!has.has(c[t.key])) rows.Things.push(Object.fromEntries(t.stored.map((f) => [f, f === 'SortOrder' ? ++last : f === 'IsOutOfOntology' ? null : c[f] ?? null])));
  }
  // What a kind of fact of the platform's own says its subject and its object are (Properties.DomainClass, RangeClass) is this BUILD's wherever the
  // world's own row names no class (owner, 2026-12-19: "Parent of should be a subclass of person", and the spouse link the same): a world saved before
  // the platform said that whoever is a parent or a spouse is a Person is laid with it, as a world file is (worldfile.mjs takes the platform's kinds of
  // fact from the build). A class the world's row does name is the world's own say and stands; a kind of fact the world brought (IsCarried) is the world's.
  // And with the rule that reads it (owner, 2026-12-19, of a world saved that morning with is parent of kept and Domain and range off, whose parents stayed
  // unknown: "Domain and range needs to be turned on so that personhood can be inferred", and "Let's have domain and range having a dependency with parent
  // of"): a domain or a range laid here on a kind of fact the world keeps (not out of its ontology) switches on each required rule whose AxiomColumn names
  // that column, as ticking that kind of fact on the street does (WorldTools.pickOps). A rule the world switched off beside a class its own row named stands.
  {
    const t = ws.table('Properties'), none = (v) => v === null || v === undefined || v === '';
    const mine = new Map(taxonomy.Properties.map((p) => [p[t.key], p]));
    const laidColumns = new Set();
    rows.Properties = rows.Properties.map((p) => {
      const ours = mine.get(p[t.key]);
      if (!ours || p.IsCarried === true) return p;
      const laid = { ...p, DomainClass: none(p.DomainClass) ? ours.DomainClass ?? null : p.DomainClass, RangeClass: none(p.RangeClass) ? ours.RangeClass ?? null : p.RangeClass };
      // How the pages show it (Lineage: which end of the link stands a generation above on the graph; InverseWording) is this build's the same way:
      // a house saved with them blank (owner, 2026-12-19: "Now it's just a grid with every arrow going every which way") stands by generation again.
      for (const c of ['Lineage', 'InverseWording']) if (none(laid[c])) laid[c] = ours[c] ?? null;
      if (p.IsOutOfOntology !== true) for (const c of ['DomainClass', 'RangeClass']) if (none(p[c]) && !none(laid[c])) laidColumns.add(c);
      return laid;
    });
    const list = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);
    if (laidColumns.size) rows.Rules = rows.Rules.map((r) => (r.IsRequired === true && r.IsEnabled !== true && list(r.AxiomColumn).some((c) => laidColumns.has(c)) ? { ...r, IsEnabled: true } : r));
    // A kind of fact of the platform's own that the world has no row for at all (a world saved before the platform had it: a home, 2026-12-25) is this
    // build's row, as a class of the platform's is (above), and so is each axiom of the platform's between kinds the world then has: the world was laid
    // whole, and without them a saved world's homes (upgrades.mjs) would name kinds of fact it does not have.
    const have = new Set(rows.Properties.map((p) => p[t.key]));
    let last = Math.max(0, ...rows.Properties.map((p) => Number(p.SortOrder) || 0));
    for (const [id, ours] of mine) if (!have.has(id)) rows.Properties.push(Object.fromEntries(t.stored.map((f) => [f, f === 'SortOrder' ? ++last : ours[f] ?? null])));
    if (rows.PropertyAxioms) {
      const ta = ws.table('PropertyAxioms'), known = new Set(rows.Properties.map((p) => p[t.key])), axiomIds = new Set(rows.PropertyAxioms.map((a) => a[ta.key]));
      for (const a of taxonomy.PropertyAxioms) {
        if (axiomIds.has(a[ta.key]) || ![a.Property, a.First, a.Second].every((p) => p == null || known.has(p))) continue;
        rows.PropertyAxioms.push(Object.fromEntries(ta.stored.map((f) => [f, a[f] ?? null])));
      }
    }
  }
  // The world's clock (the world row's CLOCK fields, which NOW() in a derived value reads) is this BUILD's when the world's row says nothing of it
  // (owner, 2026-12-20, of a Family Fair saved before the clock: no countdown, "no clock · stopped", a rider who never got off): a world saved, or a
  // world file written, with no clock starts with version 1's, which runs at the time outside it. A clock the world's row does say (stopped, sped up,
  // wound back) is the world's and stands. The four are one clock: laid together or not at all.
  {
    const own = ws.hub.doc.Graphs?.data?.[0], none = (v) => v === null || v === undefined || v === '';
    if (own && rows.Graphs?.length) rows.Graphs = rows.Graphs.map((g) => (CLOCK.every((f) => none(g[f])) && CLOCK.some((f) => !none(own[f])) ? { ...g, ...Object.fromEntries(CLOCK.map((f) => [f, own[f] ?? null])) } : g));
  }
  // The classes a world works out (ClassDefinitions) are the platform's, as this build's file has them, with the world's OWN laid over them: a
  // definition the world wrote or changed is marked IsCarried and wins; one it did not touch is this build's, whatever the build the world was
  // saved under said (a world saved when Empty building was "a school nobody attends" is laid with today's). A copy's file may hold the last
  // world's own definition under a platform's name: then the world's unmarked row stands for the platform's.
  if (ws.tables.ClassDefinitions) {
    const t = ws.table('ClassDefinitions');
    const stored = (row) => Object.fromEntries(t.stored.map((f) => [f, row[f] ?? null]));
    const theirs = Array.isArray(world.ClassDefinitions?.data) ? world.ClassDefinitions.data : [], laid = new Map();
    for (const row of theirs) if (row.IsCarried !== true) laid.set(row[t.key], stored(row));
    for (const row of taxonomy.ClassDefinitions) laid.set(row[t.key], stored(row));
    for (const row of theirs) if (row.IsCarried === true) laid.set(row[t.key], stored(row));
    rows.ClassDefinitions = [...laid.values()].sort((a, b) => (a.SortOrder ?? 0) - (b.SortOrder ?? 0));
  }
  oneWorld(ws, rows);
  ws.replaceAll(rows);
  layNamespace(ws);
  layViewMeta(ws, world);
  const dropped = dropOrphans(ws, tables);
  for (const name of tables) for (const row of ws.rows(name)) ws.checkLinks(name, row);
  const candidates = syncCandidates(ws, Math.max(0, ...ws.rows('Statements').map((r) => r.SortOrder)) + 1);
  if (candidates.lostStated?.length) throw new Error(`The world states ${candidates.lostStated.length} fact(s) about a thing or a property it does not have: ${candidates.lostStated.slice(0, 4).join(', ')}`);
  return { tables, individuals: ws.rows('Things').length, statements: ws.rows('Statements').length, candidates, dropped };
}

// world: a rulebook (each table { data: [rows] }), whole or only its world tables. hubPath: this build's rulebook file,
// written in place. Returns what was laid.
export function layWorld({ hubPath, world }) {
  const ws = new Workspace(hubPath);
  const laid = layWorldInto(ws, world);
  ws.writeFile();
  return laid;
}
