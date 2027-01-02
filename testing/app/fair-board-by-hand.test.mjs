// A Fair filled by hand, from an empty world (owner, 2027-01-01, with a picture of one: "this shows a NUMBER of problems. Why is the height board not showing
// 110?"). He took the Fair's terms in with the + of the list under it, put up a ferris wheel with a height board of 110 cm, and its sign read "max null cm". A press
// on + then put up a board of 10 cm and ended the one of 110. Later, with the world's clock set back, the sign read "0 cm".
//
// What holds now: a board's kinds of fact bring the limit that is worked out from them (lib/terms.mjs besideOf); the limit counts the boards that have begun and not
// ended, and is no number when there is none; the sign says that; and − and + step from the limit in force, or from the newest board's own minimum, end only the
// board in force, never go below 0, and put up no board that ends before it begins, whichever way the world's clock was moved.
// Run: node --test testing/app/fair-board-by-hand.test.mjs        (ports 45010-45014; SHOTS_DIR=<folder> keeps pictures of the sign)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import * as upgrades from '../../app/lib/upgrades.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, hubOf, onEveryEngine, valueOf, worldSays, isIn } from './world.mjs';

const DAY = '2026-12-20', at = (hms, day = DAY) => `${day}T${hms}Z`;
const RIDE = 'Ferry 1', BOARD = 'Ferry 1 Height Board';
const ms = (v) => (v == null ? null : Date.parse(String(v).replace(' ', 'T')));
const num = (v) => (v == null ? null : Number(v));
const idOf = (w, label) => w.individuals.find((i) => i.label === label)?.id;
// The ride's boards as the world holds them, in the order they begin: [label, minimum, from, until], the times as the time of day.
const boardsOf = (w) => w.links.filter((l) => l.property === 'hasBoard').map((l) => l.object)
  .map((id) => ({ label: w.individuals.find((i) => i.id === id).label, min: num(valueOf(w, id, 'minHeight')), from: ms(valueOf(w, id, 'inForceFrom')), until: ms(valueOf(w, id, 'inForceUntil')) }))
  .sort((a, b) => (a.from ?? 0) - (b.from ?? 0) || (a.until ?? Infinity) - (b.until ?? Infinity));
const spans = (w) => boardsOf(w).map((b) => [b.min, b.from && new Date(b.from).toISOString().slice(11, 19), b.until && new Date(b.until).toISOString().slice(11, 19)]);
const noneEndsBeforeItBegins = (w) => { for (const b of boardsOf(w)) assert.ok(b.from == null || b.until == null || b.until >= b.from || b.label === BOARD, `${b.label} ends before it begins`); };

// The empty world as it was once the Fair's board was taken in and its limit was not (until today each + brought its own term alone).
const withoutTheLimit = () => {
  const read = (id) => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8')), fair = read('family-fair'), scratch = read('from-scratch');
  const kinds = ['hasBoard', 'isBoardOf', 'minHeight', 'inForceFrom', 'inForceUntil'];
  return JSON.stringify({ ...scratch, classes: fair.classes.filter((c) => ['Ride', 'FerrisWheel', 'HeightBoard'].includes(c.id)).map(({ disjointWith: _, ...c }) => c), properties: fair.properties.filter((p) => kinds.includes(p.id)),
    axioms: fair.axioms.filter((a) => [a.property, a.first].every((k) => kinds.includes(k)) && !a.second), uses: Object.fromEntries(kinds.map((k) => [k, true])) });
};
// An empty world with the Fair, and its page.
async function emptyFair(port, clock = at('12:00:00'), world = 'from-scratch') {
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf(world) } });
  await change(app, { op: 'view', id: 'Fair', on: true });
  if (clock) await change(app, { op: 'clock', at: clock, running: false });
  const page = await openPage(`http://127.0.0.1:${port}/fair/?backend=typescript`, { timeoutMs: 60000 });
  await page.size(1400, 1000);
  await page.until('window.fair?.plan()', 'the Fair');
  return { app, page, stop: async () => { await page.close(); app.stop(); } };
}
const wheel = (app) => change(app, { op: 'join', label: RIDE }, { op: 'state', subjectNamed: RIDE, property: 'isA', object: 'FerrisWheel' });
const board = (app, { label = BOARD, min = 110, from = at('11:00:00'), until = null } = {}) => change(app, { op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: 'HeightBoard' },
  { op: 'state', subjectNamed: RIDE, property: 'hasBoard', objectNamed: label },
  ...(min == null ? [] : [{ op: 'state', subjectNamed: label, property: 'minHeight', value: min }]), ...(from == null ? [] : [{ op: 'state', subjectNamed: label, property: 'inForceFrom', value: from }]),
  ...(until == null ? [] : [{ op: 'state', subjectNamed: label, property: 'inForceUntil', value: until }]));
