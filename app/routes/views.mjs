// What the platform's catalog says can show a world (its visualizers), the views a world is shown in, the portraits of the
// other built-in worlds, and the built-in worlds themselves with a version's rows as a world file (read by routes/front.mjs).
import fs from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { Workspace } from '../lib/workspace.mjs';
import { builtInWorlds, worldRows as rowsOfWorldFile, worldFile, portraitsOf } from '../lib/worldfile.mjs';
import { visualizers as catalogVisualizers, visualizersFor, viewsOf, typePicture, portraitsInCatalog } from '../lib/catalog.mjs';
import { CATALOG_TYPE, catalogOverBuiltIn, readingOf } from '../lib/catalog.mjs';
import { portraitImage } from '../lib/portraits.mjs';
import { PROJECT, HUB, AS_WORLD } from '../core/env.mjs';
import { ws, explainer, worldRow, pictureUses, viewUses } from '../core/rows.mjs';
import { first, route } from '../core/state.mjs';
import { people } from './door.mjs';
import { catalogHanded } from './explainer.mjs';

// A version's rows as a whole rulebook of this build (a table this build has and the version does not is as version 1 has it).
const fullRows = (rows) => Object.fromEntries(Object.keys(ws.tables).map((name) => [name, rows[name] ?? first.rows[name]]));
// The worlds this build ships with (the rulebook's WorldTemplates rows, each a world file of worlds/: worlds/README.md), and any world file a person drops at
// home (owner, 2026-12-17: worlds are data, never part of the platform; a show's world and its like are files somebody brings). A world file is laid over this
// build's rulebook file as a whole version's rows (lib/worldfile.mjs): a new world's first house.
const WORLDS_DIR = path.join(PROJECT, 'worlds'), WORLD_KEY = 'world:';
const builtIns = () => builtInWorlds(ws, WORLDS_DIR);
// The platform's catalog as it is now (owner, 2026-12-20: "Who an administrator's change to the catalog reaches: Everyone"): the newest version an admin
// SAVED of a world of type Administration (POST /api/administration opens an admin's own), read as the world file it is; while no admin has saved one, the
// built-in world of that type (catalog.mjs). In a copy of the site it is the one the front handed it with its world (POST /api/world: catalog). A saved
// catalog that cannot be read is an error that names it, never the built-in one in its place. A version's rows never change once saved, so its file is
// made once for its key and the built-in catalog's file as it is (catalog.mjs readingOf): a changed file is read again.
const catalogFiles = new Map();          // a saved version's key -> its rows as a world file
async function savedCatalog() {
  if (AS_WORLD) { if (catalogHanded?.error) throw new Error(catalogHanded.error); return catalogHanded; }
  if (!people) return null;
  const [newest] = await people.newestOfType(CATALOG_TYPE);
  if (!newest) return null;
  const from = `the world "${newest.worldLabel}" v${newest.number} saved by ${newest.by}`;
  const [builtIn] = builtIns().filter((t) => t.worldType === CATALOG_TYPE);
  const reading = builtIn ? readingOf(newest.key, builtIn.path) : newest.key;
  if (!catalogFiles.has(reading)) {
    let file;
    try {
      file = worldFileOf(await people.rowsOf(newest.key));
      // A world begun from the built-in catalog says what the admin changed in it: that, laid over the built-in catalog as it is today (catalog.mjs
      // catalogOverBuiltIn). A world of type Administration begun from anything else (a file somebody brought) is the catalog as it was saved.
      if (builtIn && newest.startedFrom === builtIn.label) file = catalogOverBuiltIn(worldFileOf(builtInRows(builtIn)), worldFileOf(await people.firstOf(newest.world)), file);
    } catch (e) { throw new Error(`The platform's catalog is ${from}, and it could not be read: ${e.message}`); }
    catalogFiles.clear(); catalogFiles.set(reading, file);
  }
  return { file: catalogFiles.get(reading), from };
}
// A reading of the catalog as it is now: fn(file) is handed the saved catalog's file (undefined: the built-in one); what it throws names the saved one.
async function fromCatalog(fn) {
  const saved = await savedCatalog();
  try { return fn(saved?.file); } catch (e) { throw saved ? new Error(`The platform's catalog is ${saved.from}: ${e.message}`) : e; }
}
// The picture a world is shown with, on Home's cards and in the header: the one it states (`spec`), else its type's, from the catalog.
const worldPicture = (spec, type, id) => (spec ? portraitImage(spec, id) : fromCatalog((file) => portraitImage(typePicture(ws, WORLDS_DIR, type, { file }), id)));
// The open world as the header of every page says it: its name and its picture.
async function worldSaid() {
  const world = worldRow(), spec = ws.get('__meta__', 'world-picture')?.JsonValue;
  return { label: world.Label, picture: await worldPicture(spec ? JSON.parse(spec) : null, world.WorldType ?? 'Town', world.GraphId) };
}
// The visualizers the platform's catalog says can show the type of world these rows are: a stop's left side has one tab for each, the one the type opens in
// first (catalog.mjs visualizersFor). A visualizer hosted outside the platform is shown once the catalog states its page (canShow), framed by the stop's page and
// connected through its bridge (bridge.js). pages: the page of every visualizer of the platform's own, so a stop knows its left side is a visualizer's
// whatever type of world is open.
// The portraits of the other built-in worlds, to mix into this one (owner, 2026-12-20: "an add profile plus (to the portraits list) that brings up all of the
// portraits from all of the other worlds. It would be great to be able to mix and match"): each world's own people and spare portraits, less any picture
// this world has already (all: those too). One is brought in by the op join { portraitFrom: '<world>/<portrait>' } (bringPortrait).
function otherWorldsPortraits({ all = false } = {}) {
  const here = worldRow().WorldId, have = new Set(ws.rows('Portraits').map((p) => p.Image));
  return builtIns().filter((t) => t.id !== here && !t.isRandom).map((t) => {
    const file = t.read();
    return { id: t.id, label: t.label, portraits: portraitsOf(file).filter((p) => all || !have.has(p.row.Image)).map((p) => ({ key: `${t.id}/${p.row.PortraitId}`, name: p.row.DisplayName, label: p.label ?? p.row.DisplayName, image: p.row.Image })) };
  }).filter((w) => w.portraits.length);
}
// That portrait, as a row of this world's Portraits (its id kept unless this world has the id already), and the name its person joins by (the one they go
// by there, unless somebody here has it already: then their full name, or the name with their world's).
function bringPortrait(key, label) {
  const [worldId, id] = key.split('/');
  const world = builtIns().find((t) => t.id === worldId);
  if (!world) throw new Error(`There is no built-in world ${worldId}`);
  const found = portraitsOf(world.read()).find((p) => p.row.PortraitId === id);
  if (!found) throw new Error(`${world.label} has no portrait ${id}`);
  const same = ws.rows('Portraits').find((p) => p.Image === found.row.Image);
  let portrait = same?.PortraitId;
  if (!portrait) {
    portrait = id;
    for (let n = 2; ws.get('Portraits', portrait); n++) portrait = `${id}${n}`;
    ws.insert('Portraits', { ...found.row, PortraitId: portrait, SortOrder: Math.max(0, ...ws.rows('Portraits').map((r) => Number(r.SortOrder) || 0)) + 1 });
  }
  const taken = (name) => ws.rows('Things').some((t) => String(t.Label).toLowerCase() === String(name).toLowerCase());
  const name = [label, found.label, found.row.DisplayName, `${found.label ?? found.row.DisplayName} (${world.label})`].filter(Boolean).find((x) => !taken(x)) ?? `${found.row.DisplayName} (${world.label})`;
  return { label: name, portrait };
}
// The pictures a page offers (owner, 2027-01-01: "a whole list of unique pictures, named, and searchable", "The other worlds are additional categories"):
// the platform's library, the rulebook file's Pictures rows (each drawn from the description its Portrait holds, portraits.mjs) in their groups, then a
// group for each of the other built-in worlds, named for it, with everybody and everything it has a picture of. A picture is said by its id: a row's, or
// '<world>/<portrait>' for another world's. The library is the platform's and not the world's (hub.mjs DATABASE_TABLES): it is this build's, whatever
// version is open, and it is drawn once for a rulebook file, by the hash of its text. `worlds`: which of the groups are worlds. `recent`: the ids
// picked last in the whole app, newest first (lib/uses.mjs), those that are still offered here.
const RECENT = 24;
// The answer is three megabytes of drawings, a fifteenth of that zipped: this one is zipped for a browser that takes it.
const zipped = (req, res, next) => {
  if (/\bgzip\b/.test(req.get('Accept-Encoding') ?? '')) {
    const plain = res.json.bind(res);
    res.json = (body) => (res.statusCode === 200 ? res.type('json').set({ 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' }).send(gzipSync(JSON.stringify(body))) : plain(body));
  }
  next();
};
let drawn = { hash: null, kinds: [], pictures: [] };
function library() {
  if (drawn.hash !== ws.hub.hash) {
    const rows = [...ws.hub.doc.Pictures.data].sort((a, b) => Number(a.SortOrder) - Number(b.SortOrder));
    drawn = { hash: ws.hub.hash, kinds: [...new Set(rows.map((r) => r.Kind))],
      pictures: rows.map((r) => ({ id: r.PictureId, label: r.Label, kind: r.Kind, keywords: String(r.Keywords ?? '').split(/\s+/).filter(Boolean), image: pictureImage(r) })) };
  }
  return drawn;
}
function pictureImage(row) {
  try { return portraitImage(JSON.parse(row.Portrait), row.PictureId); } catch (e) { throw new Error(`The Pictures row ${row.PictureId} cannot be drawn: ${e.message}`); }
}
const wordsIn = (text) => String(text).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
async function pictureLibrary() {
  const { kinds, pictures } = library(), worlds = otherWorldsPortraits({ all: true });
  const theirs = worlds.flatMap((w) => w.portraits.map((p) => ({ id: p.key, label: p.name, kind: w.label, keywords: [...new Set([...wordsIn(p.label), ...wordsIn(w.label), 'world'])], image: p.image })));
  const all = [...pictures, ...theirs];
  return { kinds: [...kinds, ...worlds.map((w) => w.label)], worlds: worlds.map((w) => w.label), recent: await recentPictures(new Set(all.map((p) => p.id))), pictures: all };
}
const recentPictures = async (offered) => (await pictureUses.recent()).filter((id) => offered.has(id)).slice(0, RECENT);
// One of them, as a portrait of this world (join { picture } and portrait { picture } of POST /api/world/edit): the Portraits row that holds that picture
// already, or a new one named as the picture is (another world's: bringPortrait). The world then goes out with the pictures it uses, and no others.
function wearPicture(id) {
  if (id.includes('/')) return bringPortrait(id).portrait;
  const row = ws.hub.doc.Pictures.data.find((r) => r.PictureId === id);
  if (!row) throw new Error(`The platform has no picture ${id}`);
  return wearImage(row.PictureId, row.Label, pictureImage(row));
}
function wearImage(id, label, image) {
  const same = ws.rows('Portraits').find((p) => p.Image === image);
  if (same) return same.PortraitId;
  let portrait = id;
  for (let n = 2; ws.get('Portraits', portrait); n++) portrait = `${id}${n}`;
  ws.insert('Portraits', { PortraitId: portrait, DisplayName: label, Page: null, Image: image, SortOrder: Math.max(0, ...ws.rows('Portraits').map((r) => Number(r.SortOrder) || 0)) + 1 });
  return portrait;
}
// The picture of what a widget draws, as a portrait of this world: the one its entry in the catalog wears (Dwelling: a house, the picture the built-in worlds' homes
// wear), for something the platform makes in the widget's own terms (routes/world.mjs `home`). Named as the library names the same picture; null for an entry with none.
async function wearWidgetPicture(widget) {
  const spec = (await fromCatalog((file) => portraitsInCatalog(ws, WORLDS_DIR, { file })))[widget];
  if (!spec) return null;
  const image = portraitImage(spec, widget), known = library().pictures.find((p) => p.image === image);
  return wearImage(known?.id ?? `${widget}Picture`, known?.label ?? widget, image);
}
// The pictures a change put on somebody (its ops, as the page said them), remembered as the ones used last.
const picturesUsed = (ops) => pictureUses.add(ops.filter((o) => ['join', 'portrait'].includes(o.op)).map((o) => o.picture ?? o.portraitFrom).filter((id) => id != null).map((id) => ({ id: String(id) })));
// The views this world is shown in, in order (owner, 2026-12-20: "let's change the interface to make that list of tabs extensible, and itself (potentially)
// part of the world"): one row of tabs, the line, each at its address /worlds/<world>/v<n>/<view id>, and after it a + listing `available`, every visualizer
// of the catalog this world does not show yet. The world names them in its __meta__ row world-views (the view part of a saved world); a world that names none is
// shown in the ones the catalog suggests for its type (catalog.mjs viewsOf). A view that is one of the platform's own pages wears its Stops row (`stop`:
// the form the header acts on, its file buttons, which side opens alone, its short name and what can be added there).
const viewsSaid = (row) => (row?.JsonValue ? JSON.parse(row.JsonValue) : []);
const namedViews = () => viewsSaid(ws.get('__meta__', 'world-views'));
const STOP_WEARS = ['StopId', 'Form', 'FileKind', 'OpensAlone', 'ChipLabel', 'Adds'];
async function worldViews(type = worldRow().WorldType ?? 'Town', named = namedViews()) {
  const said = await fromCatalog((file) => viewsOf(ws, WORLDS_DIR, type, named, { file }));
  const wear = (v) => {
    if (!v.stop) return v;
    const row = ws.get('Stops', v.stop);
    if (!row) throw new Error(`The catalog says the visualizer ${v.id} wears the stop ${v.stop}, and the rulebook has no Stops row ${v.stop}`);
    return { ...v, stop: Object.fromEntries(STOP_WEARS.map((f) => [f, row[f] ?? null])) };
  };
  return { ...said, views: said.views.map(wear), available: said.available.map(wear) };
}
// { op: 'view', id, on, at? } of POST /api/world/edit: on true installs the visualizer (at its place `at`, counted from 0, or last), and moves it to `at` when the
// world shows it already; on false takes it away (a world keeps one at least). The world's list is written whole, in its __meta__ row world-views: an unsaved
// change like any other, kept by Save and taken back by Undo.
async function changeViews(op) {
  if (!ws.get('__meta__', 'world-views')) throw new Error('This build\'s __meta__ has no row world-views: the views of a world cannot be changed');
  const { views, available } = await worldViews(), id = String(op.id ?? '');
  let ids = views.map((v) => v.id);
  const at = op.at == null ? null : Number(op.at);
  if (at !== null && !(Number.isInteger(at) && at >= 0)) throw new Error(`A view's place is a whole number from 0, not ${JSON.stringify(op.at)}`);
  if (op.on === false) {
    if (!ids.includes(id)) throw new Error(`This world does not show the view ${id} (it shows ${ids.join(', ')})`);
    if (ids.length === 1) throw new Error(explainer.text('line-view-last'));
    ids = ids.filter((x) => x !== id);
  } else if (op.on === true) {
    if (!ids.includes(id) && !available.some((v) => v.id === id)) throw new Error(`The platform's catalog has no visualizer ${id} (it has ${[...views.filter((v) => !v.missing), ...available].map((v) => v.id).join(', ')})`);
    if (ids.includes(id) && at === null) throw new Error(`This world shows the view ${id} already`);
    ids = ids.filter((x) => x !== id);
    ids.splice(at === null ? ids.length : Math.min(at, ids.length), 0, id);
  } else throw new Error('A view is installed with on: true and taken away with on: false');
  ws.patch('__meta__', 'world-views', { JsonValue: JSON.stringify(ids) });
}
// The views used last in the whole app, newest first, those the catalog has (owner, 2027-01-01: "a recently used section sorted by most recent use";
// lib/uses.mjs): the ones the view picker (view-pick.js) installed or went to, each said to POST /api/views/used when it is pressed.
const RECENT_VIEWS = 6;
const inCatalog = ({ views, available }) => new Set([...views.filter((v) => !v.missing), ...available].map((v) => v.id));
const recentViews = async (said) => { const has = inCatalog(said); return (await viewUses.recent()).filter((id) => has.has(id)).slice(0, RECENT_VIEWS); };
async function viewUsed(id) {
  const said = await worldViews();
  if (!inCatalog(said).has(id)) throw new Error(`The platform's catalog has no visualizer ${id}`);
  await viewUses.add([{ id }]);
  return { recent: await recentViews(said) };
}
// The same answer with each view's `picture`, for the picker, which asks for it (?pictures): the portrait its individual in the catalog wears, drawn
// (portraits.mjs), or null for one that wears none. Every page asks for its views, and the drawings are more than a hundred kilobytes.
async function withPictures(said) {
  const worn = await fromCatalog((file) => portraitsInCatalog(ws, WORLDS_DIR, { file })), drawn = (v) => ({ ...v, picture: worn[v.id] ? portraitImage(worn[v.id], v.id) : null });
  return { ...said, views: said.views.map(drawn), available: said.available.map(drawn) };
}
// A built-in world's first rows are the same for every asking while its file and this build's rulebook file are the same, so they are made once for that
// pair (the key says both files' times: a changed file is another key). A world that begins by chance is drawn anew each time and never kept.
const laidWorlds = new Map();
function builtInRows(t) {
  if (t.isRandom) return rowsOfWorldFile(fs.readFileSync(t.path, 'utf8'), HUB);
  const key = `${t.path}@${fs.statSync(t.path).mtimeMs}@${fs.statSync(HUB).mtimeMs}`;
  if (!laidWorlds.has(key)) { for (const k of laidWorlds.keys()) if (k.startsWith(`${t.path}@`)) laidWorlds.delete(k); laidWorlds.set(key, rowsOfWorldFile(fs.readFileSync(t.path, 'utf8'), HUB)); }
  return laidWorlds.get(key);
}
// The rows of a house as the world file they are: a scratch copy of this build's rulebook holding them, read by the one mapping.
function worldFileOf(rows, as) {
  const scratch = new Workspace(HUB);
  scratch.replaceAll(fullRows(rows));
  return worldFile(scratch, as);
}

export function mount(app) {
app.get('/api/portraits/other-worlds', route(async () => ({ worlds: otherWorldsPortraits() })));
app.get('/api/pictures', zipped, route(pictureLibrary));
app.get('/api/pictures/recent', route(async () => ({ recent: (await pictureLibrary()).recent })));      // (what a page that has the library asks again after a pick)

app.get('/api/visualizers', route(async () => {
  const type = ws.rows('Graphs')[0]?.WorldType ?? 'Town';
  return fromCatalog((file) => ({ type, visualizers: visualizersFor(ws, WORLDS_DIR, type, { file }),
    pages: catalogVisualizers(ws, WORLDS_DIR, { file }).filter((v) => v.hosting === 'in-page').map((v) => v.page) }));
}));
app.get('/api/views', zipped, route(async (req) => { const said = await worldViews(); return { ...(req.query.pictures === undefined ? said : await withPictures(said)), recent: await recentViews(said), world: await worldSaid() }; }));
app.post('/api/views/used', route(async (req) => viewUsed(String(req.body?.id ?? ''))));
// One visualizer of the catalog, whatever type of world is open, with its widgets and the terms each reads (catalog.mjs: widgetBindings): a visualizer's page
// asks which words it draws from here, never from its own code.
app.get('/api/visualizers/:id', route(async (req) => {
  const v = await fromCatalog((file) => catalogVisualizers(ws, WORLDS_DIR, { file }).find((x) => x.id === req.params.id));
  if (!v) throw Object.assign(new Error(`The catalog has no visualizer ${req.params.id}`), { status: 404 });
  return v;
}));
}

export { fullRows, WORLDS_DIR, WORLD_KEY, builtIns, builtInRows, worldFileOf, savedCatalog, worldPicture, worldSaid, viewsSaid, worldViews, changeViews, bringPortrait, wearPicture, wearWidgetPicture, picturesUsed };
