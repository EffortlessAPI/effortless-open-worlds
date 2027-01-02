// Every table, every row (the Rulebook view's editor), how things stand, the header every page wears, Save, Undo and Redo,
// Discard.
import { KEY_PARTS, NEW_ROW, keyFor, isDerivedEntry, syncCandidates } from '../lib/candidates.mjs';
import { HUB, AS_WORLD, WORLD, FRONT } from '../core/env.mjs';
import { ws, edits, engines, explainer, textsOf, CANDIDATE_SOURCES, engineOf, fill } from '../core/rows.mjs';
import { route, write, takeFiles, fileState, saveAll, pendingVersion, keepEditorLevel, editorFollows } from '../core/state.mjs';
import { editorOf, editorState } from '../core/editors.mjs';
import { siteAsks, signIn } from './door.mjs';
import { frontOf } from './front.mjs';
import { worldSaid } from './views.mjs';

// ------------------------------------------------------------------ admin: every table, every row
const tableInfo = (t) => ({ name: t.name, description: t.description, key: t.key, keyFrom: KEY_PARTS[t.name] || null, newRow: NEW_ROW[t.name] || {}, rowCount: ws.rows(t.name).length,
  fields: t.fields.map((f) => ({ name: f.name, type: f.type, datatype: f.datatype, stored: f.stored, relatedTo: f.relatedTo, formula: f.formula, description: f.description })) });


// An admin edit, followed by the candidate facts it implies when it touches the cast or the wiring.
const adminWrite = (fn) => route((req) => write(async () => {
  const table = ws.table(req.params.table).name;
  const next = CANDIDATE_SOURCES.has(table) ? await explainer.nextNumbers(engineOf(req)) : null;
  const result = (await fn(req, table, next)) || {};
  const candidates = next ? syncCandidates(ws, next.candidate) : null;
  return { ...result, candidates: candidates && { added: candidates.added, removed: candidates.removed }, changes: ws.changes() };
}));
// A fact's own parts (its subject, property and object) are its key: every candidate fact has a row of its own. Changing them
// on a row of Statements (the ontology editor's selects) is a new fact: it is stated the way Add fact states one, and the old
// row, as it was, is taken back if it was stated. Until 2026-12-11 the row was patched in place and came to say a fact its key
// did not (Donny|attends|BremenElementary naming Bremen High).
const FACT_PARTS = ['Subject', 'Property', 'ObjectThing', 'ObjectValue'];
// (rowChange and rowAdd are the ontology form's own way of changing and adding a row; its routes and the rails of /api/world/edit both end in them)
async function rowChange(engine, table, key, body, next) {
  // What a class is a kind of, typed in the Ontology view's Things table, is the class changed the way every other page changes it
  // (explainer.changeClass: a platform class's is the build's, a circle is refused, and a broader class the world does not hold is brought in).
  if (table === 'Things' && 'SubClassOf' in body && ws.get('Things', key)?.Kind === 'class') {
    explainer.changeClass(key, { subClassOf: body.SubClassOf });
    const rest = Object.fromEntries(Object.entries(body).filter(([f]) => f !== 'SubClassOf'));
    return Object.keys(rest).length ? ws.patch(table, key, rest) : ws.get(table, key);
  }
  const was = table === 'Statements' ? ws.get(table, key) : null;
  const moved = was && FACT_PARTS.some((f) => f in body && (body[f] ?? null) !== (was[f] ?? null));
  if (!moved) return ws.patch(table, key, body);
  const parts = Object.fromEntries(FACT_PARTS.map((f) => [f, f in body ? body[f] : was[f]]));
  const property = ws.get('Properties', parts.Property);
  if (!property) throw new Error(`The rulebook has no property "${parts.Property}"`);
  const rest = Object.fromEntries(Object.entries(body).filter(([f]) => !FACT_PARTS.includes(f)));
  if (was.IsStated) ws.patch(table, key, { IsStated: false });
  const object = parts.ObjectThing == null || parts.ObjectThing === '' ? null : parts.ObjectThing;
  const { id } = explainer.stateFact(next || await explainer.nextNumbers(engine), parts.Subject, property, object, object ? null : parts.ObjectValue);
  if (Object.keys(rest).length) ws.patch(table, id, rest);
  return ws.get(table, id);
}
// A new row of a table whose key is made from its parts may come without it: the key is made here.
// A fact (a row of Statements) that is to be stated is stated the way the Add fact form states one
// (explainer.stateFact): every candidate fact has a row already, so "adding" one is listing it and switching it on.
async function rowAdd(engine, table, given, next) {
  const key = ws.table(table).key, values = { ...given };
  if (KEY_PARTS[table] && (values[key] == null || values[key] === '')) {
    values[key] = keyFor(table, values);
    if (values[key] === null) throw new Error(`A new row of ${table} needs ${KEY_PARTS[table].parts.map((names) => names.join(' or ')).join(', ')}: its ${key} is made from them`);
  }
  // A fact that has its row already (every candidate has one) is not refused as a second row: it is stated, as the
  // next one in the sequence.
  if (table === 'Statements' && (values.IsStated === true || ws.get(table, values[key]))) {
    const property = ws.get('Properties', values.Property);
    if (!property) throw new Error(`The rulebook has no property "${values.Property}"`);
    const object = values.ObjectThing == null || values.ObjectThing === '' ? null : values.ObjectThing;
    const { id } = explainer.stateFact(next || await explainer.nextNumbers(engine), values.Subject, property, object, values.ObjectValue);
    return ws.get(table, id);
  }
  return ws.insert(table, values);
}
// Undo and Redo: the change last made is taken back, or the one taken back is done again, as one. The state says
// what each would do, in rows (the page words it), and how many changes there are to go back through.
const describe = (change) => {
  if (!change) return null;
  const mine = change.entries.filter((e) => !isDerivedEntry(e));
  return { number: change.number, derived: change.entries.length - mine.length, more: Math.max(0, mine.length - 3), total: change.entries.length,
    shown: mine.slice(0, 3).map((e) => ({ table: e.table, key: e.key, op: e.before === null ? 'added' : e.after === null ? 'removed' : 'changed',
      fields: e.before && e.after ? Object.keys(e.after).filter((f) => (e.before[f] ?? null) !== (e.after[f] ?? null)) : [] })) };
};
const editsView = async () => { const s = await edits.state(ws.baseline); return { undo: describe(s.undo), redo: describe(s.redo), undoCount: s.undoCount, redoCount: s.redoCount }; };

