// What the running app holds and changes as it runs: version 1 as the rows have it, the queue every write goes through (and
// the record that Undo and Redo read), the rulebook's files and what a file saved from outside does here, a conflict, and the
// tables' rulebook editor kept level with the world. These are module variables that only this module assigns; the three
// routes that once assigned them directly call the setters below (lookAgain, seenConceptFile, forgetConceptFileVersion).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { syncCandidates, isDerivedEntry, withoutCandidates } from '../lib/candidates.mjs';
import { readerWithout } from '../lib/engines.mjs';
import { hiddenInRows } from '../lib/world-kinds.mjs';
import { taxonomyOf, typeOfRows } from '../lib/taxonomy.mjs';
import { contentHash, NAME_KEY, VERSION_KEY } from '../lib/versions.mjs';
import { layWorld, layWorldInto } from '../lib/layworld.mjs';
import { closedProperties } from '../lib/worldfile.mjs';
import { ofTheType } from '../lib/kinds.mjs';
import { rulebookWithRows, storedRows, layOut, hashOnDisk } from '../lib/hub.mjs';
import { PROJECT, HUB, CONCEPT_FILE, TABLES_EDITOR_PG_PORT, TABLES_EDITOR_DIR, TABLES_EDITOR_FILE, AS_WORLD } from './env.mjs';
import { versions, edits, ws, engines, explainer, concepts, tables, tablesEngine, runningEngine, runOn, engineOf, engineIdOf, fill, saidByTables,
  worldTexts, metaList, worldRow, layRows } from './rows.mjs';
import { EDITORS, editorAnswers, editorState } from './editors.mjs';

