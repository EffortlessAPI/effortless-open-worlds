// A version says what it is in its own world's words (2026-12-24). Until this date the versions page's Data column listed "schools" (a place somebody
// attends) and said "Nobody attends a school" of an election or a brake job, its Rules column said how many students make a school big whatever the
// world, a house said "7 of 8 rules on" and not which, and "since v2" counted facts. Now: the kinds of fact a version states with how many of each, which
// rules are on and which off by name, each class it works out with the setting that class reads (a ClassDefinitions row names both), and, since the
// version it was saved from, each fact stated or taken back in the world's own words, each rule switched, each setting changed (the comparison's first
// two parts: lib/compare.mjs sides). Nothing in the answer or on the page names a school.
//
// Run: node --test testing/app/version-says-its-own-words.test.mjs        (port 43913)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { change } from './world.mjs';
import { openPage } from './browser.mjs';

const PORT = 43913;
// A built-in world as the rulebook an app runs on (version 1 is that world).
function hubOf(world) {
  const hubPath = path.join(tempDir('says-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', `${world}.world.json`), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const sentence = (i) => [i.subject.label, i.words, i.object?.label ?? (i.flag ? '' : i.value)].filter((x) => x !== '' && x != null).join(' ');
const since = (v) => (v.since ? { number: v.since.number, facts: v.since.facts.map((i) => `${i.in} ${i.kind}: ${i.kind === 'thing' ? i.label : sentence(i)}`), rules: v.since.rules.map((i) => `${i.kind} ${i.label}: ${i.a} / ${i.b}`) } : null);

test('a brake job: a version says the kinds of fact it states and which rules are on, and nothing of a school; since its base, each fact and each rule by name', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('brake-job') } });
  const page = await openPage(`http://127.0.0.1:${PORT}/versions.html`);
  try {
    let v = (await app.api('GET', '/api/versions')).versions[0];
    assert.ok(!('schools' in v.data) && !('bigSchoolMinSize' in v.rules), `nothing in what a version says names a school: ${Object.keys(v.data)}, ${Object.keys(v.rules)}`);
    assert.deepEqual(v.rules.settings, [], 'a brake job works out no class that reads a setting');
    assert.deepEqual(v.data.kinds.map((k) => [k.label, k.count]), [['leads to', 6], ['needs skill', 8], ['is done', 2], ['takes minutes', 6]], 'the kinds of fact it states, with how many of each');
    assert.equal(v.data.facts, 22, 'as many as the engine counts stated');
    assert.equal(v.data.type, 'Process');
    // the test drive is ticked (v2), then Transitive is switched off (v3)
    await change(app, { op: 'state', subject: 'TestDrive', property: 'isDone', value: true });
    let all = await app.api('GET', '/api/versions');
    assert.deepEqual(since(all.pending), { number: 1, facts: ['b fact: Test drive is done'], rules: [] }, 'the unsaved row says what a Save would add to version 1');
    await app.api('POST', '/api/world-admin/save', { name: 'The test drive is ticked' });
    await change(app, { op: 'rule', rule: 'transitive', on: false });
    await app.api('POST', '/api/world-admin/save', { name: 'June\'s rules' });
    all = await app.api('GET', '/api/versions');
    const [v1, v2, v3] = all.versions;
    assert.equal(since(v1), null, 'version 1 was saved from nothing');
    assert.deepEqual(since(v2), { number: 1, facts: ['b fact: Test drive is done'], rules: [] });
    assert.deepEqual(since(v3), { number: 2, facts: [], rules: ['rule Transitive: true / false'] });
    assert.deepEqual([v3.rules.all.filter((r) => !r.on).map((r) => r.label), v3.data.kinds.find((k) => k.id === 'isDone').count], [['Transitive'], 3]);
    // how many facts of a kind are on record is the rulebook's own field (Properties.CountOfStatedFacts over Statements.IsOnRecord), the same on every
    // engine: the server counts nothing (until 2026-12-25 it counted the stated rows of each kind itself)
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const rows = (await app.api('GET', `/api/world-admin/tables/Properties?computed=1&backend=${engine}`)).rows;
      assert.deepEqual(Object.fromEntries(rows.filter((p) => Number(p.CountOfStatedFacts) > 0).map((p) => [p.PropertyId, Number(p.CountOfStatedFacts)])), Object.fromEntries(v3.data.kinds.map((k) => [k.id, k.count])), `${engine}: the kinds a version says it states, with the engine's own counts`);
      const facts = (await app.api('GET', `/api/world-admin/tables/Statements?computed=1&backend=${engine}`)).rows;
      assert.equal(facts.filter((f) => f.IsOnRecord === true).length, 23, `${engine}: the facts on record`);
    }

    // the page: the Data column is the kinds of fact and what changed, the Rules column which rules are on; no school anywhere
    await page.reload();
    await page.until(`document.querySelectorAll('#list tr').length === 3`, 'three versions');
    const cells = await page.run(`[...document.querySelectorAll('#list tr')].map((tr) => [tr.querySelector('td').textContent, tr.querySelector('td.says-rules').innerText.trim(), tr.querySelector('td.says-data').innerText.trim().replace(/\\s*\\n\\s*/g, ' | ')])`);
    assert.deepEqual(cells.map((c) => c[0]), ['v3', 'v2', 'v1']);
    assert.match(cells[0][1], /^Every rule on but Transitive$/, `v3's rules: ${cells[0][1]}`);
    assert.match(cells[1][1], /^Every rule on$/);
    assert.match(cells[1][2], /is done 3/, `v2's kinds of fact: ${cells[1][2]}`);
    assert.match(cells[1][2], /Since v1: stated: Test drive is done/, `what v2 changed, in the world's words: ${cells[1][2]}`);
    assert.match(cells[0][2], /Since v2: Transitive switched off/);
    const text = await page.run('document.querySelector(".versions-page").innerText');
    assert.doesNotMatch(text, /school|student/i, 'a brake job\'s versions say nothing of schools or students');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a town: the setting a class it works out reads is the rules\' (Big school from 2), named by the definition\'s own row', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/versions.html`);
  try {
    let all = await app.api('GET', '/api/versions');
    assert.deepEqual(all.versions[0].rules.settings, [{ id: 'BigSchool', label: 'Big school', field: 'BigSchoolMinSize', value: 2 }]);
    assert.deepEqual(all.versions[0].data.kinds.find((k) => k.id === 'attends'), { id: 'attends', label: 'attends', count: 1 });
    await change(app, { op: 'state', subject: 'Dax', property: 'attends', object: 'BremenElementary' });
    await app.api('POST', '/api/world-admin/save', { name: 'Dax goes to school' });
    await change(app, { op: 'set', values: { BigSchoolMinSize: 3 } });
    all = await app.api('GET', '/api/versions');
    assert.deepEqual(since(all.versions[1]), { number: 1, facts: ['b fact: Dax attends Bremen Elementary'], rules: [] });
    assert.deepEqual(since(all.pending), { number: 2, facts: [], rules: ['setting Big school: 2 / 3'] }, 'the unsaved row: the setting changed, by the name of the class that reads it');
    assert.deepEqual(all.pending.rules.settings.map((s) => [s.label, s.value]), [['Big school', 3]]);
    // with the class switched off, the setting is nobody's: the version does not say it
    await change(app, { op: 'set', values: { BigSchoolIsOn: false } });
    assert.deepEqual((await app.api('GET', '/api/versions')).pending.rules.settings, []);
    await app.api('POST', '/api/world-admin/discard');
    await change(app, { op: 'set', values: { BigSchoolMinSize: 3 } });
    await page.reload();
    await page.until(`document.querySelectorAll('#list tr').length === 3`, 'two versions and the unsaved row');
    const cells = await page.run(`[...document.querySelectorAll('#list tr')].map((tr) => [tr.querySelector('td').textContent, tr.querySelector('td.says-rules').innerText.trim().replace(/\\s*\\n\\s*/g, ' | '), tr.querySelector('td.says-data').innerText.trim().replace(/\\s*\\n\\s*/g, ' | ')])`);
    assert.match(cells[0][1], /Every rule on \| Big school from 3/, `the unsaved row's rules: ${cells[0][1]}`);
    assert.match(cells[0][2], /Since v2: Big school from 3/);
    assert.match(cells[1][1], /Every rule on \| Big school from 2/);
    assert.match(cells[1][2], /attends 2/);
    assert.match(cells[1][2], /Since v1: stated: Dax attends Bremen Elementary/);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
