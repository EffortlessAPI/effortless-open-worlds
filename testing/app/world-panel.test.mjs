// The one pop-up beside a stop, "World v<n>" (owner, 2026-12-13): the world's big setting as a slider, the versions (switch to one: exactly that
// version with all its settings; save the unsaved rows; pull only some kinds of facts; start again from a template), the avatars (click one to
// add that person), the picks (defined classes, her rules and ours, every relationship and value: each one switch, each one row of a rulebook)
// and nothing about what the street draws (that is the street's own, remembered in the browser). Just Rules and Just Data are gone.
//
// Run: node --test testing/app/world-panel.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
// (the street's plan is a page's script that also answers Node: read as the page reads it, and handed the world's own answer, GET /api/world)
const { plan: planWith } = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/street/plan.js'), 'utf8'))(module); return module.exports; })();
// The street reads the words the catalog binds its widgets to (GET /api/visualizers/Street), as the page hands them over.
const BINDINGS = widgetBindings(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8')));
const plan = (view, options = {}) => planWith(view, { bindings: BINDINGS, ...options });
import { openPage } from './browser.mjs';
import { widgetBindings } from '../../app/lib/catalog.mjs';
import { worldOf, change, ruleIsOn, isIn, linksOf, are, everybody, worldSays, CLASS_SWITCHES } from './world.mjs';

const PORT = 43611;
const world = worldOf, street = worldOf;
const rowsOf = async (app, t) => (await app.api('GET', `/api/world-admin/tables/${t}`)).rows;

test('every property is a switch, the three defined classes too, and a class that is off is hidden by the pages, never un-computed by the world', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const t = await world(app);
    const ids = t.properties.map((r) => r.PropertyId);
    for (const id of ['isParentOf', 'isFriendOf', 'isGrandparentOf', 'isAncestorOf', 'isA', 'isSiblingOf', 'hasGradeLevel']) assert.ok(ids.includes(id), `${id} is a switch`);
    assert.equal(ids.length, (await rowsOf(app, 'Properties')).length, 'one switch per property of her ontology: no special pleading');
    await change(app, { op: 'set', values: { BigSchoolMinSize: 1 } });
    assert.deepEqual(are(await world(app), 'BigSchool'), ['BremenElementary'], 'Bremen Elementary is big at one student');
    // The class switches are the PAGES' (owner, 2026-12-13): "if it is a school, with 5 students, and only 2 are needed, then it is a big school", whatever any switch says.
    await change(app, { op: 'set', values: { BigSchoolIsOn: false, EmptyBuildingIsOn: false } });
    const off = await world(app);
    assert.deepEqual(are(off, 'BigSchool'), ['BremenElementary'], 'the world still computes it: a school with enough students is a big school');
    assert.equal((await rowsOf(app, 'Graphs'))[0].BigSchoolIsOn, false, 'her ontology holds the switch, so a version does');
    // ... and the pages show it only while it is on: the street draws no big school (no bus), none empty
    assert.ok(plan(await street(app)).schools.every((x) => !x.big && !x.bus && !x.empty), 'with the switches off the street shows neither a big school nor an empty one');
    const on = await app.api('POST', '/api/edits/undo');
    assert.ok(plan(await street(app)).schools.some((x) => x.big), 'Undo brings it back on the street');
  } finally { app.stop(); }
});

test('the empty world: nobody, no relationship, no rule, no defined class; and a switch to version 1 is exactly version 1, every setting', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  try {
    const full = await world(app);
    await app.api('POST', '/api/world/reset/empty-world');
    const empty = await world(app);
    assert.equal(empty.individuals.length, 0, 'nobody');
    assert.ok(empty.properties.every((r) => !isIn(empty, r.PropertyId)), 'no relationship');
    const w = empty.world;
    assert.ok(empty.rules.every((r) => r.IsEnabled === false) && CLASS_SWITCHES.every((k) => w[k] === false), 'no rule and no defined class');
    assert.equal((await app.api('GET', '/api/versions')).unsaved > 0, true, 'unsaved, like any change');
    const saved = await app.api('POST', '/api/world-admin/save', { name: 'Nothing yet' });
    assert.equal(saved.version, 2);
    // switching to version 1 resets to EXACTLY that rulebook and all of its settings
    const v = await app.api('POST', '/api/versions/1/switch');
    assert.equal(v.current, 1);
    const back = await world(app);
    assert.deepEqual(everybody(back), everybody(full), 'everybody is back');
    assert.ok(back.properties.every((r) => isIn(back, r.PropertyId)), 'every relationship');
    const b = back.world;
    assert.ok(back.rules.every((r) => r.IsEnabled === true) && CLASS_SWITCHES.every((k) => b[k] === true), 'every rule and defined class');
    assert.equal(b.BigSchoolMinSize, w.BigSchoolMinSize, 'and the setting');
    // the versions say what they pick, for the pop-up's rows
    const list = (await app.api('GET', '/api/versions')).versions;
    const [one, two] = [list.find((x) => x.number === 1), list.find((x) => x.number === 2)];
    assert.equal(two.data.people.length, 0);
    assert.equal(two.rules.on.length, 0);
    assert.ok(one.rules.on.length === one.rules.count && one.data.people.length > 5, `v1: ${JSON.stringify([one.rules.on.length, one.data.people.length])}`);
    assert.ok(one.data.kinds.some((k) => k.id === 'attends'), 'the kinds of facts a version has, for Pull facts');
  } finally { app.stop(); }
});