// Version 1 as the rows have it: what Switch and Reset go back to, with its hash and its name.
let first = null;
// The rows here are a house laid in from elsewhere (an admin's world opened in the site itself: layHere without files), not the rulebook file's: a file
// changed on disk is then version 1 and nothing more, and the house stays open as it is (takeFiles). Until 2026-12-29 the next look put the file's world
// in place of the open house (open-house-outlives-the-file.test.mjs).
let laidApart = false;
function remember() {
  first = { rows: structuredClone(ws.saved), hash: contentHash(ws.hub, ws.saved), name: ws.get('__meta__', NAME_KEY)?.StringValue ?? null, savedAt: writtenAt() };
}
// When version 1 was made the starting point: when its file was last written (a Make v1, a build, a release). The houses page says how long ago.
const writtenAt = () => fs.statSync(HUB).mtime.toISOString();
// The rulebook file as the version 1 of a file taken in with the rows here kept (a conflict kept as mine).
function rememberFile(hub) {
  const rows = storedRows(hub);
  rows.__meta__.find((r) => r.MetaKey === VERSION_KEY).StringValue = '1';
  first = { rows, hash: contentHash(hub, rows), name: rows.__meta__.find((r) => r.MetaKey === NAME_KEY)?.StringValue ?? null, savedAt: writtenAt() };
}
// The tables' rulebook editor follows the world, but only when somebody goes to it (owner, 2026-12-10: "leave the editor out of all
// updates except when the rulebook tab is selected directly"): it is made level with the world's tables when its page is opened (GET and
// POST /api/editor, which the stop and the More link go through), not after every change. While the tables' fields are the ones the
// editor was built from, its database is handed the rows (the Postgres engine's own mirror: at once). When they are not (a kind of fact
// somebody added is a new table), the tables are written into its folder and the editor is asked to build again from them (its own
// Rebuild: about half a minute). An editor that is not running has nothing to follow, which is no error; any other failure is said once
// and is in /api/health.
let tablesFollower = null;
const followerOfTables = () => (tablesFollower ??= tablesEngine.follower(process.env.TABLES_EDITOR_DATABASE_URL || `postgresql://postgres@127.0.0.1:${TABLES_EDITOR_PG_PORT}/effortless-rulebook`));
const editorFollows = { state: 'not running', error: null, at: null };
// The editor's file as this app last wrote it or took it in: one that says something else was saved by the editor (or by hand).
const hashOfTablesFile = () => (fs.existsSync(TABLES_EDITOR_FILE) ? hashOnDisk(TABLES_EDITOR_FILE) : null);
let tablesFileSeen = hashOfTablesFile();
// Which fields the editor was last handed as a file (the name tablesEngine gives them), kept beside the file: it outlives this app.
const TABLES_EDITOR_FIELDS = path.join(TABLES_EDITOR_DIR, '.fields-handed');
const fieldsHanded = () => (fs.existsSync(TABLES_EDITOR_FIELDS) ? fs.readFileSync(TABLES_EDITOR_FIELDS, 'utf8').trim() : null);
function handTablesFile({ text, fields }) {
  fs.mkdirSync(TABLES_EDITOR_DIR, { recursive: true });
  fs.writeFileSync(TABLES_EDITOR_FILE, text);
  fs.writeFileSync(TABLES_EDITOR_FIELDS, fields);
  tablesFileSeen = hashOnDisk(TABLES_EDITOR_FILE);
  tablesFileHeld = null;
}
// The editor's folder before it is started: the generated editor's own files as the build wrote them, and the tables as they are now.
async function prepareTablesEditor(engine) {
  fs.mkdirSync(TABLES_EDITOR_DIR, { recursive: true });
  for (const part of ['docker', 'edit-rulebook.sh']) {
    const from = path.join(PROJECT, 'world-tables', part);
    if (!fs.existsSync(from)) throw new Error(`${path.relative(PROJECT, from)} is missing: build the project (tools/build.sh) to get the rulebook editor of the world's tables`);
    fs.cpSync(from, path.join(TABLES_EDITOR_DIR, part), { recursive: true });
  }
  if (hashOfTablesFile() === tablesFileSeen) handTablesFile(await tablesEngine.now(engine));       // (a file saved from the editor and not taken in yet is left for takeFiles)
}
// When the editor was last made level with the rows: which rows (ws.version) of which version of the rulebook, and the editor's last build
// (its boot page's checkedAt), or null. A Save from it (its file says something new) is taken in over unsaved changes only while the rows
// here are still those and the editor has not built since: a build loads its database from the file again, and its Save would then undo
// the unsaved changes (found filming, 2026-12-11: a build that Docker passed on late ran between the opening and the Save).
let editorLevelled = null;
// The editor's last finished build, or null while it is not running or is building.
async function editorBuiltAt() {
  const e = EDITORS.tables, controller = new AbortController(), timer = setTimeout(() => controller.abort(), 1500);
  try {
    const r = await fetch(e.base ? e.probe : `${e.probe}/__boot/status`, { signal: controller.signal });
    if (!r.ok) return null;
    const status = await r.json();
    return ['ready', 'degraded'].includes(status.state) && typeof status.checkedAt === 'string' ? status.checkedAt : null;
  } catch { return null; } finally { clearTimeout(timer); }
}
// The editor's own Rebuild (the button on its boot page), asked for by this app: a container does not always hear that its file changed.
async function askEditorToBuild() {
  const e = EDITORS.tables, url = e.base ? e.probe.replace(/status$/, 'rebuild') : `${e.probe}/__boot/rebuild`;
  const r = await fetch(url, { method: 'POST' });
  if (!r.ok) throw new Error(`The rulebook editor of the world's tables was asked to build again and answered ${r.status} (${url})`);
}
async function followTablesEditor(engine) {
  try {
    const built = await editorBuiltAt();
    if (built === null) { editorLevelled = null; Object.assign(editorFollows, { state: (await editorAnswers(EDITORS.tables)) ? 'rebuilding' : 'not running', error: null }); return; }
    if (editorLevelled?.building === built) return;       // it was asked to build and has not yet: what it holds is about to go
    const now = await tablesEngine.now(engine), levelled = { version: now.version, rulebookVersion: ws.rulebookVersion() };
    if (fieldsHanded() !== now.fields) {
      // Built from other fields: it is handed the tables as its file and builds again from it. It is level once that build is done.
      handTablesFile(now);
      await askEditorToBuild();
      editorLevelled = { ...levelled, builtAt: null, building: built };
      Object.assign(editorFollows, { state: 'rebuilding', error: null, at: new Date().toISOString() });
      return;
    }
    await followerOfTables()(now);
    tablesFileSeen = hashOfTablesFile();                  // the editor holds the world as it is here: what its file said before is behind it
    tablesFileHeld = null;
    editorLevelled = { ...levelled, builtAt: built };
    Object.assign(editorFollows, { state: 'level', error: null, at: new Date().toISOString() });
  } catch (e) {
    editorLevelled = null;
    const down = e.code === 'ECONNREFUSED' || /ECONNREFUSED/.test(e.message);
    if (!down && editorFollows.error !== e.message) console.error(`The rulebook editor of the world's tables could not be kept level with the world: ${e.message}`);
    Object.assign(editorFollows, down ? { state: 'not running', error: null } : { state: 'failed', error: e.message });
  }
}
// An editor that was opened is kept level through its own rebuilds (owner, 2026-12-13: "even rebuilding it from inside the editor does not
// bring in the most recent rulebook"): a build loads the file's rows, which are the world as it was when the file was written, so the look at
// how things stand (a page asks every few seconds) puts the world's rows back when the editor says it built again. Not while its file says
// something new: that is the editor's own Save, and what it says waits to be taken in (takeFiles), so nothing it holds is written over.
let editorOpened = false, editorTriedAt = null;
async function keepEditorLevel(engine) {
  if (!editorOpened) return;
  const at = await editorBuiltAt();
  if (at === null) return;                                              // not running, or building: nothing to follow yet
  if (editorLevelled ? (editorLevelled.builtAt === at || editorLevelled.building === at) : editorTriedAt === at) return;
  if (hashOfTablesFile() !== tablesFileSeen) return;
  editorTriedAt = at;
  await followTablesEditor(engine);
}
// The rows as the file says them: version 1, whatever number the file's __meta__ carries. At the start, and after a rebuild.
function startFromFiles(number = 1) {
  laidApart = false;
  ws.reload();
  ws.settle(number);
  remember();
}
startFromFiles();
// The versions there are: 1 (the file) and those kept in the database. The version that says what
// a hash says, if one does.
const versionList = async () => [{ number: 1, name: first.name, hash: first.hash, savedAt: first.savedAt, engine: engines.defaultId(), isOriginal: true },
  ...(await versions.list()).map((v) => ({ number: v.number, name: v.name, hash: v.hash, savedAt: v.savedAt, baseNumber: v.baseNumber, engine: v.engine ?? engines.defaultId(), isOriginal: false }))];
const versionOfHash = async (hash) => (await versionList()).find((v) => v.hash === hash) ?? null;


