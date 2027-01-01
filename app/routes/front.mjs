// The front: the people who sign in, their worlds (home, a new world, Administration, a world file in and out, deleting and
// renaming), and a house opened in a person's world engine (a copy of the site of their own, or the site itself for an admin).
import { contentHash } from '../lib/versions.mjs';
import { createCopies, inTurn } from '../lib/copies.mjs';
import { askModel } from '../lib/discuss.mjs';
import { rulebookWithRows, parseHub, storedRows } from '../lib/hub.mjs';
import { worldRows as rowsOfWorldFile, readWorldFile } from '../lib/worldfile.mjs';
import { askedWorld } from '../lib/asked-world.mjs';
import { CATALOG_TYPE } from '../lib/catalog.mjs';
import { HUB, LAUNCH, FRONT } from '../core/env.mjs';
import { onShutdown } from '../core/shutdown.mjs';
import { engineOf, ws, engines, explainer, runningEngine, fill, pictureUses, viewUses } from '../core/rows.mjs';
import { first, route, write, layHere, savedAfter, rowsNow, takeFiles } from '../core/state.mjs';
import { signIn, people } from './door.mjs';
import { BOOT_STEPS } from './explainer.mjs';
import { saysOf, sinceOf, partTables, shipped } from './versions.mjs';
import { changeWorld } from './world.mjs';
import { fullRows, WORLDS_DIR, WORLD_KEY, builtIns, builtInRows, worldFileOf, savedCatalog, worldPicture, viewsSaid, worldViews } from './views.mjs';

