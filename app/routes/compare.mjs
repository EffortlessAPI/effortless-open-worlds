// Two versions compared (lib/compare.mjs, notes/comparing-versions.md): what is on record in one and not in the other, which rules and
// settings differ, each conclusion that differs under its cause, and the four worlds the two make. One answer, asked in the two places
// versions are kept: a person's houses at home (GET /api/houses/compare) and the open world's own versions (GET /api/versions/compare).
import path from 'node:path';
import { createComparer } from '../lib/compare.mjs';
import { layWorldInto } from '../lib/layworld.mjs';
import { syncCandidates } from '../lib/candidates.mjs';
import { contentHash } from '../lib/versions.mjs';
import { HERE, PROJECT, HUB, RUN_DIR, DATABASE_URL, FRONT } from '../core/env.mjs';
import { ws, versions, engines, explainer, effortless, engineIdOf, fill } from '../core/rows.mjs';
import { first, route, versionList } from '../core/state.mjs';
import { people } from './door.mjs';
import { readingFor } from './versions.mjs';
import { fullRows, worldViews, viewsSaid } from './views.mjs';
import { whoIs, houseFor, houseAt, slugOfWorld } from './front.mjs';
import { ensurePythonPackages } from '../lib/engines.mjs';

// The engine that computes rows that are not the live ones: it says which stated facts of a version are in effect, as it says what a version says of itself.
const defaultEngine = () => {
  const engine = engines.get(engines.defaultId());
  if (typeof engine.evaluateRows !== 'function') throw new Error(`The default engine (${engines.defaultId()}) computes only the live rows, so two versions that are not current cannot be compared: make an engine that computes any rows (TypeScript) the default in the Engines table`);
  return engine;
};
const comparer = createComparer({ hubPath: HUB, liveHub: () => ws.hub, defaultEngine, projectDir: PROJECT, workDir: path.join(RUN_DIR, 'tables-engine'), effortless,
  databaseUrl: DATABASE_URL, engineRows: () => ws.rows('Engines'), text: (key, values) => fill(explainer.text(key), values) });

// The terms the views of a version's world draw: what a widget of one of them requires or supports (the catalog's bindings).
async function termsDrawn(rows) {
  const type = rows.Graphs[0]?.WorldType ?? 'Town', named = viewsSaid((rows.__meta__ ?? []).find((r) => r.MetaKey === 'world-views'));
  const { views } = await worldViews(type, named);
  return new Set(views.flatMap((v) => Object.values(v.widgets ?? {}).flatMap((w) => [...w.requires, ...w.supports])));
}
const nextCandidate = (scratch) => Math.max(0, ...scratch.rows('Statements').map((r) => Number(r.SortOrder) || 0)) + 1;
// How a version is laid whole, as it is when it is opened: a house as the front lays one into an engine (layWorldInto: over this build), a version of
// the open world as Switch lays it (its rows as they are, and the candidate rows the rules read brought in line).
const LAY = {
  houses: (scratch, rows) => { layWorldInto(scratch, Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }]))); },
  versions: (scratch, rows) => { scratch.replaceAll(rows); syncCandidates(scratch, nextCandidate(scratch)); },
};
const engineAsked = async (req) => {
  const id = engineIdOf(req), all = await engines.list();
  if (!all.some((e) => e.id === id && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine: id, reason: all.find((e) => e.id === id)?.reason ?? 'the rulebook has no such engine' }));
  return { id, all: all.map((e) => ({ id: e.id, label: e.label, ok: e.ok, reason: e.reason ?? null })) };
};
// The answer, with what the page says of each of the two and how each of the four is opened.
async function answer(req, mode, a, b) {
  const engine = await engineAsked(req);
  for (const v of [a, b]) v.reading = await readingFor(v.rows, v.hash);
  const drawn = new Set([...(await termsDrawn(a.rows)), ...(await termsDrawn(b.rows))]);
  const said = await comparer.compare({ a, b, engineId: engine.id, lay: LAY[mode], drawn });
  const of = (v) => ({ ...v.says, hash: v.hash, world: v.reading.world.Label ?? null, type: v.reading.world.WorldType || 'Town' });
  return { mode, a: of(a), b: of(b), ...said, engines: engine.all };
}

// A version of the open world: its number (v3, or 3), or `now` for the rows as they are, unsaved changes and all.
async function versionAsked(given) {
  const ref = String(given ?? '').trim().replace(/^v/i, '');
  const whole = (rows) => Object.fromEntries(Object.keys(ws.tables).map((name) => [name, rows[name] ?? ws.rows(name)]));
  if (ref === 'now') return { rows: whole(ws.data), hash: contentHash(ws.hub, ws.data), says: { ref: 'now', number: null, name: null, unsaved: true, base: ws.rulebookVersion() } };
  const n = Number(ref), v = Number.isInteger(n) ? (await versionList()).find((x) => x.number === n) : null;
  if (!v) throw new Error(`There is no version ${given}: a version is asked for by its number (v2), or as now`);
  return { rows: whole(n === 1 ? first.rows : await versions.read(n)), hash: v.hash, says: { ref: `v${n}`, number: n, name: v.name ?? null, savedAt: v.savedAt ?? null } };
}
// A house of the person's own: its key, or its address <world>/v<number>.
async function houseAsked(who, given) {
  const ref = String(given ?? '').trim(), at = /^([^/]+)\/v(\d+)$/.exec(ref);
  const h = at ? await houseAt(who, decodeURIComponent(at[1]), Number(at[2])) : await houseFor(who, ref, { own: true });
  return { rows: fullRows(await people.rowsOf(h.key)), hash: h.hash, says: { ref: h.key, key: h.key, number: h.number, name: h.name ?? null, savedAt: h.savedAt ?? null, slug: await slugOfWorld(who, h.world) } };
}

// The comparison of two houses has an address of its own, /compare/<world>/v<a>/<world>/v<b> (F5 comes back to it): the page there asks for the answer.
const COMPARE_ADDRESS = /^\/compare\/[^/]+\/v\d+\/[^/]+\/v\d+\/?$/;

export function mount(app) {
if (FRONT) app.get(COMPARE_ADDRESS, (req, res) => res.sendFile(path.join(HERE, 'public/compare.html')));
app.get('/api/versions/compare', route(async (req) => answer(req, 'versions', await versionAsked(req.query.a), await versionAsked(req.query.b))));
app.get('/api/houses/compare', route(async (req) => {
  if (!FRONT) throw new Error('Houses are compared at the front, where people sign in');
  const who = whoIs(req);
  return answer(req, 'houses', await houseAsked(who, req.query.a), await houseAsked(who, req.query.b));
}));
// What follows in one house: the count of its own version's conclusions, as its world's tables count them (the number the comparison of two versions says
// for that version). Home asks it for each house after it is drawn: it costs a world computed, so it is never part of home's own answer, and it is kept by
// the hash of the version's rows (lib/compare.mjs). Until 2026-12-25 a house's card said the stored rulebook's count, which concludes nothing for a kind
// of fact a world brings: two versions of A Brake Job with different rules both read "10 more follow" where 25 and 33 follow.
app.get('/api/houses/follows', route(async (req) => {
  if (!FRONT) throw new Error('A house is asked what follows at the front, where people sign in');
  const engine = await engineAsked(req), house = await houseAsked(whoIs(req), req.query.house);
  await ensurePythonPackages();          // (asked first: a site that has no Python for it does none of the rest)
  const said = await comparer.follows({ v: house, engineId: engine.id, lay: LAY.houses });
  return { house: house.says.key, hash: house.hash, engine: engine.id, stated: said.stated, concluded: said.concluded };
}));
}