// Writes run one at a time, and a write that fails is undone. A write that changed the rows is an edit, recorded so
// it can be taken back (Undo, Redo); one that made the rows a new baseline (a Save, a Discard, a Switch: the rows
// are a saved version again) starts the record over. log: false for Undo and Redo themselves.
let writing = Promise.resolve();
// How many rows a change made that a reader made: not the candidates the rules read, which the app adds and takes away to
// match (isDerivedEntry). An import's message says this, not the count of everything unsaved.
const madeSince = (before) => ws.diffSince(before).filter((e) => !isDerivedEntry(e)).length;
async function recordEdit(before) {
  if (ws.baseline !== before.baseline) return edits.clear();
  const entries = ws.diffSince(before);
  return entries.length ? edits.record(ws.baseline, entries) : null;
}
// Which candidate rows there are depends on what is stated (candidates.mjs: none a stated fact rules out, a house as somebody's parent; and every row of an
// individual of whom something is stated that leads to a class its classes rule out), so after every change, whatever made it (a scenario, a fact switched
// on the explainer's page, an edit of the world, a file taken in), the rows are made level with the facts: one place, not each change's own. Until
// 2026-12-25 only some paths did: Start blank kept the rows the seed's stated houses had ruled out, and the OWL file taken straight back in made 2,800 of
// them (lap.test.mjs). A new candidate takes the sort order after the highest in use (Graphs.NextCandidateSortOrder says the same of the rows).
const levelCandidates = () => syncCandidates(ws, Math.max(0, ...ws.rows('Statements').map((r) => Number(r.SortOrder) || 0)) + 1);
function write(fn, { log = true } = {}) {
  const run = writing.catch(() => {}).then(async () => {
    const snapshot = ws.snapshot(), was = first, conceptWas = conceptFileVersion;
    try { const result = await fn(); if (log) { levelCandidates(); await recordEdit(snapshot); } return result; } catch (e) { ws.restore(snapshot); first = was; conceptFileVersion = conceptWas; throw e; }
  });
  writing = run;
  return run;
}

// An error is a 400 unless it says its own status (a route throws Object.assign(new Error(...), { status: 404 })), which is the one answered.
const statusOf = (e) => (Number.isInteger(e?.status) && e.status >= 400 && e.status < 600 ? e.status : 400);
const route = (fn) => async (req, res) => {
  // (a refusal says itself; a fault of the program, a TypeError, is written with where it happened)
  try { res.json(await fn(req)); } catch (e) { console.error(e instanceof TypeError ? `${req.method} ${req.path}: ${e.stack}` : e.message); res.status(statusOf(e)).json({ error: e.message }); }
};
// A page action: the write, then the page as the request's engine now computes it.
const action = (fn) => route((req) => write(async () => {
  const engine = engineOf(req);
  const result = (await fn(req, engine)) || {};
  levelCandidates();          // (before the page is computed: it shows the rows as they will stand)
  return { ...result, page: await explainer.page(engine) };
}));

// A world laid here, as this site's version 1 from now on, with `changes` (tables of another version, or the world as it was left) laid over it unsaved.
// files: in a copy, over this build's own files, and the app begins again from them (the copy's files are its own); in the front, where an admin's world
// runs in the site itself, in memory only: the files stay the build's, the platform's version 1.
// number: the number the world's house has, which the header says (a house opened is laid as the engine's version 1 with its own number, owner, 2026-12-18:
// "This pretty much ALWAYS shows v1, even when I open up v4"); after: the world's highest house, so that the next Save says the number it will be kept as.
async function layHere({ world: handed, changes, engine: asked, number = 1, after = 0 }, { files, engine }) {
  if (!handed || typeof handed !== 'object') throw new Error('No world was handed over: the request is { world: <a rulebook>, changes?: <tables to lay over it, unsaved>, engine?: <an engine> }');
  const laid = await write(async () => {
    await versions.forgetAll();
    versions.setFloor(after);
    let result;
    if (files) {
      result = layWorld({ hubPath: HUB, world: handed });
      startFromFiles(number);
      looked = null; conceptFileSeen = undefined;                               // the first look is taken again, on the new files
    } else {
      result = layWorldInto(ws, handed);
      ws.settle(number);
      laidApart = true;
    }
    engines.forgetSchema();
    if (asked) runOn(asked);
    return result;
  }, { log: false });
  if (files) await firstLook();
  // A mix: the tables of another version (its rules, say) laid over the world, not saved. The world is then version 1 with changes, as a mix is at home,
  // and it is the person's to name and save.
  let unsaved = 0;
  if (changes && typeof changes === 'object') {
    unsaved = await write(async () => {
      const sources = new Map(Object.entries(changes).filter(([name, t]) => ws.tables[name] && Array.isArray(t?.data)).map(([name, t]) => [name, t.data]));
      if (!sources.size) throw new Error('The changes handed over name no table of this rulebook');
      return layRows(sources, engine, { part: [...sources.keys()].join(', '), number: 'the mix' });
    });
  }
  return { ok: true, individuals: laid.individuals, statements: laid.statements, engine: runningEngine(), version: ws.rulebookVersion(), unsaved };
}
// What was saved here since version `after`, and how the rows stand (a copy's GET /api/world/saved; the front reads its own for an admin's world).
async function savedAfter(after) {
  const list = (await versions.list()).filter((v) => v.number > after);
  return { current: ws.rulebookVersion(), unsaved: ws.changes().total, engine: runningEngine(), name: worldRow().Label,
    saved: await Promise.all(list.map(async (v) => ({ ...v, rulebook: rulebookWithRows(ws.hub, await versions.read(v.number)) }))) };
}
function rowsNow() {
  const unsaved = ws.changes().total;
  return { current: ws.rulebookVersion(), unsaved, rulebook: unsaved ? rulebookWithRows(ws.hub, ws.data) : null };
}

// What the rows are against the version they are at and the rulebook's files: what differs from that
// version, whether a file was saved from outside and is waiting, the version, and the last thing a
// file saved from outside did here (news), which an open page shows when it sees a new one.
// revision: a number that moves with every change of the rows, saved or not, so a page of another view knows to load again.
// How things stand, as every page's header shows it. unsavedTotal is what Save would keep: the rulebook's changed rows.
const fileState = () => {
  const changes = ws.changes();
  return { changes, unsavedTotal: changes.total, hubChangedOnDisk: ws.hubChangedOnDisk(), version: ws.rulebookVersion(), file: conceptFileState(), conflict: conflict(), revision: ws.version, news, engine: runningEngine() };
};

