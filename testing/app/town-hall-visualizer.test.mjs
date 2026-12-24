// The Town Hall (app/public/town-hall/), a visualizer of a world of type Town: a world's government drawn from GET /api/world, with the terms it draws
// bound by the platform's catalog (worlds/administration.world.json: the Town Hall's widgets). Town Hall (worlds/town-hall.world.json) is the built-in world that
// shows it: the mayor sits in the council chamber because a Mayor is a kind of Council member (Subclass), each candidate's count is a value the world works
// out from who they are voted for by (the Inverse rule's, from each voter's "votes for"), who is elected is a class the world defines on it, each resident is
// represented by the councillor of their ward (a Property chain over the Inverse rule's "has councillor"), a regulation is posted on the business in its
// ward (another chain), it PASSES when its champion is elected (a defined class over the Elected one: the vote decides which regulation stands), and it is in
// force once it has passed and the world's own clock passes the time it takes effect (a value worked out with NOW()). The polls close at a time the world states.
// Run: node --test testing/app/town-hall-visualizer.test.mjs        (ports 44116-44119)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { townHallPlan } from '../../app/public/town-hall/plan.js';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('D');
const shot = (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), { width: 1500, height: 1000 }); };

// Town Hall, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its world by.
function townHall() {
  const hubPath = path.join(tempDir('town-hall-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// The built-in world begins with Tomas's ballot uncast (a tied race, one vote each: Ivo for Odile, Pia for June); these tests are about a count with a lead, so he votes for Odile first (a vote is cast once and never changed).
const decided = (app) => app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Tomas', property: 'votesFor', object: 'Odile' }] });
const plan = (page) => page.run('window.townHall.plan()');
const board = (page) => page.run('Object.fromEntries(window.townHall.plan().candidates.map((c) => [c.id, [c.count, c.elected]]))');
// The race as the world concludes it: [count, leading, tied, elected] for each candidate.
const race = (page) => page.run('Object.fromEntries(window.townHall.plan().candidates.map((c) => [c.id, [c.count, c.leading, c.tied, c.elected]]))');
const clockAt = (app, at) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at }] });
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);