// One step of Undo ('undo') or Redo ('redo'): the one place a change is taken back or done again (the routes below, and the conversation, which takes
// back the changes the world could not be computed with: routes/discuss.mjs).
const step = (way) => write(async () => {
  const undo = way === 'undo', state = await edits.state(ws.baseline), change = undo ? state.undo : state.redo;
  if (!change) throw new Error(explainer.text(`${way}-nothing`));
  ws.applyEntries(change.entries, undo);
  await edits.mark(ws.baseline, change.number, undo);
  engines.forgetSchema();
  return change;
}, { log: false });

export function mount(app) {

app.get('/api/world-admin/tables', route(async (req) => { await takeFiles(engineOf(req)); return { tables: Object.values(ws.tables).map(tableInfo), ...fileState() }; }));

app.get('/api/world-admin/tables/:table', route(async (req) => {
  const t = ws.table(req.params.table);
  const stored = ws.rows(t.name);
  if (req.query.computed !== '1' || !t.computed.length) return { table: tableInfo(t), rows: stored, computed: false };
  const computed = new Map((await engineOf(req).read(t.name, [t.key, ...t.computed])).map((row) => [String(row[t.key]), row]));
  return { table: tableInfo(t), computed: true, rows: stored.map((row) => ({ ...row, ...(computed.get(String(row[t.key])) || {}) })) };
}));
// Many rows of one table in one write: [{ key, values }] patches, [{ values }] inserts.
app.post('/api/world-admin/tables/:table/bulk', adminWrite((req, table) => {
  if (!Array.isArray(req.body)) throw new Error('Send an array of { key, values }');
  for (const item of req.body) item.key === undefined ? ws.insert(table, item.values) : ws.patch(table, item.key, item.values);
  return { rows: req.body.length };
}));
app.patch('/api/world-admin/tables/:table/rows/:key', adminWrite(async (req, table, next) => ({ row: await rowChange(engineOf(req), table, req.params.key, req.body, next) })));
app.post('/api/world-admin/tables/:table/rows', adminWrite(async (req, table, next) => ({ row: await rowAdd(engineOf(req), table, req.body, next) })));
app.delete('/api/world-admin/tables/:table/rows/:key', adminWrite((req, table) => { ws.remove(table, req.params.key); }));

// How things stand. The pages ask every few seconds, which is also when a file saved from outside is taken in.
app.get('/api/world-admin/changes', route(async (req) => { await takeFiles(engineOf(req)); await keepEditorLevel(engineOf(req)); return { ...fileState(), pending: await pendingVersion(), editor: { ...editorFollows } }; }));
// The header every page wears (RulebookAdmin.header in admin-shared.js), in one request: its words
// (the ontology rulebook's PageTexts, on every page), the engines of the form the page acts on (the
// model computes on its own), that form's tools and rulebook editor, and how things stand.
app.get('/api/frame', route(async (req) => {
  const form = String(req.query.form ?? '');
  const editor = editorOf(req);
  await takeFiles(engineOf(req));
  return { texts: textsOf(ws, HUB),
    engines: await engines.list(), defaultId: engines.defaultId(),
    tools: explainer.tools(form), editor: editor ? await editorState(editor) : null, ...fileState(), pending: await pendingVersion(), 
    // The open world, by its name and its picture. (At the front, somebody whose worlds run in copies has none open here: what is, is an admin's.)
    world: !FRONT || siteAsks(req) ? await worldSaid() : null,
    // A copy says so, and where the page that shows it lives: its header has no versions of its own to go to, and tells that page of a Save.
    copy: AS_WORLD ? { front: WORLD.front } : siteAsks(req) ? { front: frontOf(req), site: true } : null,
    // Who is signed in, as far as the header needs to know: an admin is offered Administration (POST /api/administration). A copy has nobody signed in.
    who: FRONT && req.signIn?.claims ? { admin: (req.signIn.claims.roles || []).includes(signIn.config.adminRole) } : null };
}));
app.post('/api/world-admin/save', route((req) => write(() => saveAll(req))));
app.get('/api/edits', route(async () => editsView()));
for (const [way, undo] of [['undo', true], ['redo', false]]) {
  app.post(`/api/edits/${way}`, route(async () => { const change = await step(way); return { ...(await editsView()), what: describe(change), changes: ws.changes() }; }));
}
app.post('/api/world-admin/discard', route(() => write(async () => {
  ws.discard();
  engines.forgetSchema();
  return { message: fill(explainer.text('admin-discarded'), { number: ws.rulebookVersion() }), changes: ws.changes() };
})));

}

export { rowChange, rowAdd, step as editStep };