// A Save makes the next version; req.body.name names it (a version saved with no name has none).
function nameVersion(name) {
  const text = String(name ?? '').trim();
  const row = ws.get('__meta__', NAME_KEY);
  if (text) row ? ws.patch('__meta__', NAME_KEY, { StringValue: text }) : ws.insert('__meta__', { MetaKey: NAME_KEY, ValueType: 'string', StringValue: text, JsonValue: null });
  else if (row) ws.remove('__meta__', NAME_KEY);
}
// A Save keeps the rows as the next version in this app's database and writes no file. Rows that say
// what a version says are that version (1, the file, among them), under the name it was first saved
// with. force: keep them although nothing differs from the version they are at (a conflict kept as
// mine, when the file under the rows became another version 1).
async function saveAll(req, { force = false } = {}) {
  const { total: rows, mine } = ws.changes(), was = ws.rulebookVersion();
  if (!rows && !force) return { rows: 0, version: was, file: hubName, message: explainer.text('admin-nothing-to-save') };
  const hash = contentHash(ws.hub, ws.data);
  const same = await versionOfHash(hash);
  // A version is named: a Save with no name is refused (rows that say what a version says are that version, and its name).
  if (!same && !String(req.body?.name ?? '').trim()) throw new Error(explainer.text('versions-name-required'));
  nameVersion(same ? same.name : req.body?.name);
  const number = same ? same.number : await versions.next(was);
  if (!same) {
    const kept = structuredClone(ws.data);
    kept.__meta__.find((r) => r.MetaKey === VERSION_KEY).StringValue = String(number);
    await versions.record({ number, name: ws.get('__meta__', NAME_KEY)?.StringValue ?? null, hash, baseNumber: was, engine: runningEngine(), rows: kept });
  }
  ws.settle(number);
  return { rows, version: number, file: hubName, message: fill(explainer.text('admin-saved'), { rows: mine, number, file: hubName }) };
}