test('Town Hall: the mayor and a councillor in the chamber, the board with the world\'s counts, each resident represented, the rule posted on the café', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44116, env: { RULEBOOK_PATH: townHall() } });
  await decided(app);
  const page = await openPage('http://127.0.0.1:44116/town-hall/');
  try {
    await page.until('window.townHall?.plan() && document.querySelectorAll(".board-row").length === 2', 'the board');
    const p = await plan(page);
    // Subclass: Odile is stated a Mayor only; she is a Council member (and a Person) by the Subclass rule, so she sits in the chamber, in the high chair.
    assert.deepEqual(p.councillors.map((c) => [c.id, c.mayor, c.wards]), [['Odile', true, ['NorthWard']], ['June', false, ['SouthWard']]]);
    assert.equal((await page.run('window.townHall.at("Odile")')).where, 'chamber');
    assert.equal((await page.run('window.townHall.at("Odile")')).tx, 750, 'the middle seat');
    // Domain and range: Odile is a candidate because people vote for her (the range of votes for); June is stated one. The counts are the world's.
    // The race (the world's own conclusions): Odile has the most votes so far, so she LEADS; nobody is elected while the polls are open, however far ahead.
    assert.deepEqual(await race(page), { Odile: [2, true, false, false], June: [1, false, false, false] });
    assert.equal(p.toBeElected, undefined, 'nobody knows how many votes it takes to win: no number is drawn or read');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".board-count")].map((t) => t.dataset.count + ":" + t.textContent)'), ['Odile:2', 'June:1']);
    assert.equal(await page.run('document.querySelector(".board-tag[data-tag=Odile]").textContent'), 'LEADING');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".board-votes")].map((t) => t.dataset.votes + ":" + t.textContent)'), ['Odile:2 votes', 'June:1 vote'], 'under each name, the votes in words beside the tag: the board says it without a list opened');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".board-votes-from")].map((t) => t.dataset.votesFrom + ":" + t.textContent)'), ['Odile:from Ivo, Tomas', 'June:from Pia'], 'and whose votes they are');
    assert.ok(await page.run('!document.querySelector(".board-tag[data-tag=June]")'), 'June leads nothing');
    assert.ok(await page.run('!document.querySelector(".elected-ribbon") && !document.querySelector(".threshold")'), 'nobody is ELECTED yet, and no line marks a number to win');
    assert.match(await page.run('document.querySelector(".board-polls").textContent'), /POLLS CLOSE IN\s*1:00:00/, 'the board says how long until the polls close (the clock stands at two, the polls close at three)');
    assert.ok(await page.run('!document.querySelector(".person[data-person=Odile]").classList.contains("elected")'));
    // Inverse: each ward's banner names the councillor the ward has, from the councillor's "sits for". Chain: each resident is represented by them.
    assert.match(await page.run('document.querySelector(".ward-banner[data-ward=NorthWard]").textContent'), /North Ward.*Councillor: Odile/);
    assert.deepEqual(p.residents.map((r) => [r.id, r.ward, r.representedBy]), [['Pia', 'NorthWard', ['Odile']], ['Ivo', 'SouthWard', ['June']], ['Tomas', 'SouthWard', ['June']]]);
    assert.match(await page.run('document.querySelector(".person[data-person=Tomas] .rep").textContent'), /represented by June/);
    // The rule applies in the North Ward: the café there is subject to it (a chain), the bakery in the South is not. Odile backs it, but she is not elected
    // while the polls are open, so it is a draft.
    assert.deepEqual(p.businesses.map((b) => [b.id, b.kind, b.ward, b.subjectTo]), [['LarkspurBakery', 'Shop', 'SouthWard', []], ['CopperKettle', 'Café', 'NorthWard', ['SidewalkRule']]]);
    assert.deepEqual([p.regulations[0].championedBy, p.regulations[0].passed, p.regulations[0].inForce], [['Odile'], false, false], 'a draft: its champion leads but is not elected');
    assert.match(await page.run('document.querySelector(".notice[data-regulation=SidewalkRule] .stamp").textContent'), /DRAFT/);
    assert.equal(await page.run('document.querySelectorAll("[data-posted]").length'), 0, 'a draft is not posted in the café\'s window: only a rule that has passed is');
    assert.equal(await page.run('document.querySelectorAll(".sidewalk .sitter").length'), 8, 'two tables of two at each of the two businesses, busy');
    assert.match(await page.run('document.querySelector(".notice[data-regulation=SidewalkRule]").textContent'), /backed by Odile/);
    // The polls close at three (the world's value), and the world square's clock is the world's: it says two.
    assert.equal(p.capitols[0].closed, false);
    assert.ok(String(p.capitols[0].closesAt).startsWith('2026-12-20T15:00:00'));
    assert.match(await page.run('document.querySelector(".polls").textContent'), /POLLS CLOSE\s*3:00 PM/, 'the street sign says when the polls close; the board is the one counting down');
    assert.equal(await page.run('document.querySelectorAll(".polls [data-countdown]").length'), 0, 'the street sign does not count down');
    assert.equal(await page.run('document.querySelector(".square-clock .digital").textContent'), '2:00 PM');
    assert.deepEqual(p.carried, [], 'everything in this world is drawn');
    assert.ok(p.carriedKinds.some((k) => k.property === 'isFriendOf'), 'who is friends with whom is carried');
    assert.deepEqual(p.carriedKinds.map((k) => k.property), ['isFriendOf'], 'how the race is worked out (stands for election at, the most votes, leading, tied, has won) is read by the board, never listed as carried');
    // Hover draws links among what is drawn (the shared LinksOnHover widget): Tomas's vote, stated; who represents him, concluded.
    await page.run('window.townHall.point("Tomas")');
    const related = await page.run('window.townHall.related()');
    assert.ok(related.some((l) => l.s === 'Tomas' && l.o === 'Odile' && l.words === 'votes for' && l.state === 'stated'));
    assert.ok(related.some((l) => l.s === 'Tomas' && l.o === 'June' && l.words === 'is represented by' && l.state === 'concluded'));
    await new Promise((r) => setTimeout(r, 500));
    await shot(page, 'town-hall-hover.png');
    await page.run('window.townHall.point(null)');
    await new Promise((r) => setTimeout(r, 900));
    await shot(page, 'town-hall.png');

    // The polls close at three: the leader is ELECTED (the world's own clock decides), her rule has passed, and at half past three it is in force.
    await clockAt(app, '2026-12-20T15:00:00Z');
    await page.until('window.townHall.plan().candidates.find((c) => c.id === "Odile").elected', 'Odile elected once the polls have closed');
    assert.deepEqual(await race(page), { Odile: [2, true, false, true], June: [1, false, false, false] });
    assert.ok(await page.run('!!document.querySelector(".board-row[data-candidate=Odile] .elected-ribbon")'), 'Odile\'s row says ELECTED');
    // whoever is elected stands up, comes to the front of the steps and raises a glass; the others stay seated
    await page.until('window.townHall.at("Odile").where === "steps"', 'the winner stands up and comes to the front');
    assert.ok(await page.run('getComputedStyle(document.querySelector(".person[data-person=Odile] .glass")).display !== "none"'), 'the winner holds a glass');
    assert.ok(await page.run('getComputedStyle(document.querySelector(".person[data-person=June] .glass")).display === "none"'), 'and nobody else does');
    assert.ok(await page.run('!document.querySelector(".board-tag.leading, .board-tag.tied")'), 'ELECTED replaces LEADING');
    assert.equal(await page.run('document.querySelector(".board-tag.lost[data-tag=June]")?.textContent'), 'LOST', 'and the other candidate has lost');
    assert.match(await page.run('document.querySelector(".board-polls").textContent'), /POLLS CLOSED/);
    await page.until('document.querySelector(".person[data-person=Odile]").classList.contains("elected")', 'Odile in her medal');
    await page.until('window.townHall.plan().regulations[0].passed === true', 'the rule has passed');
    assert.match(await page.run('document.querySelector("[data-posted=\'CopperKettle|SidewalkRule\'] .stamp").textContent'), /PASSED 3:30 PM/);
    assert.deepEqual(await page.run('[...document.querySelectorAll(".sidewalk.cleared")].map((e) => e.dataset.sidewalk)'), ['CopperKettle'], 'the rule has passed: the café it covers has its sidewalk cleared, the bakery\'s tables stay');
    await clockAt(app, '2026-12-20T15:30:00Z');
    await page.until('window.townHall.plan().regulations[0].inForce === true && window.townHall.plan().capitols[0].closed === true', 'the rule in force, the polls closed');
    assert.match(await page.run('document.querySelector("[data-posted=\'CopperKettle|SidewalkRule\'] .stamp").textContent'), /IN FORCE/);
    assert.match(await page.run('document.querySelector(".polls").textContent'), /POLLS CLOSED\s*3:00 PM/);
    assert.match(await page.run('document.querySelector(".square-clock .digital").textContent'), /^3:3\d PM$/);
    await clockAt(app, '2026-12-20T14:30:00Z');
    await page.until('window.townHall.plan().regulations[0].inForce === false && window.townHall.plan().regulations[0].passed === false && !window.townHall.plan().candidates.some((c) => c.elected)', 'the polls open again: nobody elected, the rule a draft');

    // Nobody changes a vote: two more people arrive and cast theirs, for June. June now has the most (3 to 2), Odile is no longer ahead, and the rule is still a draft.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Ana' }, { op: 'join', label: 'Ben' }] });
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Ana', property: 'livesInWard', object: 'SouthWard' }, { op: 'state', subject: 'Ana', property: 'votesFor', object: 'June' }] });
    await page.until('window.townHall.plan().candidates.find((c) => c.id === "June").count === 2', 'Ana\'s vote counted');
    assert.deepEqual(await race(page), { Odile: [2, false, true, false], June: [2, false, true, false] }, 'two and two: tied, and a tie leads nobody');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".board-tag")].map((t) => t.dataset.tag + ":" + t.textContent)'), ['Odile:TIED', 'June:TIED']);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Ben', property: 'livesInWard', object: 'SouthWard' }] });
    await page.until('window.townHall.plan().residents.some((r) => r.id === "Ben")', 'Ben on the square');
    // The last arrival is dragged with the mouse onto June's row: that is his vote, and nobody else's has moved.
    const ben = await centre(page, '.person[data-person=Ben] .ring');
    const row = await centre(page, '.board-row[data-candidate=June] .row-bg');
    await page.drag(ben[0], ben[1], row[0], row[1], { steps: 14 });
    await page.until('JSON.stringify(Object.fromEntries(window.townHall.plan().candidates.map((c) => [c.id, [c.count, c.leading]]))) === JSON.stringify({ Odile: [2, false], June: [3, true] })', 'June leads');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'Ben' && l.property === 'votesFor' && l.object === 'June' && l.stated), 'stated in the world');
    for (const [who, whom] of [['Pia', 'June'], ['Ivo', 'Odile'], ['Tomas', 'Odile'], ['Ana', 'June']]) assert.ok(world.links.some((l) => l.subject === who && l.property === 'votesFor' && l.object === whom && l.stated), `${who}'s vote for ${whom} stands`);
    await page.until('document.querySelector(".board-tag[data-tag=June]")?.textContent === "LEADING" && !document.querySelector(".board-tag[data-tag=Odile]")', 'the lead moved');
    assert.equal(await page.run('document.querySelectorAll("[data-posted]").length'), 0, 'still a draft: nothing posted');
    // The polls close with June ahead: June is elected, Odile is not, and the rule never passes: after its time it is still not in force.
    await clockAt(app, '2026-12-20T15:45:00Z');
    await page.until('window.townHall.plan().candidates.find((c) => c.id === "June").elected && window.townHall.plan().capitols[0].closed', 'June elected at the close');
    assert.deepEqual(await race(page), { Odile: [2, false, false, false], June: [3, true, false, true] });
    await new Promise((r) => setTimeout(r, 2500));
    assert.deepEqual([(await plan(page)).regulations[0].passed, (await plan(page)).regulations[0].inForce], [false, false], 'a rule whose champion did not win is never in force');
    // The state machine: the champion lost, so the rule has FAILED (a class the world concludes): its notice says so and is struck through, nothing is posted in
    // the café's window, and the café's sidewalk stays full. June is celebrated (fireworks), Odile's row says LOST.
    assert.deepEqual([(await plan(page)).regulations[0].failed, (await plan(page)).candidates.map((c) => c.lost)], [true, [true, false]]);
    assert.match(await page.run('document.querySelector(".notice[data-regulation=SidewalkRule] .stamp").textContent'), /FAILED/);
    assert.ok(await page.run('document.querySelector(".notice[data-regulation=SidewalkRule]").classList.contains("failed")'));
    assert.equal(await page.run('document.querySelectorAll("[data-posted]").length'), 0, 'a failed rule is never posted');
    assert.equal(await page.run('document.querySelectorAll(".sidewalk.cleared").length'), 0, 'and no sidewalk is cleared');
    assert.equal(await page.run('document.querySelector(".board-tag.lost[data-tag=Odile]").textContent'), 'LOST');
    assert.equal(await page.run('document.querySelector(".elected-ribbon[data-tag=June]").textContent'), 'ELECTED');
    assert.ok(await page.run('document.querySelectorAll("#layer-party .firework").length') >= 3, 'fireworks round the elected candidate (a few, close in)');
    assert.ok(await page.run('document.querySelectorAll("#layer-party .star-twinkle").length') >= 5, 'and stars about her');
    await clockAt(app, '2026-12-20T14:30:00Z');
    await new Promise((r) => setTimeout(r, 1600));
    await shot(page, 'town-hall-after-vote.png');

    // A fact changed elsewhere is drawn again within seconds: Pia moves to the South Ward, and is represented by its councillor.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Pia', property: 'livesInWard', object: 'SouthWard' }, { op: 'unstate', subject: 'Pia', property: 'livesInWard', object: 'NorthWard' }] });
    await page.until('window.townHall.plan().residents.find((r) => r.id === "Pia").representedBy.join() === "June"', 'Pia represented by June');
    assert.ok((await page.run('window.townHall.at("Pia")')).tx > 750, 'and standing in the South Ward');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the rules visibly matter: without Inverse there are no counts and nobody is elected; without the chain nobody is represented; without Subclass the mayor leaves the chamber', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44117, env: { RULEBOOK_PATH: townHall() } });
  await decided(app);
  const page = await openPage('http://127.0.0.1:44117/town-hall/');
  try {
    await page.until('window.townHall?.plan()?.candidates.length === 2', 'the candidates');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'inverse', on: false }] });
    await page.until('window.townHall.plan().candidates.every((c) => c.count === 0 && !c.leading && !c.elected)', 'no counts, nobody leading');
    assert.deepEqual(await board(page), { Odile: [0, false], June: [0, false] }, 'the votes are stated from the voters\' end: nobody is voted for BY anybody');
    assert.match(await page.run('document.querySelector(".ward-banner[data-ward=NorthWard]").textContent'), /no councillor known/);
    assert.ok(await page.run('window.townHall.plan().residents.every((r) => !r.representedBy.length)'), 'and the chain over has councillor concludes nothing');
    assert.deepEqual((await plan(page)).businesses.find((b) => b.id === 'CopperKettle').subjectTo, [], 'nor the one over has regulation');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'town-hall-no-inverse.png');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'inverse', on: true }, { op: 'rule', rule: 'chain', on: false }] });
    await page.until('window.townHall.plan().candidates.find((c) => c.id === "Odile").leading && window.townHall.plan().residents.every((r) => !r.representedBy.length)', 'counts back, nobody represented');
    assert.equal(await page.run('document.querySelector(".person[data-person=Pia] .rep").textContent'), '');
    assert.equal(await page.run('document.querySelectorAll("[data-posted]").length'), 0, 'no rule posted on any business');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'chain', on: true }, { op: 'rule', rule: 'subclass', on: false }] });
    await page.until('window.townHall.plan().councillors.map((c) => c.id).join() === "June"', 'only June is a council member');
    assert.equal((await page.run('window.townHall.at("Odile")'))?.where, 'steps', 'Odile, a Mayor and a candidate but no Council member, stands on the steps');
    assert.ok((await plan(page)).carried.some((c) => c.id === 'LarkspurBakery'), 'the bakery is a Shop, a kind of Business only by the Subclass rule: carried');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'town-hall-no-subclass.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world with no town hall opens, says so in words, and lists everything it carries', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44118 });
  const page = await openPage('http://127.0.0.1:44118/town-hall/');
  try {
    const world = await app.api('GET', '/api/world');
    await page.until('window.townHall?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${world.world.Label} has no town hall`));
    assert.equal(await page.run('document.querySelectorAll(".person, .board-row, .business, .notice").length'), 0, 'nothing drawn as what it is not');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length, 'every individual is listed as carried');
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .carried-kind").length') > 0, 'and its kinds of fact');
    await shot(page, 'town-hall-none.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Town Hall is a view of every world of type Town', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44119, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage('http://127.0.0.1:44119/?stop=street&visualizer=TownHall');
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    const hall = visualizers.find((v) => v.id === 'TownHall');
    assert.deepEqual([hall?.page, hall?.hosting, hall?.canShow], ['/town-hall/', 'in-page', true]);
    assert.ok(['Capitol', 'Council', 'Ballot', 'Constituency', 'Ordinance', 'Unknowns', 'LinksOnHover'].every((w) => hall.implements.includes(w)));
    assert.equal(hall.widgets.Ballot.roles.count, 'voteCount', 'the terms are the catalog\'s');
    // (Town Hall's file names its views, the Town Hall first)
    assert.ok((await app.api('GET', '/api/views')).views.some((v) => v.id === 'TownHall'), 'the Town Hall is one of the world\'s views');
    await page.until(`document.body.dataset.visualizer === 'TownHall'`, 'the Town Hall view');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/town-hall\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.townHall?.plan()?.candidates.length === 2; })()`, 'the town hall in the left frame');
    await new Promise((r) => setTimeout(r, 2500));
    await shot(page, 'town-hall-in-stop.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the plan reads only the terms the catalog binds: other terms, other drawing', () => {
  const view = {
    individuals: ['Dome', 'Zone', 'Boss', 'Ann', 'Bo', 'Inn', 'Law', 'Cat'].map((id) => ({ id, label: id })),
    isA: [['Dome', 'Seat'], ['Zone', 'District'], ['Boss', 'Elder'], ['Boss', 'Chief'], ['Boss', 'Runner'], ['Ann', 'Local'], ['Bo', 'Local'], ['Inn', 'Trade'], ['Law', 'Rule'], ['Law', 'Live'], ['Boss', 'Ahead']]
      .map(([individual, c]) => ({ individual, class: c })),
    classes: [{ id: 'Trade', label: 'Trade' }],
    links: [{ subject: 'Boss', property: 'servesFor', object: 'Zone' }, { subject: 'Zone', property: 'servedBy', object: 'Boss' }, { subject: 'Ann', property: 'backs', object: 'Boss', stated: true },
      { subject: 'Ann', property: 'dwells', object: 'Zone' }, { subject: 'Ann', property: 'speaksFor', object: 'Boss' }, { subject: 'Inn', property: 'sitsIn', object: 'Zone' },
      { subject: 'Inn', property: 'bound', object: 'Law' }, { subject: 'Cat', property: 'likes', object: 'Inn', words: 'likes' }],
    values: [{ property: 'tally', individual: 'Boss', value: 1 }, { property: 'text', individual: 'Law', value: 'Be kind' }],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Capitol: roles({ capitol: 'Seat', closesAt: 'shuts', closed: 'isShut', countdown: 'shutsIn' }), Council: roles({ councillor: 'Elder', mayor: 'Chief', sitsFor: 'servesFor', hasCouncillor: 'servedBy', ward: 'District' }),
    Ballot: roles({ candidate: 'Runner', votesFor: 'backs', votedBy: 'backedBy', count: 'tally', leading: 'Ahead', tied: 'Level', elected: 'Winner', lost: 'Beaten', hasLost: 'phasLost', standsAt: 'pstandsAt', hasCandidate: 'phasCandidate', mostVotes: 'pmostVotes', hasTheMost: 'phasTheMost', leaderMark: 'pleaderMark', leaderCount: 'pleaderCount', isLeading: 'pisLeading', isTied: 'pisTied', isWinner: 'pisWinner', isInRunoff: 'pisInRunoff' }),
    Constituency: roles({ resident: 'Local', livesIn: 'dwells', representedBy: 'speaksFor' }),
    Ordinance: roles({ regulation: 'Rule', business: 'Trade', inWard: 'sitsIn', appliesIn: 'covers', subjectTo: 'bound', effective: 'from', inForce: 'Live', says: 'text', passed: 'Passed', failed: 'Failed', championedBy: 'backedBy', champions: 'backs', posted: 'posts', countdown: 'left', due: 'isDue' }) };
  const plan = townHallPlan(view, bindings);
  assert.deepEqual(plan.capitols.map((c) => c.id), ['Dome']);
  assert.deepEqual(plan.councillors.map((c) => [c.id, c.mayor, c.wards]), [['Boss', true, ['Zone']]]);
  assert.deepEqual(plan.wards.map((w) => [w.id, w.councillors, w.residents, w.businesses]), [['Zone', ['Boss'], ['Ann'], ['Inn']]]);
  assert.deepEqual(plan.candidates.map((c) => [c.id, c.count, c.leading, c.tied, c.elected, c.onSteps]), [['Boss', 1, true, false, false, false]], 'the count is the world\'s value, never the votes counted here');
  assert.deepEqual(plan.votes, [{ voter: 'Ann', candidate: 'Boss', stated: true }]);
  assert.equal(plan.toBeElected, undefined, 'no number of votes to win is read: it is not known until the polls close');
  assert.deepEqual(plan.businesses.map((b) => [b.id, b.kind, b.subjectTo]), [['Inn', 'Trade', ['Law']]]);
  assert.deepEqual(plan.regulations.map((r) => [r.id, r.says, r.inForce]), [['Law', 'Be kind', true]]);
  assert.deepEqual(plan.residents.map((r) => [r.id, r.ward, r.representedBy]), [['Ann', 'Zone', ['Boss']], ['Bo', null, []]]);
  assert.deepEqual(plan.carried.map((c) => c.id), ['Cat']);
  assert.deepEqual(plan.carriedKinds, [{ property: 'likes', words: 'likes', count: 1 }]);
  assert.throws(() => townHallPlan(view, { ...bindings, Ballot: roles({}) }), /role candidate of the widget Ballot/);
});

test('the world begins as a tied race: Tomas has not voted, nobody leads, nobody is elected even when the polls close, and not voting is not known, never a vote against', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44115, env: { RULEBOOK_PATH: townHall() } });
  try {
    const world = await app.api('GET', '/api/world');
    assert.ok(!world.links.some((l) => l.subject === 'Tomas' && l.property === 'votesFor'), 'Tomas has stated no vote');
    const counts = Object.fromEntries(world.values.filter((v) => v.property === 'voteCount').map((v) => [v.individual, Number(v.value)]));
    assert.deepEqual([counts.Odile, counts.June], [1, 1]);
    const classesOf = (t, id) => t.isA.filter((m) => m.individual === id).map((m) => m.class).sort();
    assert.deepEqual([classesOf(world, 'Odile').includes('TiedCandidate'), classesOf(world, 'June').includes('TiedCandidate')], [true, true], 'one and one: tied');
    assert.ok(!world.isA.some((m) => m.class === 'LeadingCandidate'), 'a tie leads nobody');
    assert.ok(!world.isA.some((m) => m.class === 'ElectedCandidate' || m.class === 'Elected'), 'nobody is elected yet');
    assert.ok(!world.isA.some((m) => m.class === 'PassedRegulation'), 'and the rule, backed by a candidate who is not elected, has not passed');
    assert.ok(world.links.some((l) => l.subject === 'SidewalkRule' && l.property === 'isChampionedBy' && l.object === 'Odile' && l.stated), 'Odile backs it');
    // The polls close on a tie: a tie is not a win, so nobody is elected and the rule does not pass.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:10:00Z' }] });
    const closed = await app.api('GET', '/api/world');
    assert.equal(closed.values.find((v) => v.property === 'pollsAreClosed' && v.individual === 'HarborHall')?.value === true || closed.values.find((v) => v.property === 'pollsAreClosed' && v.individual === 'HarborHall')?.value === 'true', true, 'the polls have closed');
    assert.ok(!closed.isA.some((m) => m.class === 'ElectedCandidate'), 'a tie at the close elects nobody');
    assert.ok(!closed.isA.some((m) => m.class === 'PassedRegulation'));
  } finally { app.stop(); }
});