test('Pull facts takes only the kinds ticked (school attendance, and nothing else) and the rules stay as they are; the old Just buttons are gone', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  try {
    await app.api('POST', '/api/world/reset/empty-world');
    await app.api('POST', '/api/world-admin/save', { name: 'Nothing yet' });
    await assert.rejects(app.api('POST', '/api/versions/1/take/data'), /Unexpected token|404|Cannot POST/, 'Just Data is gone');
    await assert.rejects(app.api('POST', '/api/versions/1/pull', { kinds: [], people: false }), /Tick at least one kind/);
    const r = await app.api('POST', '/api/versions/1/pull', { kinds: ['attends'], people: false });
    assert.match(r.message, /Pulled 1 kinds of facts from v1/);
    const t = await world(app);
    assert.deepEqual(linksOf(t, 'attends'), ['Donny>BremenElementary'], 'attendance came, with the two it names');
    assert.deepEqual(everybody(t), ['BremenElementary', 'Donny'], 'and nobody else');
    assert.equal(linksOf(t, 'isParentOf').length, 0, 'no parenthood: its kind was not ticked');
    assert.equal(ruleIsOn(t, 'inverse'), false, 'the rules are today\'s');
    assert.ok((await app.api('GET', '/api/versions')).unsaved > 0, 'the result is unsaved');
    await app.api('POST', '/api/edits/undo');
    assert.equal((await world(app)).individuals.length, 0, 'Undo takes it back');
  } finally { app.stop(); }
});

