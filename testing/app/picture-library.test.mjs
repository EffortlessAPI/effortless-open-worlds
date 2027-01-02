// Owner, 2027-01-01: "When you are picking a new thing to add to the world we only need a name and (optionally) a picture", and "We should [have] a whole
// list of unique pictures, named, and searchable with jobs, kinds of buildings, kinds of objects, etc." The first library was 204 emoji, and the same day:
// "We could have a category for emoji's, but also people, places, and things too ... they are also all VERY similar to each other. It's hard to represent
// linda and bob, and aaron since what we are really picking is what each of their emotional state is - and we are trying to represent their identity", "The
// other worlds are additional categories I think", and "I'm inclined to have a recently used list as well (globally for the app itself)". So the library is
// drawn (the rulebook's Pictures, each a portrait description), the emoji are one group of it, each other built-in world is a group, and the pictures used
// last are kept in the app's own database (PictureUses), whatever world was open. A picture is worn by naming it: { op: 'join', label, picture } and
// { op: 'portrait', id, picture }; it is then a portrait of that world, so the world's file goes out with it.
// Run: node --test testing/app/picture-library.test.mjs        (ports 44950, 44952 and a copy's own)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, PROJECT } from '../her-app/lib.mjs';
import { worldOf, change } from './world.mjs';
import { portraitImage, portraitSpec } from '../../app/lib/portraits.mjs';

const KINDS = ['People', 'Jobs', 'Moods', 'Buildings', 'Places', 'Vehicles', 'Objects', 'Papers and money', 'Animals', 'Food', 'Emoji'];
const AT_LEAST = { People: 120, Jobs: 40, Moods: 16, Buildings: 30, Places: 15, Vehicles: 20, Objects: 40, 'Papers and money': 20, Animals: 20, Food: 20, Emoji: 200 };

