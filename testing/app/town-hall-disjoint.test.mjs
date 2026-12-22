// Classes that share no member (owner, 2026-12-21: "Pia is friend of South Ward" must be caught). A class says which classes it is disjoint with
// (`disjointWith` in a world file, Things.DisjointWith in the rulebook, owl:disjointWith in the OWL, DisjointClasses in the world's tables); a friend link
// has the domain and range Person, so stating one to a ward concludes the ward is a Person, which a Ward may not be: a contradiction, counted and
// listed with the others, on every engine.
//
//   * the Town Hall file carries the pairs and a world file brings them out again (the round trip);
//   * a file whose class is disjoint with something that is no class, or with itself, is refused by name;
//   * the Town Hall has no contradiction as it stands; "Pia is friend of South Ward" is one, the same on TypeScript, Postgres and the OWL rules;
//   * taking the fact back, or switching the Disjoint rule off, makes it go.
//
// Run: node --test testing/app/town-hall-disjoint.test.mjs        (ports 43441-43444)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { openPage } from './browser.mjs';

const HALL = path.join(PROJECT, 'worlds', 'town-hall.world.json');
function hall(text = fs.readFileSync(HALL, 'utf8')) {
  const hubPath = path.join(tempDir('hall-disjoint-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(text, hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const friend = { op: 'state', subject: 'Pia', property: 'isFriendOf', object: 'SouthWard' };
const asClasses = (file) => Object.fromEntries(file.classes.filter((c) => c.disjointWith).map((c) => [c.id, c.disjointWith]));

test('the Town Hall file says which classes share no member, and a world file brings them out again', () => {
  const file = JSON.parse(fs.readFileSync(HALL, 'utf8'));
  const said = asClasses(file);
  for (const [a, b] of [['Ward', 'Person'], ['Ward', 'Business'], ['Business', 'Person']]) assert.ok(said[a]?.includes(b) || said[b]?.includes(a), `${a} and ${b} are disjoint`);
  const hubPath = hall();
  const out = worldFile(new Workspace(hubPath));
  assert.deepEqual(asClasses(out), said, 'the file comes out as it went in');
});

test('a class disjoint with what is no class, or with itself, is refused by name', () => {
  const file = JSON.parse(fs.readFileSync(HALL, 'utf8'));
  const withWard = (disjointWith) => JSON.stringify({ ...file, classes: file.classes.map((c) => (c.id === 'Ward' ? { ...c, disjointWith } : c)) });
  const hubPath = path.join(tempDir('hall-disjoint-bad-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  assert.throws(() => worldRows(withWard(['Nothing']), hubPath), /Ward is disjoint with Nothing, which is no class/);
  assert.throws(() => worldRows(withWard(['Ward']), hubPath), /Ward is disjoint with itself/);
  assert.throws(() => worldRows(withWard('Person'), hubPath), /a list of class ids/);
});

for (const [engine, port] of [['typescript', 43441], ['postgres', 43442], ['owl', 43443]]) {
  test(`${engine}: Pia is friend of South Ward is a contradiction, and it goes when the fact or the rule does`, { timeout: 600000 }, async () => {
    const app = await startApp({ engine, port, env: { RULEBOOK_PATH: hall() } });
    try {
      const before = await app.api('GET', '/api/world');
      assert.equal(before.totals.CountOfContradictions, 0, 'no contradiction as the world stands');
      assert.deepEqual(before.checks, []);
      await app.api('POST', '/api/world/edit', { ops: [friend] });
      const now = await app.api('GET', '/api/world');
      assert.ok(now.isA.some((m) => m.individual === 'SouthWard' && m.class === 'Person'), 'the ward is concluded a Person (the range of is friend of)');
      assert.ok(now.isA.some((m) => m.individual === 'SouthWard' && m.class === 'Ward'), 'and it is stated a Ward');
      assert.equal(now.totals.CountOfContradictions, 1, JSON.stringify(now.checks));
      assert.equal(now.checks.length, 1);
      assert.equal(now.checks[0].kind, 'disjoint-classes');
      assert.equal(now.checks[0].subject, 'SouthWard');
      assert.match(now.checks[0].terms, /Person/);
      assert.match(now.checks[0].terms, /Ward/);
      if (engine === 'typescript') {
        // the Town Hall's picture marks the ward in red, and the world's graph says it in words
        const page = await openPage(`http://127.0.0.1:${port}/v2/town-hall/`);
        try {
          await page.size(1500, 1000);
          await page.until('document.querySelector(".ward-banner[data-ward=SouthWard].clash")', 'the South Ward marked');
          assert.equal(await page.run('document.querySelectorAll(".ward-banner.clash").length'), 1, 'only the South Ward');
        } finally { await page.close(); }
        const graph = await openPage(`http://127.0.0.1:${port}/v2/graph.html?frame=graph&backend=typescript`);
        try {
          await graph.size(1200, 800);
          await graph.until('document.querySelector("#alarms .alarm")', 'the contradiction in words');
          assert.match(await graph.run('document.querySelector("#alarms .alarm").textContent'), /South Ward is both a (Ward and a Person|Person and a Ward)/);
          assert.deepEqual(graph.errors().filter((e) => !/favicon/.test(e)), []);
        } finally { await graph.close(); }
      }
      // the Disjoint rule off: nothing is a contradiction
      await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'disjoint', on: false }] });
      assert.equal((await app.api('GET', '/api/world')).totals.CountOfContradictions, 0);
      await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'disjoint', on: true }] });
      assert.equal((await app.api('GET', '/api/world')).totals.CountOfContradictions, 1);
      // the fact taken back
      await app.api('POST', '/api/world/edit', { ops: [{ ...friend, op: 'unstate' }] });
      const after = await app.api('GET', '/api/world');
      assert.equal(after.totals.CountOfContradictions, 0);
      assert.deepEqual(after.checks, []);
    } finally { app.stop(); }
  });
}