// ------------------------------------------------------------------ the front: people, their worlds, and a house opened in a copy of its own (notes/service-plan.md)
// A person's worlds are streets of houses at home (/worlds.html): each house a version of that world, a whole rulebook's rows. A house is opened in a copy
// of the site started for it (lib/copies.mjs) and shown in a frame (/world.html); what is saved in the copy is pulled and kept as the world's next
// version; what is not saved goes with the copy. A new world starts from a template: the rulebook file's own version 1, or a version an admin marked.
const whoIs = (req) => {
  const c = req.signIn?.claims;
  if (!c) throw new Error('Sign in first');
  return { id: c.sub, email: c.email, name: c.name, admin: (c.roles || []).includes(signIn.config.adminRole) };
};
const FILE_TEMPLATE = 'file';            // the rulebook file's version 1 (the default world, by construction: tools/lay-world.mjs)
const housePictures = new Map();          // a version's picture, by what the version says (GET /api/home)
// A world of a person's own, begun from a template's rows as its version 1.
// The worlds made and not opened yet. A world whose clock runs begins at the time it says when it is first OPENED: a person's engine may take a minute to
// start after the world is made, and what they came to see (a ride of thirty seconds) would be over (owner, 2026-12-29).
const unopened = new Set();
function startClock(rows) {
  for (const g of rows.Graphs ?? []) if (g.ClockIsRunning === true && g.ClockInstant) g.ClockSetAt = new Date(Math.floor(Date.now() / 1000) * 1000).toISOString();
  return rows;
}
async function newWorld(who, { rows, label, from, name, engine }) {
  const world = await people.createWorld({ person: who.id, label, startedFrom: from });
  await people.record({ world, name, hash: contentHash(ws.hub, fullRows(rows)), baseNumber: null, engine: engine ?? engines.defaultId(), rows: fullRows(rows) });
  unopened.add(world);
  return world;
}
// Somebody who has no world yet is given one (owner, 2026-12-14: "they start with one starter world, and a 1st version of it"). One at a time for a person.
const starting = new Map();
function ensureStarter(who) {
  const run = (starting.get(who.id) ?? Promise.resolve()).catch(() => {}).then(async () => {
    if ((await people.worldsOf(who.id)).length) return;
    await newWorld(who, { rows: first.rows, label: explainer.text('home-starter-name'), from: explainer.text('home-template-file'), name: explainer.text('home-starter-version') });
  });
  starting.set(who.id, run);
  return run;
}
// A version a person may read: one of their own worlds', or a template.
// A world's address is its name as a slug, /worlds/<slug>/v<number>/<stop> (owner, 2026-12-19: "the entire app needs to use /urls/like/this/{with_world_names}
// ... F5 should always take us back to the same place we were"). Two worlds of one person with the same name are told apart by the order they were made in:
// the first is my-world, the next my-world-2. Renaming a world changes its address; an address that names no world goes home.
const slugOf = (label) => String(label ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'world';
function worldSlugs(worlds) {
  const taken = new Set(), slugs = new Map();
  for (const t of [...worlds].sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)) || String(a.id).localeCompare(String(b.id)))) {
    const base = slugOf(t.label);
    let slug = base;
    for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`;
    taken.add(slug); slugs.set(t.id, slug);
  }
  return slugs;
}
async function slugOfWorld(who, world) { return worldSlugs(await people.worldsOf(who.id)).get(world); }
async function houseAt(who, slug, number) {
  const slugs = worldSlugs(await people.worldsOf(who.id));
  const world = [...slugs].find(([, s]) => s === String(slug))?.[0];
  const h = world && (await people.housesOf(who.id)).find((x) => x.world === world && x.number === Number(number));
  if (!h) throw new Error(`There is no house of yours at /worlds/${slug}/v${number}`);
  return h;
}
// (a house is its owner's: until 2026-12-31 every world of an admin was a template, and its newest house anybody's to start a world from)
async function houseFor(who, key) {
  const h = await people.house(String(key));
  if (!h || h.owner !== who.id) throw new Error('That is not one of your houses');
  return h;
}
// Keeps what was saved in a copy as the next versions of the world it was opened from, and notes which house the copy's rows now are (copy.of.at).
// pulled: what copies.pull answered. Returns the numbers kept.
async function keepSaved(copy, { saved, current, name, pictureUses: pictures, viewUses: views }) {
  if (pictures) await keepUsed(copy, 'pictures', pictures, pictureUses);
  if (views) await keepUsed(copy, 'views', views, viewUses);
  await keepName(copy, name);
  const kept = [];
  for (const v of [...saved].sort((a, b) => a.number - b.number)) {
    const rows = storedRows(parseHub(JSON.stringify(v.rulebook), `copy ${copy.id}`));
    for (const name of Object.keys(ws.tables)) if (!rows[name]) throw new Error(`The version saved in the copy has no table ${name}: it is not a version of this rulebook`);
    const made = await people.record({ world: copy.of.world, name: v.name, hash: contentHash(ws.hub, rows), baseNumber: copy.of.numbers[v.baseNumber] ?? null, engine: v.engine, rows });
    copy.of.numbers[v.number] = made.number;
    kept.push(made.number);
  }
  if (copy.of.numbers[current] != null) copy.of.at = copy.of.numbers[current];
  return kept;
}
// A world has one name, in two places: the person's list of worlds here (Worlds.Label: Home, the address) and the open world's own row (Graphs.Label: its
// header, its pages). The list's is the world's, so a house is opened by it, whatever name the version was saved with (called); and a name given in the
// open world, or taken back there by Undo, is the list's as soon as the front asks the engine (keepName; copy.of.name is the name the two last agreed on).
// (a copy that runs an image from before 2027-01-01 says no name: its world keeps the list's)
const called = (rows, label) => ({ ...rows, Graphs: rows.Graphs.map((g) => ({ ...g, Label: label })) });
const nameOf = async (who, world) => (await people.worldsOf(who.id)).find((t) => t.id === world).label;
async function keepName(copy, name) {
  if (name == null || name === copy.of.name) return;
  await people.renameWorld({ person: copy.of.person, world: copy.of.world, label: name });
  copy.of.name = name;
}
// The pictures and the views used in a copy, as the app's own (lib/uses.mjs). The copy says how many times each was used in it since it started, so what is
// added is what it has used since it was last asked.
async function keepUsed(copy, what, used, uses) {
  copy.used ??= { pictures: new Map(), views: new Map() };
  const taken = copy.used[what], more = used.map((u) => ({ ...u, uses: u.uses - (taken.get(u.id) ?? 0) })).filter((u) => u.uses > 0);
  await uses.add(more);
  for (const u of used) taken.set(u.id, u.uses);
}
// The world in a person's engine is left for another (owner, 2026-12-15: the next world replaces it, and its unsaved changes are "kept for later"): what was
// saved in it is kept as houses, and what was not is parked in the engine's record, under the house it was made over, until that house is opened again.
// Parked changes live as long as the engine: a closed engine takes them with it, as it always took what was not saved.
const parkKey = (world, number) => `${world}#${number}`;
async function leave(copy) {
  if (!copy.of) return;
  const ops = siteOrCopy(copy);
  await keepSaved(copy, await ops.pull());
  const now = await ops.now();
  const key = parkKey(copy.of.world, copy.of.at);
  if (now.unsaved) copy.parked.set(key, Object.fromEntries(Object.entries(now.rulebook).filter(([, t]) => Array.isArray(t?.data)).map(([name, t]) => [name, { data: t.data }])));
  else copy.parked.delete(key);
}
// The person's world engine (lib/copies.mjs): ONE copy of the site for each person, started as soon as they are home and signed in, found again from
// any browser they sign in from, and closed after WORLD_COPY_IDLE_MS (thirty minutes) with no page of the site in view as them. Every house they open
// is laid into it, in place of the world that was there.
const copies = FRONT && LAUNCH.start ? createCopies({ ...LAUNCH, steps: BOOT_STEPS, idleMs: Number(process.env.WORLD_COPY_IDLE_MS || 30 * 60 * 1000), onClose: async (copy) => { if (copy.of) await keepSaved(copy, await copies.pull(copy.id)); } }) : null;
const frontOf = (req) => `${req.get('X-Forwarded-Proto') || req.protocol}://${req.get('host')}`;
// An admin's worlds run in the site itself, on every stage (owner, 2026-12-15: "it is REALLY slow to have it startup a whole other engine ... the admin user
// would actually be the one logged into the rulebook directly ... I need dev changes immediately for debugging"). SITE is that engine: always ready, one
// for every admin, and a house laid into it is laid into this site's own rows, in memory (layHere), its files staying the build's. It has the same five
// operations as a copy (siteOrCopy), so a house is opened, kept, parked and laid back the same way wherever it runs.
const SITE = { id: 'site', state: 'ready', steps: [], error: null, of: null, parked: new Map(), pulled: 1, queue: Promise.resolve() };
const inSite = (who) => who.admin || !copies;
const engineFor = (who, req, { start = true } = {}) => (inSite(who) ? SITE : start ? copies.warm(who.id, frontOf(req)) : copies.ofPerson(who.id));
const siteOrCopy = (copy) => (copy === SITE ? {
  ready: Promise.resolve(SITE),
  async pull() { const a = await savedAfter(SITE.pulled); if (a.saved.length) SITE.pulled = Math.max(...a.saved.map((v) => v.number)); return a; },
  now: async () => rowsNow(),
  edit: (ops, req) => write(() => changeWorld(req, ops)),
  async lay({ world: handed, changes, engine, of, number, after }) { await layHere({ world: handed, changes, engine, number, after }, { files: false, engine: engines.get(engine ?? runningEngine()) }); SITE.of = of; SITE.pulled = 1; },
} : { ready: copy.ready, pull: () => copies.pull(copy.id), now: () => copies.now(copy), edit: (ops) => copies.edit(copy, ops), lay: (o) => copies.lay(copy, o) });
const statusOf = (copy) => (copy === SITE ? { id: SITE.id, state: 'ready', site: true, steps: [], error: null, of: SITE.of ? { world: SITE.of.world, number: SITE.of.at ?? null } : null, parked: [...SITE.parked.keys()] } : copies.status(copy));
const myCopy = (req) => { const who = whoIs(req); if (req.params.id === SITE.id) return inSite(who) ? SITE : null; const copy = copies?.get(req.params.id); return copy && copy.person === who.id ? copy : null; };
// The person's engine, by hand (owner, 2026-12-15: "I need to be able to also do (stop/restart) in case it goes haywire"): Stop keeps what was saved in it
// and switches it off (what was not saved goes with it); Restart does that and starts a fresh one, of the image the site names now; Start starts one.
const notInSite = (who) => { if (inSite(who)) throw new Error(explainer.text('boot-site-no-restart')); };
async function stopEngine(copy) {
  if (copy.state === 'ready' && copy.of) await inTurn(copy, async () => keepSaved(copy, await copies.pull(copy.id)));
  await copies.close(copy.id);
}
// A house is opened: { facts: <a house of one's own>, rules?: <another house or a template, for a mix>, engine? }. It is laid into the person's engine (once the
// engine is ready), unless it is the house already there on the same engine; the world there before is kept and parked (leave).
// A house dropped on another (owner, 2026-12-15: "when we drop a card onto another card it should offer to drop those facts into the rules from the card
// that was dropped onto ... By default - the settings should NOT be included"): { into: <the house dropped on>, from: <the house dropped>, take: { people,
// kinds, settings }, engine? }. The world is the house dropped on, with the facts of the one dropped laid over it unsaved: of those, only the individuals
// named in `people` and the stated facts of the properties named in `kinds` (a list left out takes them all); its settings (the rule tables) too only when
// `settings` is true, and its view (how the street is shown: version-view-fields) only when `view` is true; `facts: false` takes no facts at all (only
// the rules or the view asked for). Saved, it is the next house of the world dropped on.
const listOf = (x) => (Array.isArray(x) ? new Set(x.map(String)) : null);
// The world a house is dropped on keeps its own classes: the kinds of fact it keeps name them (a property's domain and range), and without them every page of the
// world failed (KeyError: 'Turn', the Linden family dropped on a Fair, owner, 2026-12-30). The classes the dropped facts stand in that it lacks come with them.
function classesKept(taken, base) {
  const mine = base.Things.filter((t) => t.Kind === 'class'), have = new Set(mine.map((t) => t.ThingId));
  return [...mine, ...taken.filter((t) => t.Kind === 'class' && !have.has(t.ThingId)), ...taken.filter((t) => t.Kind !== 'class')];
}
function factsTaken(rows, take, base) {
  const people = listOf(take?.people), kinds = listOf(take?.kinds);
  const gone = new Set(people ? rows.Things.filter((t) => t.Kind === 'individual' && !people.has(t.ThingId)).map((t) => t.ThingId) : []);
  const out = {};
  for (const [name, data] of Object.entries(partTables('data', rows))) out[name] = { data };
  out.Things = { data: classesKept(rows.Things.filter((t) => !gone.has(t.ThingId)), base) };
  out.Statements = { data: rows.Statements.filter((r) => !gone.has(r.Subject) && !gone.has(r.ObjectThing)).map((r) => (kinds && r.IsStated && !kinds.has(r.Property) ? { ...r, IsStated: false } : r)) };
  return out;
}
// A house dropped on another fills in the gaps (owner, 2026-12-30, ASCII Town dropped on a Fair: "I should be able to drop any world onto any other world, and it
// should just fill in the gaps"): a kind of fact the dropped house states and the house dropped on has no row for (borrows from, works at) comes with the facts,
// as a kind of fact of the world it lands in, after that world's own; the rules of the house dropped on stand as they are. Without it the facts had no property to
// stand on and the whole drop was refused (testing/app/house-drop-fills-gaps.test.mjs).
function kindsBrought(taken, theirs, base) {
  const have = new Set(base.Properties.map((p) => p.PropertyId));
  const wanted = new Set(taken.Statements.data.filter((r) => r.IsStated && r.Property && !have.has(r.Property)).map((r) => r.Property));
  const brought = theirs.Properties.filter((p) => wanted.has(p.PropertyId));
  if (!brought.length) return {};
  let last = Math.max(0, ...base.Properties.map((p) => Number(p.SortOrder) || 0));
  return { Properties: { data: [...base.Properties, ...brought.map((p) => ({ ...p, IsOutOfOntology: false, SortOrder: ++last }))] } };
}
// A part of another house's world as changes ({ table: { data } }), laid over the rows of the house it goes into.
const partChanges = (part, theirs, base) => Object.fromEntries(Object.entries(partTables(part, theirs, base)).map(([name, data]) => [name, { data }]));

export function mount(app) {
app.get('/api/home', route(async (req) => {
  await takeFiles(engineOf(req));          // (a rulebook file a build wrote is taken in first: what each world says is worked out with every table it has)
  const who = whoIs(req);
  await ensureStarter(who);
  const worlds = await people.worldsOf(who.id);
  const rowsOfHouse = (h) => () => people.rowsOf(h.key).then(fullRows);
  const say = async (h) => ({ ...h, ...(await saysOf(rowsOfHouse(h), h.hash)) });
  // Each card shows the world's own picture (owner, 2026-12-20): the one its file states (its __meta__ row world-picture), else its type's, from the catalog.
  // ... and so does each house of the person's own worlds (owner, 2026-12-20: "We also need to use that world logo in the world instance"): the picture
  // its own version says, kept by what the version says (its hash), as what a version says of its schools is.
  const pictureOfHouse = async (h) => {
    const key = `${ws.hub.hash}:${h.hash}`;
    if (!housePictures.has(key)) {
      const rows = await people.rowsOf(h.key);
      const spec = (rows.__meta__ ?? []).find((r) => r.MetaKey === 'world-picture')?.JsonValue;
      housePictures.set(key, await worldPicture(spec ? JSON.parse(spec) : null, rows.Graphs?.[0]?.WorldType ?? 'Town', h.key));
      if (housePictures.size > 300) housePictures.delete(housePictures.keys().next().value);
    }
    return housePictures.get(key);
  };
  const houses = [];
  for (const h of await people.housesOf(who.id)) houses.push({ ...(await say(h)), picture: await pictureOfHouse(h) });
  // (what each house changed since the one it was saved from, in its world's own words; `key` is that house, for the comparison of the two)
  for (const h of houses) { const was = houses.find((o) => o.world === h.world && o.number === h.baseNumber && o !== h); if (was) h.since = { ...(await sinceOf({ rows: rowsOfHouse(h), hash: h.hash }, { rows: rowsOfHouse(was), hash: was.hash, number: was.number })), key: was.key }; }
  // What a new world can start from: the worlds this build ships with. A world that begins by chance says only what it is (who is in it is not known yet).
  const offered = [];
  for (const t of builtIns()) {
    const file = t.read();
    const says = t.isRandom ? null : shipped.ofWorld(ws.hub, t) ?? await (async (rows) => saysOf(rows, contentHash(ws.hub, rows)))(builtInRows(t));      // (written down by the build: lib/shipped.mjs)
    offered.push({ key: WORLD_KEY + t.id, name: t.label, description: t.description, builtIn: true, isDefault: t.isDefault, isRandom: t.isRandom, fromScratch: t.worldType === 'World' && !file.individuals?.length, startsAs: file.name ?? t.label, engine: engines.defaultId(),
      picture: await worldPicture(file.picture, t.worldType, t.id), ...(says ?? {}) });
  }
  // The templates are the worlds the build ships with, and only those (owner, 2026-12-31: "don't add my templates to the list of templates. Those are all (at this
  // point) being set/designed ... in vscode ... it should not just use every one"; from 2026-12-15 every world of an admin was offered after them). Marking one
  // world as a template while the site runs is for later.
  // The templates started from most often come first, and each says how many worlds, anybody's, were started from it (owner, 2026-12-20: "move the most recently
  // used templates up to the top of the list so we don't always have to scroll past templates that never get used"; 2026-12-29: "keep track of how many times they
  // have been used ... a count based on how many worlds were started from it"; 2026-12-31: "sorted by how often they are used"): by the worlds' started_from (the
  // template's name), the most worlds first, then the one started from last; the rest keep their order.
  const use = await people.templateUse();
  const order = new Map(offered.map((t, i) => [t, i]));
  // (the world to start from scratch, of the type that stands on nothing and with nobody in it (The Ledger is of that type too, and is a world made), is the first card whatever was used: owner, 2026-12-31, "the first card should be a start
  // from scratch that has no world defined")
  offered.sort((a, b) => Number(b.fromScratch) - Number(a.fromScratch) || (use.get(b.name)?.count ?? 0) - (use.get(a.name)?.count ?? 0) || (use.get(b.name)?.lastUsed ?? '').localeCompare(use.get(a.name)?.lastUsed ?? '') || order.get(a) - order.get(b));
  for (const t of offered) { t.startedCount = use.get(t.name)?.count ?? 0; if (use.has(t.name)) t.lastUsed = use.get(t.name).lastUsed; }
  const engine = statusOf(engineFor(who, req));        // the person's world engine starts as soon as they are home (an admin's is the site itself)
  const slugs = worldSlugs(worlds);
  return { who, mode: signIn.mode, engine, worlds: worlds.map((t) => ({ ...t, slug: slugs.get(t.id), houses: houses.filter((h) => h.world === t.id) })), templates: offered, defaultEngine: engines.defaultId(),
    engines: (await engines.list()).map((e) => ({ id: e.id, label: e.label, ok: e.ok, reason: e.reason ?? null, description: e.description ?? '' })) };
}));
// A new world, from a template: its first house is the template's rows.
app.post('/api/worlds', route(async (req) => {
  const who = whoIs(req), from = String(req.body?.from ?? '');
  const label = String(req.body?.label ?? '').trim();
  if (!label) throw new Error('A world needs a name');
  if (from === FILE_TEMPLATE) return { world: await newWorld(who, { rows: first.rows, label, from: explainer.text('home-template-file'), name: explainer.text('home-template-file') }) };
  if (from.startsWith(WORLD_KEY)) {
    const t = builtIns().find((x) => WORLD_KEY + x.id === from);
    if (!t) throw new Error(`There is no built-in world ${from.slice(WORLD_KEY.length)}`);
    return { world: await newWorld(who, { rows: builtInRows(t), label, from: t.label, name: t.label }) };
  }
  const t = await houseFor(who, from);
  return { world: await newWorld(who, { rows: await people.rowsOf(t.key), label, from: t.name, name: t.name, engine: t.engine }) };
}));
// A new world from an address (/new-world/<id>?<what is said differently>, lib/asked-world.mjs): a built-in world with the facts somebody chose on another
// site. home.js asks this once they are signed in; what the address cannot say of that world is refused in words, and no world is made.
app.post('/api/worlds/asked', route(async (req) => {
  const who = whoIs(req), id = String(req.body?.id ?? '');
  const t = builtIns().find((x) => x.id === id && !x.isRandom);
  if (!t) throw new Error(`There is no built-in world ${JSON.stringify(id)}`);
  const file = askedWorld(t.read(), String(req.body?.asked ?? ''));
  await ensureStarter(who);                 // (home.js comes here before home, so somebody new is given their starter world here as they would be there)
  const world = await newWorld(who, { rows: rowsOfWorldFile(file, HUB), label: file.name, from: t.label, name: file.name });
  return { world, label: file.name, at: { world: await slugOfWorld(who, world), number: 1 } };
}));
// Administration (owner, 2026-12-19: "in an admin area within the tool, we need an entire world builder model - which is itself an open world implementation of
// this whole platform"; 2026-12-20: "I am logged in as an admin but I am not seeing ..."): an admin's own world of type Administration, begun from the built-in
// one the first time (as POST /api/worlds {from: 'world:<id>'} begins any world) and the same world after, at its newest house. The answer is its address: the stop
// whose left side is a visualizer's page, on the visualizer the catalog says a world of that type opens in. What an admin saves there is the platform's catalog,
// for everyone (savedCatalog).
app.post('/api/administration', route(async (req) => {
  if (!FRONT) throw new Error('Administration is opened at the front, where people sign in');
  const who = whoIs(req);
  if (!who.admin) throw new Error(explainer.text('administration-admins-only'));
  let [mine] = await people.newestOfType(CATALOG_TYPE, { person: who.id });
  if (!mine) {
    const worlds = builtIns().filter((t) => t.worldType === CATALOG_TYPE);
    if (worlds.length !== 1) throw new Error(`Administration begins from the built-in world of type ${CATALOG_TYPE}, and the rulebook's WorldTemplates rows hold ${worlds.length} of them (it needs exactly one)`);
    await newWorld(who, { rows: builtInRows(worlds[0]), label: worlds[0].label, from: worlds[0].label, name: worlds[0].label });
    [mine] = await people.newestOfType(CATALOG_TYPE, { person: who.id });
  }
  // (at the first of the views that house names, or of the ones its type suggests)
  const named = viewsSaid(((await people.rowsOf(mine.key)).__meta__ ?? []).find((r) => r.MetaKey === 'world-views'));
  const [first] = (await worldViews(CATALOG_TYPE, named)).views;
  const slug = await slugOfWorld(who, mine.world);
  return { world: mine.world, slug, number: mine.number, path: `/worlds/${encodeURIComponent(slug)}/v${mine.number}/${encodeURIComponent(first.id)}` };
}));
// A new world from a world file a person brought (dropped on home, or picked): the file is read and laid like a built-in one, and what it says that the
// platform does not model is carried with it. `file` is the file's text or the object it holds; the world is named as asked, or as the file names it.
app.post('/api/worlds/import', route(async (req) => {
  const who = whoIs(req);
  const file = readWorldFile(req.body?.file);
  const label = String(req.body?.label ?? '').trim() || file.name;
  const rows = rowsOfWorldFile(file, HUB);
  const world = await newWorld(who, { rows, label, from: explainer.text('home-from-file'), name: file.name });
  const carried = { classes: rows.Things.filter((t) => t.IsCarried === true).map((t) => t.Label), kinds: rows.Properties.filter((p) => p.IsCarried === true).map((p) => p.Label) };
  return { world, label, carried };
}));
// A house of one's own as a world file, to keep or to hand to somebody: what it says, and nothing of this build.
app.get('/api/houses/:key/world-file', async (req, res) => {
  try {
    const who = whoIs(req), h = await houseFor(who, req.params.key);
    const file = worldFileOf(called(await people.rowsOf(h.key), await nameOf(who, h.world)));
    res.setHeader('content-disposition', `attachment; filename="${file.id}.world.json"`);
    res.type('application/json').send(`${JSON.stringify(file, null, 2)}\n`);
  } catch (e) { console.error(e.message); res.status(400).json({ error: e.message }); }
});
// A world of one's own is deleted, with all its houses. If it is the world in the person's engine, the engine forgets it (nothing more is kept from it).
app.delete('/api/worlds/:id', route(async (req) => {
  const who = whoIs(req);
  await people.deleteWorld({ person: who.id, world: req.params.id });
  const copy = engineFor(who, req, { start: false });
  if (copy) {
    if (copy.of?.world === req.params.id) copy.of = null;
    for (const key of [...copy.parked.keys()]) if (key.startsWith(`${req.params.id}#`)) copy.parked.delete(key);
  }
  return { ok: true };
}));
// The engine a house is opened on, picked on the house at home and kept with it.
app.post('/api/houses/:key/engine', route(async (req) => {
  const engine = String(req.body?.engine ?? '');
  if (!(await engines.list()).some((e) => e.id === engine && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine, reason: (await engines.list()).find((e) => e.id === engine)?.reason ?? 'the rulebook has no such engine' }));
  await people.setEngine({ person: whoIs(req).id, key: req.params.key, engine });
  return { ok: true, engine };
}));
// A house of one's own deleted; its world goes with its last house. The engine forgets it (what was parked for it, and that it holds it).
app.delete('/api/houses/:key', route(async (req) => {
  const who = whoIs(req);
  const gone = await people.deleteHouse({ person: who.id, key: req.params.key });
  const copy = engineFor(who, req, { start: false });
  if (copy) {
    if (copy.of?.world === gone.world && (gone.worldDeleted || copy.of.at === gone.number)) copy.of = null;
    for (const key of [...copy.parked.keys()]) if (gone.worldDeleted ? key.startsWith(`${gone.world}#`) : key === parkKey(gone.world, gone.number)) copy.parked.delete(key);
  }
  return { ok: true, worldDeleted: gone.worldDeleted };
}));
app.post('/api/worlds/:id/rename', route(async (req) => {
  const label = String(req.body?.label ?? '').trim();
  if (!label) throw new Error('A world needs a name');
  const who = whoIs(req);
  await people.renameWorld({ person: who.id, world: req.params.id, label });
  // (open in the person's engine, it is renamed there too: the same edit its own header makes)
  const copy = engineFor(who, req, { start: false });
  if (copy?.of?.world === req.params.id) await inTurn(copy, async () => { await siteOrCopy(copy).edit([{ op: 'rename', world: true, label }], req); copy.of.name = label; });
  return { ok: true };
}));
// The engine of whoever asks, as it is (null when it is off), with how long it has left (offInMs). Asking does not hold it (owner, 2026-12-16: "It should
// reset when activity is taken in the site - not just having the tab open"): touch does, which a page sends when its person does something. It does not
// start an engine: home does (GET /api/home), and Start.
app.get('/api/copies/mine', route(async (req) => ({ engine: statusOf(engineFor(whoIs(req), req, { start: false })) })));
app.post('/api/copies/mine/touch', route(async (req) => {
  const copy = engineFor(whoIs(req), req, { start: false });
  if (copy && copy !== SITE) copies.touch(copy.id);
  return { engine: statusOf(copy) };
}));
app.post('/api/copies/mine/start', route(async (req) => { const who = whoIs(req); notInSite(who); return { engine: statusOf(engineFor(who, req)) }; }));
app.post('/api/copies/mine/stop', route(async (req) => {
  const who = whoIs(req); notInSite(who);
  const copy = copies.ofPerson(who.id);
  if (copy) await stopEngine(copy);
  return { engine: null };
}));
app.post('/api/copies/mine/restart', route(async (req) => {
  const who = whoIs(req); notInSite(who);
  const copy = copies.ofPerson(who.id);
  if (copy) await stopEngine(copy);
  return { engine: statusOf(engineFor(who, req)) };
}));
app.post('/api/houses/open', route(async (req) => {
  if (!FRONT) throw new Error('A world opens houses at the front, never in a copy');
  const who = whoIs(req), dropped = req.body?.into != null;
  const facts = !dropped && req.body?.at ? await houseAt(who, req.body.at.world, req.body.at.number) : await houseFor(who, dropped ? req.body.into : req.body?.facts);
  const from = dropped ? await houseFor(who, req.body.from) : null;
  if (dropped && from.key === facts.key) throw new Error(explainer.text('home-drop-self'));
  const rules = dropped || req.body?.rules == null || req.body.rules === facts.key ? null : await houseFor(who, req.body.rules);
  const engine = req.body?.engine ?? (rules ?? facts).engine ?? engines.defaultId();
  if (!(await engines.list()).some((e) => e.id === engine && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine, reason: (await engines.list()).find((e) => e.id === engine)?.reason ?? 'the rulebook has no such engine' }));
  const copy = engineFor(who, req), ops = siteOrCopy(copy);
  try {
    await ops.ready;
    await inTurn(copy, async () => {
      if (!rules && !from && copy.of && copy.of.world === facts.world && copy.of.at === facts.number && copy.of.engine === engine) return;      // it is there already
      await leave(copy);
      const kept = fullRows(await people.rowsOf(facts.key)), isFirst = unopened.has(facts.world);
      const name = await nameOf(who, facts.world), world = rulebookWithRows(ws.hub, called(isFirst ? startClock(kept) : kept, name));
      let changes = null;
      if (from) {
        const theirs = fullRows(await people.rowsOf(from.key));
        const base = fullRows(await people.rowsOf(facts.key)), take = req.body.take;
        const taken = take?.facts === false ? null : factsTaken(theirs, take, base);
        changes = { ...(taken ?? {}), ...(taken ? kindsBrought(taken, theirs, base) : {}), ...(take?.settings === true ? partChanges('rules', theirs, base) : {}), ...(take?.view === true ? partChanges('view', theirs, base) : {}) };
      } else if (rules) {
        changes = partChanges('rules', fullRows(await people.rowsOf(rules.key)), fullRows(await people.rowsOf(facts.key)));
      } else changes = copy.parked.get(parkKey(facts.world, facts.number)) ?? null;
      if (changes?.Graphs) changes = { ...changes, Graphs: { data: called({ Graphs: changes.Graphs.data }, name).Graphs } };
      // the world's numbers are the engine's own while this house is open: the header says this house's, the next Save the world's next
      const after = Math.max(facts.number, ...(await people.housesOf(who.id)).filter((h) => h.world === facts.world).map((h) => h.number));
      // (a copy is handed the platform's catalog as it is now; one that cannot be read is handed as the error it is, which its visualizers then say)
      const catalog = copy === SITE ? undefined : await savedCatalog().catch((e) => ({ error: e.message }));
      await ops.lay({ world, changes, engine, number: facts.number, after, catalog, pictureUses: copy === SITE ? undefined : (await pictureUses.own()).slice(0, 100), viewUses: copy === SITE ? undefined : (await viewUses.own()).slice(0, 100), of: { world: facts.world, person: who.id, name, at: facts.number, numbers: { [facts.number]: facts.number }, engine } });
      // (the version says when its clock started, as the house does: opened again it is the same world, and a Save of the same rows is still this version)
      if (isFirst) { await people.restate({ key: facts.key, hash: contentHash(ws.hub, kept), rows: kept }); unopened.delete(facts.world); }
      if (!rules && !from) copy.parked.delete(parkKey(facts.world, facts.number));
    });
  } catch (e) { throw new Error(fill(explainer.text('home-open-failed'), { reason: e.message })); }
  const at = { world: await slugOfWorld(who, facts.world), number: facts.number };
  return copy === SITE ? { copy: SITE.id, url: '/index.html', site: true, at } : { copy: copy.id, url: `${copy.url}/index.html?ticket=${copy.ticket}`, at };
}));
// The page that shows the engine says it is still looked at, and asks for what was saved in it to be kept. Closing it is for going away for good (what is
// not saved goes with it); going home leaves it running.
// The page around an open world: { active: true } when its person did something in it since it last said (the count starts again), false when it only
// asks whether the engine is still there.
app.post('/api/copies/:id/touch', route(async (req) => {
  const copy = myCopy(req);
  if (copy && copy !== SITE && req.body?.active === true) copies.touch(copy.id);
  return { open: !!copy, offInMs: copy && copy !== SITE ? statusOf(copy).offInMs : null };
}));
// An editor asks the language model through the site (lib/discuss.mjs): the site knows it by the token it gave it, and asks with its own key. Nobody
// else is answered, a signed-in person included (the seed lets the path through: magic-links.config.json publicPaths).
app.post('/api/copies/model', route(async (req) => {
  const copy = copies?.byToken(req.get('X-World-Token'));
  if (!copy) throw Object.assign(new Error('Only an editor this site started may ask its language model'), { status: 403 });
  return askModel(req.body?.tools, req.body?.messages);
}));
app.get('/api/copies/:id', route(async (req) => ({ open: !!myCopy(req) })));        // asked without it counting as a look
app.post('/api/copies/:id/pull', route(async (req) => {
  const copy = myCopy(req);
  if (!copy || !copy.of) throw new Error('That world is not open any more');
  if (copy !== SITE) copies.touch(copy.id);
  const kept = await inTurn(copy, async () => keepSaved(copy, await siteOrCopy(copy).pull()));
  return { kept, at: { world: await slugOfWorld(whoIs(req), copy.of.world), number: copy.of.at } };
}));
app.post('/api/copies/:id/close', route(async (req) => {
  const copy = myCopy(req);
  if (!copy || copy === SITE) return { kept: [], closed: false };
  const kept = copy.state === 'ready' && copy.of ? await inTurn(copy, async () => keepSaved(copy, await copies.pull(copy.id))) : [];
  await copies.close(copy.id);
  return { kept, closed: true };
}));
// The site ends with its copies closed and what was saved in them kept (core/shutdown.mjs waits, at most SHUTDOWN_LIMIT_MS).
if (copies) onShutdown('the copies', () => copies.closeAll(), { left: () => `copies not closed: ${copies.unfinished().join(', ')}` });
}

export { frontOf, whoIs, houseFor, houseAt, slugOfWorld };
