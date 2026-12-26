// The versions of the rulebook: the list and Switch (mount), and, registered after the front's routes where they always were,
// Pull facts, the world's resets, Reset to version 1 and Make v1 (mountPullAndReset). What a version says of its world is
// computed here too (saysOf, sinceOf), for the versions page and for home.
import { syncCandidates } from '../lib/candidates.mjs';
import { contentHash, NAME_KEY } from '../lib/versions.mjs';
import { readingOf, sides } from '../lib/compare.mjs';
import { ws, versions, engines, explainer, runningEngine, runOn, engineOf, fill, worldRow, layRows } from '../core/rows.mjs';
import { first, remember, versionList, route, write, takeFiles, conflict, pendingVersion, saveConceptFile, hubName } from '../core/state.mjs';

// ------------------------------------------------------------------ versions: switch to any, or back to only version 1
// Switching to a version loads what it says into the rows: version 1 from the rulebook file, a later
// one from the database. No file is written. Its facts are laid over the rulebook's current schema,
// as an Excel import's are (a table the version lacks keeps its rows).
async function becomeVersion(n, engine) {
  const theirs = n === 1 ? first.rows : await versions.read(n);
  ws.replaceAll(Object.fromEntries(Object.keys(ws.tables).map((name) => [name, theirs[name] ?? ws.rows(name)])));
  syncCandidates(ws, (await explainer.nextNumbers(engine)).candidate);
  ws.settle(n);
  engines.forgetSchema();
}
// Take a version's facts, or its rules, and keep the other half as it is now: "Take data" and "Take rules" on the versions page
// (owner, 2026-12-10: take the data from the current situation and apply different rules from a version, or the other way round).
// Which tables are the facts and which the rules are rows of version 1's __meta__ (version-fact-tables, version-rule-tables):
// a version's other tables (the words, the layout) are untouched. The result is unsaved changes, like an Excel import: its hash is
// the new combination's, and Save names it as the next version (or goes to the version that already says the same).
// A saved world is three parts (owner, 2026-12-19): its facts, its rules, and how it is SHOWN (version-view-fields: the fields of the one world row that
// the street's switches, speed and note live in). The rules are the rule tables less those fields; the view is only those fields.
const PARTS = { data: 'version-fact-tables', rules: 'version-rule-tables', view: 'version-view-fields' };
const WORLD_TABLE = 'Graphs';
const partList = (part) => {
  const key = PARTS[part], declared = first.rows.__meta__.find((r) => r.MetaKey === key);
  if (!declared) throw new Error(`The rulebook's __meta__ has no row ${key}: it says which ${part === 'view' ? 'fields of the world row' : 'tables'} are the ${part} a version holds`);
  return JSON.parse(declared.JsonValue);
};
// One part of a world, as { table: rows }, taken from `theirs` and laid over `base` (the rows the world has now: the rest of the world row stays base's).
// data: the fact tables. rules: the rule tables, the world row keeping base's view fields. view: the world row with only the view fields from theirs.
// The view is also the rows of __meta__ that say how the world is shown (__meta__ version-view-meta: world-views, the world's own list of views): a version
// that has no such row (saved before it was) names no views, so it is shown in the ones its type suggests.
const viewMetaList = () => { const declared = first.rows.__meta__.find((r) => r.MetaKey === 'version-view-meta'); return declared ? JSON.parse(declared.JsonValue) : []; };
const viewMetaOf = (theirs, base) => base.__meta__.map((r) => (viewMetaList().includes(r.MetaKey) ? { ...r, JsonValue: theirs.__meta__?.find((x) => x.MetaKey === r.MetaKey)?.JsonValue ?? null } : r));
function partTables(part, theirs, base) {
  const fields = partList('view');
  const world = (a, b) => { const row = { ...a[WORLD_TABLE][0] }; for (const f of fields) row[f] = b[WORLD_TABLE][0][f]; return [row, ...a[WORLD_TABLE].slice(1)]; };
  if (part === 'view') return { [WORLD_TABLE]: world(base, theirs), __meta__: viewMetaOf(theirs, base) };
  const out = Object.fromEntries(partList(part).filter((t) => theirs[t]).map((t) => [t, theirs[t]]));
  if (part === 'rules' && out[WORLD_TABLE]) out[WORLD_TABLE] = world(theirs, base);
  return out;
}
// part: data, rules, or both (a reset of the world: both at once, so neither is laid over the other's leftovers).
const takeFromVersion = (n, part, engine) => takeParts(part === 'both' ? { data: n, rules: n, view: n } : { [part]: n }, engine);
// The facts of one version and the rules of another, laid at once (owner, 2026-12-14: "take the rules from 42 minutes ago, and then the facts from 2 days
// ago, and see what happens"): from says which version each part comes from; a part it does not name stays as it is now. Laid together, so a fact of one
// is never refused for a property only the other's rules bring.
async function takeParts(from, engine) {
  const sources = new Map();          // table -> the rows it takes
  for (const one of Object.keys(from)) if (!PARTS[one]) throw new Error(`There is no ${JSON.stringify(one)} to take from a version: it is ${Object.keys(PARTS).join(' or ')}`);
  // data, then rules, then view: the view is laid over the world row the rules left
  for (const one of Object.keys(PARTS).filter((k) => k in from)) {
    const n = from[one], theirs = n === 1 ? first.rows : await versions.read(n);
    const base = Object.fromEntries(Object.keys(ws.tables).map((t) => [t, sources.get(t) ?? ws.rows(t)]));
    for (const [t, rows] of Object.entries(partTables(one, theirs, base))) {
      if (!ws.tables[t]) throw new Error(`__meta__ ${PARTS[one]} names a table the rulebook does not have: ${t}`);
      sources.set(t, rows);
    }
  }
  return layRows(sources, engine, { part: Object.keys(from).map((one) => explainer.text(`versions-part-${one}`)).join(' and '), number: [...new Set(Object.values(from))].join(' and v') });
}
// What the versions page says is unsaved: the rows the reader changed, not the candidate rows the rules read, which a take adds or takes away
// with a person or a school (a take of version 1 over a world with Maya said "467 changes"). `unsaved` stays every row: it is what a switch refuses over.
const shownChanges = () => { const c = ws.changes(); return c.mine || c.total; };
const versionsView = async () => {
  const list = await versionList(), pending = await pendingVersion();
  const rowsOf = (v) => () => (v.number === 1 ? first.rows : versions.read(v.number));
  for (const v of list) Object.assign(v, await saysOf(rowsOf(v), v.hash));
  if (pending) Object.assign(pending, await saysOf(ws.data, contentHash(ws.hub, ws.data)), { baseNumber: ws.rulebookVersion() });
  // What each version changed since the one it was saved from (its BaseNumber): the facts side and the rules side of the two, as a comparison says them.
  for (const v of [...list, ...(pending ? [pending] : [])]) {
    const was = list.find((o) => o.number === v.baseNumber && o !== v);
    if (!was) continue;
    v.since = await sinceOf(v === pending ? { rows: ws.data, hash: contentHash(ws.hub, ws.data) } : { rows: rowsOf(v), hash: v.hash }, { rows: rowsOf(was), hash: was.hash, number: was.number });
  }
  return { current: ws.rulebookVersion(), hash: contentHash(ws.hub, ws.saved), name: ws.get('__meta__', NAME_KEY)?.StringValue ?? null,
    unsaved: ws.changes().total, shown: shownChanges(), versions: list, conflict: conflict(), pending, world: ws.rows('Graphs')[0]?.Label ?? null,
    engine: runningEngine(), engines: (await engines.list()).map((e) => ({ id: e.id, label: e.label, ok: e.ok, reason: e.reason ?? null, description: e.description ?? '' })) };
};
// What a version says of itself, in its own world's words (2026-12-24; until then in the first town's: its "schools", how many students make a school
// big, "Nobody attends a school" of an election or a brake job). Read from what the default engine computes of the version's own rows (readingFor):
//   its rules: which are on and which off, by name; the kinds of fact in its ontology; each class it works out, with its switch; and each setting such
//     a class reads while it is on (a ClassDefinitions row names both: SwitchField, MinCountFrom), under the class's own name;
//   its data: the type of world, who and what is in it (each with the engine's NodeKind), how many facts it states and how many follow (the world row's
//     own counts), and the kinds of fact it states with how many of each (each kind's own count: nothing is counted here);
//   how it is shown: the street's features, its speed and its note.
// A version is not the live rows, so the default engine computes it over its own rows (laid over today's tables, as a switch lays them). What a version
// says is a function of its rows alone, and a version's rows are named by their hash: asked again for the same hash (every look at the list of versions,
// every few seconds) it is not computed again. The key is the hash of the rows and of the rulebook's own text, so nothing here can go stale.
const read = new Map();
async function readingFor(rows, hash) {
  const key = hash ? `${ws.hub.hash}:${hash}` : null;
  if (key && read.has(key)) return read.get(key);
  const engine = engines.get(engines.defaultId());
  if (typeof engine.evaluateRows !== 'function') throw new Error(`The default engine (${engines.defaultId()}) computes only the live rows, so it cannot say what a version that is not current says: make an engine that computes any rows (TypeScript) the default in the Engines table`);
  const given = typeof rows === 'function' ? await rows() : rows;
  const reading = readingOf(await engine.evaluateRows(Object.fromEntries(Object.keys(ws.tables).map((name) => [name, given[name] ?? ws.rows(name)]))));
  if (key) { read.set(key, reading); if (read.size > 300) read.delete(read.keys().next().value); }
  return reading;
}
const filled = (v) => v !== null && v !== undefined && v !== '';
async function saysOf(rows, hash) {
  const r = await readingFor(rows, hash), world = r.world;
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
// What a version changed since another (the one it was saved from): what is on record in one and not in the other, and which rules and settings differ,
// each in the world's own words (lib/compare.mjs sides; `was` is A and the version B, so a fact stated since is `in: 'b'`). No world is computed for it.
async function sinceOf(v, was) {
  const said = sides(await readingFor(was.rows, was.hash), await readingFor(v.rows, v.hash), { hub: ws.hub, factTables: partList('data') });
  const plain = ({ rows, ...item }) => item;
  return { number: was.number, facts: said.facts.map(plain), rules: said.rules.map(plain) };
}
// Pull facts from a version (owner, 2026-12-13: "Pull facts - which would pop up the kinds of facts we can pick ... maybe we just import
// school attendance"): of the kinds asked for (a property each), the version's stated facts replace today's facts of that kind, with the
// people they name (a person the version has and today's world lacks joins, with their portrait); with `people`, everybody the version has
// in the world joins. Nothing else moves: the rules, the other kinds, the settings stay. The result is unsaved changes, like any change.
async function pullFromVersion(n, { kinds = [], people = false }, engine) {
  if (!kinds.length && !people) throw new Error(explainer.text('versions-pull-none'));
  const theirs = n === 1 ? first.rows : await versions.read(n);
  const next = await explainer.nextNumbers(engine);
  const copy = (table, row) => Object.fromEntries(ws.tables[table].stored.filter((f) => f in row).map((f) => [f, row[f]]));
  const theirThings = new Map((theirs.Things || []).map((t) => [t.ThingId, t]));
  const theirPortraits = new Map((theirs.Portraits || []).map((p) => [p.PortraitId, p]));
  const joined = [];
  const ensureThing = (id) => {
    if (id == null || ws.get('Things', id)) return;
    const t = theirThings.get(id);
    if (!t) throw new Error(`Version ${n} states a fact about ${id}, which it has no thing for`);
    if (t.Portrait && !ws.get('Portraits', t.Portrait) && theirPortraits.has(t.Portrait)) ws.insert('Portraits', copy('Portraits', theirPortraits.get(t.Portrait)));
    ws.insert('Things', copy('Things', t)); joined.push(id);
  };
  if (people) for (const t of theirThings.values()) if (t.Kind === 'individual') ensureThing(t.ThingId);
  for (const kind of kinds) {
    if (!ws.get('Properties', kind)) throw new Error(`The ontology has no property ${kind}`);
    // Pulling a kind of fact puts its property in the world's ontology: facts of a property that is out are kept and hold nothing.
    if (ws.get('Properties', kind).IsOutOfOntology === true) ws.patch('Properties', kind, { IsOutOfOntology: false });
    const theirRows = (theirs.Statements || []).filter((r) => r.Property === kind).sort((a, b) => (a.ActivationSeq - b.ActivationSeq) || (a.SortOrder - b.SortOrder));
    const theirStated = new Set(theirRows.filter((r) => r.IsStated).map((r) => r.StatementId));
    for (const row of ws.rows('Statements').filter((r) => r.Property === kind && r.IsStated && !theirStated.has(r.StatementId))) ws.patch('Statements', row.StatementId, { IsStated: false });
    for (const r of theirRows) {
      if (!r.IsStated && !r.IsListed) continue;
      ensureThing(r.Subject); ensureThing(r.ObjectThing);
      if (!ws.get('Statements', r.StatementId)) ws.insert('Statements', { ...copy('Statements', r), Graph: worldRow().GraphId, IsStated: false, ActivationSeq: 0, SortOrder: next.candidate++ });
      if (r.IsStated) ws.patch('Statements', r.StatementId, { IsListed: true, IsStated: true, ActivationSeq: next.seq++ });
      else if (r.IsListed && !ws.get('Statements', r.StatementId).IsListed) ws.patch('Statements', r.StatementId, { IsListed: true, SortOrder: next.listed++ });
    }
  }
  const { lostStated } = syncCandidates(ws, next.candidate);
  if (lostStated.length) throw new Error(fill(explainer.text('versions-take-lost'), { part: explainer.text('versions-part-data'), number: n, count: lostStated.length, facts: lostStated.slice(0, 4).join(', ') + (lostStated.length > 4 ? ', ...' : '') }));
  engines.forgetSchema();
  return { kinds: kinds.length, joined };
}
const needVersion = async (n, given) => { if (!(await versionList()).some((v) => v.number === n)) throw new Error(`There is no version ${given}`); };

export function mount(app) {
app.get('/api/versions', route(async (req) => { await takeFiles(engineOf(req)); return versionsView(); }));
app.post('/api/versions/:number/switch', route((req) => write(async () => {
  const n = Number(req.params.number);
  await needVersion(n, req.params.number);
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  // A version is opened on the engine picked on its house, or else on the one it was saved with.
  const picked = req.body?.engine ?? (await versionList()).find((v) => v.number === n).engine;
  if (!(await engines.list()).some((e) => e.id === picked && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine: picked, reason: (await engines.list()).find((e) => e.id === picked)?.reason ?? 'the rulebook has no such engine' }));
  await becomeVersion(n, engines.get(runOn(picked)));
  return { ...(await versionsView()), message: fill(explainer.text('versions-switched'), { number: n }) };
})));
// One of the four worlds a comparison of two versions computes, opened (routes/compare.mjs): the version `rules` whole, as Switch lays it, and, when
// `facts` is another version, that version's fact tables over it, unsaved (a mix, as a house dropped on another is at home). Refused over unsaved changes.
app.post('/api/versions/open', route((req) => write(async () => {
  const rules = Number(req.body?.rules), facts = Number(req.body?.facts);
  await needVersion(rules, req.body?.rules); await needVersion(facts, req.body?.facts);
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  const engine = engineOf(req);
  await becomeVersion(rules, engine);
  if (facts !== rules) await takeParts({ data: facts }, engine);
  return { ...(await versionsView()), message: facts === rules ? fill(explainer.text('versions-switched'), { number: rules }) : null };
})));
}

