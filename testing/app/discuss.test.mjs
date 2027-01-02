// The Discuss stop (stop 11): a conversation that changes the world. The language model is stood in for by a small server that
// speaks the Messages API and answers with a script, so no key is used and nothing is paid for; what is held is everything
// that is ours: the key is read from the app's environment when a message is sent (and its absence is an error that says so),
// the tools the model is given change the world exactly as the pages do (a fact, a rule, a person, a property, a setting),
// what they changed is said, the changes are the reader's to undo and save, and the page shows it all beside the world's graph.
//
// Run: node --test testing/app/discuss.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { startApp, discussed } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43269, FAKE = 43270;

// A stand-in for the service: `script` gets the request (parsed) and says what the model answers.
function fakeModel(script) {
  const seen = [];
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      const parsed = JSON.parse(body);
      seen.push({ key: req.headers['x-api-key'], body: parsed });
      const answer = script(parsed, seen.length);
      res.writeHead(answer.status || 200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(answer.body));
    });
  });
  return new Promise((resolve) => server.listen(FAKE, '127.0.0.1', () => resolve({ seen, stop: () => server.close() })));
}
const use = (id, name, input) => ({ type: 'tool_use', id, name, input });
const calls = (...uses) => ({ body: { stop_reason: 'tool_use', content: uses } });
const says = (text) => ({ body: { stop_reason: 'end_turn', content: [{ type: 'text', text }] } });
const lastResults = (parsed) => { const m = parsed.messages.at(-1); return Array.isArray(m.content) ? m.content.filter((b) => b.type === 'tool_result') : []; };