test('the library: drawn pictures in groups, the emoji one of them, a group for each other world, and each picture a name, words and an image of its own', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44950 });
  try {
    const { kinds, worlds, recent, pictures } = await app.api('GET', '/api/pictures');
    assert.deepEqual(kinds, [...KINDS, ...worlds], 'the groups, in the order the chooser files them: the library\'s, then the other worlds\'');
    assert.deepEqual(recent, [], 'nothing has been used yet');
    assert.equal((await fetch('http://127.0.0.1:44950/api/pictures')).headers.get('content-encoding'), 'gzip', 'some megabytes of drawings, sent zipped');
    const own = pictures.filter((p) => !p.id.includes('/'));
    for (const [kind, n] of Object.entries(AT_LEAST)) assert.ok(own.filter((p) => p.kind === kind).length >= n, `${kind}: ${own.filter((p) => p.kind === kind).length} of at least ${n}`);
    for (const what of ['id', 'label', 'image']) assert.equal(new Set(own.map((p) => p[what])).size, own.length, `every picture of the library has its own ${what}`);
    for (const p of pictures) {
      assert.ok(kinds.includes(p.kind), `${p.label} is filed under ${p.kind}`);
      assert.ok(p.keywords.length > 0 && p.keywords.every((k) => k === k.toLowerCase() && !/\s/.test(k)), `${p.label} has words to find it by: ${p.keywords}`);
      assert.match(p.image, /^data:image\/svg\+xml/, `${p.label} is a picture a page can show`);
    }
    for (const p of own) assert.equal(!!portraitSpec(p.image).emoji, p.kind === 'Emoji', `${p.label}: an emoji is in the group Emoji, and nothing else is one`);

    // what the owner named: who somebody is, jobs, buildings, objects
    const found = (word, kind) => pictures.filter((p) => (!kind || p.kind === kind) && (p.label.toLowerCase().includes(word) || p.keywords.includes(word))).map((p) => p.label);
    assert.ok(found('glasses', 'People').length >= 15, 'people who wear glasses');
    assert.ok(found('woman', 'People').length >= 40 && found('man', 'People').length >= 40 && found('elder', 'People').length >= 15 && found('child', 'People').length >= 15);
    assert.ok(found('accountant').includes('Accountant') && found('angry').includes('Angry customer'));
    assert.ok(found('building', 'Buildings').length >= 30);
    for (const label of ['Invoice', 'Receipt', 'Payment', 'Tax return', 'Ledger', 'Contract', 'Bank statement', 'Cheque', 'Credit card', 'Banknotes', 'Coins', 'Safe', 'Calculator', 'Folder', 'Report', 'Bar chart', 'Calendar', 'Envelope', 'Postage stamp', 'Briefcase'])
      assert.ok(own.some((p) => p.label === label && p.kind === 'Papers and money'), `an accounting world has a picture of: ${label}`);

    // another world's people are a group named for it, each said as <world>/<portrait>
    const lindens = pictures.filter((p) => p.kind === 'The Linden Family');
    assert.ok(worlds.includes('The Linden Family') && lindens.length >= 10 && lindens.every((p) => p.id.startsWith('linden-family/')), `${lindens.length} of the Linden family`);
    assert.ok(lindens[0].keywords.includes('linden'), 'a search for the world\'s name finds them');

    // Somebody new by a name, wearing a picture of the library: one change, and the picture is a portrait of this world.
    const before = (await worldOf(app)).portraits.length;
    await change(app, { op: 'join', label: 'Bob', picture: 'Accountant' });
    let t = await worldOf(app);
    const bob = t.individuals.find((i) => i.label === 'Bob'), accountant = pictures.find((p) => p.id === 'Accountant');
    assert.equal(bob.image, accountant.image, 'Bob wears the accountant');
    assert.equal(t.portraits.length, before + 1);
    assert.equal(t.portraits.find((p) => String(p.PortraitId) === String(bob.portrait)).DisplayName, 'Accountant');
    // A second one wearing the same picture: no second portrait.
    await change(app, { op: 'join', label: 'Linda', picture: 'Accountant' });
    t = await worldOf(app);
    assert.equal(t.portraits.length, before + 1);
    assert.equal(t.individuals.find((i) => i.label === 'Linda').image, accountant.image);
    // Somebody who is here already changes picture the same way; and to one of another world's, by the same word.
    await change(app, { op: 'portrait', id: bob.id, picture: 'OfficeBuilding' });
    assert.equal((await worldOf(app)).individuals.find((i) => i.label === 'Bob').image, pictures.find((p) => p.id === 'OfficeBuilding').image);
    await change(app, { op: 'portrait', id: bob.id, picture: lindens[0].id });
    assert.equal((await worldOf(app)).individuals.find((i) => i.label === 'Bob').image, lindens[0].image);
    // A world's file says a portrait as the description it was drawn from (worldfile.mjs pictureOf): this one, a face with what it wears and holds.
    const said = portraitSpec((await worldOf(app)).individuals.find((i) => i.label === 'Linda').image);
    assert.equal(said.face.holds, 'calculator');

    // The ones used last, newest first, each once. They are the app's: still there when everything in the world is taken back, and after another world is opened.
    const last = async () => (await app.api('GET', '/api/pictures')).recent;
    assert.deepEqual(await last(), [lindens[0].id, 'OfficeBuilding', 'Accountant']);
    await change(app, { op: 'portrait', id: bob.id, picture: 'Accountant' });
    assert.deepEqual(await last(), ['Accountant', lindens[0].id, 'OfficeBuilding'], 'used again, it is first again');
    for (let i = 0; i < 3; i++) await app.api('POST', '/api/edits/undo');
    assert.deepEqual(await last(), ['Accountant', lindens[0].id, 'OfficeBuilding'], 'Undo takes back what the world says, and the app has used them all the same');
    assert.deepEqual((await app.api('GET', '/api/pictures/recent')).recent, await last());
    // A picture nobody has is refused by name; nothing joins, and it was not used.
    await assert.rejects(change(app, { op: 'join', label: 'Nobody', picture: 'Unicorn' }), /Unicorn/);
    await assert.rejects(change(app, { op: 'join', label: 'Nobody', picture: 'linden-family/Unicorn' }), /Unicorn/);
    assert.ok(!(await worldOf(app)).individuals.some((i) => i.label === 'Nobody'));
    assert.equal((await last()).length, 3);
    // At most 24 of them.
    await change(app, ...own.slice(0, 30).map((p) => ({ op: 'portrait', id: bob.id, picture: p.id })));
    const many = await last();
    assert.equal(many.length, 24);
    assert.equal(many[0], own[29].id);
  } finally { app.stop(); }
});

test('the database keeps what was used across a build\'s reset, and a version of a world does not carry the library', () => {
  const settings = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless.json'), 'utf8')).ProjectSettings;
  assert.ok(settings.find((s) => s.Name === 'keepAcrossDatabaseReset').Value.split(',').includes('picture_uses'));
  const rulebook = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  assert.deepEqual(rulebook.PictureUses.data, [], 'the rulebook file declares the table and holds none of its rows');
});