test('the pop-up: big setting slider, versions, avatars that add a person and go grey, picks with definitions on hover, and no street switches in it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/graph.html?frame=world&backend=typescript`);
  try {
    await page.size(700, 1100);
    await page.until(`document.querySelector('#world-pop .pick-group') && document.querySelector('#world-pop .world-num')`, 'the graph');
        await page.until(`document.querySelectorAll('#world-pop .avatar-cell').length > 5 && document.querySelector('#world-pop .vrow')`, 'the pop-up, with its avatars and versions');
    await page.run(`document.querySelector('#world-pop [data-sec-tab="rules"]').click()`);
    await page.until(`document.querySelector('#world-pop .pick-group').getBoundingClientRect().height > 0`, 'the picks, on show');
    assert.equal(await page.run(`!!document.querySelector('#world-pop input[data-feature]')`), false, 'what the street draws is not here');
    assert.equal(await page.run(`document.querySelectorAll('#world-pop input[data-define]').length`), 20, 'every relationship is a switch (the six of a home among them, 2026-12-25)');
    assert.equal(await page.run(`document.querySelectorAll('#world-pop input[data-rule]').length`), 8, 'her rules and ours');
    assert.equal(await page.run(`document.querySelectorAll('#world-pop input[data-world]').length`), 6, 'and the six classes the world works out (the three a home is worked out with among them, 2026-12-25)');
    assert.ok(await page.run(`[...document.querySelectorAll('#world-pop input[data-define], #world-pop input[data-rule], #world-pop input[data-world]')].every((i) => i.closest('label').title.length > 30)`), 'each says how it is defined, on hover');
    const hover = await page.run(`document.querySelector('#world-pop input[data-define="isAncestorOf"]').closest('label').title`);
    assert.match(hover, /IsAncestorOfLinks/, 'the table that holds it, read from the contract of the world\'s tables');
    assert.match(hover, /transitive/);
    const big = await page.run(`document.querySelector('#world-pop input[data-world="BigSchoolIsOn"]').closest('label').title`);
    assert.match(big, /Big school ≡ School with ≥ 2 Student that attends it/, 'its definition, from its row of ClassDefinitions and the setting it reads');
    assert.match(await page.run(`document.querySelector('#world-pop input[data-world="EmptyBuildingIsOn"]').closest('li').textContent`), /world only/, 'Empty building is the world\'s alone');

    // the one big setting is five big numbers on a single line
    assert.equal(await page.run(`document.querySelectorAll('#world-pop .world-num').length`), 5);
    assert.equal(await page.run(`document.querySelector('#world-pop .world-num.on').textContent`), '2');
    assert.ok(await page.run(`document.querySelector('#world-pop .world-setting').getBoundingClientRect().height < 60`), 'on a single line: little vertical space');
    await page.run(`document.querySelector('#world-pop .world-num[data-value="4"]').click()`);
    await page.until(`document.querySelector('#world-pop .world-num.on')?.textContent === '4' && document.querySelector('#world-pop .world-setting-label').textContent.includes('4')`, 'the setting says 4');
    assert.equal((await world(app)).world.BigSchoolMinSize, 4);
    // (one part on show at a time since 2026-12-31, the versions first: world-panel-one-part.test.mjs)
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#world-pop .world-tabs [data-sec-tab]')].map((d) => d.dataset.secTab)`), ['versions', 'rules', 'avatars'], 'a tab for the versions, the picks and the avatars');
    await page.run(`document.querySelector('#world-pop [data-sec-tab="avatars"]').click()`);

    // an avatar: hover says add; a click adds that person and the cell goes grey
    const free = await page.run(`document.querySelector('#world-pop .avatar-cell:not([disabled])').dataset.join`);
    assert.match(await page.run(`document.querySelector('#world-pop .avatar-cell[data-join="${free}"]').title`), /^Add /);
    await page.run(`document.querySelector('#world-pop .avatar-cell[data-join="${free}"]').click()`);
    await page.until(`document.querySelector('#world-pop .avatar-cell[data-join="${free}"]')?.disabled && document.querySelector('#graph [data-node="${free}"]')`, `${free} is in the world and the cell is disabled`);

    // an unsaved row appears with the name field; Save keeps it as v2
    await page.until(`document.getElementById('world-save-name') && document.getElementById('world-save')`, 'the unsaved row');
    assert.ok((await page.run(`document.querySelectorAll('#world-pop .vrow[data-version] [data-switch]').length`)) >= 1);
    assert.equal(await page.run(`[...document.querySelectorAll('#world-pop .vrow[data-version] [data-switch]')].every((b) => b.getAttribute('aria-disabled') === 'true' || b.disabled)`), true, 'the other versions wait for a save or a discard');
    await page.run(`(() => { const n = document.getElementById('world-save-name'); n.value = 'Four to a big school'; n.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('world-save').click(); return true; })()`);
    await page.until(`!document.getElementById('world-save-name') && document.querySelector('#world-pop .vrow.here')?.dataset.version === '2'`, 'saved as version 2');

    // pulling facts: the chooser lists the kinds of v1's facts
    await page.run(`document.querySelector('#world-pop [data-pull="1"]').click()`);
    await page.until(`document.querySelectorAll('#world-pop .pull-chooser input[name="kind"]').length > 3`, 'the kinds of facts of v1');
    assert.match(await page.run(`document.querySelector('#world-pop .pull-chooser').textContent`), /attends/);
  } finally { await page.close(); app.stop(); }
});

