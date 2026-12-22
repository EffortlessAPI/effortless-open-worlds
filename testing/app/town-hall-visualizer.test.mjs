// The Town Hall (app/public/v2/town-hall/), a visualizer of a world of type Town: a town's government drawn from GET /api/town, with the terms it draws
// bound by the platform's catalog (towns/administration.town.json: the Town Hall's widgets). Town Hall (towns/town-hall.town.json) is the built-in town that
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
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';
import { townHallPlan } from '../../app/public/v2/town-hall/plan.js';
import { openPage } from './browser.mjs';

const SHOTS = '/private/tmp/claude-502/s/320288506669/scratchpad/D';
const shot = (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), { width: 1500, height: 1000 }); };

// Town Hall, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its town by.
function townHall() {
  const hubPath = path.join(tempDir('town-hall-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(path.join(PROJECT, 'towns', 'town-hall.town.json'), 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// The built-in town begins with Tomas's ballot uncast (a tied race, one vote each: Ivo for Odile, Pia for June); these tests are about a decided count, so he votes for Odile first.
const decided = (app) => app.api('POST', '/api/town/edit', { ops: [{ op: 'state', subject: 'Tomas', property: 'votesFor', object: 'Odile' }] });
const plan = (page) => page.run('window.townHall.plan()');
const board = (page) => page.run('Object.fromEntries(window.townHall.plan().candidates.map((c) => [c.id, [c.count, c.elected]]))');
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);

test('Town Hall: the mayor and a councillor in the chamber, the board with the world\'s counts, each resident represented, the rule posted on the café', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44116, env: { RULEBOOK_PATH: townHall() } });
  await decided(app);
  const page = await openPage('http://127.0.0.1:44116/v2/town-hall/');
  try {
    await page.until('window.townHall?.plan() && document.querySelectorAll(".board-row").length === 2', 'the board');
    const p = await plan(page);
    // Subclass: Odile is stated a Mayor only; she is a Council member (and a Person) by the Subclass rule, so she sits in the chamber, in the high chair.
    assert.deepEqual(p.councillors.map((c) => [c.id, c.mayor, c.wards]), [['Odile', true, ['NorthWard']], ['June', false, ['SouthWard']]]);
    assert.equal((await page.run('window.townHall.at("Odile")')).where, 'chamber');
    assert.equal((await page.run('window.townHall.at("Odile")')).tx, 750, 'the middle seat');
    // Domain and range: Odile is a candidate because people vote for her (the range of votes for); June is stated one. The counts are the world's.
    assert.deepEqual(await board(page), { Odile: [2, true], June: [1, false] });
    assert.equal(p.toBeElected, 2, 'the least count to be elected is the definition\'s');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".board-count")].map((t) => t.dataset.count + ":" + t.textContent)'), ['Odile:2', 'June:1']);
    assert.ok(await page.run('!!document.querySelector(".board-row[data-candidate=Odile] .elected-ribbon")'), 'Odile\'s row says ELECTED');
    assert.ok(await page.run('document.querySelector(".person[data-person=Odile]").classList.contains("elected")'));
    // Inverse: each ward's banner names the councillor the ward has, from the councillor's "sits for". Chain: each resident is represented by them.
    assert.match(await page.run('document.querySelector(".ward-banner[data-ward=NorthWard]").textContent'), /North Ward.*Councillor: Odile/);
    assert.deepEqual(p.residents.map((r) => [r.id, r.ward, r.representedBy]), [['Pia', 'NorthWard', ['Odile']], ['Ivo', 'SouthWard', ['June']], ['Tomas', 'SouthWard', ['June']]]);
    assert.match(await page.run('document.querySelector(".person[data-person=Tomas] .rep").textContent'), /represented by June/);
    // The rule applies in the North Ward: the café there is subject to it (a chain), the bakery in the South is not. Odile backs it and is elected, so it has
    // passed, and takes effect at half past three: not in force yet (14:00).
    assert.deepEqual(p.businesses.map((b) => [b.id, b.kind, b.ward, b.subjectTo]), [['LarkspurBakery', 'Shop', 'SouthWard', []], ['CopperKettle', 'Café', 'NorthWard', ['SidewalkRule']]]);
    assert.deepEqual([p.regulations[0].championedBy, p.regulations[0].passed, p.regulations[0].inForce], [['Odile'], true, false], 'passed, because its champion is elected');
    assert.match(await page.run('document.querySelector("[data-posted=\'CopperKettle|SidewalkRule\'] .stamp").textContent'), /PASSED 3:30 PM/);
    assert.match(await page.run('document.querySelector(".notice[data-regulation=SidewalkRule]").textContent'), /backed by Odile/);
    // The polls close at three (the world's value), and the town square's clock is the world's: it says two.
    assert.equal(p.capitols[0].closed, false);
    assert.ok(String(p.capitols[0].closesAt).startsWith('2026-12-20T15:00:00'));
    assert.match(await page.run('document.querySelector(".polls").textContent'), /POLLS CLOSE 3:00 PM/);
    assert.equal(await page.run('document.querySelector(".square-clock .digital").textContent'), '2:00 PM');
    assert.deepEqual(p.carried, [], 'everything in this town is drawn');
    assert.ok(p.carriedKinds.some((k) => k.property === 'isFriendOf'), 'who is friends with whom is carried');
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

    // The world's clock wound to half past three: the rule is in force (a value worked out with NOW(), and the class defined on it), stamped on the café, the
    // polls are closed, and the square's clock says so.
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:30:00Z' }] });
    await page.until('window.townHall.plan().regulations[0].inForce === true && window.townHall.plan().capitols[0].closed === true', 'the rule in force, the polls closed');
    assert.match(await page.run('document.querySelector("[data-posted=\'CopperKettle|SidewalkRule\'] .stamp").textContent'), /IN FORCE/);
    assert.match(await page.run('document.querySelector(".polls").textContent'), /POLLS CLOSED/);
    assert.match(await page.run('document.querySelector(".square-clock .digital").textContent'), /^3:3\d PM$/);
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'clock', at: '2026-12-20T14:30:00Z' }] });
    await page.until('window.townHall.plan().regulations[0].inForce === false && window.townHall.plan().regulations[0].passed === true', 'passed, not in force again, wound back');

    // Dragged with the mouse onto June's row of the board, Tomas votes for June and no longer for Odile: June is elected, Odile is not.
    const tomas = await centre(page, '.person[data-person=Tomas] .ring');
    const row = await centre(page, '.board-row[data-candidate=June] .row-bg');
    await page.drag(tomas[0], tomas[1], row[0], row[1], { steps: 14 });
    await page.until('JSON.stringify(Object.fromEntries(window.townHall.plan().candidates.map((c) => [c.id, [c.count, c.elected]]))) === JSON.stringify({ Odile: [1, false], June: [2, true] })', 'June elected');
    let town = await app.api('GET', '/api/town');
    assert.ok(town.links.some((l) => l.subject === 'Tomas' && l.property === 'votesFor' && l.object === 'June' && l.stated), 'stated in the town');
    assert.ok(!town.links.some((l) => l.subject === 'Tomas' && l.property === 'votesFor' && l.object === 'Odile'), 'and his vote for Odile taken back');
    await page.until('!!document.querySelector(".board-row[data-candidate=June] .elected-ribbon") && !document.querySelector(".board-row[data-candidate=Odile] .elected-ribbon")', 'the ribbon moved');
    // The vote decides the rule: Odile, who backs it, is no longer elected, so it has not passed (a draft), and at half past three it would still not be in force.
    await page.until('window.townHall.plan().regulations[0].passed === false', 'the rule is no longer passed');
    assert.match(await page.run('document.querySelector("[data-posted=\'CopperKettle|SidewalkRule\'] .stamp").textContent'), /DRAFT/);
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:45:00Z' }] });
    await new Promise((r) => setTimeout(r, 3500));
    assert.deepEqual([(await plan(page)).regulations[0].passed, (await plan(page)).regulations[0].inForce], [false, false], 'after its time, a rule that did not pass is still not in force');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'clock', at: '2026-12-20T14:30:00Z' }] });
    await new Promise((r) => setTimeout(r, 1600));
    await shot(page, 'town-hall-after-vote.png');

    // A fact changed elsewhere is drawn again within seconds: Pia moves to the South Ward, and is represented by its councillor.
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'state', subject: 'Pia', property: 'livesInWard', object: 'SouthWard' }, { op: 'unstate', subject: 'Pia', property: 'livesInWard', object: 'NorthWard' }] });
    await page.until('window.townHall.plan().residents.find((r) => r.id === "Pia").representedBy.join() === "June"', 'Pia represented by June');
    assert.ok((await page.run('window.townHall.at("Pia")')).tx > 750, 'and standing in the South Ward');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the rules visibly matter: without Inverse there are no counts and nobody is elected; without the chain nobody is represented; without Subclass the mayor leaves the chamber', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44117, env: { RULEBOOK_PATH: townHall() } });
  await decided(app);
  const page = await openPage('http://127.0.0.1:44117/v2/town-hall/');
  try {
    await page.until('window.townHall?.plan()?.candidates.length === 2', 'the candidates');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'rule', rule: 'inverse', on: false }] });
    await page.until('window.townHall.plan().candidates.every((c) => c.count === 0 && !c.elected)', 'no counts, nobody elected');
    assert.deepEqual(await board(page), { Odile: [0, false], June: [0, false] }, 'the votes are stated from the voters\' end: nobody is voted for BY anybody');
    assert.match(await page.run('document.querySelector(".ward-banner[data-ward=NorthWard]").textContent'), /no councillor known/);
    assert.ok(await page.run('window.townHall.plan().residents.every((r) => !r.representedBy.length)'), 'and the chain over has councillor concludes nothing');
    assert.deepEqual((await plan(page)).businesses.find((b) => b.id === 'CopperKettle').subjectTo, [], 'nor the one over has regulation');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'town-hall-no-inverse.png');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'rule', rule: 'inverse', on: true }, { op: 'rule', rule: 'chain', on: false }] });
    await page.until('window.townHall.plan().candidates.find((c) => c.id === "Odile").elected && window.townHall.plan().residents.every((r) => !r.representedBy.length)', 'counts back, nobody represented');
    assert.equal(await page.run('document.querySelector(".person[data-person=Pia] .rep").textContent'), '');
    assert.equal(await page.run('document.querySelectorAll("[data-posted]").length'), 0, 'no rule posted on any business');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'rule', rule: 'chain', on: true }, { op: 'rule', rule: 'subclass', on: false }] });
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
  const page = await openPage('http://127.0.0.1:44118/v2/town-hall/');
  try {
    const town = await app.api('GET', '/api/town');
    await page.until('window.townHall?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${town.world.Label} has no town hall`));
    assert.equal(await page.run('document.querySelectorAll(".person, .board-row, .business, .notice").length'), 0, 'nothing drawn as what it is not');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), town.individuals.length, 'every individual is listed as carried');
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .carried-kind").length') > 0, 'and its kinds of fact');
    await shot(page, 'town-hall-none.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Town Hall is a view of every world of type Town', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44119, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage('http://127.0.0.1:44119/v2/?stop=street&visualizer=TownHall');
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    const hall = visualizers.find((v) => v.id === 'TownHall');
    assert.deepEqual([hall?.page, hall?.hosting, hall?.canShow], ['/v2/town-hall/', 'in-page', true]);
    assert.ok(['Capitol', 'Council', 'Ballot', 'Constituency', 'Ordinance', 'Unknowns', 'LinksOnHover'].every((w) => hall.implements.includes(w)));
    assert.equal(hall.widgets.Ballot.roles.count, 'voteCount', 'the terms are the catalog\'s');
    // (Town Hall's file names its views, the Town Hall first)
    assert.ok((await app.api('GET', '/api/views')).views.some((v) => v.id === 'TownHall'), 'the Town Hall is one of the world\'s views');
    await page.until(`document.body.dataset.visualizer === 'TownHall'`, 'the Town Hall view');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/v2\/town-hall\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.townHall?.plan()?.candidates.length === 2; })()`, 'the town hall in the left frame');
    await new Promise((r) => setTimeout(r, 2500));
    await shot(page, 'town-hall-in-stop.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the plan reads only the terms the catalog binds: other terms, other drawing', () => {
  const view = {
    individuals: ['Dome', 'Zone', 'Boss', 'Ann', 'Bo', 'Inn', 'Law', 'Cat'].map((id) => ({ id, label: id })),
    isA: [['Dome', 'Seat'], ['Zone', 'District'], ['Boss', 'Elder'], ['Boss', 'Chief'], ['Boss', 'Runner'], ['Ann', 'Local'], ['Bo', 'Local'], ['Inn', 'Trade'], ['Law', 'Rule'], ['Law', 'Live']]
      .map(([individual, c]) => ({ individual, class: c })),
    classes: [{ id: 'Trade', label: 'Trade' }],
    links: [{ subject: 'Boss', property: 'servesFor', object: 'Zone' }, { subject: 'Zone', property: 'servedBy', object: 'Boss' }, { subject: 'Ann', property: 'backs', object: 'Boss', stated: true },
      { subject: 'Ann', property: 'dwells', object: 'Zone' }, { subject: 'Ann', property: 'speaksFor', object: 'Boss' }, { subject: 'Inn', property: 'sitsIn', object: 'Zone' },
      { subject: 'Inn', property: 'bound', object: 'Law' }, { subject: 'Cat', property: 'likes', object: 'Inn', words: 'likes' }],
    values: [{ property: 'tally', individual: 'Boss', value: 1 }, { property: 'text', individual: 'Law', value: 'Be kind' }],
    definitions: [{ ClassDefinitionId: 'Winner', MinCount: 5 }],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Capitol: roles({ capitol: 'Seat', closesAt: 'shuts', closed: 'isShut', countdown: 'shutsIn' }), Council: roles({ councillor: 'Elder', mayor: 'Chief', sitsFor: 'servesFor', hasCouncillor: 'servedBy', ward: 'District' }),
    Ballot: roles({ candidate: 'Runner', votesFor: 'backs', votedBy: 'backedBy', count: 'tally', elected: 'Winner' }),
    Constituency: roles({ resident: 'Local', livesIn: 'dwells', representedBy: 'speaksFor' }),
    Ordinance: roles({ regulation: 'Rule', business: 'Trade', inWard: 'sitsIn', appliesIn: 'covers', subjectTo: 'bound', effective: 'from', inForce: 'Live', says: 'text', passed: 'Passed', championedBy: 'backedBy', champions: 'backs', posted: 'posts', countdown: 'left', due: 'isDue' }) };
  const plan = townHallPlan(view, bindings);
  assert.deepEqual(plan.capitols.map((c) => c.id), ['Dome']);
  assert.deepEqual(plan.councillors.map((c) => [c.id, c.mayor, c.wards]), [['Boss', true, ['Zone']]]);
  assert.deepEqual(plan.wards.map((w) => [w.id, w.councillors, w.residents, w.businesses]), [['Zone', ['Boss'], ['Ann'], ['Inn']]]);
  assert.deepEqual(plan.candidates.map((c) => [c.id, c.count, c.elected, c.onSteps]), [['Boss', 1, false, false]], 'the count is the world\'s value, never the votes counted here');
  assert.deepEqual(plan.votes, [{ voter: 'Ann', candidate: 'Boss', stated: true }]);
  assert.equal(plan.toBeElected, 5);
  assert.deepEqual(plan.businesses.map((b) => [b.id, b.kind, b.subjectTo]), [['Inn', 'Trade', ['Law']]]);
  assert.deepEqual(plan.regulations.map((r) => [r.id, r.says, r.inForce]), [['Law', 'Be kind', true]]);
  assert.deepEqual(plan.residents.map((r) => [r.id, r.ward, r.representedBy]), [['Ann', 'Zone', ['Boss']], ['Bo', null, []]]);
  assert.deepEqual(plan.carried.map((c) => c.id), ['Cat']);
  assert.deepEqual(plan.carriedKinds, [{ property: 'likes', words: 'likes', count: 1 }]);
  assert.throws(() => townHallPlan(view, { ...bindings, Ballot: roles({}) }), /role candidate of the widget Ballot/);
});

test('the town begins as a tied race: Tomas has not voted, nobody is elected, the rule has not passed, and not voting is not known, never a vote against', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44115, env: { RULEBOOK_PATH: townHall() } });
  try {
    const town = await app.api('GET', '/api/town');
    assert.ok(!town.links.some((l) => l.subject === 'Tomas' && l.property === 'votesFor'), 'Tomas has stated no vote');
    const counts = Object.fromEntries(town.values.filter((v) => v.property === 'voteCount').map((v) => [v.individual, Number(v.value)]));
    assert.deepEqual([counts.Odile, counts.June], [1, 1]);
    assert.ok(!town.isA.some((m) => m.class === 'ElectedCandidate' || m.class === 'Elected'), 'nobody is elected yet');
    assert.ok(!town.isA.some((m) => m.class === 'PassedRegulation'), 'and the rule, backed by a candidate who is not elected, has not passed');
    assert.ok(town.links.some((l) => l.subject === 'SidewalkRule' && l.property === 'isChampionedBy' && l.object === 'Odile' && l.stated), 'Odile backs it');
  } finally { app.stop(); }
});
