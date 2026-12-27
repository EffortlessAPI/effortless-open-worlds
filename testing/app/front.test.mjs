// The front (notes/service-plan.md; owner, 2026-12-14: "a user has an email ... the user has a world linked to their user, and that world stores N versions ... the
// moment someone logs in it adds them as a user ... they start with one starter world, and a 1st version of it ... they click on that first version of the
// first world as a house ... running in a new workload ... entirely ephemeral"). With the two commands that start and stop a copy set, the site keeps worlds
// for the people who sign in and runs none itself: sign-in is the platform's sign-in seed (on this machine "pick who you are"; anybody with an email may
// join), a person sees only their own worlds, a house opens in a copy started for it, what is saved there is the world's next house, and a new world starts
// from a template: the rulebook file's version 1, or a version an admin marked. Here a copy is a process (copy-as-process/), where the real thing is a
// container (world-copy/start-copy.sh): the front does not know the difference.
//
// Run: node --test testing/app/front.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { portraitSpec } from '../../app/lib/portraits.mjs';

const PORT = 43875;
const launcher = (more = {}) => ({ WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs'), ...more });
// One browser's side of a site: its cookie is kept, and what it is answered comes back with its status.
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, location: r.headers.get('location'), body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ask, ok, cookie: () => cookie };
}
// Somebody signs in on this machine: the seed's "pick who you are" (a simulated session), after joining when they are new.
async function signedIn(port, email, { join = true } = {}) {
  const v = visitor(`http://localhost:${port}`);
  if (join) await v.ok('POST', '/api/join', { email });
  await v.ok('POST', '/api/auth/simulated/sign-in', { email });
  return v;
}
// The browser's side of a copy: the ticket in the address the front gave is taken once.
async function inCopy(url) {
  const v = visitor(new URL(url).origin), u = new URL(url);
  assert.equal((await v.ask('GET', u.pathname + u.search)).status, 200, 'the copy takes the ticket (the page keeps it itself: public/ticket.js) and shows its page');
  return v;
}
const people = async (copy) => (await copy.ok('GET', '/api/world?backend=typescript')).individuals.map((r) => r.id);
const housesOf = (home, label) => home.worlds.find((t) => t.label === label).houses;

test('the door: nobody is answered before they sign in; anybody with an email joins and is given a starter world; a person sees only their own', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: launcher() });
  try {
    const stranger = visitor(`http://localhost:${PORT}`);
    const health = await stranger.ok('GET', '/api/health');
    assert.deepEqual([health.front, health.door.mode], [true, 'dev'], 'the health check is open and says this site is the front');
    assert.equal(health.door.words.brand, 'Effortless Open World Editor');
    // the landing page's words and films come with it (owner, 2026-12-15): the film, and a short for each landing-short-<n> row
    assert.match(health.door.words['landing-video-url'], /youtu\.be\/cT7leHvBPu0/);
    assert.deepEqual(Object.keys(health.door.words).filter((k) => /^landing-short-\d+-url$/.test(k)).length, 3, 'three shorts');
    assert.equal((await stranger.ask('GET', '/api/home')).status, 401, 'home needs somebody');
    assert.equal((await stranger.ask('GET', '/api/versions')).status, 401);
    for (const page of ['/', '/', '/versions.html', '/admin.html']) assert.deepEqual([(await stranger.ask('GET', page)).status, (await stranger.ask('GET', page)).location], [302, '/worlds'], `${page} is home`);
    assert.equal((await stranger.ask('GET', '/worlds')).status, 200);
    assert.deepEqual([(await stranger.ask('GET', '/worlds.html')).status, (await stranger.ask('GET', '/worlds.html')).location], [302, '/worlds'], 'home of before goes home');
    assert.equal((await stranger.ask('POST', '/api/auth/simulated/sign-in', { email: 'nobody@example.org' })).status, 403, 'an address nobody joined with is not let in');
    assert.equal((await stranger.ask('POST', '/api/join', { email: 'not an address' })).status, 400);
    // Wendy joins and signs in: she is a person now, with one world and one house, the rulebook file's version 1
    const wendy = await signedIn(PORT, 'Wendy@Example.org');
    const session = await wendy.ok('GET', '/api/auth/session');
    assert.deepEqual([session.signedIn, session.user.email], [true, 'wendy@example.org']);
    const home = await wendy.ok('GET', '/api/home');
    assert.deepEqual([home.who.email, home.who.admin], ['wendy@example.org', false]);
    assert.deepEqual(home.worlds.map((t) => [t.label, t.houses.map((h) => [h.number, h.name])]), [['My first world', [[1, 'The starter world']]]], 'a starter world with a first house');
    assert.ok(home.worlds[0].houses[0].data.people.some((p) => p.label === 'Donny'), 'the house says who is in the world');
    assert.deepEqual(home.templates.map((t) => [t.key, t.name]), [['world:hack-q', 'Hack-q'], ['world:pizza-bites', 'Pizza Bites'], ['world:roccos-rope-crust', "Rocco's Rope Crust"], ['world:open-crust', 'The Open Crust'], ['world:open-crust-menu', 'The Open Crust, the whole menu'], ['world:four-generations', 'Four Generations'], ['world:family-fair', 'Family Fair'], ['world:rosas-garage', "Rosa's Garage"], ['world:valley-line', 'The Valley Line'], ['world:valley-line-day-one', 'The Valley Line, day one'], ['world:corner-kitchen', 'The Corner Kitchen'], ['world:town-hall', 'Town Hall'], ['world:brake-job', 'A Brake Job'], ['world:anns-brakes', "Ann's Brakes"], ['world:administration', 'The Platform'], ['world:bremen-musician-town', 'Bremen Musician Town'], ['world:ascii-town', 'ASCII Town'], ['world:emoji-town', 'Emoji Town'], ['world:st-petersburg', 'St. Petersburg'], ['world:plainville', 'Plainville'], ['world:transitive-town', 'Transitive Town'], ['world:linden-family', 'The Linden Family']], 'the worlds the platform ships with (the rulebook\'s WorldTemplates rows)');
    assert.deepEqual(home.templates.map((t) => [!!t.isDefault, !!t.isRandom, !!t.data]), [[false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [false, false, true], [true, false, true], [false, false, true], [false, false, true], [false, false, true], [false, true, false], [false, false, true], [false, false, true]], 'one is the default; the one drawn by chance says nothing of who is in it yet');
    // each card shows the world's own picture (owner, 2026-12-20): the one its file states, else its type's, from the catalog
    for (const t of home.templates) assert.match(t.picture ?? '', /^data:image\/svg\+xml/, `${t.name}: a picture`);
    const pictured = (key) => portraitSpec(home.templates.find((t) => t.key === key).picture);
    assert.deepEqual([pictured('world:rosas-garage'), pictured('world:brake-job'), pictured('world:administration')], [{ emoji: '🔧' }, { emoji: '🧭' }, { emoji: '🗂️' }], 'a world that states a picture shows it');
    assert.deepEqual(pictured('world:bremen-musician-town'), { emoji: '🏘️' }, 'a world that states none shows its type\'s picture');
    assert.equal(home.worlds[0].houses[0].hash, (await wendy.ok('GET', '/api/home')).worlds[0].houses[0].hash);
    assert.equal((await wendy.ok('GET', '/api/home')).worlds.length, 1, 'asked again, she still has one world');
    // the front runs no world of its own: the site's other routes answer nobody
    assert.equal((await wendy.ask('POST', '/api/facts', { subject: 'Donny', property: 'attends', object: 'x' })).status, 403);
    assert.equal((await wendy.ask('GET', '/api/versions')).status, 403);
    // Bebe joins: her own world, and nothing of Wendy's
    const bebe = await signedIn(PORT, 'bebe@example.org');
    const hers = await bebe.ok('GET', '/api/home');
    assert.equal(hers.worlds.length, 1);
    assert.notEqual(hers.worlds[0].id, home.worlds[0].id);
    const wendysHouse = home.worlds[0].houses[0].key;
    assert.match((await bebe.ask('POST', '/api/houses/open', { facts: wendysHouse })).body.error, /not one of your houses/, 'another person\'s house is not hers to open');
    assert.match((await bebe.ask('POST', `/api/worlds/${home.worlds[0].id}/rename`, { label: 'Mine now' })).body.error, /not one of your worlds/);
    // signed out, she is a stranger again
    await bebe.ok('POST', '/api/auth/logout');
    assert.equal((await bebe.ask('GET', '/api/home')).status, 401);
  } finally { app.stop(); }
});