// The picks are GROUPED by story and related to each other (owner, 2026-12-13: "they're related to each other, right? ... we can't really have friends and
// siblings without inverse, or others related to symmetry. We should be able to store the different templates that they should each be included in"):
// the groups are PickGroups rows, a pick belongs to one by its PickGroup, what a relationship needs is read from rows (the rule's AxiomColumn on the
// relationship's axiom row, and the rule's IsRequired), and a template lists only what differs from its PicksDefault.
test('picks are grouped by rows; ticking a relationship switches on what it needs; All and None act on a group; templates follow their defaults for a new property', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4 });
  const page = await openPage(`http://127.0.0.1:${PORT + 4}/graph.html?frame=world&backend=typescript`);
  try {
    await page.size(700, 1300);
    await page.until(`document.querySelector('#world-pop .pick-group') && document.querySelector('#world-pop .world-num')`, 'the graph');
        await page.until(`document.querySelectorAll('#world-pop .pick-group').length === 5`, 'five groups of picks (Home among them, 2026-12-25)');
    const groups = await page.run(`[...document.querySelectorAll('#world-pop .pick-group')].map((g) => [g.dataset.group, g.querySelector('h4').firstChild.textContent.trim(), [...g.querySelectorAll('input')].length])`);
    assert.deepEqual(groups.map((g) => g.slice(0, 2)), [['family', 'Family'], ['friends', 'Friends and siblings'], ['school', 'School'], ['person', 'About a person'], ['home', 'Home']], 'the groups are the PickGroups rows, in their order');
    const friends = await page.run(`[...document.querySelectorAll('#world-pop .pick-group[data-group="friends"] input')].map((i) => i.dataset.define || i.dataset.rule)`);
    assert.deepEqual(friends, ['isFriendOf', 'isSiblingOf', 'symmetric'], 'friend, sibling and the Symmetric rule are one story');
    assert.equal(groups.reduce((n, g) => n + g[2], 0), 20 + 8 + 6, 'every pick is in a group: nothing falls into Other');
    // What a relationship needs is read from rows: a friend link needs Symmetric, a child link Inverse
    await change(app, { op: 'rule', rule: 'symmetric', on: false });
    await page.until(`document.querySelector('#world-pop li[data-light="rel:isFriendOf"] small.needs')`, 'friend of says it needs Symmetric');
    assert.match(await page.run(`document.querySelector('#world-pop li[data-light="rel:isFriendOf"] small.needs').textContent`), /needs Symmetric/);
    assert.match(await page.run(`document.querySelector('#world-pop li[data-light="rel:isFriendOf"] label').title`), /incomplete without Symmetric/);
    // attends (and has grade level, has role) need Domain and range: it is what makes the one who attends a Student and the place a School
    // attends is held on by the classes that count the ones who attend (Big school, Empty building): they are switched off first, or it is locked
    assert.equal(await page.run(`document.querySelector('#world-pop input[data-define="attends"]').disabled`), true, 'attends is locked while Big school and Empty building read it');
    assert.match(await page.run(`document.querySelector('#world-pop li[data-light="rel:attends"] label').title`), /^Needed by .*Big school.*Empty building.*switch those off first/, 'its hover says first what holds it');
    // (owner, 2026-12-15: "why can't I uncheck the attends predicate?") clicked, it says so under itself, and what holds it lights up
    await page.run(`document.querySelector('#world-pop li[data-light="rel:attends"] .rule-name').click()`);
    await page.until(`document.querySelector('#world-pop li[data-light="rel:attends"] .held-note')`, 'a note under the locked pick');
    assert.match(await page.run(`document.querySelector('#world-pop li[data-light="rel:attends"] .held-note').textContent`), /Needed by .*Big school.*Empty building/);
    assert.equal(await page.run(`[...document.querySelectorAll('#world-pop .holds-it')].map((el) => el.dataset.pick).sort().join(' ')`), 'class:BigSchool class:BigSchoolStudent class:EmptyBuilding', 'what holds it lights up: Big school, Empty building, and At a big school, which needs Big school');
    await change(app, { op: 'set', values: { BigSchoolIsOn: false, BigSchoolStudentIsOn: false, EmptyBuildingIsOn: false } }, { op: 'rule', rule: 'domain', on: false });
    await page.until(`!document.querySelector('#world-pop input[data-define="attends"]').disabled`, 'attends is free once the classes that read it are off');
    await page.until(`document.querySelector('#world-pop li[data-light="rel:attends"] small.needs')`, 'attends says it needs Domain and range');
    assert.match(await page.run(`document.querySelector('#world-pop li[data-light="rel:attends"] small.needs').textContent`), /needs Domain and range/);
    await page.run(`document.querySelector('#world-pop input[data-define="attends"]').click()`);          // off
    await page.until(`!document.querySelector('#world-pop input[data-define="attends"]').checked`, 'attends is off');
    await page.run(`document.querySelector('#world-pop input[data-define="attends"]').click()`);          // on again: brings the rule
    await page.until(`document.querySelector('#world-pop input[data-rule="domain"]').checked`, 'ticking attends switched Domain and range on');
    assert.equal(ruleIsOn(await world(app), 'domain'), true);
    // None of Friends and siblings, then ticking friend of alone switches Symmetric on with it
    await page.run(`document.querySelector('#world-pop [data-group-none="friends"]').click()`);
    await page.until(`!document.querySelector('#world-pop input[data-define="isFriendOf"]').checked`, 'the group is off');
    assert.equal(linksOf(await world(app), 'isFriendOf').length, 0, 'no friend link holds while the kind is out of the ontology');
    await page.run(`document.querySelector('#world-pop input[data-define="isFriendOf"]').click()`);
    await page.until(`document.querySelector('#world-pop input[data-define="isFriendOf"]').checked && document.querySelector('#world-pop input[data-rule="symmetric"]').checked`, 'ticking friend of switched Symmetric on');
    assert.equal(ruleIsOn(await world(app), 'symmetric'), true);
    assert.equal(await page.run(`document.querySelector('#world-pop input[data-define="isSiblingOf"]').checked`), false, 'and the sibling link stays as it was');
    // All switches the group on
    await page.run(`document.querySelector('#world-pop [data-group-all="friends"]').click()`);
    await page.until(`document.querySelector('#world-pop input[data-define="isSiblingOf"]').checked`, 'All of the group');
  } finally { await page.close(); app.stop(); }
});

