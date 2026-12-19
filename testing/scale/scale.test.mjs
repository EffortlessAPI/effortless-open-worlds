// Scale (owner, 2026-12-19: "Scaling is probably the most important thing in our path right now. If it doesn't scale, we fail!!!").
//
// A world of N individuals goes the platform's whole way: a town file, laid over the build as a version's rows, the app started on it, and the town
// asked for on every engine (GET /api/town with X-ERB-Backend, what every page asks). Every engine must
//   - answer within the time this test allows (SCALE_SECONDS, ten seconds unless said),
//   - say the same: the same links and classes hold, stated and concluded alike, the same totals,
//   - keep the message: every conclusion says where it is held (at: its table, its row and the field that says it is concluded), so the explainer
//     opens the rule and the facts behind it. A world that scales but cannot say why a fact holds has lost the point.
// The world is families of four (two spouses, two children who are siblings and go to the one school), each family's first parent a child of the
// family before: so the ancestor line runs the whole world, and a transitive property reaches as far as there are people.
//
// Measured on 2026-12-19, before anything was done for scale: the stored rulebook's candidate rows grow with the cube of the size (65 individuals:
// 600,000 rows, 128 MB; 129: it cannot be written as one file); the tables written from the same facts compute 257 individuals in TypeScript in
// under a second; Postgres took six minutes over 65 (every candidate pair walks the whole closure again); the OWL rules four seconds.
//
// The same test, run through the app on 2026-12-19 before any change (SCALE_SECONDS=600): 9 individuals passes (TypeScript 0.3 s, Postgres 1.4 s,
// OWL 5.9 s); 33 fails (TypeScript 4.0 s, Postgres 122 s, OWL past the runner's 240 s); 65 is laid in 10.7 s as a 139 MB file and the app does not
// answer; 129 cannot be laid at all (the candidate rows overflow the stack). That is what this test is here to turn green.
//
// Run: node --test testing/scale/scale.test.mjs          (SCALE_SIZES=9,65,129,257 and SCALE_SECONDS=10 are the defaults)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';

const SIZES = (process.env.SCALE_SIZES || '9,65,129,257').split(',').map(Number);
const SECONDS = Number(process.env.SCALE_SECONDS || 10);
const ENGINES = ['typescript', 'postgres', 'owl'];
const PORT = 43905;

// A town file of n individuals: n - 1 people in families of four, and one school.
export function world(n) {
  const people = Array.from({ length: n - 1 }, (_, i) => `P${i}`), facts = [];
  for (let i = 0; i < people.length; i += 4) {
    const [a, b, c, d] = people.slice(i, i + 4);
    if (b) facts.push([a, 'isSpouseOf', b]);
    if (c) facts.push([a, 'isParentOf', c], [c, 'attends', 'School0'], [c, 'hasGradeLevel', 3]);
    if (d) facts.push([b, 'isParentOf', d], [c, 'isSiblingOf', d], [d, 'attends', 'School0']);
    if (i >= 4) facts.push([people[i - 2], 'isFriendOf', c ?? a], [people[i - 4], 'isParentOf', a]);
  }
  facts.push(['School0', 'isA', 'School']);
  for (let i = 0; i < people.length; i += 4) facts.push([people[i], 'isA', 'Person']);
  return {
    format: 'effortless-town/1', id: `scale-${n}`, name: `A world of ${n}`, description: `Families of four and one school, ${n} individuals.`,
    source: 'Made by the scale test.',
    individuals: [...people.map((id) => ({ id, label: id, name: id, portrait: { emoji: '🙂' } })), { id: 'School0', label: 'School0', name: 'School 0', portrait: { emoji: '🏫' } }],
    facts, rules: { inverse: true, symmetric: true, chain: true, domain: true, disjoint: true, subproperty: true, transitive: true, subclass: true },
    uses: { isGrandparentOf: true, isAncestorOf: true, isSiblingOf: true }, settings: { BigSchoolMinSize: 3 },
  };
}

const factKey = (f) => (f.property ? `${f.property}|${f.subject}|${f.object}` : `isA|${f.individual}|${f.class}`);
const summary = (t) => ({
  links: t.links.map((l) => `${factKey(l)}|${l.stated ? 'stated' : ''}${l.concluded ? 'concluded' : ''}`).sort(),
  classes: t.classes.map((c) => `${factKey(c)}|${c.stated ? 'stated' : ''}${c.concluded ? 'concluded' : ''}`).sort(),
  totals: t.totals,
});

for (const n of SIZES) {
  test(`a world of ${n}: laid, and computed by every engine within ${SECONDS} s, each saying the same and why`, { timeout: 60 * 60 * 1000 }, async (t) => {
    // 1. The platform lays the town file over the build: what home does when a person starts a town from a file.
    const started = Date.now();
    const hubPath = path.join(tempDir('scale-'), 'effortless-rulebook.json');
    fs.copyFileSync(committedHub(), hubPath);
    const rows = townRows(world(n), hubPath);
    layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
    const laidS = (Date.now() - started) / 1000;
    t.diagnostic(`laid in ${laidS.toFixed(1)} s, the rulebook file ${(fs.statSync(hubPath).size / 1e6).toFixed(1)} MB`);
    assert.ok(laidS <= SECONDS, `laying a world of ${n} took ${laidS.toFixed(1)} s`);

    // 2. The app on it, asked for the town on every engine.
    const app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
    try {
      const said = {};
      for (const engine of ENGINES) {
        const t0 = Date.now();
        const town = await (await fetch(`http://127.0.0.1:${PORT}/api/town`, { headers: { 'X-ERB-Backend': engine } })).json();
        const s = (Date.now() - t0) / 1000;
        assert.ok(!town.error, `${engine}: ${town.error}`);
        t.diagnostic(`${engine}: ${s.toFixed(1)} s, ${town.links.length} links, ${town.classes.length} classes, ${town.totals.CountOfConclusions} conclusions`);
        assert.ok(s <= SECONDS, `${engine} took ${s.toFixed(1)} s over a world of ${n}`);
        // The message: every conclusion is somewhere the explainer can open.
        const lost = [...town.links, ...town.classes].filter((f) => f.concluded && !(f.at && f.at.table && f.at.key && f.at.concluded));
        assert.deepEqual(lost.map(factKey).slice(0, 5), [], `${engine}: conclusions with nowhere to explain them from`);
        said[engine] = summary(town);
      }
      // The ancestor line runs the whole world: the transitive rule reaches every generation, on every engine.
      const generations = Math.ceil((n - 1) / 4);
      const ancestors = said.typescript.links.filter((l) => l.startsWith('isAncestorOf|P0|')).length;
      assert.ok(ancestors >= generations, `P0, the first parent, is the ancestor of ${ancestors} individuals; the line is ${generations} families long`);
      for (const engine of ENGINES.slice(1)) assert.deepEqual(said[engine], said.typescript, `${engine} says what TypeScript says`);
    } finally { app.stop(); }
  });
}