const BOARD_TERMS = ['FerrisWheel', 'HeightBoard', 'hasBoard', 'minHeight', 'inForceFrom', 'inForceUntil'];
const looked = (page) => page.run('(window.postMessage({ type: "erb-look", force: true }, location.origin), 1)');
// What the sign says, without what is said on hover; and nowhere in the picture is there a "null" or an "undefined".
const SIGN = `[...(document.querySelector('.height-board')?.children ?? [])].filter((e) => e.tagName === 'text').map((e) => e.textContent).join(' ')`;
async function signSays(page, want, why) {
  await looked(page);
  await page.until(`${want}.test(${SIGN})`, `${why}: the sign says ${want} (it says "${await page.run(SIGN)}")`);
  const drawn = await page.run('document.querySelector("main").textContent');
  assert.ok(!/null|undefined|NaN/.test(drawn), `${why}: ${/.{0,60}(null|undefined|NaN).{0,20}/.exec(drawn)?.[0]}`);
}
const press = (page, key) => page.run(`(document.querySelector('.height-board [data-board-step="${key}"]').dispatchEvent(new MouseEvent('click', { bubbles: true })), 1)`);
const message = (page) => page.run('document.getElementById("message").textContent');
const quiet = (ms_) => new Promise((r) => setTimeout(r, ms_));
const shot = (page, name) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), { width: 1400, height: 1000 }) : null);

test('the board of 110 somebody put up by hand, its terms taken in with the + of each, is on the sign on every engine; + makes it 120', { timeout: 15 * 60 * 1000 }, async () => {
  const { app, page, stop } = await emptyFair(45010);
  try {
    // The + of each kind under the Fair, as he pressed them: a ferris wheel and a board by their dialog, then the facts by the popup.
    const plus = async (term) => { await page.until(`document.querySelector('#view-terms [data-plus="${term}"]:not([disabled])')`, `the + of ${term}`); await page.run(`(document.querySelector('#view-terms [data-plus="${term}"]').click(), 1)`); };
    const add = async (term, name) => {
      await plus(term);
      await page.until(`document.querySelector('#add-thing')?.open`, 'the dialog');
      await page.type(name);
      await page.run(`(document.querySelector('#add-thing [data-at-save]').click(), 1)`);
      await worldSays(app, (w) => idOf(w, name), `${name} is in the world`);
      await page.until(`!document.querySelector('#add-thing')`, 'the dialog goes');
    };
    const say = async (term, who, what) => {
      await plus(term);
      await page.until(`document.querySelector('.fact-pop')`, `the popup of ${term}`);
      await page.run(`(() => { const p = document.querySelector('.fact-pop'), w = p.querySelector('[data-fp="who"]'), i = p.querySelector('[data-fp="whom"]'); w.value = ${JSON.stringify(idOf(await worldOf(app), who))}; i.value = ${JSON.stringify(what)}; p.requestSubmit(); return 1; })()`);
      await page.until(`!document.querySelector('.fact-pop')`, `${term} is stated`);
    };
    await add('FerrisWheel', RIDE);
    await add('HeightBoard', BOARD);
    await say('hasBoard', RIDE, BOARD);
    await signSays(page, /No limit now/, 'a board that says nothing');
    await say('minHeight', BOARD, '110');
    await signSays(page, /No limit now/, 'a board nobody has said the beginning of');
    await say('inForceFrom', BOARD, at('11:00:00'));
    await signSays(page, /\b110 cm/, 'a board of 110 in force');
    await shot(page, 'sign-110');
    await onEveryEngine(45010, (w, engine) => assert.equal(num(valueOf(w, idOf(w, RIDE), 'minHeightNow')), 110, `${engine}: the ride's minimum now`));

    await press(page, 'raise');
    await worldSays(app, (w) => boardsOf(w).length === 2, 'a second board');
    assert.deepEqual(spans(await worldOf(app)), [[110, '11:00:00', '12:00:00'], [120, '12:00:00', null]], 'the board in force ends as the new one begins, at the world\'s now');
    await signSays(page, /\b120 cm/, 'the new board');
    await onEveryEngine(45010, (w, engine) => assert.equal(num(valueOf(w, idOf(w, RIDE), 'minHeightNow')), 120, `${engine}: the ride's minimum after the press`));

    // Two presses, the second before the world has answered the first: two boards, one after the other.
    await change(app, { op: 'clock', at: at('12:10:00'), running: false });
    await looked(page); await quiet(1500);
    await press(page, 'raise'); await press(page, 'raise');
    await signSays(page, /\b140 cm/, 'two quick presses');
    const w = await worldOf(app);
    assert.deepEqual(boardsOf(w).map((b) => b.min), [110, 120, 130, 140], 'one board a press');
    assert.equal(boardsOf(w).filter((b) => b.until == null).length, 1, 'one of them in force');
    noneEndsBeforeItBegins(w);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await stop(); }
});