test('a template lists only what differs from its default: a relationship an AI adds later is in the full world and out of the basic and empty ones, with no template edited', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 5 });
  try {
    await app.api('POST', '/api/world-admin/tables/Properties/rows', { PropertyId: 'isMentorOf', Label: 'is mentor of', PropertyKind: 'object', IsUserAddable: true, HasOneCurrentValue: false, IsSymmetric: false, SortOrder: 99 });
    const defined = async (id) => { const t = await world(app); return { IsDefined: isIn(t, id), PickGroup: t.properties.find((r) => r.PropertyId === id).PickGroup }; };
    assert.equal((await defined('isMentorOf')).IsDefined, true, 'a new property is in the ontology');
    assert.equal((await defined('isMentorOf')).PickGroup ?? null, null, 'and has no group yet: it is listed under Other');
    // (a template runs on version 1's rows, which lack a property made since: its picks are laid over today's rows here)
    await app.api('POST', '/api/scenarios/basic-world/run');
    assert.equal((await defined('isMentorOf')).IsDefined, false, 'the basic world does not have it');
    assert.equal((await defined('isFriendOf')).IsDefined, true, 'but has her friend link');
    await app.api('POST', '/api/scenarios/full-world/run');
    assert.equal((await defined('isMentorOf')).IsDefined, true, 'the full world does');
    await app.api('POST', '/api/scenarios/empty-world/run');
    assert.equal((await defined('isMentorOf')).IsDefined, false);
    const resets = (await app.api('GET', '/api/world/resets')).resets;
    assert.deepEqual(resets.map((r) => [r.id, r.picksDefault]), [['full-world', true], ['basic-world', false], ['empty-world', false]]);
    assert.ok(resets.find((r) => r.id === 'basic-world').picks.some((p) => p.kind === 'rule' && p.pick === 'inverse' && p.on), 'a template lists what it has on');
  } finally { app.stop(); }
});

// The World panel is the header's version (owner, 2026-12-13: the World button and the versions page "do effectively the same thing ... combine them and have the big list popup ...
// from the top right in the header"): the version at the header's top right opens the one panel (the setting, the picks, the avatars and every version), over the page under it;
// the street has no button of its own; Escape or a click elsewhere closes it.
test('the header\'s version opens the World panel from the top right (the street has no button of its own); it goes with Escape and a click elsewhere, and the graph bar has the +, the gear and the ?', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 6 });
  const page = await openPage(`http://127.0.0.1:${PORT + 6}/?stop=street`);
  try {
    await page.size(1500, 900);
    await page.until(`document.getElementById('version') && document.getElementById('version').hasAttribute('data-popup') && /v1/.test(document.getElementById('version').textContent)`, 'the header\'s version is the opener');
    assert.equal(await page.run(`!!document.getElementById('world-button')`), false, 'the street has no World button');
    const box = (sel) => page.run(`(() => { const r = document.querySelector('${sel}').getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })()`);
    assert.equal(await page.run(`getComputedStyle(document.getElementById('stop-panel')).visibility`), 'hidden', 'the panel is closed until asked for');
    await page.until(`document.getElementById('stop-world').contentDocument.querySelector('#graph-bar button')`, 'the graph bar');
    assert.deepEqual(await page.run(`[...document.getElementById('stop-world').contentDocument.querySelectorAll('#graph-bar > .join-wrap > button, #graph-bar > button')].map((x) => x.id || x.dataset.pop)`), ['join-open', 'kind-new', 'props-open', 'help'], 'the graph bar has a plus (a thing to add), + kind of fact (since 2027-01-01), the gear (owner, 2026-12-15) and the ?');
    await page.run(`document.getElementById('version').click()`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'visible'`, 'open');
    const [p, hdr] = [await box('#stop-panel'), await box('#app-header')];
    assert.ok(p[1] >= 1500 - 40 && p[2] >= hdr[3], `the panel drops from the top right, under the header (${p} under ${hdr})`);
    assert.ok(p[3] - p[2] >= 600, `the panel has the room under the header, not a squished strip (${p[3] - p[2]} px high)`);
    assert.equal(await page.run(`document.getElementById('version').getAttribute('aria-expanded')`), 'true');
    assert.ok(await page.run(`document.getElementById('stop-panel').contentDocument.querySelectorAll('.pick-group').length === 5`), 'the picks are in it');
    await page.until(`document.getElementById('stop-panel').contentDocument.querySelectorAll('[data-switch]').length >= 1`, 'and the versions');
    // ticking in the panel changes the graph beside it (no reload), and the header counts the unsaved change
    await page.run(`document.getElementById('stop-panel').contentDocument.querySelector('input[data-rule="inverse"]').click()`);
    await page.until(`document.getElementById('version').classList.contains('dirty')`, 'the header counts the unsaved change');
    // Escape closes it
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'hidden'`, 'closed by Escape');
    // a click on the graph closes it too
    await page.run(`document.getElementById('version').click()`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'visible'`, 'open again');
    await page.run(`document.getElementById('stop-world').contentDocument.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); true`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'hidden'`, 'closed by a click on the graph');
  } finally { await page.close(); app.stop(); }
});