// The person's world engine, until it says it is ready (or that it could not start).
async function engineOf(v) {
  for (let i = 0; i < 400; i++) {
    const { engine } = await v.ok('GET', '/api/copies/mine');
    if (engine.state !== 'starting') return engine;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('the engine did not start');
}

test('a person has one world engine, started when they are home: every house they open is put in it; going home leaves it running; what is not saved is kept for later; another browser finds the same engine', async () => {
  // (owner, 2026-12-15: "the user themselves is what the workload is connected to, and it should start up as soon as they log in ... when a world is
  // opened, it should use that online workload"; a second world replaces the first, and its unsaved changes are kept for later; "even if the user logs
  // in from a different browser they would still see the previous workload".)
  const app = await startApp({ engine: 'typescript', port: PORT + 1, env: launcher() });
  let wendy = null, id = null;
  try {
    wendy = await signedIn(PORT + 1, 'wendy@example.org');
    const home = await wendy.ok('GET', '/api/home');
    assert.ok(['starting', 'ready'].includes(home.engine.state), 'her engine starts as soon as she is home');
    assert.deepEqual(home.engine.steps.map((x) => x.id), ['ground', 'foundations', 'rules', 'tools', 'moving-in'], 'it lists its five steps from the start, moving everyone in last (owner, 2026-12-15)');
    assert.equal(home.engine.steps[0].state, 'working', 'breaking ground first');
    const engine = await engineOf(wendy);
    id = engine.id;
    assert.equal(engine.state, 'ready', engine.error);
    assert.deepEqual(engine.steps.map((x) => x.id), ['ground', 'foundations', 'rules', 'tools', 'moving-in'], 'the five steps, in order');
    assert.ok(engine.steps.every((x) => ['done', 'failed'].includes(x.state)), 'each step came to an end');
    for (const step of ['ground', 'rules', 'tools', 'moving-in']) assert.equal(engine.steps.find((x) => x.id === step).state, 'done', `${step}: ${engine.steps.find((x) => x.id === step).note}`);
    assert.match(engine.steps.find((x) => x.id === 'rules').note, /^TypeScript \d+\.\d s · OWL & SHACL \d+\.\d s$/, 'its note says what it did and how long each took');
    assert.equal(engine.of, null, 'no world is in it yet');
    // her first house: put in her engine
    const first = housesOf(home, 'My first world')[0];
    const opened = await wendy.ok('POST', '/api/houses/open', { facts: first.key });
    assert.equal(opened.copy, id, 'the house runs in her engine');
    assert.match(opened.url, /^http:\/\/localhost:437\d\d\/index\.html\?ticket=[0-9a-f]{48}$/, 'the front says where it is, with a ticket for her browsers');
    const copy = await inCopy(opened.url);
    assert.ok((await people(copy)).includes('Donny'), 'it runs the house');
    assert.deepEqual([(await copy.ok('GET', '/api/world-admin/changes')).version, (await copy.ok('GET', '/api/world-admin/changes')).unsavedTotal], [1, 0], 'as its own version 1, with nothing unsaved');
    // a Save there is the world's next house
    await copy.ok('POST', '/api/facts', { subject: 'Liam', property: 'attends', object: 'Bremen Elementary' });
    assert.equal((await copy.ok('POST', '/api/world-admin/save', { name: 'Liam enrols' })).version, 2);
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${id}/pull`)).kept, [2], 'kept as house 2 of her world');
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${id}/pull`)).kept, [], 'asked again, there is nothing new');
    const second = housesOf(await wendy.ok('GET', '/api/home'), 'My first world').find((h) => h.number === 2);
    assert.deepEqual([second.name, second.baseNumber, second.engine, second.since.facts.filter((i) => i.kind === 'thing').map((i) => `${i.in}: ${i.label}`)], ['Liam enrols', 1, 'typescript', ['b: Liam']]);
    // her two houses compared (notes/comparing-versions.md): the front itself works it out, for a member whose worlds run in an engine of their own; nobody else's houses are hers to compare
    const compared = await wendy.ok('GET', `/api/houses/compare?a=${first.key}&b=${second.key}&backend=typescript`);
    assert.deepEqual([compared.mode, compared.a.number, compared.b.number, compared.record.facts.filter((i) => i.kind === 'fact').map((i) => `${i.in}: ${i.subject.label} ${i.words} ${i.object.label}`)], ['houses', 1, 2, ['b: Liam attends Bremen Elementary']]);
    assert.ok(compared.conclusions.lines.some((l) => l.subject.label === 'Liam' && l.words === 'Student' && l.cause === 'facts'), 'Liam is a Student in the second house, because of the fact');
    // a change she does not save, and she goes home: the engine stays, with the world in it
    await copy.ok('POST', '/api/rules/inverse/switch', { on: false });
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${id}/pull`)).kept, [], 'going home keeps nothing more');
    const back = await wendy.ok('GET', '/api/home');
    assert.deepEqual([back.engine.id, back.engine.state, back.engine.of?.number], [id, 'ready', 2], 'home says her engine holds house 2');
    // from another browser she finds the same engine
    const elsewhere = await signedIn(PORT + 1, 'wendy@example.org', { join: false });
    assert.equal((await elsewhere.ok('GET', '/api/copies/mine')).engine.id, id, 'another browser, the same engine');
    const again = await elsewhere.ok('POST', '/api/houses/open', { facts: second.key });
    assert.equal(again.copy, id);
    const there = await inCopy(again.url);
    assert.ok((await there.ok('GET', '/api/world-admin/changes')).unsavedTotal > 0, 'the house already in it is not laid again: her unsaved change is there');
    // a second world: it replaces the first in her engine, and the first's unsaved change is kept for later
    const { world } = await wendy.ok('POST', '/api/worlds', { from: 'file', label: 'Second world' });
    const other = housesOf(await wendy.ok('GET', '/api/home'), 'Second world')[0];
    assert.equal(other.world, world);
    assert.equal((await wendy.ok('POST', '/api/houses/open', { facts: other.key })).copy, id, 'the same engine');
    assert.equal((await copy.ok('GET', '/api/world-admin/changes')).unsavedTotal, 0, 'the second world, with nothing unsaved');
    const parked = (await wendy.ok('GET', '/api/copies/mine')).engine;
    assert.deepEqual([parked.of.world, parked.parked], [world, [`${second.world}#2`]], 'the first world\'s change is parked under house 2');
    // house 2 again: its unsaved change comes back
    await wendy.ok('POST', '/api/houses/open', { facts: second.key });
    const returned = await copy.ok('GET', '/api/world-admin/changes');
    assert.ok(returned.unsavedTotal > 0, 'the change she had not saved is there again');
    assert.deepEqual((await wendy.ok('GET', '/api/copies/mine')).engine.parked, [], 'and is no longer parked');
    // somebody else cannot touch her engine
    const bebe = await signedIn(PORT + 1, 'bebe@example.org');
    assert.deepEqual(await bebe.ok('GET', `/api/copies/${id}`), { open: false });
    assert.match((await bebe.ask('POST', `/api/copies/${id}/pull`)).body.error, /not open any more/);
    assert.match((await bebe.ask('GET', `/api/houses/compare?a=${first.key}&b=${second.key}`)).body.error, /not one of your houses/, 'nor compare her houses');
    assert.deepEqual(await bebe.ok('POST', `/api/copies/${id}/close`), { kept: [], closed: false });
    assert.notEqual((await bebe.ok('GET', '/api/home')).engine.id, id, 'she has an engine of her own');
    // switched off: what was not saved goes with it, and the copy answers no more
    assert.deepEqual(await wendy.ok('POST', `/api/copies/${id}/close`), { kept: [], closed: true });
    assert.equal(housesOf(await wendy.ok('GET', '/api/home'), 'My first world').length, 2, 'nothing more was kept');
    await assert.rejects(copy.ok('GET', '/api/world-admin/changes'), /fetch failed/, 'the copy is stopped');
    id = null;
  } finally { if (id) await wendy.ok('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});

test('an admin\'s worlds run in the site itself; each at its newest is a template anybody starts a world from; the rules of one house mix with the facts of another', async () => {
  // (owner, 2026-12-15: "it is REALLY slow to have it startup a whole other engine ... the admin user would actually be the one logged into the rulebook
  // directly ... that user's worlds could potentially serve as the templates ... the most recent version of the dev admin users"; on every stage.)
  const app = await startApp({ engine: 'typescript', port: PORT + 2, env: launcher() });
  const open = [];
  let wendy = null;
  try {
    // the admin (a person of the rulebook's own data): no engine to start, the site itself
    const admin = await signedIn(PORT + 2, 'admin@towns.test', { join: false });
    const home = await admin.ok('GET', '/api/home');
    assert.deepEqual([home.who.admin, home.engine.site, home.engine.state], [true, true, 'ready'], 'his worlds run in the site itself');
    assert.match((await admin.ask('POST', '/api/copies/mine/restart')).body.error, /open in this site itself/, 'there is nothing of his to restart');
    const first = home.worlds[0].houses[0];
    const made = await admin.ok('POST', '/api/houses/open', { facts: first.key });
    assert.deepEqual(made, { copy: 'site', url: '/index.html', site: true, at: { world: home.worlds[0].slug, number: first.number } }, 'the house is laid into the site\'s own rows');
    // (owner, 2026-12-15: "The world is not opening": the page / sent a signed-in admin home, because the sign-in reads its session only under /api)
    for (const page of ['/index.html', '/?stop=street', '/graph.html?frame=graph']) assert.equal((await admin.ask('GET', page)).status, 200, `${page} is his`);
    assert.deepEqual([(await admin.ask('GET', '/')).status, (await admin.ask('GET', '/')).location], [302, '/worlds'], 'and the bare address is home, for him as for anybody');
    assert.ok((await people(admin)).includes('Donny'));
    assert.deepEqual((await admin.ok('GET', '/api/frame?form=ontology')).copy.site, true, 'the header knows its world runs in the site');
    // he changes and saves it in the site itself: kept as house 2 of his world
    await admin.ok('POST', '/api/rules/chain/switch', { on: false });
    await admin.ok('POST', '/api/facts', { subject: 'Milo', property: 'isFriendOf', object: 'Donny' });
    await admin.ok('POST', '/api/world-admin/save', { name: 'Milo, and no chain' });
    assert.deepEqual(await admin.ok('POST', '/api/copies/site/pull'), { kept: [2], at: { world: home.worlds[0].slug, number: 2 } }, 'what was saved is kept as house 2, which is where the world is now');
    assert.deepEqual((await admin.ok('POST', '/api/copies/site/close')), { kept: [], closed: false }, 'the site is not closed');
    const newest = housesOf(await admin.ok('GET', '/api/home'), 'My first world').find((h) => h.number === 2);
    // the rulebook file is untouched: it is still the build's version 1
    assert.doesNotMatch(await (await fetch(`http://localhost:${PORT + 2}/rulebook/effortless-rulebook.json`)).text(), /Milo, and no chain/);
    // Wendy is no admin: her house is not laid into the site, and the site's own routes are not hers
    wendy = await signedIn(PORT + 2, 'wendy@example.org');
    assert.equal((await wendy.ask('POST', '/api/facts', { subject: 'Milo', property: 'isFriendOf', object: 'Donny' })).status, 403);
    assert.equal((await wendy.ask('POST', '/api/copies/site/pull')).body.error.includes('not open any more'), true);
    // she sees the admin's world at its newest among the templates, by its world's name and whose it is, and starts a world from it
    const before = await wendy.ok('GET', '/api/home');
    assert.deepEqual(before.templates.filter((t) => !t.builtIn).map((t) => [t.name, t.by ?? null, t.number ?? null]), [['My first world', 'Town Admin', 2]], 'after the built-in worlds');
    const offered = before.templates.find((t) => !t.builtIn);
    assert.equal(offered.hash, newest.hash);
    assert.equal((await wendy.ask('POST', '/api/worlds', { from: offered.key, label: '' })).status, 400, 'a world needs a name');
    await wendy.ok('POST', '/api/worlds', { from: offered.key, label: 'Milo\'s world' });
    const after = await wendy.ok('GET', '/api/home');
    assert.deepEqual(after.worlds.map((t) => t.label), ['My first world', 'Milo\'s world']);
    const kennys = housesOf(after, 'Milo\'s world');
    assert.deepEqual(kennys.map((h) => [h.number, h.hash === offered.hash]), [[1, true]], 'its first house says what the template says');
    assert.ok(kennys[0].data.people.some((p) => p.label === 'Milo'));
    // a template is everybody's to read, and only its owner's to open
    assert.match((await wendy.ask('POST', '/api/houses/open', { facts: offered.key })).body.error, /not one of your houses/);
    // a mix: the facts of her starter house under the rules of the admin's template (no chain), in her own engine, not saved yet
    const starter = housesOf(after, 'My first world')[0];
    const mix = await wendy.ok('POST', '/api/houses/open', { facts: starter.key, rules: offered.key });
    open.push(mix.copy);
    const mixed = await inCopy(mix.url);
    const state = await mixed.ok('GET', '/api/versions');
    assert.ok(state.unsaved > 0 && state.pending, 'the mix is not saved yet');
    assert.deepEqual(state.pending.rules.on, offered.rules.on, 'its rules are the template\'s');
    assert.deepEqual(state.pending.data.people.map((p) => p.id), starter.data.people.map((p) => p.id), 'its people are her starter house\'s');
    await mixed.ok('POST', '/api/world-admin/save', { name: 'My world, no chain' });
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${mix.copy}/pull`)).kept, [2], 'saved, it is house 2 of the world the facts came from');
    assert.deepEqual(housesOf(await wendy.ok('GET', '/api/home'), 'My first world').map((h) => [h.number, h.name, h.baseNumber]), [[1, 'The starter world', null], [2, 'My world, no chain', 1]]);
    // her engine, by hand: Stop keeps what was saved and switches it off; Start and Restart start a fresh one
    assert.deepEqual(await wendy.ok('POST', '/api/copies/mine/stop'), { engine: null });
    open.pop();
    assert.deepEqual(await wendy.ok('GET', '/api/copies/mine'), { engine: null }, 'off, and asking how it is does not start it');
    await assert.rejects(mixed.ok('GET', '/api/world-admin/changes'), /fetch failed/, 'the copy is stopped');
    const started = (await wendy.ok('POST', '/api/copies/mine/start')).engine;
    open.push(started.id);
    assert.equal(started.state, 'starting');
    const ready = await engineOf(wendy);
    const restarted = (await wendy.ok('POST', '/api/copies/mine/restart')).engine;
    open.pop(); open.push(restarted.id);
    assert.notEqual(restarted.id, ready.id, 'Restart is a fresh engine');
    assert.equal((await engineOf(wendy)).state, 'ready');
  } finally { for (const id of open) await wendy?.ok('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});

test('a house dropped on another: the world is the house dropped on, with the facts ticked from the one dropped, and its settings only when asked', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 12, env: launcher() });
  try {
    const admin = await signedIn(PORT + 12, 'admin@towns.test', { join: false });
    const one = (await admin.ok('GET', '/api/home')).worlds[0].houses[0];
    await admin.ok('POST', '/api/houses/open', { facts: one.key });
    await admin.ok('POST', '/api/rules/chain/switch', { on: false });
    await admin.ok('POST', '/api/facts', { subject: 'Milo', property: 'isFriendOf', object: 'Donny' });
    await admin.ok('POST', '/api/world-admin/save', { name: 'Milo, and no chain' });
    await admin.ok('POST', '/api/copies/site/pull');
    const two = (await admin.ok('GET', '/api/home')).worlds[0].houses.find((h) => h.number === 2);
    assert.ok(two.data.people.some((p) => p.id === 'Milo') && !two.rules.on.includes('chain'));
    const allPeople = two.data.people.map((p) => p.id), allKinds = two.data.kinds.map((k) => k.id);
    assert.equal((await admin.ask('POST', '/api/houses/open', { into: one.key, from: one.key })).status, 400, 'a house dropped on itself brings nothing');

    // by default: the rules of the house dropped on (chain on), the facts of the one dropped (Milo), less the kind unticked
    await admin.ok('POST', '/api/houses/open', { into: one.key, from: two.key, take: { people: allPeople, kinds: allKinds.filter((k) => k !== 'isFriendOf'), settings: false } });
    let p = (await admin.ok('GET', '/api/versions')).pending;
    assert.ok(p, 'the mix is not saved yet');
    assert.deepEqual(p.rules.on, one.rules.on, 'the rules are the house dropped on\'s');
    assert.ok(p.data.people.some((x) => x.id === 'Milo'), 'the people are the dropped house\'s');
    assert.ok(!p.data.kinds.some((k) => k.id === 'isFriendOf'), 'a kind left unticked is not stated');

    // a person left out goes, with what is stated about them; the settings asked for come too
    await admin.ok('POST', '/api/world-admin/discard');
    await admin.ok('POST', '/api/houses/open', { into: one.key, from: two.key, take: { people: allPeople.filter((x) => x !== 'Milo'), kinds: allKinds, settings: true } });
    p = (await admin.ok('GET', '/api/versions')).pending;
    assert.ok(!p.data.people.some((x) => x.id === 'Milo'), 'Milo was left out');
    assert.deepEqual(p.rules.on, two.rules.on, 'the dropped house\'s settings, asked for');
    await admin.ok('POST', '/api/world-admin/discard');

    // (owner, 2026-12-15: "The versions are the things that should also be deletable, and then when the last version is deleted, then the world should be
    // deleted too.") A house goes by itself; the last one takes its world with it. Nobody deletes a house that is not theirs.
    const world = one.world;
    const wendy = await signedIn(PORT + 12, 'wendy@example.org');
    assert.equal((await wendy.ask('DELETE', `/api/houses/${encodeURIComponent(two.key)}`)).status, 400, 'not hers');
    assert.deepEqual(await admin.ok('DELETE', `/api/houses/${encodeURIComponent(two.key)}`), { ok: true, worldDeleted: false });
    let home = await admin.ok('GET', '/api/home');
    assert.deepEqual(home.worlds.find((t) => t.id === world).houses.map((h) => h.number), [1], 'house 2 is gone, the world stays');
    assert.deepEqual(await admin.ok('DELETE', `/api/houses/${encodeURIComponent(one.key)}`), { ok: true, worldDeleted: true });
    home = await admin.ok('GET', '/api/home');
    assert.equal(home.worlds.some((t) => t.id === world), false, 'its last house gone, the world is gone too');
  } finally { app.stop(); }
});

test('getting a designer ready: Control Plane\'s phases are the first steps, the ones after are paced over the address\'s wait, moving everyone in is last and done only when the designer is ready (owner, 2026-12-15)', async () => {
  // ("Do it by control plane, but showing our friendly names - and time out the last few steps in the address assignment.")
  const app = await startApp({ engine: 'typescript', port: PORT + 8, env: launcher({ WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy-phased.mjs'), WORLD_COPY_ADDRESS_WAIT_MS: '3000', PHASE_PAUSE_MS: '1500', ADDRESS_PAUSE_MS: '4000' }) });
  let wendy = null, id = null;
  try {
    wendy = await signedIn(PORT + 8, 'wendy@example.org');
    id = (await wendy.ok('GET', '/api/home')).engine.id;
    const seen = [];
    for (let i = 0; i < 800; i++) {
      const { engine } = await wendy.ok('GET', '/api/copies/mine');
      const line = engine.steps.map((x) => `${x.id}:${x.state}`).join(' ');
      if (seen[seen.length - 1] !== line) seen.push(line);
      if (engine.state !== 'starting') break;
      await new Promise((r) => setTimeout(r, 100));
    }
    const at = (want) => seen.findIndex((l) => want.every((w) => l.includes(w)));
    const order = [
      at(['ground:working', 'foundations:waiting']),
      at(['ground:done', 'foundations:working']),
      at(['foundations:done', 'rules:working', 'moving-in:waiting']),
      at(['rules:done', 'tools:working']),
      at(['tools:done', 'moving-in:working']),
      at(['moving-in:done']),
    ];
    assert.ok(order.every((n) => n >= 0), `every step is seen in turn:\n${seen.join('\n')}`);
    assert.deepEqual([...order].sort((a, b) => a - b), order, `in that order:\n${seen.join('\n')}`);
  } finally { if (id) await wendy.ok('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});

test('a copy nobody looks at is closed, and what was saved in it is kept first', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3, env: launcher({ WORLD_COPY_IDLE_MS: '6000' }) });
  try {
    const wendy = await signedIn(PORT + 3, 'wendy@example.org');
    const first = (await wendy.ok('GET', '/api/home')).worlds[0].houses[0];
    const opened = await wendy.ok('POST', '/api/houses/open', { facts: first.key });
    const copy = await inCopy(opened.url);
    await copy.ok('POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await copy.ok('POST', '/api/world-admin/save', { name: 'Saved, then left' })).version, 2);
    // used, it stays: the page around it says somebody did something in it
    await new Promise((r) => setTimeout(r, 3500));
    assert.equal((await wendy.ok('POST', `/api/copies/${opened.copy}/touch`, { active: true })).open, true);
    await new Promise((r) => setTimeout(r, 3500));
    assert.equal((await copy.ok('GET', '/api/world-admin/changes')).version, 2, 'still there, seven seconds after it was opened');
    // left alone, it is closed within the idle time, and its save is a house of her world
    let gone = false;
    for (let i = 0; i < 40 && !gone; i++) { await new Promise((r) => setTimeout(r, 500)); gone = !(await wendy.ok('GET', `/api/copies/${opened.copy}`)).open; }
    assert.ok(gone, 'closed for being idle');
    assert.deepEqual((await wendy.ok('GET', '/api/home')).worlds[0].houses.map((h) => [h.number, h.name]), [[1, 'The starter world'], [2, 'Saved, then left']], 'what was saved in it was kept');
  } finally { app.stop(); }
});

// Owner, 2026-12-16: "a countdown ... next to the stop button. It should reset when activity is taken in the site - not just having the tab open."
test('an engine counts down from the last thing its person did, and a page that is only open does not hold it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 13, env: launcher({ WORLD_COPY_IDLE_MS: '6000' }) });
  try {
    const wendy = await signedIn(PORT + 13, 'wendy@example.org');
    const first = (await wendy.ok('GET', '/api/home')).worlds[0].houses[0];
    const opened = await wendy.ok('POST', '/api/houses/open', { facts: first.key });
    const left = async () => (await wendy.ok('GET', '/api/copies/mine')).engine?.offInMs;
    const start = await left();
    assert.ok(start > 0 && start <= 6000, `the engine says how long it has left: ${start}`);
    await new Promise((r) => setTimeout(r, 1500));
    const later = await left();
    assert.ok(later < start - 1000, `asking how it is does not hold it: ${start} then ${later}`);
    assert.equal((await wendy.ok('POST', `/api/copies/${opened.copy}/touch`, { active: false })).open, true, 'the open page still learns the engine is there');
    assert.ok(await left() < start - 1000, 'and that does not hold it either');
    const touched = (await wendy.ok('POST', '/api/copies/mine/touch')).engine.offInMs;
    assert.ok(touched > 5000, `something done at home starts the count again: ${touched}`);
    await new Promise((r) => setTimeout(r, 1500));
    assert.ok((await wendy.ok('POST', `/api/copies/${opened.copy}/touch`, { active: true })).offInMs > 5000, 'and so does something done in the world');
    // only asking, every half second, it is closed within the idle time
    let gone = false;
    for (let i = 0; i < 30 && !gone; i++) { await new Promise((r) => setTimeout(r, 500)); gone = (await wendy.ok('GET', '/api/copies/mine')).engine === null; }
    assert.ok(gone, 'a page that is only open lets it go');
  } finally { app.stop(); }
});

// There is one site for people (owner, 2026-12-17: "Why are there two modes? Why are we keeping the old mode?"): without the two commands (./start.sh on this
// machine) the site is still the front, with the door, people, their worlds and the drop of one house on another; every world runs in the site itself, a
// member's too. The one world with no door is only the tests' (RUN_AS=engine).
test('without the two commands the site is still the front: the door, people and their worlds, and a member\'s house opens in the site itself', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4, env: { RUN_AS: '' } });
  try {
    assert.equal((await app.api('GET', '/api/health')).front, true);
    const stranger = visitor(`http://localhost:${PORT + 4}`);
    assert.deepEqual([(await stranger.ask('GET', '/')).status, (await stranger.ask('GET', '/')).location], [302, '/worlds'], 'the bare address is home');
    assert.equal((await stranger.ask('GET', '/api/versions')).status, 401, 'nobody is answered before they sign in');
    const home = await (await fetch(`http://localhost:${PORT + 4}/worlds`)).text();
    assert.match(home, /src="\/home\.js"/, 'home is a person\'s worlds');
    assert.doesNotMatch(home, /worlds\.js/, 'and there is no other home: the old one world\'s list is gone');
    assert.equal((await stranger.ask('GET', '/worlds.js')).status, 404);
    // a member (not an admin): their worlds, and a house opens in the site itself, with every page and route theirs
    const donny = await signedIn(PORT + 4, 'donny@towns.test');
    const mine = await donny.ok('GET', '/api/home');
    assert.deepEqual([mine.who.admin, mine.engine.site, mine.engine.state], [false, true, 'ready']);
    const made = await donny.ok('POST', '/api/houses/open', { facts: mine.worlds[0].houses[0].key });
    assert.deepEqual(made, { copy: 'site', url: '/index.html', site: true, at: { world: mine.worlds[0].slug, number: mine.worlds[0].houses[0].number } }, 'and says the house\'s own address');
    // a house has an address of its own, /worlds/<world>/v<number>/<stop> (owner, 2026-12-19): it answers with the page around a world, and opens by it
    assert.match(mine.worlds[0].slug, /^[a-z0-9-]+$/, 'a world\'s name as it is in an address');
    for (const at of ['', '/street', '/versions']) assert.equal((await donny.ask('GET', `/worlds/${mine.worlds[0].slug}/v1${at}`)).status, 200, `/worlds/<world>/v1${at}`);
    assert.deepEqual((await donny.ok('POST', '/api/houses/open', { at: { world: mine.worlds[0].slug, number: 1 } })).at, made.at, 'opened by its address');
    assert.match((await donny.ask('POST', '/api/houses/open', { at: { world: 'no-such-world', number: 1 } })).body.error, /There is no house of yours at \/worlds\/no-such-world\/v1/);
    assert.equal((await donny.ask('GET', '/?stop=street')).status, 200);
    assert.ok((await people(donny)).includes('Donny'));
    // ... and the world's own routes are hers too: the header's look at how things stand, a change and a Save (the sign-in keeps /api/world-admin/ for admins,
    // which is why the world's are not there: owner, 2026-12-17, "admin_only" on donny's first world)
    assert.equal((await donny.ok('GET', '/api/world-admin/changes')).unsavedTotal, 0, 'the header\'s look at how things stand');
    await donny.ok('POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await donny.ok('POST', '/api/world-admin/save', { name: 'No chain' })).version, 2);
    assert.equal((await donny.ask('POST', '/api/versions/mix', { rules: 1 })).status, 404, 'the rules/facts mix is gone');
    // Another site on the same host (owner, 2026-12-17: "Every time I click I get signed out now": the Loops preview on localhost:43483 and ./start.sh on
    // localhost:43210 shared one cookie, and each cleared the other's): a browser sends Donny's cookie there too, and it is left alone.
    const other = await startApp({ engine: 'typescript', port: PORT + 7, env: { RUN_AS: '' } });
    try {
      const r = await fetch(`http://localhost:${PORT + 7}/api/home`, { headers: { cookie: donny.cookie() } });
      assert.equal(r.status, 401);
      assert.equal(r.headers.get('set-cookie'), null, 'the other site clears nothing');
      assert.equal((await donny.ask('GET', '/api/home')).status, 200, 'and Donny is still signed in here');
    } finally { other.stop(); }
    // the tests' one world: no door, no home
    const engine = await startApp({ engine: 'typescript', port: PORT + 6 });
    try {
      assert.equal((await engine.api('GET', '/api/health')).front, false);
      assert.equal((await fetch(`http://localhost:${PORT + 6}/`, { redirect: 'manual' })).status, 200, 'its bare address is the page of its views');
    } finally { engine.stop(); }
    await assert.rejects(startApp({ engine: 'typescript', port: PORT + 5, env: { WORLD_COPY_START: '/bin/true' } }), /WORLD_COPY_START and WORLD_COPY_STOP go together/);
  } finally { app.stop(); }
});

test('in a browser: pick who you are, see your world\'s houses, open one in its frame, and come home by the logo of the world inside it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 6, env: launcher() });
  const page = await openPage(`http://localhost:${PORT + 6}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door: pick who you are');
    assert.equal(await page.run(`location.pathname`), '/worlds', 'the bare address is home');
    assert.equal(await page.run(`document.querySelectorAll('.house-card').length`), 0, 'no house is shown to nobody');
    assert.equal(await page.run(`document.getElementById('join').hidden`), false, 'somebody new can join here');
    // (owner, 2026-12-15: "that landing page should be a landing page for the Effortless Open Worlds designer itself") the door is a landing page: what the
    // designer is, its film and its three shorts, with the sign-in beside them; once signed in it is gone
    assert.equal(await page.run(`document.getElementById('landing').hidden`), false, 'the landing page is shown before sign-in');
    assert.match(await page.run(`document.querySelector('#landing-film iframe').src`), /youtube-nocookie\.com\/embed\/cT7leHvBPu0/, 'the film is embedded');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#landing-shorts iframe')].map((f) => f.src.split('/').pop())`), ['cRDlDqvWHgc', 'ggjto1l6zW8', 'tMLIRYlTS0s'], 'the three shorts');
    assert.ok(await page.run(`document.getElementById('landing').contains(document.getElementById('gate'))`), 'the sign-in is on the landing page');
    // (owner, 2026-12-17: "a full how to on the world ... targeted at knowledge management and ontology experts", legible to anybody) every step is said
    // twice, in plain words and in ontology terms; the ten forms are the Stops rows with their pictures; the limits are said; every link of its nav lands
    const words = (await (await fetch(`http://localhost:${PORT + 6}/api/health`)).json()).door.words;
    const steps = Object.keys(words).filter((k) => /^landing-step-\d+-title$/.test(k)).length;
    assert.ok(steps >= 10, 'ten steps or more');
    assert.equal(await page.run(`document.querySelectorAll('#landing-steps > li').length`), steps, 'a step for each row');
    assert.equal(await page.run(`document.querySelectorAll('#landing-steps > li .landing-expert').length`), steps, 'each step in ontology terms too');
    assert.equal(await page.run(`document.querySelectorAll('#landing-forms .landing-form').length`), 10, 'the ten forms');
    assert.equal(await page.run(`document.querySelectorAll('#landing-limits li').length`), Object.keys(words).filter((k) => /^landing-limit-\d+$/.test(k)).length, 'where it stops');
    assert.ok(await page.run(`[...document.querySelectorAll('#landing-nav a')].every((a) => document.querySelector(a.getAttribute('href')))`), 'every link of the nav lands');
    const pictures = await page.run(`[...document.querySelectorAll('#landing img')].map((i) => new URL(i.getAttribute('src'), location.href).href)`);
    assert.ok(pictures.length >= 13, 'the pictures');
    for (const src of pictures) assert.equal((await fetch(src)).status, 200, `${src} is there before sign-in`);
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.world .house-card').length === 1`, 'Donny\'s starter world, one house');
    assert.equal(await page.run(`document.getElementById('landing').hidden`), true, 'signed in: the landing page is gone');
    await page.until(`document.querySelectorAll('#engine-status li[data-step]').length === 5`, 'his designer\'s five steps');
    // (owner, 2026-12-15: "This should move up into title bar next to an account/logout icon in the top right corner") the designer is one line in the band,
    // beside the account; the sign-in's own pill at the foot is not shown, so nothing covers the page
    const box = (sel) => `(() => { const r = document.querySelector('${sel}').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; })()`;
    const band = await page.run(box('.front-band')), pill = await page.run(box('#engine-open')), account = await page.run(box('#account-open'));
    assert.ok(pill.t >= band.t && pill.b <= band.b && account.t >= band.t && account.b <= band.b, 'both are in the band');
    assert.ok(account.l >= pill.r && account.r > band.r - 60, 'the account is at the top right, the designer just left of it');
    assert.equal(await page.run(`document.getElementById('engine-pop').hidden`), true, 'its steps are under it, once asked');
    assert.equal(await page.run(`(() => { const b = document.getElementById('gate').shadowRoot.querySelector('[part=badge]'); return !b || getComputedStyle(b).display === 'none'; })()`), true, 'the sign-in\'s own pill is not shown');
    assert.equal(await page.run(`document.querySelector('.world .house-card .when').textContent`), 'v1 · saved just now');
    assert.equal(await page.run(`document.getElementById('join').hidden`), true);
    assert.deepEqual(await page.run(`Object.keys(localStorage)`), [], 'nothing is kept in the browser but the session\'s cookie');
    // the last card: a new world from a template
    await page.run(`document.getElementById('add-world').click()`);
    await page.until(`document.querySelectorAll('#model-list [data-start]').length === 22 && document.getElementById('world-file-card')`, 'the built-in worlds, and the card a world file is dropped on');
    assert.equal(await page.run(`document.querySelectorAll('#model-list [data-start] .world-picture img[src^="data:image/svg"]').length`), 22, 'each with its world\'s own picture at the top');
    assert.equal(await page.run(`document.querySelectorAll('#model-list [data-start] .world-picture svg').length`), 0, 'and no house for all');
    // a click anywhere on a template's card (here its picture) starts the world AND goes right into it, not back to home (owner, 2026-12-19)
    await page.run(`(() => { const c = document.querySelector('#model-list [data-start="world:bremen-musician-town"]'); c.querySelector('.new-world-name').value = 'Second world'; c.querySelector('.house-open').click(); })()`);      // (the default world by name: the templates last used come first since 2026-12-20)
    await page.until(`/^\\/worlds\\/second-world\\/v1(\\/Street)?$/.test(location.pathname)`, 'straight into the new world, at its own address (and the view it opens on, since 2026-12-20)');
    await page.run(`location.href = '/worlds'`);
    await page.until(`document.querySelectorAll('.world').length === 2`, 'two worlds');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.world-name')].map((h) => [...h.childNodes].find((n) => n.nodeType === 3).textContent)`), ['Second world', 'My first world'], 'the world saved last is first (owner, 2026-12-15)');
    assert.equal(await page.run(`document.querySelectorAll('.world-name .world-logo[src^="data:image/svg"]').length`), 2, 'each world wears its logo beside its name (owner, 2026-12-20)');
    // and each house is its world's picture, large, with who is in it along the bottom (owner, 2026-12-20: "the ferris wheel instead of the house")
    assert.equal(await page.run(`document.querySelectorAll('.world .house-card .world-face .world-big[src^="data:image/svg"]').length`), 2, 'each house is its world\'s picture');
    assert.equal(await page.run(`document.querySelectorAll('.world .house-card svg.house').length`), 0, 'and no house drawing');
    assert.ok(await page.run(`document.querySelectorAll('.world .house-card .world-people .face').length > 0`), 'who is in it, along the bottom');
    // the engine a house runs on is one line; a house has no Open button and no buttons for a mix: it is opened by a click on the house, and dragged onto another
    const card = `document.querySelector('.world .house-card')`;
    assert.ok(await page.run(`${card}.querySelector('.runs-on').getBoundingClientRect().height < 32`), 'on one line');
    // (owner, 2026-12-15: "Switching the runtime environment for a version should be saved with that version - so that the next time we refresh the same
    // engine would be used for that version") the engine picked on a house is the house's, kept with it
    const other = await page.run(`[...${card}.querySelectorAll('[data-run]')].find((b) => !b.disabled && b.getAttribute('aria-checked') !== 'true')?.dataset.run`);
    assert.ok(other, 'another engine to pick');
    await page.run(`${card}.querySelector('[data-run="${other}"]').click()`);
    await page.until(`fetch('/api/home').then((r) => r.json()).then((h) => h.worlds.flatMap((t) => t.houses).some((x) => x.engine === '${other}'))`, 'kept with the house');
    await page.reload();
    await page.until(`document.querySelector('.world .house-card [data-run="${other}"]')?.getAttribute('aria-checked') === 'true'`, 'picked again after a refresh');
    assert.deepEqual(await page.run(`[...${card}.querySelectorAll('[data-open]')].map((b) => b.className)`), ['house-open'], 'the house is the one way to open it');
    assert.equal(await page.run(`document.querySelectorAll('[data-take], #mix-go').length + (document.getElementById('mix').hidden ? 0 : 1)`), 0, 'no mix buttons and no mix box');
    // (owner, 2026-12-15: "make the cards draggable ... when we drop a card onto another card it should offer to drop those facts into the rules from the card
    // that was dropped onto ... By default - the settings should NOT be included")
    const drag = (fromWorld, intoWorld) => `(() => { const c = (label) => [...document.querySelectorAll('.world')].find((t) => t.querySelector('.world-name').firstChild.textContent === label).querySelector('.house-card');
      const from = c(${JSON.stringify(fromWorld)}), into = c(${JSON.stringify(intoWorld)}), dt = new DataTransfer();
      from.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
      const over = new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }); into.dispatchEvent(over);
      const hint = into.classList.contains('drop-here') && over.defaultPrevented;
      into.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt })); from.dispatchEvent(new DragEvent('dragend', { bubbles: true }));
      return hint; })()`;
    assert.equal(await page.run(drag('Second world', 'My first world')), true, 'the house it is over takes the drop');
    await page.until(`document.querySelector('#drop-pop [data-person]')`, 'what the dropped house brings');
    const ticks = (sel) => `[...document.querySelectorAll('#drop-pop ${sel}')].map((i) => i.checked)`;
    assert.ok((await page.run(ticks('[data-person]'))).every(Boolean) && (await page.run(ticks('[data-kind]'))).every(Boolean), 'its people and every kind of its facts are ticked');
    assert.ok((await page.run(ticks('[data-kind]'))).length > 0);
    assert.deepEqual(await page.run(ticks('[data-settings]')), [false], 'its settings are not: the rules are the house dropped on\'s');
    assert.deepEqual(await page.run(ticks('[data-view]')), [false], 'how it is shown is not either');
    await page.run(`document.querySelector('#drop-pop [data-kind]').click()`);
    const left = await page.run(`document.querySelector('#drop-pop [data-kind]').dataset.kind`);
    await page.run(`(() => { window.sent = null; const real = window.fetch; window.fetch = (url, o) => { if (url === '/api/houses/open') { window.sent = JSON.parse(o.body); return Promise.reject(new Error('held by the test')); } return real(url, o); }; document.getElementById('drop-go').click(); })()`);
    await page.until(`window.sent`, 'the mix is asked for');
    const sent = await page.run(`window.sent`), houses = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const keyOf = (label) => houses.worlds.find((t) => t.label === label).houses[0];
    assert.deepEqual([sent.into, sent.from, sent.take.settings], [keyOf('My first world').key, keyOf('Second world').key, false]);
    assert.deepEqual(sent.take.kinds, keyOf('Second world').data.kinds.map((k) => k.id).filter((k) => k !== left), 'all its kinds of facts but the one unticked');
    assert.deepEqual(sent.take.people, keyOf('Second world').data.people.map((p) => p.id));
    await page.reload();
    await page.until(`document.querySelectorAll('.world').length === 2 && document.querySelector('.world .house-card [data-open]')`, 'home again, its houses drawn');
    // open the first house: the world, in a frame, in a copy of its own
    // (home draws its houses again whenever it looks, so the house is found and clicked in one step)
    await page.until(`(() => { const b = document.querySelector('.world .house-card [data-open]'); if (!b) return false; b.click(); return true; })()`, 'a house to click');
    await page.until(`/^\\/worlds\\/[a-z0-9-]+\\/v\\d+(\\/[A-Za-z]+)?$/.test(location.pathname) && !document.getElementById('world').hidden`, 'the opened house, at its own address (and its view), in its frame');
    assert.ok(!(await page.run(`location.href`)).includes('ticket'), 'the ticket is not left in the address');
    const shown = { copy: (await page.run(`fetch('/api/copies/mine').then((r) => r.json())`)).engine.id };
    assert.ok(shown.copy && shown.copy !== 'site', 'it runs in a copy of its own');
    // a click inside the world (another site, in the frame) tells the page around it, which is what holds the engine; the world takes its clicks once it
    // has started (the frame's load is not that), so the click is made again, as a person would, until the page around it has been told
    await page.run(`window.worldActive = 0; addEventListener('message', (e) => { if (e.data?.type === 'world-active') window.worldActive++; })`);
    await page.clickUntil(700, 600, `window.worldActive > 0`, 'something done in the world is said to the page around it');
    await page.click(60, 26);                                   // the logo of the world inside the frame
    await page.until(`location.pathname === '/worlds' && document.querySelectorAll('.world').length === 2`, 'home again, still signed in');
    assert.equal(await page.run(`fetch('/api/copies/${shown.copy}').then((r) => r.json()).then((j) => j.open)`), true, 'and the engine is still running');
    await page.until(`document.querySelector('.world .house-card .engine-mark')?.textContent === 'Open in your editor now'`, 'the house in it says so');
    assert.equal(await page.run(`document.querySelector('#engine-open .es-text').textContent`), 'Your Open World Editor is ready', 'the band says the engine is ready');
    // a world is deleted from its bin, after the page asks
    // a house has a bin of its own; the last house of a world takes the world with it, after the page says so
    await page.run(`(() => { window.asked = null; window.confirm = (q) => { window.asked = q; return true; }; [...document.querySelectorAll('.world')].find((t) => t.querySelector('.world-name').firstChild.textContent === 'Second world').querySelector('.house-card [data-delete-house]').click(); })()`);
    await page.until(`window.asked`, 'the page asks first');
    assert.match(await page.run(`window.asked`), /Second world/, 'and says the world goes with its last house');
    await page.until(`document.querySelectorAll('.world').length === 1`, 'one world left');
    assert.equal(await page.run(`document.querySelector('.world-name').firstChild.textContent`), 'My first world');
    await page.run(`document.getElementById('engine-open').click()`);
    assert.equal(await page.run(`document.getElementById('engine-pop').hidden`), false, 'a click on it shows what it did');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#engine-pop [data-engine]')].map((b) => b.dataset.engine)`), ['restart', 'stop']);
    // beside Stop, how long it has left, counting down (owner, 2026-12-16)
    assert.equal(await page.run(`document.querySelector('#engine-pop .es-buttons').firstElementChild.id`), 'engine-off-in', 'the countdown is beside Restart and Stop');
    const countdown = () => page.run(`document.getElementById('engine-off-in').textContent`);
    const was = await countdown();
    assert.match(was, /^Switches off in (29:[0-5]\d|30:00)$/, 'thirty minutes from what was just done');
    await page.until(`document.getElementById('engine-off-in').textContent !== ${JSON.stringify(was)}`, 'it counts down by itself');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#engine-status li[data-step]')].map((li) => li.querySelector('span:not(.mark)').firstChild.textContent)`), ['Preparing a place for your worlds', 'Loading the world’s facts', 'Teaching the platform the world’s rules', 'Setting out the editing tools', 'Opening the world in its views'], 'and what it did, once asked, in five friendly steps');
    await page.run(`fetch('/api/copies/${shown.copy}/close', { method: 'POST' })`);
    // the account: who is signed in, and the way out
    await page.run(`document.getElementById('account-open').click()`);
    assert.match(await page.run(`document.getElementById('account-pop').textContent`), /Donny/);
    await page.run(`document.getElementById('account-out').click()`);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'signed out: the door again');
  } finally { await page.close(); app.stop(); }
});

