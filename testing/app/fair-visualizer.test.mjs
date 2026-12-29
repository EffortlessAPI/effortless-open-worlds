// The Fair (app/public/fair/), a visualizer of a world of type Town: a fairground drawn from GET /api/world, with the terms it draws bound by the
// platform's catalog (worlds/administration.world.json: the Fair's widgets). The Family Fair (worlds/family-fair.world.json) is the built-in world that shows it.
// Run: node --test testing/app/fair-visualizer.test.mjs        (ports 44031-44039)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { fairPlan } from '../../app/public/fair/plan.js';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('fair');

// The Family Fair, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its world by.
function familyFair() {
  const hubPath = path.join(tempDir('fair-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const plan = (page) => page.run('window.fair.plan()');
const where = async (page, id) => { const p = (await plan(page)).people.find((x) => x.id === id); return p && [p.where, p.at]; };
const shot = async (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); await page.shot(path.join(SHOTS, name), { width: 1500, height: 820 }); };

// Where a person's head is drawn now, in the page's own pixels (to press the mouse on).
const headOf = (page, id) => page.run(`(() => { const r = document.querySelector('.person[data-person="${id}"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const zoneOf = (page, selector, fy = 0.5) => page.run(`(() => { const r = document.querySelector('${selector} .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * ${fy}]; })()`);

// A turn as the Fair's drop states it (testing/app/fair-turns.test.mjs has the afternoon in full): whose, which ride, when they joined, whose turn they stood behind.
const turn = (who, ride, at, behind) => {
  const label = `${who}'s turn on ${ride}, ${at}`;
  return [{ op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: 'Turn' }, { op: 'state', subjectNamed: label, property: 'isTurnOf', object: who },
    { op: 'state', subjectNamed: label, property: 'isTurnOn', object: ride }, { op: 'state', subjectNamed: label, property: 'joinedLineAt', value: `2026-12-20T${at}Z` },
    ...(behind ? [{ op: 'state', subjectNamed: label, property: 'isBehind', objectNamed: `${behind[0]}'s turn on ${ride}, ${behind[1]}` }] : [])];
};

test('the Family Fair: each ride drawn as what it is, carrying the riders whose turns the world says are on it, whoever watches at its fence, the family on the green', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44031, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44031/fair/');
  try {
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the three rides and the five people');
    // At 15:00:00 by the world's clock (stopped): Leo and Ivy joined the Comet's line at 14:59:40 and are on it; Max joined behind Ivy and is being measured;
    // Theo joined the merry-go-round's line and was turned away (181 cm, at most 140: the test's own board, the merry-go-round for children from 14:00;
    // the Family Fair's states no maximum).
    const kids = 'The merry-go-round for children, from 14:00';
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:00Z', running: false }, ...turn('Leo', 'Comet', '14:59:40'), ...turn('Ivy', 'Comet', '14:59:40', ['Leo', '14:59:40']),
      ...turn('Max', 'Comet', '14:59:58', ['Ivy', '14:59:40']), ...turn('Theo', 'MerryGoRound', '14:59:40'),
      { op: 'join', label: kids }, { op: 'state', subjectNamed: kids, property: 'isA', object: 'HeightBoard' }, { op: 'state', subject: 'MerryGoRound', property: 'hasBoard', objectNamed: kids },
      { op: 'state', subjectNamed: kids, property: 'inForceFrom', value: '2026-12-20T14:00:00Z' }, { op: 'state', subjectNamed: kids, property: 'maxHeight', value: 140 },
      { op: 'state', subjectNamed: kids, property: 'minHeight', value: 90 }, { op: 'state', subject: 'MerryGoRoundBoard', property: 'inForceUntil', value: '2026-12-20T14:00:00Z' }] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().rides.find((r) => r.id === "Comet").busy', 'the Comet busy while two are on it');
    const p = await plan(page);
    // Subclass: the world states a Ferris wheel, a roller coaster and a carousel; that each is a Ride (and so drawn among the rides) is the Subclass rule's.
    assert.deepEqual(p.rides.map((r) => [r.id, r.kind]), [['BigWheel', 'wheel'], ['Comet', 'coaster'], ['MerryGoRound', 'carousel']]);
    assert.deepEqual(p.vendors.map((v) => [v.id, v.kind]), [['DotsDogs', 'hotdog'], ['CloudNine', 'candy']]);
    const world = await app.api('GET', '/api/world');
    assert.ok(world.isA.some((m) => m.individual === 'Comet' && m.class === 'Ride' && !m.stated), 'the Comet is a ride, concluded');
    assert.ok(world.isA.some((m) => m.individual === 'Leo' && m.class === 'Person' && !m.stated), 'Leo is a person, concluded (Domain and range)');
    // A ride carries whoever has a turn on it that the world says is on the ride, in the order they boarded; and is ridden by them, by the chain and its inverse.
    assert.deepEqual(p.rides.map((r) => [r.id, r.riders]), [['BigWheel', []], ['Comet', ['Leo', 'Ivy']], ['MerryGoRound', []]]);
    assert.ok(world.links.some((l) => l.subject === 'Comet' && l.property === 'isRiddenBy' && l.object === 'Leo' && !l.stated));
    await page.until('window.fair.at("Leo")?.settled && window.fair.at("Ivy")?.settled', 'the riders in their seats');
    // Symmetric, then the chain: Leo is with Nora (stated from Leo's end), so Nora is with Leo, so Nora is watching the ride Leo is riding.
    assert.deepEqual(await where(page, 'Nora'), ['watching', 'Comet']);
    assert.ok(world.links.some((l) => l.subject === 'Nora' && l.property === 'isWatching' && l.object === 'Comet' && !l.stated), 'is watching, concluded');
    // Max is at the Comet's height board, being measured; Theo was turned away at the merry-go-round and waits beside it under its sign.
    assert.deepEqual([await where(page, 'Max'), await where(page, 'Theo')], [['check', 'Comet'], ['too-tall', 'MerryGoRound']]);
    assert.deepEqual(p.groups, []);
    // Defined classes: a ride two are riding is busy (its sign is on), and whoever rides a roller coaster is a thrill seeker (they wear the badge).
    assert.deepEqual(p.rides.filter((r) => r.busy).map((r) => r.id), ['Comet']);
    assert.equal(await page.run('document.querySelectorAll(".busy-sign").length'), 1);
    assert.deepEqual(p.people.filter((q) => q.thrill).map((q) => q.id).sort(), ['Ivy', 'Leo'], 'riding a roller coaster: Max, being measured, is not riding it');
    assert.deepEqual(p.people.map((q) => [q.id, q.holds]).filter(([, h]) => h.length), [['Nora', ['hotdog']], ['Theo', ['hotdog']], ['Max', ['candy']]], 'what each holds is what the stand they bought from sells');
    assert.equal(await page.run('document.querySelectorAll(".height-board").length'), 3, 'a height board at each ride the world gives a minimum height');
    assert.deepEqual(p.carried.map((c) => c.id), ['Gran'], 'every individual is drawn (a turn as where its rider stands, the fairground as the fair) but Gran, of whom the world knows her name and face and nothing else: carried, in the list of what is not drawn');
    assert.ok(p.carriedKinds.some((k) => k.property === 'isSiblingOf'), 'the family\'s own links are carried');
    // A turn's stage and the seconds left in it are the world's (the Turns widget binds them): read, so never listed as carried.
    const leo = p.turns.find((t) => t.of === 'Leo');
    assert.deepEqual([leo.stage, leo.left, leo.length], ['riding', 13, 30], "Leo's turn: on the ride (checked 14:59:40 to :43), 13 of its 30 seconds left, worked out by the world");
    assert.ok(!p.carriedKinds.some((k) => ['stage', 'secondsLeftInStage', 'isTurnOf', 'hasTurn'].includes(k.property)), `a turn's facts are no carried facts: ${JSON.stringify(p.carriedKinds)}`);
    // Pointing at the Comet with the mouse draws its links: who is riding it and who is watching it, both concluded.
    const comet = await page.run(`(() => { const r = document.querySelector('.ride[data-ride="Comet"] .drop-zone').getBoundingClientRect(); return [r.x + r.width * 0.12, r.y + r.height * 0.1]; })()`);   // (high over the track, where no car passes)
    await page.hover(comet[0], comet[1]);
    await page.until('window.fair.related().length > 0', 'the Comet\'s links');
    const related = await page.run('window.fair.related()');
    assert.ok(related.some((l) => l.s === 'Leo' && l.o === 'Comet' && l.state === 'concluded'), `Leo is riding the Comet, concluded: ${JSON.stringify(related)}`);
    assert.ok(related.some((l) => l.s === 'Nora' && l.o === 'Comet' && l.state === 'concluded'), 'Nora is watching it, concluded');
    await page.hover(2, 2);
    await page.until('window.fair.related().length === 0', 'the links gone');
    await new Promise((r) => setTimeout(r, 2500));
    await shot(page, 'fair.png');

    // The rules, switched off and on from elsewhere, are drawn again within seconds. Symmetric off: nothing says Nora is with Leo, so she watches nothing.
    const rule = (id, on) => app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: id, on }] });
    await rule('symmetric', false);
    await page.until('window.fair.plan().people.find((q) => q.id === "Nora").where === "green"', 'Nora off to the green');
    await rule('symmetric', true);
    await page.until('window.fair.plan().people.find((q) => q.id === "Nora").where === "watching"', 'Nora back at the fence');
    // Property chain off: the turns are still on the ride (Leo and Ivy stay in their seats), but nobody is riding anything, so nobody watches and the Comet is not busy.
    await rule('chain', false);
    await page.until('!window.fair.plan().rides.find((r) => r.id === "Comet").busy && window.fair.plan().people.find((q) => q.id === "Nora").where === "green"', 'nobody riding, by the facts');
    assert.deepEqual((await plan(page)).rides.find((r) => r.id === 'Comet').riders, ['Leo', 'Ivy'], 'the turns are still on the ride');
    await rule('chain', true);
    // Subclass off: a Ferris wheel, a roller coaster or a stand is no longer known to be a ride or a stand; the Comet and the merry-go-round still are,
    // because somebody has a turn on each, and what a turn is on is a ride (Domain and range). The Big Wheel and the stands are not drawn.
    await rule('subclass', false);
    await page.until('JSON.stringify(window.fair.plan().rides.map((r) => r.id)) === \'["Comet","MerryGoRound"]\'', 'two rides, by Domain and range');
    assert.equal(await page.run('document.querySelectorAll(".vendor").length'), 0);
    await rule('subclass', true);
    await page.until('document.querySelectorAll(".ride").length === 3 && window.fair.plan().rides.find((r) => r.id === "Comet").riders.length === 2', 'the rides back');

    // Theo, turned away, dragged onto the green, gives the turn up; Max, being measured at the Comet, dragged onto the wheel, takes a turn there instead.
    let [from, to] = [await headOf(page, 'Theo'), await zoneOf(page, '.green', 0.85)];
    await page.drag(from[0], from[1], to[0], to[1], { steps: 10 });
    await page.until('window.fair.plan().people.find((q) => q.id === "Theo").where === "green"', 'Theo on the green');
    await page.until('(() => { const a = window.fair.at("Max"); return a && Math.hypot(a.x - a.tx, a.y - a.ty) < 1; })()', 'Max at the board');
    [from, to] = [await headOf(page, 'Max'), await zoneOf(page, '.ride[data-ride="BigWheel"]', 0.4)];
    await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
    await page.until('window.fair.plan().people.find((q) => q.id === "Max").turn?.on === "BigWheel"', 'Max has a turn on the wheel');
    let now = await app.api('GET', '/api/world');
    assert.ok(!now.links.some((l) => l.property === 'isTurnOf' && l.object === 'Max' && now.links.some((m) => m.subject === l.subject && m.property === 'isTurnOn' && m.object === 'Comet')), 'his turn on the Comet is given up');
    // The wheel's check takes 5 seconds: at 15:00:06 Max is on it, and Theo, who is with him, watches the wheel (the chain over the chain).
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:06Z', running: false }] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().rides.find((r) => r.id === "BigWheel").riders.includes("Max")', 'Max on the wheel');
    await page.until('window.fair.plan().people.find((q) => q.id === "Theo").where === "watching"', 'Theo at the wheel\'s fence');
    now = await app.api('GET', '/api/world');
    assert.ok(now.links.some((l) => l.subject === 'Theo' && l.property === 'isWatching' && l.object === 'BigWheel' && !l.stated), 'Theo is watching the wheel, concluded');
    // Nora dragged onto the candy cart has bought from it: she holds a cotton candy beside her hot dog.
    await rule('symmetric', false);
    await page.until('window.fair.plan().people.find((q) => q.id === "Nora").where === "green"', 'Nora on the green');
    await page.until('(() => { const a = window.fair.at("Nora"); return a && Math.hypot(a.x - a.tx, a.y - a.ty) < 2; })()', 'Nora on the green');
    const holds = async () => (await plan(page)).people.find((q) => q.id === 'Nora').holds;
    for (let tries = 0; tries < 4 && !(await holds()).includes('candy'); tries++) {        // (she strolls: pressed where she is drawn this moment)
      [from, to] = [await headOf(page, 'Nora'), await zoneOf(page, '.vendor[data-vendor="CloudNine"]')];
      await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
      await new Promise((r) => setTimeout(r, 1500));
    }
    assert.deepEqual((await holds()).sort(), ['candy', 'hotdog'], 'Nora with a cotton candy beside her hot dog');
    await page.hover(2, 2);
    await new Promise((r) => setTimeout(r, 3000));
    await shot(page, 'fair-after.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world with no rides or stands opens, says so in words, and lists everything it carries', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44032 });
  const page = await openPage('http://127.0.0.1:44032/fair/');
  try {
    const world = await app.api('GET', '/api/world');
    await page.until('window.fair?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${world.world.Label} has no fair`));
    assert.equal(await page.run('document.querySelectorAll(".ride, .vendor").length'), 0, 'nothing drawn as what it is not');
    const p = await plan(page);
    const people = world.isA.filter((m) => m.class === 'Person').map((m) => m.individual);
    assert.deepEqual(p.people.map((q) => q.id).sort(), [...new Set(people)].sort(), 'its people walk the green');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length - p.people.length, 'everything else is listed as carried');
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .carried-kind").length') > 0, 'and its kinds of fact');
    await new Promise((r) => setTimeout(r, 1500));
    await page.shot(path.join(SHOTS, 'fair-none.png'), { width: 1500, height: 900 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Fair is one + away on a world of type Town, and a tab once installed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44033 });
  // (the tests' world names no views, and its type suggests the Street and the forms: the Fair is one + away, and installed here; owner, 2026-12-20)
  assert.ok((await app.api('GET', '/api/views')).available.some((v) => v.id === 'Fair'), 'the + offers the Fair');
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Fair', on: true, at: 1 }] });
  const page = await openPage('http://127.0.0.1:44033/?stop=street&visualizer=Fair');
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    const fair = visualizers.find((v) => v.id === 'Fair');
    assert.deepEqual([fair?.page, fair?.hosting, fair?.canShow], ['/fair/', 'in-page', true]);
    assert.ok(['Midway', 'Concession', 'RideQueue', 'Onlookers', 'Fairgoer', 'Unknowns', 'LinksOnHover'].every((w) => fair.implements.includes(w)));
    assert.equal(fair.widgets.Midway.roles.coaster, 'RollerCoaster', 'the terms are the catalog\'s');
    await page.until(`document.querySelector('#steps .step[data-view=Fair]')`, 'the Fair tab');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Fair');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/fair\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.fair?.plan(); })()`, 'the fair in the left frame');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the plan reads only the terms the catalog binds: other terms, other drawing', () => {
  const view = {
    individuals: [{ id: 'Spin', label: 'Spin' }, { id: 'Pop', label: 'Pop' }, { id: 'Ann', label: 'Ann' }, { id: 'Bo', label: 'Bo' }, { id: 'Cat', label: 'Cat' }, { id: 'G1', label: "Ann's go" }],
    isA: [{ individual: 'Spin', class: 'Attraction' }, { individual: 'Spin', class: 'Whirl' }, { individual: 'Pop', class: 'Kiosk' }, { individual: 'Ann', class: 'Guest' }, { individual: 'Bo', class: 'Guest' },
      { individual: 'G1', class: 'Go' }, { individual: 'G1', class: 'Aboard' }],
    links: [{ subject: 'G1', property: 'goOf', object: 'Ann' }, { subject: 'G1', property: 'goOn', object: 'Spin' }, { subject: 'Bo', property: 'accompanies', object: 'Ann' }, { subject: 'Bo', property: 'buysAt', object: 'Pop' },
      { subject: 'Cat', property: 'likes', object: 'Spin', words: 'likes' }],
    values: [{ individual: 'Spin', property: 'tallEnough', value: 110 }, { individual: 'G1', property: 'remaining', value: 12 }, { individual: 'G1', property: 'phaseLength', value: 30 }],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Midway: roles({ ride: 'Attraction', wheel: 'Whirl', coaster: 'Loop', carousel: 'Roundabout', riders: 'carries', minHeight: 'tallEnough', busy: 'Packed',
    maxHeight: 'shortEnough', rideSeconds: 'lasts', qualifySeconds: 'measured', exitSeconds: 'outIn', park: 'Grounds',
    board: 'Sign', hasBoard: 'posts', boardMin: 'atLeast', boardMax: 'atMost', boardFrom: 'upFrom', boardUntil: 'downAt' }),
    Turns: roles({ turn: 'Go', of: 'goOf', on: 'goOn', behind: 'after', joined: 'since', ahead: 'nAhead', stage: 'phase', left: 'remaining', length: 'phaseLength',
      front: 'atFront', checked: 'measuredAt', ends: 'until', out: 'outAt', queuing: 'Waiting', qualifying: 'Measuring', riding: 'Aboard', exiting: 'Leaving', done: 'Over',
      turnedAway: 'Refused', tooShort: 'Tiny', tooTall: 'Giant', noTime: 'Untimed',
      checkedMin: 'leastThen', checkedMax: 'mostThen' }),
    Concession: roles({ vendor: 'Kiosk', hotdog: 'Grill', candy: 'Sugar', boughtFrom: 'buysAt' }), RideQueue: roles({ queuesFor: 'linesUpFor' }), Onlookers: roles({ watches: 'looksAt' }),
    Fairgoer: roles({ person: 'Guest', isWith: 'accompanies', height: 'tall', rides: 'sitsOn', thrill: 'Daredevil', hasRidden: 'rode' }) };
  const plan = fairPlan(view, bindings);
  assert.deepEqual(plan.rides.map((r) => [r.id, r.kind, r.riders, r.minHeight]), [['Spin', 'wheel', ['Ann'], 110]], "Ann's go is of the class the Turns widget's riding role binds");
  assert.deepEqual(plan.turns.map((t) => [t.id, t.of, t.on, t.stage, t.left, t.length]), [['G1', 'Ann', 'Spin', 'riding', 12, 30]]);
  assert.deepEqual(plan.vendors.map((v) => [v.id, v.kind, v.customers]), [['Pop', 'vendor', ['Bo']]]);
  assert.deepEqual(plan.people.map((q) => [q.id, q.where, q.holds]), [['Ann', 'riding', []], ['Bo', 'green', ['vendor']]]);
  assert.deepEqual(plan.carried.map((c) => c.id), ['Cat']);
  assert.deepEqual(plan.carriedKinds, [{ property: 'likes', words: 'likes', count: 1 }]);
  assert.throws(() => fairPlan(view, { ...bindings, Onlookers: roles({}) }), /role watches of the widget Onlookers/);
});