// The picks are three kinds of thing, told apart and connected (owner, 2026-12-13: "the RULES and properties and classes are all totally mixed together ... Inverse is a parent
// of certain property. Symmetry of others ..."): links, rules and classes in bands of each group; a rule's line names the links it acts on, read from the axiom rows; pointing at
// one keeps what it is connected to; a rule that also acts in another group is a ghost line there; a required rule or class that is held is locked, and says by whom.
test('links, rules and classes are bands of a group, a rule names the links it acts on, pointing keeps what is connected, a ghost line jumps to its rule, a held pick is locked', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 7 });
  const page = await openPage(`http://127.0.0.1:${PORT + 7}/graph.html?frame=world&backend=typescript`);
  try {
    await page.size(700, 1400);
    await page.until(`document.querySelectorAll('#world-pop .pick-group').length === 5`, 'the groups');
    const bands = await page.run(`[...document.querySelectorAll('#world-pop .pick-group')].map((g) => [g.dataset.group, [...g.querySelectorAll('.pick-band-name')].map((b) => b.textContent.trim())])`);
    assert.deepEqual(bands, [['family', ['Links', 'Rules']], ['friends', ['Links', 'Rules']], ['school', ['Links', 'Rules', 'Works out']], ['person', ['Links', 'Rules']], ['home', ['Links', 'Rules', 'Works out']]], 'links, rules, what the world works out: a band is left out when it has nothing (About a person has the ghost line of Domain and range: an address or a favorite color makes somebody a Person)');
    const line = (rule) => page.run(`document.querySelector('#world-pop li.rule-tab[data-pick="${rule}"]:not(.ghost) .sentence').textContent`);
    assert.equal(await line('rule:inverse'), 'is parent of ⇄ is child of', 'a rule says which links it acts on, and the other end of its line');
    assert.equal(await line('rule:subproperty'), "is parent of ⊂ is ancestor of · has home ⊂ keeps house at · keeps house at ⊂ lives at · lives at their spouse's home ⊂ keeps house at · lives at a parent's home ⊂ lives at",
      'with the links of a home (2026-12-25), each said where it is a kind of another');
    assert.equal(await line('rule:chain'), "is grandparent of = is parent of ∘ is parent of · lives at their spouse's home = is spouse of ∘ has home · lives at a parent's home = is child of ∘ keeps house at");
    assert.equal(await line('rule:disjoint'), 'is parent of ⊥ is spouse of');
    assert.match(await line('rule:symmetric'), /is spouse of ↔.*is friend of ↔.*is sibling of ↔/, 'Symmetric acts on spouse, friend and sibling');
    assert.match(await line('rule:domain'), /attends ⇥ Student → School/);
    assert.equal(await line('rule:subclass'), 'School ⊑ Building; Student ⊑ Person', 'a rule on a class reads the OWL rows');
    // a link carries a badge per rule that acts on it
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#world-pop li[data-pick="rel:isParentOf"] .rule-badge')].map((b) => b.dataset.badge).sort()`), ['rule:chain', 'rule:disjoint', 'rule:domain', 'rule:inverse', 'rule:subproperty'], 'is parent of has a domain and a range (Person: owner, 2026-12-19), so Domain and range acts on it');
    // a rule is ticked in one place: Symmetric also acts on is spouse of (Family), where it is a ghost line, and the ghost jumps to it
    // (Domain and range is a ghost here too since is parent of and is spouse of have the domain Person: owner, 2026-12-19)
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#world-pop .pick-group[data-group="family"] li.rule-tab.ghost')].map((li) => li.dataset.pick).sort()`), ['rule:domain', 'rule:symmetric']);
    assert.equal(await page.run(`document.querySelectorAll('#world-pop input[data-rule="symmetric"]').length`), 1, 'one switch, never ticked twice');
    // pointing at a rule keeps its links and dims the rest
    await page.run(`document.querySelector('#world-pop li[data-pick="rule:inverse"] label').dispatchEvent(new PointerEvent('pointerover', { bubbles: true })); true`);
    await page.until(`document.querySelector('#world-pop').classList.contains('lighting')`, 'lighting');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#world-pop [data-pick].connected')].map((e) => e.dataset.pick).sort()`), ['rel:isChildOf', 'rel:isParentOf', 'rule:inverse']);
    // a rule held on by a ticked link is locked; Big school holds attends and Domain and range
    assert.equal(await page.run(`document.querySelector('#world-pop input[data-rule="inverse"]').disabled`), true, 'Inverse is held by is child of: the link that is its other end');
    assert.match(await page.run(`document.querySelector('#world-pop li[data-pick="rule:inverse"] label').title`), /Needed by is child of: switch those off first/);
    assert.equal(await page.run(`document.querySelector('#world-pop input[data-rule="domain"]').disabled`), true, 'and Domain and range by attends and the classes');
    // (owner, 2026-12-15: grandparent "does not appear to be correctly linked to the property chain rule": the Property chain is what concludes it, so a
    // ticked grandparent holds it on, and an optional rule nothing needs is free)
    assert.equal(await page.run(`document.querySelector('#world-pop input[data-rule="chain"]').disabled`), true, 'Property chain is held by is grandparent of');
    assert.match(await page.run(`document.querySelector('#world-pop li[data-pick="rule:chain"] label').title`), /Needed by is grandparent of/);
    assert.equal(await page.run(`document.querySelector('#world-pop input[data-rule="disjoint"]').disabled`), false, 'an optional rule is free');
    // ticking a class switches on what it needs: Big school brings attends and Domain and range; At a big school brings Big school
    await change(app, { op: 'set', values: { BigSchoolIsOn: false, BigSchoolStudentIsOn: false, EmptyBuildingIsOn: false } }, { op: 'rule', rule: 'domain', on: false }, { op: 'property', property: 'attends', on: false });
    await page.until(`!document.querySelector('#world-pop input[data-world="BigSchoolStudentIsOn"]').checked`, 'the classes are off');
    await page.run(`document.querySelector('#world-pop input[data-world="BigSchoolStudentIsOn"]').click()`);
    await page.until(`document.querySelector('#world-pop input[data-world="BigSchoolIsOn"]').checked && document.querySelector('#world-pop input[data-rule="domain"]').checked && document.querySelector('#world-pop input[data-define="attends"]').checked`, 'At a big school brought Big school, Domain and range and attends');
  } finally { await page.close(); app.stop(); }
});