test('no board, one not yet in force, one ended, one of less than 0: the sign says there is no limit, on every engine, and a press steps from the newest board', { timeout: 15 * 60 * 1000 }, async () => {
  const { app, page, stop } = await emptyFair(45011);
  const noLimit = (why) => onEveryEngine(45011, (w, engine) => assert.equal(valueOf(w, idOf(w, RIDE), 'minHeightNow'), null, `${engine}, ${why}: no minimum, and no number for it`));
  const why = () => page.run(`document.querySelector('.height-board > title').textContent`);
  try {
    await change(app, { op: 'bring', terms: BOARD_TERMS });
    await wheel(app);
    await looked(page);
    await page.until('window.fair.plan().rides.length === 1', 'the wheel');
    assert.equal(await page.run(`document.querySelector('.height-board')`), null, 'a ride with no board has no sign');

    // His first board said January 1, and the world's clock said December 20.
    await board(app, { from: '2027-01-01T01:03:09Z' });
    await signSays(page, /No limit now/, 'not yet in force');
    assert.match(await why(), /at least 110 cm from Jan 1, 2027, 1:03:09 AM, no end yet/, 'and why, on hover');
    await shot(page, 'sign-no-limit-now');
    await noLimit('not yet in force');
    await press(page, 'raise');
    await worldSays(app, (w) => boardsOf(w).length === 2, 'the board put up');
    let w = await worldOf(app);
    assert.deepEqual(boardsOf(w).map((b) => [b.min, b.from, b.until]), [[120, ms(at('12:00:00')), ms('2027-01-01T01:03:09Z')], [110, ms('2027-01-01T01:03:09Z'), null]], '10 more than his 110, until his begins; his says what it said');
    await signSays(page, /\b120 cm/, 'in force now');
    await change(app, { op: 'clock', at: '2027-01-02T00:00:00Z', running: false });
    await signSays(page, /\b110 cm/, 'and on January 2, his');

    // Ended, before it began (what the page's press made of it until today) and after.
    await change(app, { op: 'clock', at: at('12:30:00'), running: false }, { op: 'state', subjectNamed: BOARD, property: 'inForceUntil', value: at('12:03:46') }, { op: 'state', subject: boardsOf(w)[0] && idOf(w, boardsOf(w)[0].label), property: 'inForceUntil', value: at('12:10:00') });
    await signSays(page, /No limit now/, 'both ended');
    await noLimit('both ended');
    await change(app, { op: 'state', subjectNamed: BOARD, property: 'inForceFrom', value: at('11:00:00') }, { op: 'state', subjectNamed: BOARD, property: 'inForceUntil', value: at('12:45:00') }, { op: 'state', subjectNamed: BOARD, property: 'minHeight', value: -110 });
    await signSays(page, /No limit now/, 'a minimum below 0');
    await noLimit('a minimum below 0');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await stop(); }
});

test('− goes no lower than 0, and with no minimum to start from a press says so and states nothing', { timeout: 10 * 60 * 1000 }, async () => {
  const { app, page, stop } = await emptyFair(45012);
  try {
    await change(app, { op: 'bring', terms: BOARD_TERMS });
    await wheel(app);
    await board(app, { min: null });
    await signSays(page, /No limit now/, 'a board that says no minimum');
    for (const key of ['lower', 'raise']) {
      await press(page, key);
      await page.until(`/no height board says a minimum/.test(document.getElementById('message').textContent)`, 'it says so');
      assert.equal(boardsOf(await worldOf(app)).length, 1, 'and puts up no board');
    }
    await change(app, { op: 'state', subjectNamed: BOARD, property: 'minHeight', value: 5 });
    await signSays(page, /\b5 cm/, 'a board of 5');
    await press(page, 'lower');
    await signSays(page, /\b0 cm/, 'lowered to 0, which is a minimum somebody stated');
    assert.deepEqual(boardsOf(await worldOf(app)).map((b) => b.min), [5, 0]);
    await press(page, 'lower');
    await page.until(`/goes no lower/.test(document.getElementById('message').textContent)`, 'it says so');
    assert.equal(boardsOf(await worldOf(app)).length, 2, 'and puts up no board');
    // the ride's time: nobody said it. − says what that means and states nothing; + makes it 10 seconds, its kind of fact taken in first
    const secs = (key) => page.run(`(document.querySelector('.ride-timer [data-seconds="${key}"]').dispatchEvent(new MouseEvent('click', { bubbles: true })), 1)`);
    assert.match(await page.run(`document.querySelector('.ride-timer > title').textContent`), /nobody has said how long a ride lasts/);
    await secs('less');
    assert.match(await message(page), /nobody has said how long a ride lasts/);
    await secs('more');
    await worldSays(app, (w) => num(valueOf(w, idOf(w, RIDE), 'rideSeconds')) === 10, 'the ride lasts 10 seconds');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await stop(); }
});