export function mountPullAndReset(app) {

// Just Rules and Just Data are gone (owner, 2026-12-13: "There is ONLY switch to ... And then we can import facts"): Pull facts is what is left.
app.post('/api/versions/:number/pull', route((req) => write(async () => {
  const n = Number(req.params.number);
  await needVersion(n, req.params.number);
  const { kinds } = await pullFromVersion(n, { kinds: Array.isArray(req.body?.kinds) ? req.body.kinds.map(String) : [], people: !!req.body?.people }, engineOf(req));
  return { ...(await versionsView()), message: fill(explainer.text('versions-pull-done'), { number: n, count: kinds }) };
})));
// The world's resets (Scenarios rows of ButtonGroup reset): version 1's facts and rules, then the scenario's own changes (her
// fact baseline, its rules, the properties it takes out of the ontology, who leaves). Unsaved, like any change: Undo takes it back.
app.post('/api/world/reset/:id', route((req) => write(async () => {
  const engine = engineOf(req), sc = ws.need('Scenarios', req.params.id);
  if (sc.ButtonGroup !== 'reset') throw new Error(`${sc.ScenarioId} is not one of the world's resets`);
  await takeFromVersion(1, 'both', engine);
  await explainer.runScenario(engine, sc.ScenarioId);
  return { message: fill(explainer.text('world-reset-done'), { world: sc.Label }) };
})));
// (each template with what it has on: its PicksDefault and its ScenarioPicks rows, so the pop-up can say which templates a pick is in)
app.get('/api/world/resets', route(async () => ({ resets: ws.rows('Scenarios').filter((r) => r.ButtonGroup === 'reset').sort((a, b) => a.SortOrder - b.SortOrder).map((r) => ({ id: r.ScenarioId, label: r.Label, note: r.Note, picksDefault: r.PicksDefault ?? null,
  picks: ws.rows('ScenarioPicks').filter((x) => x.Scenario === r.ScenarioId).map((x) => ({ kind: x.PickKind, pick: x.Pick, on: !!x.IsOn })) })) })));
app.post('/api/versions/reset', route((req) => write(async () => {
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  await versions.forgetAll();
  await becomeVersion(1, engineOf(req));
  return { ...(await versionsView()), message: explainer.text('versions-reset-done') };
})));

// Make v1: a version becomes version 1. It is written into the rulebook file and the
// concept file (the one thing in this app that writes them: the platform then builds it), and the
// versions kept in the database until now are set aside, not deleted.
app.post('/api/versions/:number/make-first', route((req) => write(async () => {
  const n = Number(req.params.number);
  if (n === 1) throw new Error(explainer.text('versions-make-first-already'));
  await needVersion(n, req.params.number);
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  if (ws.hubChangedOnDisk()) throw new Error(`${hubName} changed on disk since this app loaded it: settle that first (the rulebook file's conflict, in the header), then make version ${n} the new version 1.`);
  const engine = engineOf(req);
  await becomeVersion(n, engine);
  ws.writeFile();
  remember();
  const concept = await saveConceptFile(engine);
  await versions.setAside();
  return { ...(await versionsView()), message: [fill(explainer.text('versions-make-first-done'), { number: n }), concept.message].filter(Boolean).join(' ') };
})));

}

export { partTables, saysOf, sinceOf, readingFor };