// The graph's gear (owner, 2026-12-13): a thumbnail of the configuration, only the relationships that can be used, with the rules they need switched on with them. "If we turn on parent
// of, that does not REQUIRE inverse - but child of does - so that would turn it on."
test('the gear on the graph bar is a thumbnail of the usable relationships; parent of needs nothing, child of brings Inverse, a friend link brings Symmetric', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 8 });
  const page = await openPage(`http://127.0.0.1:${PORT + 8}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('props-open')`, 'the graph and its gear');
    assert.equal(await page.run(`document.getElementById('props-pop').hidden`), true, 'closed until asked for');
    await app.api('POST', '/api/world/reset/empty-world');
    // (the classes the world works out are in the gear's Advanced view: the shared picks box, the same as the street's gear)
    await page.run(`localStorage.setItem('worlds.street.picks', 'advanced')`);
    await page.reload();
    await new Promise((r) => setTimeout(r, 1200));
    await page.until(`document.getElementById('props-open') && document.querySelectorAll('#props-pop input[data-pick]:not([data-pick*=":"])').length > 5 && !document.querySelector('#props-pop input[data-pick="isParentOf"]').checked`, 'reloaded on the empty world');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden && document.querySelectorAll('#props-pop input[data-pick]:not([data-pick*=":"])').length > 5`, 'the thumbnail');
    const props = await page.run(`[...document.querySelectorAll('#props-pop input[data-pick]:not([data-pick*=":"])')].map((i) => i.dataset.pick)`);
    assert.ok(props.includes('isParentOf') && props.includes('isFriendOf') && props.includes('hasGradeLevel'), 'the relationships and values that can be used');
    // what the world works out is in it too, and all of About a person
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#props-pop input[data-pick^="class:"]')].map((i) => i.dataset.pick).sort()`), ['class:BigSchool', 'class:BigSchoolStudent', 'class:ChildAtHome', 'class:EmptyBuilding', 'class:HasNoHomeStated', 'class:NotAParent']);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#props-pop input[data-pick]:not([data-pick*=":"])')].map((i) => i.dataset.pick).filter((id) => ['hasFavoriteColor', 'isJuggler'].includes(id))`), ['hasFavoriteColor', 'isJuggler'], 'all of About a person');
    // the gear is in the graph's bar, in the top right corner, right beside the plus that adds people (owner, 2026-12-15), and its pop-up opens under it
    const place = await page.run(`(() => { const box = (id) => { const r = document.getElementById(id).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
      return { gear: box('props-open'), plus: box('join-open'), pop: box('props-pop'), inBar: !!document.getElementById('props-open').closest('#graph-bar'), w: innerWidth, h: innerHeight }; })()`);
    assert.ok(place.inBar, 'the gear is one of the bar\'s controls');
    assert.ok(place.gear.r > place.w - 90 && place.gear.t < 90, `the gear is in the top right corner (${JSON.stringify(place.gear)})`);
    // (between them since 2027-01-01: "+ kind of fact", the way to a new kind of fact; the three are one run of controls on one line)
    const kind = await page.run(`(() => { const r = document.getElementById('kind-new').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; })()`);
    assert.ok(Math.abs(place.gear.t - place.plus.t) < 3 && kind.l >= place.plus.r && kind.l - place.plus.r < 14 && place.gear.l >= kind.r && place.gear.l - kind.r < 14, `beside the plus and + kind of fact, on their line (${JSON.stringify([place.plus, kind, place.gear])})`);
    assert.ok(place.pop.t >= place.gear.b && place.pop.b <= place.h && place.pop.r <= place.w, `its pop-up opens under it, inside the frame (${JSON.stringify(place.pop)})`);
    assert.ok(props.includes('isGrandparentOf') && props.includes('isA'), 'what a rule only concludes (is grandparent of) is in the list too: it can be switched off (owner, 2026-12-15)');
    const rules = async () => world(app);
    await page.run(`document.querySelector('#props-pop input[data-pick="isParentOf"]').click()`);
    await page.until(`document.querySelector('#props-pop input[data-pick="isParentOf"]').checked`, 'parent of on');
    assert.equal(ruleIsOn(await worldSays(app, (t) => isIn(t, 'isParentOf'), 'is parent of is in the ontology'), 'inverse'), false, 'is parent of does not need Inverse');
    await page.run(`document.querySelector('#props-pop input[data-pick="isChildOf"]').click()`);
    await page.until(`document.querySelector('#props-pop input[data-pick="isChildOf"]').checked`, 'child of on');
    await worldSays(app, (t) => ruleIsOn(t, 'inverse'), 'is child of brings Inverse');
    await page.run(`document.querySelector('#props-pop input[data-pick="isFriendOf"]').click()`);
    await page.until(`document.querySelector('#props-pop input[data-pick="isFriendOf"]').checked`, 'friend of on');
    await worldSays(app, (t) => ruleIsOn(t, 'symmetric'), 'a friend link brings Symmetric');
  } finally { await page.close(); app.stop(); }
});

test('the graph\'s relationships pop-up carries the big-school size, 1 to 5, and pressing a number changes the world\'s setting', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 30 });
  const page = await openPage(`http://127.0.0.1:${PORT + 30}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('props-open')`, 'the graph and its gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`document.querySelectorAll('#props-pop .world-num').length === 5`, 'the numbers 1 to 5 in the pop-up');
    const size = async () => (await world(app)).world.BigSchoolMinSize;
    const was = await size();
    const pick = was === 5 ? 4 : 5;
    await page.run(`document.querySelector('#props-pop .world-num[data-value="${pick}"]').click()`);
    await page.until(`document.querySelector('#props-pop .world-num.on')?.dataset.value === '${pick}'`, 'the number is picked');
    assert.equal(await size(), pick, 'the world\'s setting changed');
  } finally { await page.close(); app.stop(); }
});