test('a house that cannot be opened says why on the page, and the page is as it was', async () => {
  // (owner, 2026-12-15, in the Loops preview before the Secret was added: a press on a house did nothing; the reason was only in the browser's console,
  // "Uncaught (in promise) ... TOWN_COPY_CPLN_TOKEN is not set".)
  const app = await startApp({ engine: 'typescript', port: PORT + 7, env: launcher({ WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-refuses.mjs') }) });
  const page = await openPage(`http://localhost:${PORT + 7}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.world .house-card').length === 1`, 'the starter world');
    await page.run(`document.querySelector('.world .house-card [data-open]').click()`);
    await page.until(`!document.getElementById('locked').hidden && document.getElementById('locked').textContent.length > 0`, 'the page says something');
    const said = await page.run(`document.getElementById('locked').textContent`);
    assert.match(said, /TOWN_COPY_CPLN_TOKEN is not set/, 'the reason the copy gave');
    assert.match(said, /could not be opened/, 'in words that say what did not happen');
    assert.doesNotMatch(said, /\/Users\/|\/testing\//, 'and no path of the machine it runs on');
    assert.equal(await page.run(`!!document.querySelector('.opening-veil')`), false, 'the page is not left waiting');
    assert.equal(await page.run(`location.pathname`), '/worlds');
    assert.equal(await page.run(`document.querySelectorAll('.world .house-card').length`), 1, 'and the houses are still there');
  } finally { await page.close(); app.stop(); }
});