// A member's house runs in a copy of the site with a database of its own, which goes when the copy does. What is picked there is the app's all the same.
test('a picture used in somebody\'s own engine is used in the app: the next person\'s chooser has it first', { timeout: 600000 }, async () => {
  const port = 44952, script = (name) => path.join(PROJECT, 'testing/app/copy-as-process', name);
  const app = await startApp({ engine: 'typescript', port, env: { WORLD_COPY_START: script('start-copy.mjs'), WORLD_COPY_STOP: script('stop-copy.mjs') } });
  const open = [];
  const visitor = (origin) => {
    let cookie = null;
    return async (method, url, body) => {
      const r = await fetch(origin + url, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
      const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
      const text = await r.text();
      if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${text.slice(0, 300)}`);
      return r.headers.get('content-type')?.includes('json') ? JSON.parse(text) : text;
    };
  };
  const opened = async (email) => {
    const at = visitor(`http://localhost:${port}`);
    await at('POST', '/api/join', { email });
    await at('POST', '/api/auth/simulated/sign-in', { email });
    const house = (await at('GET', '/api/home')).worlds[0].houses[0];
    const { copy, url } = await at('POST', '/api/houses/open', { facts: house.key }), u = new URL(url);
    open.push(() => at('POST', `/api/copies/${copy}/close`));
    const inside = visitor(u.origin);
    await inside('GET', u.pathname + u.search);
    return { at, copy, inside };
  };
  try {
    const wendy = await opened('wendy@example.org');
    await wendy.inside('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Somebody', picture: 'Plumber' }, { op: 'join', label: 'Something', picture: 'Lighthouse' }] });
    assert.deepEqual((await wendy.inside('GET', '/api/pictures')).recent, ['Lighthouse', 'Plumber']);
    await wendy.at('POST', `/api/copies/${wendy.copy}/pull`);
    await wendy.at('POST', `/api/copies/${wendy.copy}/pull`);        // (asked twice, what was picked counts once)
    const donny = await opened('donny@example.org');
    assert.deepEqual((await donny.inside('GET', '/api/pictures')).recent, ['Lighthouse', 'Plumber'], 'another person\'s engine is handed what the app used last');
    await donny.inside('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Somebody', picture: 'Plumber' }] });
    assert.deepEqual((await donny.inside('GET', '/api/pictures')).recent, ['Plumber', 'Lighthouse']);
    await donny.at('POST', `/api/copies/${donny.copy}/pull`);
    const { default: pg } = await import(new URL('../../app/node_modules/pg/lib/index.js', import.meta.url));
    const db = new pg.Client({ connectionString: app.databaseUrl });
    await db.connect();
    try { assert.deepEqual((await db.query('SELECT picture_use_id AS id, uses::int AS uses FROM picture_uses ORDER BY 1')).rows, [{ id: 'Lighthouse', uses: 1 }, { id: 'Plumber', uses: 2 }], 'in the site\'s own database, with how many times'); } finally { await db.end(); }
  } finally { for (const close of open) await close().catch((e) => console.error(e.message)); app.stop(); }
});

test('the parts of a drawn face: each is optional, a name nobody knows is refused with the ones there are', () => {
  const face = (parts) => portraitImage({ face: { age: 'adult', hair: 'short', skin: '#f2c7a5', shirt: '#3b6fb6', background: '#dbe9f6', hairColor: '#1d1d22', ...parts } });
  const plain = face({});
  for (const parts of [{ hair: 'afro' }, { wears: 'hardhat' }, { wears: ['suit', ['tie', '#b6423b']] }, { wears: ['suit', ['tie', '#3b9b6f']] }, { holds: 'calculator' }, { mood: 'angry' }, { beard: 'full' }, { moustache: true }, { freckles: true }, { lashes: true }, { lips: '#c94a5a' }, { earrings: true }])
    assert.notEqual(face(parts), plain, `${JSON.stringify(parts)} is drawn`);
  assert.throws(() => face({ hair: 'beehive' }), /hair is short, .*afro/);
  assert.throws(() => face({ wears: 'armour' }), /wears is hardhat, .*not "armour"/);
  assert.throws(() => face({ holds: 'sword' }), /holds is calculator, /);
  assert.throws(() => face({ mood: 'smug' }), /mood is happy, /);
  assert.throws(() => face({ beard: 'forked' }), /beard is true, or full, /);
});