const env = (extra = {}) => ({ ANTHROPIC_API_KEY: 'test-key-not-real', DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages`, ...extra });

test('the conversation changes the world with the pages\' own operations, says what it changed, and can be undone', async () => {
  const model = await fakeModel((req) => {
    const results = lastResults(req);
    if (!results.length) return calls(use('t1', 'describe_world', {}));
    const names = results.map((r) => r.tool_use_id);
    if (names.includes('t1')) {
      const world = JSON.parse(results[0].content);
      assert.ok(world.individuals.some((i) => i.id === 'Donny'), 'the model is told who is in the world');
      assert.ok(world.rules.some((r) => r.id === 'inverse' && typeof r.on === 'boolean') && world.settings.some((s) => s.name === 'BigSchoolMinSize'), 'its rules (each on or off) and its settings');
      return calls(use('t2', 'add_person', { name: 'Maya' }), use('t3', 'state_fact', { subject: 'Dax', property: 'isParentOf', object: 'Maya' }),
        use('t4', 'switch_rule', { rule: 'inverse', on: true }), use('t5', 'set_setting', { name: 'BigSchoolMinSize', value: 5 }),
        use('t6', 'add_property', { label: 'school mascot', type: 'text', applies_to: 'school' }));
    }
    if (names.includes('t6')) return calls(use('t7', 'state_fact', { subject: 'BremenElementary', property: 'schoolMascot', object: 'Cows' }), use('t8', 'state_fact', { subject: 'Nobody', property: 'nonsense', object: 'x' }));
    return says('Done: Maya is Dax\'s child, the inverse rule is on, a school is big above five students, and schools have a mascot.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const before = await app.api('GET', '/api/world-admin/changes');
    const r = await discussed(app.api, { messages: [{ role: 'user', content: 'Dax has a little brother, Maya. Turn on the inverse rule, make big schools bigger and give schools a mascot.' }] });
    assert.match(r.reply, /Maya is Dax's child/);
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['add_person', false], ['state_fact', false], ['switch_rule', false], ['set_setting', false], ['add_property', false], ['state_fact', false], ['state_fact', true]],
      'what was done is listed, the one that failed as a failure, and the reading of the world is not');
    assert.match(r.actions.at(-1).result, /Not a property|nonsense/, 'a failed tool says why, to the model and to the reader');
    assert.ok(model.seen.every((s) => s.key === 'test-key-not-real'), 'the key in the app\'s environment is the one sent, and only to the address named');
    assert.ok(model.seen[0].body.tools.length === 18 && model.seen[0].body.tools.some((t) => t.name === 'include') && /one world/.test(model.seen[0].body.system), 'the tools, a derived value, the world\'s clock and what the world includes among them');

    const page = await app.api('GET', '/api/page');
    const facts = page.facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(facts.includes('Dax|isParentOf|Maya'), 'the fact is stated');
    assert.ok(facts.includes('BremenElementary|schoolMascot|Cows'), 'and so is a value of the property the conversation added');
    assert.ok(page.rules.find((x) => x.rule_id === 'inverse').is_enabled, 'the rule is on');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.individuals.some((i) => i.id === 'Maya'), 'the world has Maya');
    assert.equal(world.world.BigSchoolMinSize, 5, 'and the setting');
    assert.ok(world.properties.some((p) => p.PropertyId === 'schoolMascot'), 'and the property');
    assert.ok(world.values.some((v) => v.individual === 'BremenElementary' && v.property === 'schoolMascot' && v.value === 'Cows'), 'whose value the world\'s tables hold');
    const after = await app.api('GET', '/api/world-admin/changes');
    assert.ok(after.unsaved > before.unsaved || (after.changes ?? 0) > (before.changes ?? 0) || JSON.stringify(after) !== JSON.stringify(before), 'the changes are unsaved changes, the reader\'s to save');
    // Undo goes change by change, like any change.
    await app.api('POST', '/api/edits/undo');
    const undone = (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(!undone.includes('BremenElementary|schoolMascot|Cows'), 'the last change is undone');
  } finally { app.stop(); model.stop(); }
});

// (The link is a cousin: is sibling of was the example until 2026-12-13, when it became one of the ontology's own properties and adding it again
// was refused, "There already is a table isSiblingOf".)
test('a link the conversation adds can be symmetric: the symmetric rule concludes the other direction', async () => {
  const model = await fakeModel((req) => {
    const results = lastResults(req);
    if (!results.length) return calls(use('s1', 'add_property', { label: 'is cousin of', type: 'link', applies_to: 'person', symmetric: true }));
    if (results.some((r) => r.tool_use_id === 's1')) return calls(use('s2', 'state_fact', { subject: 'Donny', property: 'isCousinOf', object: 'Tessa' }), use('s3', 'switch_rule', { rule: 'symmetric', on: true }));
    return says('Cousins go both ways.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const r = await discussed(app.api, { messages: [{ role: 'user', content: 'Donny and Tessa are cousins, and cousins are symmetric.' }] });
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['add_property', false], ['state_fact', false], ['switch_rule', false]], JSON.stringify(r.actions));
    const page = await app.api('GET', '/api/page');
    const prop = (await app.api('GET', '/api/world-admin/tables/Properties')).rows.find((x) => x.PropertyId === 'isCousinOf');
    assert.ok(prop && prop.IsSymmetric === true, 'the property is symmetric: ' + JSON.stringify(prop));
    assert.ok(page.facts.some((f) => f.statement_id === 'Donny|isCousinOf|Tessa' && f.is_in_effect), 'the stated link');
    assert.ok(page.conclusions.some((c) => c.rule === 'symmetric' && c.target === 'Tessa|isCousinOf|Donny'), 'and the symmetric rule concludes the other direction');
    assert.ok(page.edges.some((e) => e.statement_id === 'Tessa|isCousinOf|Donny' && e.is_conclusion), 'which the graph draws');
  } finally { app.stop(); model.stop(); }
});

// (Owner, 2026-12-19: asked to say "Mr. Carter is a Mechanic", the conversation stated isA with a name that was no class. A stray individual named
// Mechanic was made, the fact named it as a class, and the world's tables could no longer be written: "MrCarter|isA|Mechanic names a class that is
// not a class". The conversation had no way to add a class.)
test('what somebody is, is a class: a name that is no class is refused in words and changes nothing, and a class is added like a property is', async () => {
  let refusal = null, described = null;
  const model = await fakeModel((req) => {
    const results = lastResults(req), ids = results.map((r) => r.tool_use_id);
    const said = req.messages[0].content;
    if (/^CHANGE:/.test(said)) {
      if (!results.length) return calls(use('k1', 'add_class', { name: 'Plumber', kind_of: 'Building' }));
      if (ids.includes('k1')) return calls(use('k2', 'change_class', { class: 'Plumber', kind_of: 'none' }));
      return says('Plumber is a kind of nothing.');
    }
    if (/^Mr\. Carter is a mechanic/.test(said)) {
      if (!results.length) return calls(use('c1', 'state_fact', { subject: 'Mr. Carter', property: 'isA', object: 'Mechanic' }));
      refusal = results[0];
      return says('Mechanic is not a class here.');
    }
    if (!results.length) return calls(use('c2', 'add_class', { name: 'Mechanic', kind_of: 'Person' }));
    if (ids.includes('c2')) return calls(use('c3', 'state_fact', { subject: 'Mr. Carter', property: 'isA', object: 'Mechanic' }), use('c4', 'switch_rule', { rule: 'subclass', on: true }));
    if (ids.includes('c3')) return calls(use('c5', 'describe_world', {}));
    described = JSON.parse(results[0].content);
    return says('Mr. Carter is a Mechanic.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const before = await app.api('GET', '/api/world');
    // The name is no class: nothing is stated, nobody is made, and the world still answers.
    const no = await discussed(app.api, { messages: [{ role: 'user', content: 'Mr. Carter is a mechanic' }] });
    assert.deepEqual(no.actions.map((a) => [a.tool, a.error]), [['state_fact', true]], JSON.stringify(no.actions));
    assert.match(no.actions[0].result, /Mechanic/, 'the refusal names what was typed');
    assert.match(no.actions[0].result, /not a class/, 'says it is no class');
    assert.match(no.actions[0].result, /add_class/, 'and how the conversation adds one');
    assert.equal(refusal.is_error, true, 'the model is told it failed');
    const still = await app.api('GET', '/api/world');
    assert.deepEqual(still.individuals.map((i) => i.id), before.individuals.map((i) => i.id), 'nobody was made: not Mr. Carter, and no individual named Mechanic');
    assert.deepEqual(still.classes.map((c) => c.id), before.classes.map((c) => c.id), 'and no class');
    // The class is added, as a kind of Person, and then somebody is one.
    const yes = await discussed(app.api, { messages: [{ role: 'user', content: 'Add a class Mechanic, a kind of Person, and say Mr. Carter is one.' }] });
    assert.deepEqual(yes.actions.map((a) => [a.tool, a.error]), [['add_class', false], ['state_fact', false], ['switch_rule', false]], JSON.stringify(yes.actions));
    assert.match(yes.actions[0].result, /Mechanic/, 'what was added is said');
    assert.ok(described.classes.some((c) => c.id === 'Mechanic' && c.kind_of === 'Person'), 'the model is told the classes there are: ' + JSON.stringify(described.classes));
    const world = await app.api('GET', '/api/world');
    const cls = world.classes.find((c) => c.id === 'Mechanic');
    assert.ok(cls && cls.carried === true && cls.subClassOf === 'Person', 'the class is a row of the world, carried with it, a kind of Person: ' + JSON.stringify(cls));
    assert.ok(world.individuals.some((i) => i.id === 'MrCarter') && !world.individuals.some((i) => i.label === 'Mechanic'), 'Mr. Carter is in the world, and Mechanic is nobody');
    assert.ok(world.isA.some((m) => m.individual === 'MrCarter' && m.class === 'Mechanic' && m.stated), 'the world\'s tables say he is a Mechanic, as stated');
    assert.ok(world.isA.some((m) => m.individual === 'MrCarter' && m.class === 'Person' && m.concluded && !m.stated), 'and conclude that he is a Person, because a Mechanic is a kind of Person');
    // The pages' own way says the same: the object of "is a" is a class, of a link somebody in the world; a class is a change of its own.
    const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
    await assert.rejects(() => edit({ op: 'state', subject: 'Dax', property: 'isA', object: 'Donny' }), /Donny.*not a class/s);
    await assert.rejects(() => edit({ op: 'state', subject: 'Dax', property: 'isParentOf', object: 'Mechanic' }), /Mechanic is a class/);
    await assert.rejects(() => edit({ op: 'class', label: 'Mechanic' }), /already/);
    await assert.rejects(() => edit({ op: 'class', label: 'Donny' }), /Donny/);
    const after = (await edit({ op: 'state', subject: 'Dax', property: 'isA', objectNamed: 'Plumber' })).view;
    assert.ok(after.classes.some((c) => c.id === 'Plumber' && c.carried === true) && after.isA.some((m) => m.individual === 'Dax' && m.class === 'Plumber' && m.stated), 'a name the world has no class by is made one from a page (owner, 2027-01-01: "This should make it a class."), and somebody stated to be one');
    assert.equal(after.classes.find((c) => c.id === 'Plumber').subClassOf, 'Person', 'a class that is said to be a kind of nothing is a kind of Person (the rulebook says which: __meta__ new-class-kind-of)');
    // A class there is already is CHANGED, not added again under another name (owner, 2026-12-19: "I want to make Library a subclass of
    // Building ... Why can't we do this?"): from a page, and by the conversation, whose add_class with a kind named does the same.
    const moved = (await edit({ op: 'class', class: 'Plumber', subClassOf: 'Building' })).view;
    assert.equal(moved.classes.find((c) => c.id === 'Plumber').subClassOf, 'Building', 'what a class is a kind of is changed');
    assert.ok(moved.isA.some((m) => m.individual === 'Dax' && m.class === 'Building' && m.concluded), 'and whoever is one is concluded to be of the other');
    await assert.rejects(() => edit({ op: 'class', class: 'Mechanic', subClassOf: 'Mechanic' }), /cannot be a kind of it too/);
    await assert.rejects(() => edit({ op: 'class', class: 'Mechanic', subClassOf: 'Nowhere' }), /Nowhere.*not a class/s);
    await assert.rejects(() => edit({ op: 'class', class: 'School', subClassOf: 'Person' }), /platform's own/);
    await assert.rejects(() => edit({ op: 'class', class: 'Gardener', subClassOf: 'Person' }), /Gardener.*not a class/s);
    await edit({ op: 'class', class: 'Plumber', subClassOf: 'Person' });
    const again = await discussed(app.api, { messages: [{ role: 'user', content: 'CHANGE: make Plumber a kind of Building, then of nothing' }] });
    assert.deepEqual(again.actions.map((a) => [a.tool, a.error]), [['add_class', false], ['change_class', false]], JSON.stringify(again.actions));
    assert.match(again.actions[0].result, /Plumber is a kind of Building now/);
    assert.match(again.actions[1].result, /Plumber is a kind of nothing now/);
    assert.equal((await app.api('GET', '/api/world')).classes.find((c) => c.id === 'Plumber').subClassOf, null);
    // A class of places is a kind of Building, and what is one is concluded to be a building.
    const library = (await edit({ op: 'class', label: 'Library', subClassOf: 'Building' }, { op: 'join', label: 'Town Library' }, { op: 'state', subject: 'TownLibrary', property: 'isA', object: 'Library' })).view;
    assert.ok(library.isA.some((m) => m.individual === 'TownLibrary' && m.class === 'Building' && m.concluded && !m.stated), 'the world concludes that the library is a Building');
    assert.ok(!library.isA.some((m) => m.individual === 'TownLibrary' && m.class === 'Person'), 'and nothing says it is a Person');
    assert.ok(!after.individuals.some((i) => /Plumber|Mechanic/.test(i.label)), 'still nobody by a class\'s name');
  } finally { app.stop(); model.stop(); }
});

// The rails (owner, 2026-12-19: "We keep trying to do things with the chat - and it doesn't let us. Why can't we open up the rails, and basically
// train that bot to update anything about the ontology. Nothing should break, right?"). His case: "a building is not empty if it has any employees".
// The conversation reads the ontology's own tables and writes them; here it does what he asked for the ontology's way: the kinds of fact that
// count as use (attends, works at) are each a subproperty of one kind of fact, and Empty building counts that one. A change the world cannot be
// computed with is refused in words and nothing changes.
test('the rails: the conversation reads and writes the ontology\'s own tables, a rule is a row it can rewrite, and a change that cannot work is refused and undone', { timeout: 15 * 60 * 1000 }, async () => {
  let definitions = null, refused = null, toldLater = '';
  const model = await fakeModel((req) => {
    const results = lastResults(req), ids = results.map((r) => r.tool_use_id), said = req.messages[0].content;
    if (/^BREAK/.test(said)) {
      // (the world is computed once the model is done, 2026-12-31: a change refused only then is taken back, and the model is told in words)
      const last = req.messages.at(-1), note = Array.isArray(last.content) ? last.content.find((b) => b.type === 'text') : null;
      if (note) { toldLater = note.text; return says('None of those could be done.'); }
      if (!results.length) return calls(use('b1', 'change_row', { table: 'ClassDefinitions', key: 'EmptyBuilding', values: { IntersectionOf: 'Nonsense' } }), use('b2', 'change_row', { table: 'Things', key: 'School', values: { SubClassOf: 'Person' } }),
        use('b3', 'add_row', { table: 'PageTexts', values: { PageTextId: 'x', Text: 'y' } }), use('b4', 'remove_row', { table: 'Properties', key: 'attends' }));
      refused = results;
      return says('None of those could be done.');
    }
    if (!results.length) return calls(use('r1', 'read_table', { table: 'ClassDefinitions' }));
    if (ids.includes('r1')) {
      definitions = JSON.parse(results[0].content);
      return calls(use('r2', 'add_property', { label: 'works at', type: 'link', applies_to: 'person' }), use('r3', 'add_property', { label: 'uses', type: 'link', applies_to: 'person' }));
    }
    if (ids.includes('r3')) return calls(
      use('r4', 'add_row', { table: 'PropertyAxioms', values: { PropertyAxiomId: 'subproperty:attends~uses', Kind: 'subproperty', Property: 'attends', First: 'uses' } }),
      use('r5', 'add_row', { table: 'PropertyAxioms', values: { PropertyAxiomId: 'subproperty:worksAt~uses', Kind: 'subproperty', Property: 'worksAt', First: 'uses' } }),
      use('r6', 'change_row', { table: 'ClassDefinitions', key: 'EmptyBuilding', values: { OnProperty: 'uses', Meaning: 'A building nobody uses: nobody attends it and nobody works at it.' } }),
      use('r7', 'switch_rule', { rule: 'subproperty', on: true }), use('r8', 'switch_rule', { rule: 'subclass', on: true }));
    if (ids.includes('r8')) return calls(use('r9', 'state_fact', { subject: 'Dax', property: 'worksAt', object: 'Bremen High' }));
    return says('A building is empty only when nobody attends it and nobody works at it.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const empty = (t) => t.isA.filter((m) => m.class === 'EmptyBuilding').map((m) => m.individual).sort();
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'subclass', on: true }, { op: 'rule', rule: 'domain', on: true }] });
    const before = await app.api('GET', '/api/world');
    assert.deepEqual(empty(before), ['BremenHigh'], 'to begin with, the school nobody attends is the empty building');
    const r = await discussed(app.api, { messages: [{ role: 'user', content: 'A building is not empty if it has any employees. Dax works at Bremen High.' }] });
    assert.deepEqual(r.actions.filter((a) => a.error), [], 'every change was kept: ' + JSON.stringify(r.actions.filter((a) => a.error)));
    assert.deepEqual(r.actions.map((a) => a.tool), ['add_property', 'add_property', 'add_row', 'add_row', 'change_row', 'switch_rule', 'switch_rule', 'state_fact'], 'reading a table is no change');
    // What the conversation was told of the table: what it is, each field with what it means, and the rows.
    assert.equal(definitions.table, 'ClassDefinitions');
    assert.ok(definitions.says.length > 40 && definitions.fields.find((f) => f.name === 'OnProperty').says.length > 10, 'the table and its fields say what they are, in the rulebook\'s own words');
    assert.equal(definitions.rows.find((d) => d.ClassDefinitionId === 'EmptyBuilding').IntersectionOf, 'Building', 'and the row that says what an empty building is');
    // The rule is the world's now, and the world computes with it: somebody works at the school nobody attends, so it is not empty.
    const world = await app.api('GET', '/api/world');
    const rule = world.definitions.find((d) => d.ClassDefinitionId === 'EmptyBuilding');
    assert.deepEqual([rule.OnProperty, rule.IsCarried], ['uses', true], 'the definition counts the broader kind of fact, and is marked the world\'s own');
    assert.deepEqual(empty(world), [], 'nothing is empty: Dax works at Bremen High, and working at a place is using it');
    assert.ok(world.links.some((l) => l.property === 'uses' && l.subject === 'Donny' && l.object === 'BremenElementary' && l.concluded), 'attending a school is using it (concluded by Subproperty)');
    // Taken back (the fact, by Undo), the building is empty again: the rule stands.
    await app.api('POST', '/api/edits/undo');
    assert.deepEqual(empty(await app.api('GET', '/api/world')), ['BremenHigh'], 'with nobody working there it is empty again');
    // What cannot work is refused in words, and nothing changes: a definition that names no class, one of the platform's own classes, a
    // table that is no part of the ontology, a kind of fact that stated facts stand on.
    const was = JSON.stringify((await app.api('GET', '/api/world-admin/tables/ClassDefinitions')).rows);
    const no = await discussed(app.api, { messages: [{ role: 'user', content: 'BREAK things' }] });
    assert.deepEqual(no.actions.map((a) => [a.tool, a.error]), [['change_row', true], ['change_row', true], ['add_row', true], ['remove_row', true]], JSON.stringify(no.actions));
    assert.match(no.actions[0].result, /Nonsense/, 'the platform says what is wrong with the definition');
    assert.match(no.actions[1].result, /platform's own/);
    assert.match(no.actions[2].result, /not one of the ontology's tables/);
    assert.match(no.actions[3].result, /attends/);
    const kinds = ['change_row {"table":"ClassDefinitions"', 'change_row {"table":"Things"', 'add_row', 'remove_row'];
    refused.forEach((x, i) => assert.ok(x.is_error || toldLater.includes(kinds[i]), `the model is told change ${i + 1} failed, as it was made or when the world was computed: ${toldLater}`));
    assert.equal(JSON.stringify((await app.api('GET', '/api/world-admin/tables/ClassDefinitions')).rows), was, 'the definitions are as they were');
    assert.deepEqual(empty(await app.api('GET', '/api/world')), ['BremenHigh'], 'and the world still answers');
    // A page says the same change as a row (POST /api/world/edit), and it is computed before it is kept there too.
    await assert.rejects(() => app.api('POST', '/api/world/edit', { ops: [{ op: 'change', table: 'ClassDefinitions', key: 'EmptyBuilding', values: { OnProperty: 'nothingSuch' } }] }), /nothingSuch/);
    const back = (await app.api('POST', '/api/world/edit', { ops: [{ op: 'change', table: 'ClassDefinitions', key: 'EmptyBuilding', values: { OnProperty: 'attends' } }] })).view;
    assert.equal(back.definitions.find((d) => d.ClassDefinitionId === 'EmptyBuilding').OnProperty, 'attends');
  } finally { app.stop(); model.stop(); }
});

// (Owner, 2026-12-19: "Remove this limit": add_property took only "person" or "school", and a number of employees tied to schools made a library a School.)
test('a property is said of any class, or of none: the limit to person and school is gone, and a scope that is no class is refused', { timeout: 10 * 60 * 1000 }, async () => {
  const model = await fakeModel((req) => {
    const results = lastResults(req), ids = results.map((r) => r.tool_use_id);
    if (!results.length) return calls(use('p1', 'add_class', { name: 'Library', kind_of: 'Building' }), use('p2', 'add_property', { label: 'number of employees', type: 'number', applies_to: 'Library' }),
      use('p3', 'add_property', { label: 'nickname', type: 'text' }), use('p4', 'add_property', { label: 'is open', type: 'yes/no', applies_to: 'Building' }), use('p5', 'add_property', { label: 'x', type: 'text', applies_to: 'Nowhere' }));
    if (ids.includes('p5') && !ids.includes('q1')) return calls(use('q1', 'state_fact', { subject: 'Bracket Library', property: 'numberOfEmployees', object: '2' }), use('q2', 'state_fact', { subject: 'Dax', property: 'nickname', object: 'D' }));
    return says('done');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'domain', on: true }, { op: 'rule', rule: 'subclass', on: true }] });
    const r = await discussed(app.api, { messages: [{ role: 'user', content: 'x' }] });
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['add_class', false], ['add_property', false], ['add_property', false], ['add_property', false], ['add_property', true], ['state_fact', false], ['state_fact', false]], JSON.stringify(r.actions));
    assert.match(r.actions[4].result, /Nowhere.*not a class/s);
    const t = await app.api('GET', '/api/world');
    const p = (id) => t.properties.find((x) => x.PropertyId === id);
    assert.equal(p('numberOfEmployees').DomainClass, 'Library');
    assert.equal(p('nickname').DomainClass, null, 'no scope: the property says nothing about what its subject is');
    assert.equal(p('isOpen').Datatype, 'xsd:boolean');
    assert.ok(t.isA.some((m) => m.individual === 'BracketLibrary' && m.class === 'Library'), 'whoever has the property is concluded to be of its class (a domain)');
    assert.ok(!t.isA.some((m) => m.individual === 'BracketLibrary' && m.class === 'School'), 'and is not a School');
    assert.ok(!t.isA.some((m) => m.individual === 'Dax' && m.class === 'Library'), 'a property of no class concludes nothing');
  } finally { app.stop(); model.stop(); }
});

test('without ANTHROPIC_API_KEY there is no conversation, and the error says why; a service that refuses is reported as it said', async () => {
  const model = await fakeModel(() => ({ status: 401, body: { error: { message: 'invalid x-api-key' } } }));
  let app = await startApp({ engine: 'typescript', port: PORT, env: env({ ANTHROPIC_API_KEY: '' }) });
  try {
    await assert.rejects(() => discussed(app.api, { messages: [{ role: 'user', content: 'hello' }] }), /ANTHROPIC_API_KEY is not set/);
    assert.equal(model.seen.length, 0, 'nothing was sent anywhere');
  } finally { app.stop(); }
  app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    await assert.rejects(() => discussed(app.api, { messages: [{ role: 'user', content: 'hello' }] }), /answered 401: invalid x-api-key/);
    await assert.rejects(() => discussed(app.api, { messages: [] }), /conversation so far/);
  } finally { app.stop(); model.stop(); }
});

test('the chat button ends the line of stops: its window floats over the page, changes the world, stays while the world is clicked, moves by its title bar and closes by its x', async () => {
  const model = await fakeModel((req) => (lastResults(req).length ? says('Maya is Dax\'s child now.') : calls(use('a1', 'state_fact', { subject: 'Dax', property: 'isParentOf', object: 'Maya' }))));
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=postgres`);
  const chat = (expression) => `(() => { const d = document.querySelector('.chat-pop iframe')?.contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
  const right = (expression) => `(() => { const d = document.getElementById('stop-world').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const open = () => page.run(`!document.querySelector('.chat-pop').hidden`);
  try {
    await page.size(1400, 800);
    const stops = (await app.api('GET', '/api/stops')).stops;
    assert.equal(stops.length, 10, 'the line is ten stops: Discuss is a button, not a stop');
    assert.ok(!stops.some((s) => s.StopId === 'discuss') && stops.some((s) => s.StopId === 'street' && s.Label === 'School' && s.Number === 1), 'stop 1 is the street, named School since 2027-01-01');
    await page.until(`document.querySelectorAll('#steps.line .step').length === 10 && document.querySelector('#steps .chat-open') && document.querySelector('#steps .world-clock')`, 'the line, with the world clock and the chat button');
    // (the world's own clock stands before it: world-clock.js, a script the line loads once it is drawn: waited for like the button)
    assert.equal(await page.run(`[...document.querySelectorAll('#steps > *')].map((e) => e.className.split(' ')[0]).join()`), 'line-stops,world-clock,chat-wrap', 'the button is the last thing on the row');
    assert.ok(await page.run(`document.querySelector('.chat-open').getBoundingClientRect().right > document.querySelector('.line-stops').getBoundingClientRect().right`), 'at its right end');
    assert.equal(await open(), false, 'it starts closed');
    await page.until(right(`d.querySelector('#graph [data-node="Dax"]')`), 'the world beside it');
    assert.equal(await page.run(right(`!!d.querySelector('#graph [data-node="Maya"]')`)), false, 'Maya is not in the world yet');
    // A click on it opens the panel, with the conversation in it.
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the panel');
    await page.until(chat(`d.getElementById('said') && d.getElementById('send').textContent && d.querySelector('.turn.assistant')`), 'the conversation, with its greeting');
    await page.run(chat(`(() => { const box = d.getElementById('said'); box.value = 'Dax has a little brother, Maya'; d.getElementById('ask').requestSubmit(); return true; })()`));
    await page.until(chat(`d.querySelector('.turn.assistant:last-child p')?.textContent.includes('Maya is Dax')`), 'the reply');
    assert.match(await page.run(chat(`d.querySelector('.did li[data-tool="state_fact"]').textContent`)), /Stated: Dax is parent of Maya/, 'what was changed is said under it');
    await page.until(right(`d.querySelector('#graph [data-node="Maya"]')`), 'Maya in the world\'s graph, without anybody touching it');
    assert.equal(await open(), true, 'still open while it is being used');
    // It floats (owner, 2026-12-19): a click in the editor beside it, in the world's graph or on the page leaves it open, so the world
    // can be worked on while it is talked to.
    await page.click(...await centre('#stop-editor'));
    await page.click(...await page.run(`(() => { const r = document.getElementById('stop-world').getBoundingClientRect(); return [r.x + 30, r.y + 120]; })()`));
    await page.click(...await centre('#stop-name'));
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await open(), true, 'still open after clicks in the editor, the graph and the page');
    // Its title bar drags it out of the way, and where it was left is where it opens next time.
    const before = await page.run(`(() => { const r = document.querySelector('.chat-pop').getBoundingClientRect(); return [r.x, r.y]; })()`);
    const [bx, by] = await page.run(`(() => { const r = document.querySelector('.chat-title').getBoundingClientRect(); return [r.x + 20, r.y + r.height / 2]; })()`);
    await page.drag(bx, by, bx - 500, by + 150);
    const after = await page.run(`(() => { const r = document.querySelector('.chat-pop').getBoundingClientRect(); return [r.x, r.y]; })()`);
    assert.ok(Math.abs(after[0] - (before[0] - 500)) < 6 && Math.abs(after[1] - (before[1] + 150)) < 6, `moved by its title bar: ${before} -> ${after}`);
    // Its x closes it; the button brings it back where it was left, with the same words.
    await page.click(...await centre('.chat-x'));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the window gone after its x');
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the window again');
    assert.equal(await page.run(chat(`d.querySelectorAll('.turn.user').length`)), 1, 'the same conversation');
    const again = await page.run(`(() => { const r = document.querySelector('.chat-pop').getBoundingClientRect(); return [r.x, r.y]; })()`);
    assert.ok(Math.abs(again[0] - after[0]) < 2 && Math.abs(again[1] - after[1]) < 2, 'where it was left');
    // The button closes it too, and so does Escape inside the conversation.
    await page.click(...await centre('.chat-open'));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the window gone after the button');
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the window once more');
    await page.run(chat(`d.getElementById('said').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the window gone after Escape');
    // The conversation is kept for this tab: another stop and back is the same words.
    await page.run(`location.href = '/?stop=docs'`);
    await page.until(`document.body.dataset.stop === 'docs' && document.querySelector('.chat-open')`, 'the Docs stop');
    await page.click(...await centre('.chat-open'));
    await page.until(chat(`d.querySelectorAll('.turn.user').length === 1`), 'the same conversation');
  } finally { await page.close(); app.stop(); model.stop(); }
});

// Owner, 2027-01-01, of a header whose tabs read 1 Graph, 2, 3, 4, 5: "they should probably always be expanded and then scroll ... we don't want anyone to
// have to click through 5 tabs to find what they want." Until then a narrow band showed a tab as its number alone (all but the first and the one shown).
test('when the line narrows every tab keeps its name: the row of tabs is one row that scrolls, with the tab shown in sight and the + at its end', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=graph`);
  try {
    await page.size(1000, 800);
    await page.until(`document.querySelectorAll('#steps.line .step').length === 10`, 'the line');
    const TABS = `[...document.querySelectorAll('#steps .step')]`, ROW = `document.querySelector('#steps .line-stops')`;
    assert.deepEqual(await page.run(`${TABS}.map((s) => getComputedStyle(s.querySelector('.long')).display !== 'none' && s.querySelector('.long').getBoundingClientRect().width > 10)`), Array(10).fill(true), 'every tab shows its name');
    assert.equal(await page.run(`new Set(${TABS}.map((s) => Math.round(s.getBoundingClientRect().top))).size`), 1, 'in one row');
    assert.ok(await page.run(`${ROW}.scrollWidth > ${ROW}.clientWidth + 50`), 'which is wider than its place, so it scrolls');
    const inSight = (sel) => page.run(`(() => { const r = ${ROW}.getBoundingClientRect(), t = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return t.left >= r.left - 1 && t.right <= r.right + 1; })()`);
    assert.equal(await inSight('#steps .step.here'), true, 'the tab shown is in sight');
    assert.equal(await inSight('#steps .line-add'), true, 'and so is the +, at the end of what is in sight');
    await page.run(`(() => { ${ROW}.scrollLeft = ${ROW}.scrollWidth; return 1; })()`);
    assert.equal(await inSight('#steps .step[data-view="Docs"]'), true, 'scrolled to its end, the last tab is in sight');
    assert.equal(await inSight('#steps .line-add'), true, 'with the + still there');
    // a tab far along the row is in sight when its page opens
    await page.run(`location.href = '/?stop=docs'`);
    await page.until(`document.body.dataset.stop === 'docs' && document.querySelector('#steps .step.here[data-view="Docs"]')`, 'the Docs stop');
    assert.equal(await inSight('#steps .step.here'), true, 'Docs, the tab shown, is in sight');
    await page.run(`location.href = '/?stop=graph'`);
    await page.until(`document.body.dataset.stop === 'graph' && document.querySelectorAll('#steps.line .step').length === 10`, 'the Graph again');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.chat-open .long')).display`), 'none', 'and the chat button an icon');
    const names = await page.run(`[...document.querySelectorAll('#steps .step')].map((s) => [s.title.split(':')[0], s.getAttribute('aria-label') || s.textContent.trim()])`);
    assert.deepEqual(names.map((n) => n[0]), ['School', 'Graph', 'OWL and SHACL', 'LinkML', 'Ontology editor', 'Concept editor', 'Postgres database', 'Rulebook editor', 'Excel', 'Docs'], 'the hover is the stop\'s whole name');
    assert.ok(await page.run(`document.querySelector('.chat-open').title.length > 30 && document.querySelector('.chat-open').getAttribute('aria-label') === 'Discuss'`), 'the button says what it is');
  } finally { await page.close(); app.stop(); }
});
