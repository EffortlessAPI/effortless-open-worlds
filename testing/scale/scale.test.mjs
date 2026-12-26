// Scale (owner, 2026-12-19: "Scaling is probably the most important thing in our path right now. If it doesn't scale, we fail!!!").
//
// A world of N individuals goes the platform's whole way: a world file, laid over the build as a version's rows, the app started on it, and the world
// asked for on every engine (GET /api/world with X-ERB-Backend, what every page asks). Every engine must
//   - take a change and answer for the world after it within the time this test allows (ten seconds times SPEED_FACTOR),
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
// After the first work for scale (2026-12-19: no candidate rows past twelve individuals; a transitive property's rows only where a path can
// join, rulebook-to-ontology v2026.12.19.1636; the closure walked once per write on Postgres, rulebook-to-postgres v2026.12.19.1633
// memo_closures): 9, 65 and 129 pass at ten seconds; at 257 a change takes 0.4 s, TypeScript answers at once, Postgres in 5.2 s and the OWL
// rules in 10.1 s, a tenth over. That last tenth, and the next size up, are what is left.
//
// The OWL rules at a thousand (2026-12-20; owner: "If it doesn't scale, we fail!!!"). A world of 1,025 individuals has 65,792 ancestor rows,
// and the rules took 13.1 s to compute its tables (16 s through the app). The runner both conformance and the app use
// (execution-substrates/owl/take-test.py) now hashes the joins of a count (a key Oxigraph knows is bound), reads a row's own values row by row
// (LATERAL), counts the children of a row from the child's class, runs the rules of one order on threads, and reads back only the computed
// cells; live_substrates.py turns the collector off and leaves the store to the operating system. The same tables: 6.1 s, every one of their
// 1,073,593 computed cells what TypeScript computes. SCALE_BIG=1 holds that: the world of 1,025, TypeScript and the OWL rules each within ten
// seconds of a change, and the OWL rules' tables the same as TypeScript's cell for cell (POST /api/tables/conformance, the harness's own rule:
// Postgres is compared there too).
//
// Postgres at a thousand (2026-12-20). Through the app it answered the world of 1,025 in 51 s after a change: the engine's mirror emptied
// every base table and filled it again on every change (the world's tables are laid whole after each one), so every change was a whole load
// of the database and every cache the generated SQL keeps was emptied and refilled. The mirror now writes only the rows that differ
// (lib/engines.mjs sync; testing/app/postgres-writes-what-changed.test.mjs), and rulebook-to-postgres refills only what they reach: 12 s.
// Then two causes in the generated SQL (rulebook-to-postgres, MemoTwoKeyScanTests and MemoCacheAttributeTests): a cache matched on two
// keys (the ancestor closure's from and to) was narrowed by a scan the planner ran as a nested loop, 33 million comparisons, because the
// table of touched keys has no statistics (2.4 s of a write, now 1.1 s); and a cached field's function looked at its cache twice per call,
// a million calls in a full read (4.9 s, now 3.0 s). After both: 8.1 s after a change. SCALE_BIG holds Postgres to the limit as well.
//
// A fixed cost per change, whatever the size (2026-12-25). With the Street's homes in the tables (two chains to a house over three kinds of home)
// Postgres answered a world of 9 in 16.3 s after a change and a world of 65 in 20.6 s here, and every size in 22 to 23 s on GitHub's runner: the
// generated SQL found what a write empties with a scan for every path of lookups through the formulas (3,237 of them), each a temporary table
// made and dropped in every transaction. rulebook-to-postgres v2026.12.25.2119 writes one scan for each lookup, in one table: 0.9 s at 9, 0.5 s at
// 65, 0.7 s at 129 and 1.2 s at 257 after a change. notes/engines-and-reasoning.md says where to look if it comes back.
//
// Run: node --test testing/scale/scale.test.mjs          (SCALE_SIZES=9,65,129,257 is the default; the limit is 10 s times SPEED_FACTOR)
//      SCALE_BIG=1 node --test testing/scale/scale.test.mjs   (the world of 1,025; a few minutes)
//      RECORD_RESULTS=1 in front of either writes the published figures (testing/results/scale.json), then: node tools/write-results.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SPEED_FACTOR, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { world } from './world.mjs';
import { recordScale } from '../../tools/results.mjs';