test('the world\'s clock set back, or running backwards: a press ends the board in force at the world\'s now and no other, and no board ends before it begins', { timeout: 10 * 60 * 1000 }, async () => {
  const { app, page, stop } = await emptyFair(45013, at('12:05:00'));
  try {
    await change(app, { op: 'bring', terms: BOARD_TERMS });
    await wheel(app);
    await board(app);
    await signSays(page, /\b110 cm/, 'at 12:05');
    await press(page, 'raise');
    await signSays(page, /\b120 cm/, 'raised at 12:05');
    await change(app, { op: 'clock', at: at('12:00:10'), running: false });
    await signSays(page, /\b110 cm/, 'set back to 12:00:10: the board that was in force then');
    await press(page, 'lower');
    await signSays(page, /\b100 cm/, 'lowered at 12:00:10');
    let w = await worldOf(app);
    assert.deepEqual(spans(w), [[110, '11:00:00', '12:00:10'], [100, '12:00:10', '12:05:00'], [120, '12:05:00', null]], 'each begins as the one before it ends');
    await change(app, { op: 'clock', at: at('12:06:00'), running: false });
    await signSays(page, /\b120 cm/, 'and at 12:06 the one put up at 12:05');

    await change(app, { op: 'clock', at: at('12:08:00'), running: true, speed: -10 });
    await looked(page); await quiet(1500);
    await press(page, 'raise');
    w = await worldSays(app, (x) => boardsOf(x).length === 4, 'a board put up while time runs back');
    noneEndsBeforeItBegins(w);
    const made = boardsOf(w).at(-1), before = boardsOf(w).at(-2);
    assert.deepEqual([made.min, made.from, made.until], [130, before.until, null], 'one moment: the end of one and the beginning of the next');
    assert.equal(new Date(made.from).toISOString().slice(0, 10), DAY, 'on the world\'s day');
    await change(app, { op: 'clock', at: at('12:20:00'), running: false });
    await signSays(page, /\b130 cm/, 'once the clock has passed it again');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await stop(); }
});

test('a world that has the boards and not the limit, or keeps "in force until" out: the sign says so, and a press takes in what is lacking first', { timeout: 10 * 60 * 1000 }, async () => {
  const { app, page, stop } = await emptyFair(45014, at('12:00:00'), withoutTheLimit());
  try {
    assert.ok(!(await worldOf(app)).properties.some((p) => p.PropertyId === 'minHeightNow'), 'the world has no limit worked out');
    await change(app, { op: 'property', property: 'inForceUntil', on: false });
    await wheel(app);
    await board(app);
    await signSays(page, /Limit not read yet/, 'no limit worked out');
    await press(page, 'raise');
    await signSays(page, /\b120 cm/, 'taken in, and raised from 110');
    const w = await worldOf(app);
    for (const id of ['minHeightNow', 'inForceUntil']) assert.ok(isIn(w, id), `${id} is in the world`);
    assert.deepEqual(spans(w), [[110, '11:00:00', '12:00:00'], [120, '12:00:00', null]], 'the board of 110 ended, and the world shows it');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await stop(); }
});

test('a fair saved before today reads its limits as today\'s does', () => {
  for (const id of ['family-fair', 'starter-fair']) {
    const now = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8')), before = structuredClone(now);
    for (const p of before.properties) if (upgrades.BOARD_FORMULAS[p.id]) { assert.equal(p.formula, upgrades.BOARD_FORMULAS[p.id][1], `${id}: ${p.id}`); [p.formula] = upgrades.BOARD_FORMULAS[p.id]; }
    assert.deepEqual(upgrades.upgradedFile(before).properties, now.properties, id);
  }
});