// The concept rulebook as a file: the concept form of version 1, which the build and Make v1 write
// (Save never does). That editor's own Save rewrites the file, and the file is then taken in (see "a
// file saved from outside this app"); "Load the concept rulebook file" does the same by hand, as
// unsaved changes of the ontology. A file that changed on disk since this app wrote, loaded or
// agreed with it is someone's edit: Make v1 leaves it alone until it is loaded or overwritten here.
const hashOfFile = (file) => (fs.existsSync(file) ? crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') : null);
const conceptFileName = path.relative(PROJECT, CONCEPT_FILE);
// The hash of the file as this app last wrote, loaded or agreed with it. Not known until the
// first look (see firstLook): a file that says something other than the rulebook when the app
// starts was saved while the app was not looking, and is not passed over as already seen.
let conceptFileSeen;
// The file as it is now is the reader's to load or overwrite, and why: { hash, why }.
let conceptFileHeld = null;
// The version the file says, as this app last wrote, agreed with or took it in: 1 as the build and
// Make v1 write it, the next version once an editor's Save of it was taken in (the app never writes
// that version into the file, so its own __meta__ still says 1), and null once the rulebook file it
// was the concept form of is no longer version 1 (a rulebook file saved from outside was taken in). A
// file saved from another version than the rows are at waits for the reader.
let conceptFileVersion = 1;
let tablesFileHeld = null;            // the hash of a file the tables' rulebook editor saved that waits for the reader, with why
const tablesFileName = path.relative(PROJECT, TABLES_EDITOR_FILE);
// Where the mapping cannot run (a published site), the concept file is a build output nobody can load or
// rewrite from here, so it is not watched: no notice, and Make v1 leaves it alone.
function conceptFileState() {
  const now = hashOfFile(CONCEPT_FILE);
  if (!concepts.available()) return { file: conceptFileName, exists: now !== null, changedOnDisk: false, why: null };
  return { file: conceptFileName, exists: now !== null, changedOnDisk: now !== null && now !== conceptFileSeen,
    why: conceptFileHeld && conceptFileHeld.hash === now ? conceptFileHeld.why : null };
}
async function writeConceptFile(engine) {
  const { concepts: document } = await concepts.view(engine);
  fs.mkdirSync(path.dirname(CONCEPT_FILE), { recursive: true });
  const text = layOut(document);
  if (!fs.existsSync(CONCEPT_FILE) || fs.readFileSync(CONCEPT_FILE, 'utf8') !== text) fs.writeFileSync(CONCEPT_FILE, text, 'utf8');
  conceptFileSeen = hashOfFile(CONCEPT_FILE);
  conceptFileHeld = null;
  conceptFileVersion = ws.rulebookVersion();
}
// What Make v1 does with the file, and says about it. The other files are written either way.
async function saveConceptFile(engine) {
  if (!concepts.available()) return { written: false, message: '' };
  if (conceptFileState().changedOnDisk) return { written: false, message: fill(explainer.text('concepts-file-kept'), { file: conceptFileName }) };
  try {
    await writeConceptFile(engine);
    return { written: true, message: fill(explainer.text('concepts-file-written'), { file: conceptFileName }) };
  } catch (e) {
    console.error(`concept rulebook file: ${e.message}`);
    return { written: false, message: fill(explainer.text('concepts-file-failed'), { reason: e.message }) };
  }
}

// ------------------------------------------------------------------ a file saved from outside this app
// Each form of the rulebook is a file, and its rulebook editor saves into it. While nothing is
// unsaved here, a file saved from outside (its editor, or by hand) is taken in the next time a
// page asks how things stand:
//   the rulebook file      is version 1 now: the rows are loaded from it and the candidate facts
//                          its things and properties imply are brought in line. No file is written;
//                          the versions kept in the database stay, and can be switched to.
//   the concept rulebook   is laid over the rows and saved, like any change made in the concept
//                          form: the next version, in the database. Only a file saved from the
//                          version the rows are at: laid over a later one it would undo what was
//                          saved since.
// Everything else waits for the reader, and the pages say so once (news): unsaved changes here,
// both files changed at once, a concept file saved from an earlier version, one the mapping
// refuses, and one that already said something else when this app started (there is no telling
// which of the two files is the newer).
let news = null;
const tell = (form, message, bad = false) => { news = { id: (news?.id || 0) + 1, at: Date.now(), form, message, bad }; };
let told = null;                      // what is waiting, as last said: said once, until it changes
let hubRefused = null;                // the hash of a rulebook file that could not be taken in: not tried again
const hubName = path.relative(PROJECT, HUB);
const conceptFileText = () => JSON.parse(fs.readFileSync(CONCEPT_FILE, 'utf8'));
const hold = (hash, why) => { conceptFileHeld = { hash, why }; return why; };
// A file caught while it is being written does not parse yet. It is looked at again at the
// next look, and refused only once it has lain like that for a few seconds.
const stillBeingWritten = (file) => {
  try { JSON.parse(fs.readFileSync(file, 'utf8')); return false; } catch (e) { return Date.now() - fs.statSync(file).mtimeMs < 5000; }
};
const changedText = (why) => [fill(explainer.text('concepts-file-changed'), { file: conceptFileName }), why].join(' ');

// The first look at the concept file, before the first request is answered. A file that says
// what the rulebook says is the one this app would have written, so it counts as seen. Laying
// it over the rows shows whether it does: nothing changes. It takes an engine that can compute
// (whichever the request named); with none, nothing is decided and the next request looks again.
let looked = null;
function firstLook() {
  looked ??= write(async () => {
    const usable = (await engines.list()).find((e) => e.ok);
    if (!usable) { looked = null; return; }
    const engine = engines.get(usable.id);
    // The stored rulebook is the world (owner, 2026-12-18): the world model's file is never laid over it. Until this date it
    // was, here and at the start of every build ("the world model is the whole truth", 2026-12-02); the model's rulebook
    // editor saves a world in progress into that file, and a file that the stored rulebook's properties no longer matched
    // was refused, tried again on every request, and moved every row's version each time
    // (testing/app/stored-rulebook-is-the-world.test.mjs).
    const hash = hashOfFile(CONCEPT_FILE);
    conceptFileSeen = null;
    // A copy was handed its world over the build's files, so the build's concept file says another world: the copy writes its own, and holds nothing.
    if (AS_WORLD) { if (concepts.available()) await writeConceptFile(engine); else conceptFileSeen = hash; return; }
    if (hash === null) return;
    if (!concepts.available()) { conceptFileSeen = hash; return; }
    const snapshot = ws.snapshot();
    try {
      await concepts.lay(engine, conceptFileText());
      if (ws.changes().total === 0) { conceptFileSeen = hash; conceptFileVersion = ws.rulebookVersion(); } else hold(hash, explainer.text('file-held-start'));
    } catch (e) {
      console.error(`concept rulebook file: ${e.message}`);
      hold(hash, fill(explainer.text('file-held-refused'), { reason: e.message }));
    } finally {
      ws.restore(snapshot);
    }
  });
  return looked;
}
// (the routes of other modules that set these: the first look's middleware, Load the concept rulebook file, a conflict kept as mine)
const lookAgain = () => { looked = null; };
const seenConceptFile = (hash) => { conceptFileSeen = hash; conceptFileHeld = null; };
const forgetConceptFileVersion = () => { conceptFileVersion = null; };

// The rulebook file saved from outside, with nothing unsaved here. When it reads differently it is the
// new version 1: its rows are the rows, brought in line with the candidate facts its things and
// properties imply. Nothing is written. Says what was taken, or nothing when the file was only
// rewritten (the rows stay the version they are at). Runs inside a write.
async function takeHub(engine) {
  const { edited, undo } = ws.takeFile();
  if (!edited) return null;                                              // rewritten, saying the same
  try {
    engines.forgetSchema();
    syncCandidates(ws, (await explainer.nextNumbers(engine)).candidate);
    ws.settle(1);
  } catch (e) {
    undo();
    engines.forgetSchema();
    throw e;
  }
  remember();
  conceptFileVersion = null;                                             // the concept form of the file before it
  return fill(explainer.text('file-taken-hub'), { file: hubName, number: 1 });
}

// ------------------------------------------------------------------ a conflict: the reader chooses which version to keep
// The rulebook file changed on disk and was not taken in by itself (there are unsaved changes here,
// the concept file changed too, or the file was refused). Nothing is lost until the reader chooses,
// and neither choice writes a file:
//   mine  the file is version 1 now, and the rows here are kept as a version in the database, unless
//         they say what a version already says (the file's own among them).
//   file  the unsaved changes here are dropped and the file is taken in as it is when nothing is
//         unsaved (takeHub).
function conflict() {
  if (!ws.hubChangedOnDisk() || stillBeingWritten(HUB)) return null;
  const unsaved = ws.changes().total;
  return { file: hubName, unsaved, version: ws.rulebookVersion(),
    message: fill(explainer.text(unsaved ? 'conflict-unsaved' : 'conflict-saved'), { file: hubName, count: unsaved, number: ws.rulebookVersion() }),
    keepMine: fill(explainer.text('conflict-keep-mine'), { number: ws.rulebookVersion() }),
    keepFile: explainer.text(unsaved ? 'conflict-keep-file-drop' : 'conflict-keep-file') };
}

async function takeFiles(engine) {
  await writing.catch(() => {});
  const waiting = () => {
    const hubHash = ws.hubHashOnDisk(), hash = hashOfFile(CONCEPT_FILE);
    const tablesHash = hashOfTablesFile();       // the tables as their rulebook editor saved them (its folder's file)
    return { hubHash, hash, tablesHash, hub: hubHash !== ws.hub.hash, concept: concepts.available() && hash !== null && hash !== conceptFileSeen, tables: tablesHash !== null && tablesHash !== tablesFileSeen };
  };
  // What waits for the reader is said once.
  const wait = (w, form, message) => {
    const key = [w.hub && w.hubHash, w.concept && w.hash, w.tables && w.tablesHash, message].join('|');
    if (told !== key) { told = key; tell(form, message, true); }
  };
  const first = waiting();
  if (!first.hub && !first.concept && !first.tables) return;
  if (conceptFileSeen === undefined) return;                                   // no engine could take the first look yet
  if (first.hub ? first.hubHash === hubRefused : first.concept ? conceptFileHeld?.hash === first.hash : tablesFileHeld === first.tablesHash) return;   // already the reader's, and said
  let taking = null;
  try {
    await write(async () => {
      const w = waiting();
      if (!w.hub && !w.concept && !w.tables) return;
      if (w.hub && w.hubHash === hubRefused) return;
      if ((w.hub && stillBeingWritten(HUB)) || (w.concept && stillBeingWritten(CONCEPT_FILE)) || (w.tables && !w.hub && !w.concept && stillBeingWritten(TABLES_EDITOR_FILE))) return;
      if (w.hub && laidApart) {                                          // the file is version 1 now; the house laid here stays as it is
        ws.takeFile({ keepRows: true });
        rememberFile(ws.hub);
        engines.forgetSchema();
        conceptFileVersion = null;
        return;
      }
      if (w.hub && w.concept) return wait(w, 'ontology', explainer.text('files-both-changed'));
      if (w.hub && ws.changes().total) return wait(w, 'ontology', explainer.text('admin-hub-changed'));
      if (w.hub) {
        taking = { form: 'ontology', hubHash: w.hubHash };
        const message = await takeHub(engine);
        if (message) tell('ontology', message);
        return;
      }
      // The tables as their rulebook editor saved them: what they say is taken the way a workbook of them is (FORMS.tables: the ontology they
      // state, and what their one row of switches and settings says), and kept as the next version.
      if (!w.concept) {
        if (tablesFileHeld === w.tablesHash) return;
        const file = tablesFileName;
        const holdTables = (why) => { tablesFileHeld = w.tablesHash; return wait(w, 'tables', why); };
        // Saved from the editor that follows the world, handed these very rows (unsaved changes and all) and with nothing changed here
        // since: what it says is those rows and the editor's own change, so nothing here is lost by taking it.
        const fromEditor = !!editorLevelled && editorLevelled.version === ws.version && editorLevelled.builtAt !== null && (await editorBuiltAt()) === editorLevelled.builtAt;
        const unsaved = ws.changes().total;
        if (unsaved && !fromEditor) return wait(w, 'tables', fill(explainer.text('file-tables-waiting-unsaved'), { file }));
        if (!fromEditor && editorLevelled?.rulebookVersion !== ws.rulebookVersion()) return holdTables(fill(explainer.text('file-tables-held-base'), { file, number: ws.rulebookVersion() }));
        taking = { form: 'tables', tablesHash: w.tablesHash };
        const before = ws.snapshot();
        saidByTables((await tables.take(engine, TABLES_EDITOR_FILE)).said);
        tablesFileSeen = w.tablesHash;                                   // the file is what this app compares with now
        tablesFileHeld = null;
        const made = madeSince(before);
        if (fromEditor) editorLevelled = { ...editorLevelled, version: ws.version };   // the editor holds these rows now: its next Save is taken too
        // Over unsaved changes the editor's change joins them, unsaved: a Save is the reader's (the rows here were not theirs to name).
        if (unsaved) { if (made) tell('tables', fill(explainer.text('file-taken-tables-unsaved'), { file, rows: made })); return; }
        const { total: rows, mine } = ws.changes();
        if (rows) await saveAll({ body: { name: fill(explainer.text('versions-name-from-file'), { file }) } });   // the next version, in the database
        if (editorLevelled) editorLevelled = { ...editorLevelled, rulebookVersion: ws.rulebookVersion() };
        if (rows) tell('tables', fill(explainer.text('file-taken-tables'), { file, rows: mine, number: ws.rulebookVersion() }));
        return;
      }
      // The concept rulebook file.
      if (conceptFileHeld?.hash === w.hash) return;                      // already the reader's, and said
      if (ws.changes().total) return wait(w, 'concept', changedText(explainer.text('file-waiting-unsaved')));
      taking = { form: 'concept', hash: w.hash };
      const document = conceptFileText();
      const base = conceptFileVersion;
      // A file that says what the rows say is level with them, whatever version it was written from (a build writes it from the rulebook
      // file it was handed, a moment before or after the app took that file in): there is nothing for the reader to choose (owner, 2026-12-19).
      if (base !== ws.rulebookVersion()) {
        const before = ws.snapshot();
        let level = false;
        try { await concepts.lay(engine, document); level = ws.changes().total === 0; } catch (e) { console.error(`concept rulebook file: ${e.message}`); } finally { ws.restore(before); }
        if (level) { conceptFileSeen = w.hash; conceptFileHeld = null; conceptFileVersion = ws.rulebookVersion(); return; }
      }
      if (base === null) return wait(w, 'concept', changedText(hold(w.hash, fill(explainer.text('file-held-earlier'), { file: hubName }))));
      if (base !== ws.rulebookVersion()) {
        return wait(w, 'concept', changedText(hold(w.hash, fill(explainer.text('file-held-base'), { base, number: ws.rulebookVersion() }))));
      }
      await concepts.lay(engine, document);
      const { total: rows, mine } = ws.changes();
      if (rows) await saveAll({ body: { name: fill(explainer.text('versions-name-from-file'), { file: conceptFileName }) } });   // the next version, in the database
      conceptFileSeen = w.hash;
      conceptFileHeld = null;
      conceptFileVersion = ws.rulebookVersion();
      if (!rows) return;                                                 // rewritten, saying the same
      tell('concept', fill(explainer.text('file-taken-concept'), { file: conceptFileName, rows: mine, number: ws.rulebookVersion() }));
    });
  } catch (e) {
    // Nothing was taken (the write was undone). The file stays as it is and waits for the reader.
    if (!taking) throw e;
    console.error(`${taking.form} file saved from outside: ${e.message}`);
    if (taking.form === 'tables') { tablesFileHeld = taking.tablesHash; tell('tables', fill(explainer.text('file-tables-refused'), { file: tablesFileName, reason: e.message }), true); }
    else if (taking.form === 'concept') tell('concept', changedText(hold(taking.hash, fill(explainer.text('file-held-refused'), { reason: e.message }))), true);
    else { hubRefused = taking.hubHash; tell('ontology', fill(explainer.text('file-refused-hub'), { file: hubName, reason: e.message }), true); }
  }
}

// ------------------------------------------------------------------ the world, as a page asks about it
// What a page that shows the world reads (the street; the graph beside a stop). Everything that follows from the facts is
// the answer of the world's tables, which the platform writes from the stored rulebook's rows, read through the tables' own
// contract (lib/tables-engine.mjs): which links hold, who is of which class, which values are said, which are stated and
// which a rule concluded, which checks fail. A page asks by property and by class and names no table. Beside it, what is
// stored and is no conclusion: who is in the world with their picture, the one world row (the settings, and what the pages
// show), the classes, properties and rules there are, the catalogs of the pages, and the pages' words.
// (which run of the app counted `rowsAt`: the count starts again at 0 when the app does)
const BOOT = crypto.randomUUID();
async function worldNow(req) {
  const engine = engineOf(req);
  // The answer is laid over the rows it was computed from: a change that lands while it is computed is asked for again.
  let facts, things, rowsAt;
  for (let asked = 1; ; asked++) {
    const at = ws.version; rowsAt = at;
    facts = await tablesEngine.facts(engine, engineIdOf(req));
    things = await (await readerWithout(engine, ws, withoutCandidates)).read('Things', ['ThingId', 'Label', 'Kind', 'SortOrder', 'Portrait', 'PortraitImage', 'PortraitName', 'PortraitPage', 'Badge', 'IsCarried', 'SubClassOf', 'IsOutOfOntology']);
    if (ws.version === at && facts.rowsAt === at) break;
    if (asked >= 6) throw new Error('The world changed six times while it was being computed: ask again in a moment');
  }
  const inOrder = (rows) => [...rows].sort((a, b) => (Number(a.SortOrder) || 0) - (Number(b.SortOrder) || 0));
  // The platform's kinds of fact and kinds of thing this world does not hold are not part of it (lib/world-kinds.mjs): no page lists them.
  const hidden = hiddenInRows(ws);
  things = things.filter((t) => !(t.Kind === 'class' && hidden.classes.has(t.ThingId)));
  // (nor is membership of such a class, or of a class defined over such a kind: the Linden Family keeps no homes, so "has no home stated" says nothing there)
  facts = { ...facts, kinds: facts.kinds.filter((k) => !hidden.properties.has(k.term) && !hidden.classes.has(k.term)),
    classes: facts.classes.filter((m) => !hidden.classes.has(m.class) && !hidden.definitions.has(m.class)) };
  // A fact names the rules it can come from that are switched on (the tables say which kinds of rule a fact of its kind can come from, whatever the
  // switches say): a rule switched off concluded nothing, so it is not named; a source that is no switch of the Rules table (a definition) stays.
  const off = new Set(ws.rows('Rules').filter((r) => r.IsEnabled !== true).map((r) => r.RuleId));
  const onRules = (f) => (f.rules?.some((r) => off.has(r)) ? { ...f, rules: f.rules.filter((r) => !off.has(r)) } : f);
  facts = { ...facts, links: facts.links.map(onRules), classes: facts.classes.map(onRules) };
  const classIds = inOrder(things.filter((t) => t.Kind === 'class')).map((t) => t.ThingId), apart = (id) => String(ws.get('Things', id)?.DisjointWith ?? '').split(',').map((x) => x.trim()).filter((x) => classIds.includes(x));
  return {
    individuals: inOrder(things.filter((t) => t.Kind === 'individual')).map((t) => ({ id: t.ThingId, label: t.Label, sortOrder: t.SortOrder, portrait: t.Portrait ?? null, image: t.PortraitImage || null, portraitName: t.PortraitName ?? null, portraitPage: t.PortraitPage ?? null })),
    classes: inOrder(things.filter((t) => t.Kind === 'class')).map((t) => ({ id: t.ThingId, label: t.Label, badge: t.Badge ?? null, carried: t.IsCarried === true, subClassOf: t.SubClassOf ?? null, in: t.IsOutOfOntology !== true,
      // (its own picture; the classes it says it shares no member with, and the ones that say it of this class: either way the two are never together)
      portrait: t.Portrait ?? null, image: t.PortraitImage || null, disjointWith: apart(t.ThingId), disjointSaidBy: classIds.filter((c) => apart(c).includes(t.ThingId)) })),
    links: facts.links, isA: facts.classes, values: facts.values, checks: facts.checks,
    // (closed: the closures stated, each { individual, property }: the links of that kind stated of the individual are all it has (Things.ClosedProperties).
    // provenNot: who the tables PROVE is not of a class, for the classes some definition's open-world NotIn reads: what an open world keeps apart from "not
    // known to be one". unsatisfiable: the classes nothing can be, each with the disjoint classes it is a kind of.)
    closed: inOrder(ws.rows('Things').filter((t) => t.Kind === 'individual')).flatMap((t) => closedProperties(t).filter((p) => !hidden.properties.has(p)).map((property) => ({ individual: t.ThingId, property }))),
    provenNot: facts.provenNot.filter((m) => !hidden.classes.has(m.class) && !hidden.definitions.has(m.class)), unsatisfiable: facts.unsatisfiable.filter((u) => !hidden.classes.has(u.class) && !hidden.definitions.has(u.class)), totals: facts.totals, totalsAt: facts.totalsAt, kinds: facts.kinds, checkKinds: facts.checkKinds, gaps: facts.gaps, schema: facts.schema,
    portraits: inOrder(ws.rows('Portraits')),
    world: { ...worldRow() },
    definitions: inOrder(ws.rows('ClassDefinitions').filter((d) => !hidden.definitions.has(d.ClassDefinitionId))), properties: inOrder(ws.rows('Properties').filter((p) => !hidden.properties.has(p.PropertyId))), rules: inOrder(ws.rows('Rules')),
    // (the kinds of fact the world's type gives it, by id: the same in every world of the type, so a page shows them and does not offer to change them)
    platformKinds: ws.rows('Properties').filter(ofTheType(ws)).map((p) => p.PropertyId).filter((id) => !hidden.properties.has(id)),
    // (how the kinds of fact relate: inverse, subproperty, chain (through a class, from a class, or neither) and disjoint, each the stored row; none that names a kind the world does not hold)
    axioms: ws.rows('PropertyAxioms').filter((a) => ![a.Property, a.First, a.Second].some((p) => p != null && hidden.properties.has(p)))
      .map((a) => ({ id: a.PropertyAxiomId, kind: a.Kind, property: a.Property, first: a.First, second: a.Second ?? null, through: a.Through ?? null, from: a.From ?? null, carried: a.IsCarried === true })),
    street: { features: inOrder(ws.rows('StreetFeatures')), groups: inOrder(ws.rows('StreetFeatureGroups')), settings: metaList('street-settings') },
    // (the headings of the gear and what a pick brings with it are the world's type's, lib/taxonomy.mjs: a pizzeria's gear has no Family and no School)
    picks: (() => { const t = taxonomyOf(typeOfRows(ws)); return { groups: inOrder(t.PickGroups), links: t.PickLinks }; })(),
    texts: worldTexts(),
    // (the world's own clock, as the engine computed it: its now (WorldNow) at the instant `at` outside it, and its fields)
    clock: facts.clock,
    engine: facts.by, ms: facts.ms,
    // (each engine's name as the pages show it: what a page says while one of them computes the world, computing.js)
    engineLabels: Object.fromEntries(ws.rows('Engines').map((e) => [e.EngineId, explainer.text(`engine-short-${e.EngineId}`)])),
    // (the worlds this one says it can grow into, by id: its file's growsInto, __meta__ world-grows-into; what each would bring is GET /api/world/grows)
    growsInto: JSON.parse(ws.get('__meta__', 'world-grows-into')?.JsonValue ?? '[]'),
    unsaved: ws.changes().total, conflict: conflict(), version: ws.rulebookVersion(), hash: contentHash(ws.hub, ws.saved),
    // (which rows this answer was computed from, and in which run of the app they were counted: a page that asks twice draws the later of the two answers, never one older than it drew)
    rowsAt, boot: BOOT,
  };
}
// What a Save would make of the unsaved rows: the next version (its number), or, when they say what a version says, that version.
const pendingVersion = async () => {
  if (!ws.changes().total) return null;
  const twin = await versionOfHash(contentHash(ws.hub, ws.data));
  return { number: twin ? twin.number : await versions.next(ws.rulebookVersion()), twin: twin ? twin.number : null };
};
// An editor that follows the world is made level with it when it is opened, before the page goes there (editor.js asks here).
async function openedEditor(editor, engine) {
  const state = await editorState(editor);
  if (state.state === 'running' && editor.follows) {
    editorOpened = true;
    await takeFiles(engine);                              // a Save of it that waits is taken first, or the reader is told why it is not
    // (a Save that still waits for the reader to save or discard here is not written over; one that was refused is, as the reader was told)
    const file = hashOfTablesFile();
    if (file === tablesFileSeen || file === tablesFileHeld) await followTablesEditor(engine);
  }
  return state;
}

export { first, remember, rememberFile, startFromFiles, versionList, madeSince, write, route, action, layHere, savedAfter, rowsNow, fileState,
  saveAll, hashOfFile, conceptFileName, conceptFileSeen, writeConceptFile, saveConceptFile, hubName, firstLook, takeHub, conflict, takeFiles,
  worldNow, pendingVersion, openedEditor, prepareTablesEditor, keepEditorLevel, editorFollows, lookAgain, seenConceptFile, forgetConceptFileVersion };