const BIG = process.env.SCALE_BIG === '1';
const SIZES = (process.env.SCALE_SIZES || (BIG ? '1025' : '9,65,129,257')).split(',').map(Number);
const SECONDS = 10 * SPEED_FACTOR;
const ENGINES = ['typescript', 'postgres', 'owl'];
const HELD = ENGINES;     // the engines held to SECONDS
const PORT = Number(process.env.SCALE_PORT || 43905);

const factKey = (f) => (f.property ? `${f.property}|${f.subject}|${f.object}` : `isA|${f.individual}|${f.class}`);
const summary = (t) => ({
  links: t.links.map((l) => `${factKey(l)}|${l.stated ? 'stated' : ''}${l.concluded ? 'concluded' : ''}`).sort(),
  classes: t.classes.map((c) => `${factKey(c)}|${c.stated ? 'stated' : ''}${c.concluded ? 'concluded' : ''}`).sort(),
  totals: t.totals,
});

for (const n of SIZES) {
  test(`a world of ${n}: laid, and computed by every engine within ${SECONDS} s, each saying the same and why`, { timeout: 60 * 60 * 1000 }, async (t) => {
    // 1. The platform lays the world file over the build: what home does when a person starts a world from a file.
    const started = Date.now();
    const hubPath = path.join(tempDir('scale-'), 'effortless-rulebook.json');
    fs.copyFileSync(committedHub(), hubPath);
    const rows = worldRows(world(n), hubPath);
    layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
    const laidS = (Date.now() - started) / 1000;
    t.diagnostic(`laid in ${laidS.toFixed(1)} s, the rulebook file ${(fs.statSync(hubPath).size / 1e6).toFixed(1)} MB`);
    assert.ok(laidS <= SECONDS, `laying a world of ${n} took ${laidS.toFixed(1)} s`);

    // 2. The app on it. Each engine is asked once first: the first asking of a set of fields has the catalog make that engine's part (generated
    //    code, a database schema), once for every world of those fields, and is reported, not held to the limit.
    const app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
    const ask = async (engine) => {
      const t0 = Date.now();
      const answer = await (await fetch(`http://127.0.0.1:${PORT}/api/world`, { headers: { 'X-ERB-Backend': engine } })).json();
      assert.ok(!answer.error, `${engine}: ${answer.error}`);
      return { answer, s: (Date.now() - t0) / 1000 };
    };
    let cellsCompared = null;
    try {
      const firstAskSeconds = {};
      for (const engine of ENGINES) { const first = (await ask(engine)).s; firstAskSeconds[engine] = Math.round(first * 10) / 10; t.diagnostic(`${engine}, first asked (its part made if these fields are new): ${first.toFixed(1)} s`); }

      // The stored rulebook's own reading (GET /api/page: the form that reasons step by step) says whether this world is small enough for it.
      const page = await (await fetch(`http://127.0.0.1:${PORT}/api/page`, { headers: { 'X-ERB-Backend': 'typescript' } })).json();
      assert.deepEqual([page.size.individuals, page.size.stepByStep], [n, n <= page.size.upTo], 'the page knows whether it reasons this world step by step');

      // 3. A change, as a page makes it: the last parent link of the line is taken away, so everybody above loses a descendant. Then every
      //    engine is asked again, and THAT is what is held to the limit: a write, and the world after it.
      const line = Array.from({ length: Math.ceil((n - 1) / 4) }, (_, k) => `P${k * 4}`);
      const [parent, child] = line.slice(-2);
      const t0 = Date.now();
      const edit = await fetch(`http://127.0.0.1:${PORT}/api/world/edit`, { method: 'POST', headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' },
        body: JSON.stringify({ ops: [{ op: 'unstate', subject: parent, property: 'isParentOf', object: child }] }) });
      assert.ok(edit.ok, `the change was refused: ${(await edit.json()).error}`);
      const changeS = (Date.now() - t0) / 1000;
      t.diagnostic(`a change (${parent} is no longer stated a parent of ${child}): ${changeS.toFixed(1)} s`);
      assert.ok(changeS <= SECONDS, `a change took ${changeS.toFixed(1)} s in a world of ${n}`);

      const said = {}, engineSeconds = {};
      let conclusions;
      for (const engine of ENGINES) {
        const { answer, s } = await ask(engine);
        t.diagnostic(`${engine}: ${s.toFixed(1)} s, ${answer.links.length} links, ${answer.classes.length} classes, ${answer.totals.CountOfConclusions} conclusions`);
        engineSeconds[engine] = Math.round(s * 100) / 100;
        conclusions = answer.totals.CountOfConclusions;
        if (HELD.includes(engine)) assert.ok(s <= SECONDS, `${engine} took ${s.toFixed(1)} s over a world of ${n}`);
        // The message: every conclusion is somewhere the explainer can open.
        const lost = [...answer.links, ...answer.classes].filter((f) => f.concluded && !(f.at && f.at.table && f.at.key && f.at.concluded));
        assert.deepEqual(lost.map(factKey).slice(0, 5), [], `${engine}: conclusions with nowhere to explain them from`);
        said[engine] = summary(answer);
      }
      // The ancestor line runs the whole world but for the link taken away: the transitive rule reaches every generation, on every engine.
      const ancestors = said.typescript.links.filter((l) => l.startsWith('isAncestorOf|P0|')).map((l) => l.split('|')[2]);
      if (line.length > 2) {
        assert.ok(ancestors.includes(parent), `P0, the first parent, is still an ancestor of ${parent}, ${line.length - 2} generations down`);
        assert.ok(!ancestors.includes(child), `and no longer of ${child}, whose parent link was taken away`);
      }
      for (const engine of ENGINES.slice(1)) assert.deepEqual(said[engine], said.typescript, `${engine} says what TypeScript says`);

      // At the size the OWL rules were made to reach, their tables are TypeScript's cell for cell, by the conformance harness's own rule.
      if (BIG) {
        const compared = await (await fetch(`http://127.0.0.1:${PORT}/api/tables/conformance`, { method: 'POST', headers: { 'X-ERB-Backend': 'typescript' } })).json();
        assert.ok(!compared.error, compared.error);
        assert.ok(['typescript', 'owl'].every((id) => compared.engines.some((e) => e.id === id)), `TypeScript and the OWL rules are both compared (left out: ${JSON.stringify(compared.skipped)})`);
        t.diagnostic(`${compared.cells} cells compared on ${compared.engines.map((e) => e.id).join(', ')}, ${compared.differingCount} differing`);
        assert.ok(compared.cells > 1000000, `${compared.cells} cells compared`);
        assert.deepEqual([compared.differingCount, compared.missingRowCount], [0, 0], `no cell differs between the engines: ${JSON.stringify(compared.differing.slice(0, 5))}`);
        cellsCompared = compared.cells;
      }
      // The figures the documents publish (docs/checks.md "Scale", the README), written here and never typed: testing/results/scale.json keeps one
      // entry per size, each with its own date, commit and machine. Everything above passed, so the engines said the same (enginesAgreed).
      // Written only with RECORD_RESULTS=1 (tools/results.mjs): a plain run measures and leaves the file as it is.
      recordScale(n, { individuals: n, conclusions, changeSeconds: Math.round(changeS * 100) / 100, engineSeconds, firstAskSeconds, enginesAgreed: true, speedFactor: SPEED_FACTOR, ...(cellsCompared ? { owlCellsComparedWithTypeScript: cellsCompared, differingCells: 0 } : {}) });
    } finally { app.stop(); }
  });
}
