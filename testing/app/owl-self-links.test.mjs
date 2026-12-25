// A self link HermiT concludes never excuses a difference (2026-12-25).
//
// This rulebook never concludes that a thing is linked to itself; OWL does, and may conclude further facts from such a link.
// Until this date the comparison (the platform's orchestration/owl_reasoner.py compare) filed EVERY fact only HermiT held as
// "may follow from a self link" as soon as HermiT concluded one, anywhere, and the page said the two agree: a difference
// that had nothing to do with self links was hidden by one. Now nothing is filed as "may follow": owl_reasoner.settle
// states HermiT's self links in a scratch copy of the rows, has the same engine compute them, asks HermiT again and compares
// exactly. Ask HermiT (POST /api/owl/check) and owl-reasoner.test.mjs both go through it.
//
//  - The first test is the comparison alone, on rows made here: HermiT's answer is real (HermiT reads them), and the ENGINE's
//    answer is made by hand: HermiT's own facts less one inverse conclusion, as an engine with a fault would give. With a
//    symmetric and transitive friendship in the world HermiT also concludes self links; the old comparison said "agree".
//  - The second is the app: a world whose friendship is symmetric and transitive, asked through each engine. HermiT is
//    asked twice, the self links are stated on scratch rows, and the person's world is left as it was.
//
// HermiT runs through ROBOT in Docker. Where that is not there the tests are skipped with the reason, never passed.
//
// Run: node --test testing/app/owl-self-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, herOpening, startApp, committedHub } from '../her-app/lib.mjs';

const PLATFORM = path.join(PROJECT, 'app/platform/orchestration');
const PORT = 43294;

function hermitHere() {
  try {
    const out = execFileSync('python3', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import owl_reasoner; print(json.dumps(owl_reasoner.available()))', PLATFORM], { encoding: 'utf8' });
    const [ok, why] = JSON.parse(out);
    return ok ? null : why;
  } catch (e) { return e.message; }
}
const why = hermitHere();
const skip = why ? `HermiT cannot be asked here: ${why}` : false;

// The comparison on rows made here. Three individuals of the rulebook, A, B and C: A is parent of B, A is friend of B and B of C,
// with the inverse, symmetric and transitive rules on and friendship transitive. Prints one JSON line of what each comparison said.
const UNIT = String.raw`
import copy, json, sys
sys.path.insert(0, sys.argv[1])
import owl_reasoner as r
rb = json.load(open(sys.argv[2], encoding="utf-8"))
people = [t["ThingId"] for t in rb["Things"]["data"] if t["Kind"] == "individual"][:3]
A, B, C = people
STATED = {f"{A}|isParentOf|{B}", f"{A}|isFriendOf|{B}", f"{B}|isFriendOf|{C}"}
for p in rb["Properties"]["data"]:
    if p["PropertyId"] in ("isFriendOf", "isParentOf", "isChildOf"):
        p["IsOutOfOntology"] = False
    if p["PropertyId"] == "isFriendOf":
        p["IsSymmetric"], p["IsTransitive"] = True, True
for rule in rb["Rules"]["data"]:
    rule["IsEnabled"] = rule["RuleId"] in ("inverse", "symmetric", "transitive")
for s in rb["Statements"]["data"]:
    s["IsInEffect"] = s["IsStated"] = s["StatementId"] in STATED
missing = [s for s in rb["Statements"]["data"] if s["StatementId"] in STATED]
assert len(missing) == 3, f"the rulebook has no candidate rows for {STATED}"
read = r.reading(rb)
assert read["ran"] and read["consistent"], read
hermit = {tuple(f) for f in read["facts"]}
DROPPED = f"{B}|isChildOf|{A}"

def engine(rows, drop):
    """An engine's answer by hand: every fact HermiT holds that the rows have a row for (so no self link, which no rule here
    concludes), less DROPPED when drop is set."""
    for s in rows["Statements"]["data"]:
        fact = (s["Subject"], s["Property"], s.get("ObjectThing"))
        s["Holds"] = True if (fact in hermit and (s["Subject"] != s.get("ObjectThing") or s["IsStated"]) and not (drop and s["StatementId"] == DROPPED)) else None
        s["PendingUnit"] = 0
    for g in rows["Graphs"]["data"]:
        g["IsConsistent"], g["IsComplete"] = True, True
    return rows

def restater(rows, drop):
    """The self links stated on a copy of the rows, and the same engine's answer for them."""
    def restate(links):
        again = copy.deepcopy(rows)
        template = again["Statements"]["data"][0]
        for s, p, o in links:
            key = f"{s}|{p}|{o}"
            row = next((x for x in again["Statements"]["data"] if x["StatementId"] == key), None)
            if row is None:
                row = {**template, "StatementId": key, "Subject": s, "Property": p, "ObjectThing": o, "ObjectValue": None, "Name": f"{s} {p} {o}"}
                again["Statements"]["data"].append(row)
            row["IsStated"] = row["IsInEffect"] = True
        return engine(again, drop)
    return restate

faulty = engine(copy.deepcopy(rb), True)
words = next(s["Name"] for s in faulty["Statements"]["data"] if s["StatementId"] == DROPPED)
sound = engine(copy.deepcopy(rb), False)
settle = getattr(r, "settle", None)     # (there was none before 2026-12-25: the comparison alone answered)
print(json.dumps({
    "dropped": words,
    "selfLinksHermit": sorted(" ".join(f) for f in hermit if f[0] == f[2]),
    "compareFaulty": r.compare(faulty),
    "settleFaulty": settle and settle(faulty, restater(faulty, True)),
    "compareSound": r.compare(sound),
    "settleSound": settle and settle(sound, restater(sound, False)),
}))
`;

test('a self link HermiT concludes does not hide a fact HermiT holds and the engine lacks', { skip, timeout: 10 * 60 * 1000 }, () => {
  const out = execFileSync('python3', ['-c', UNIT, PLATFORM, committedHub()], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const r = JSON.parse(out.trim().split('\n').pop());
  assert.ok(r.selfLinksHermit.length >= 3, `HermiT concludes self links of the friendship: ${r.selfLinksHermit}`);
  // The comparison alone: the engine lacks one inverse conclusion, and HermiT's self links do not excuse it.
  assert.equal(r.compareFaulty.agree, false, `the comparison says the two agree over "${r.dropped}", which only HermiT holds (self links: ${JSON.stringify(r.compareFaulty.selfLinks)}, filed as may follow: ${JSON.stringify(r.compareFaulty.afterSelfLinks)})`);
  assert.deepEqual(r.compareFaulty.onlyReasoner, [r.dropped]);
  // With the self links stated and HermiT asked again, the difference is still there, named, and nothing else is.
  const f = r.settleFaulty;
  assert.deepEqual([f.ran, f.agree, f.exact, f.askings], [true, false, false, 2]);
  assert.deepEqual([f.onlyReasoner, f.onlyHere], [[r.dropped], []]);
  assert.deepEqual(f.statedSelfLinks.map((l) => l.join(' ')).sort(), r.selfLinksHermit);
  // The engine without the fault: the same facts once the self links are stated, having asked twice.
  assert.deepEqual([r.compareSound.agree, r.compareSound.exact, r.compareSound.onlyReasoner], [true, false, []], 'self links alone are no difference');
  const s = r.settleSound;
  assert.deepEqual([s.ran, s.agree, s.exact, s.askings, s.onlyReasoner, s.onlyHere, s.pending], [true, true, true, 2, [], [], []]);
  assert.deepEqual(s.statedSelfLinks.map((l) => l.join(' ')).sort(), r.selfLinksHermit);
  assert.equal(s.afterSelfLinks, undefined, 'nothing is filed as may follow');
});

// The app: a symmetric and transitive friendship, through each engine. The answer agrees once HermiT's self links are stated, HermiT having been
// asked twice; the person's world is the same before and after (no row, no edit, nothing new to Undo).
for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`${engine}: Ask HermiT states HermiT's self links on scratch rows, asks again, and agrees exactly`, { skip, timeout: 10 * 60 * 1000 }, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      const { api } = app;
      await herOpening(api);
      await api('PATCH', '/api/world-admin/tables/Properties/rows/isFriendOf', { IsTransitive: true });
      await api('POST', '/api/rules/symmetric/switch', { on: true });
      await api('POST', '/api/rules/transitive/switch', { on: true });
      const before = { statements: (await api('GET', '/api/world-admin/tables/Statements')).rows, edits: await api('GET', '/api/edits') };
      const r = await api('POST', '/api/owl/check');
      assert.equal(r.ran, true, r.reason);
      assert.deepEqual(r.selfLinks, [['Dax', 'isFriendOf', 'Dax'], ['Donny', 'isFriendOf', 'Donny']]);
      assert.deepEqual(r.statedSelfLinks, r.selfLinks);
      assert.deepEqual([r.askings, r.agree, r.exact, r.onlyHere, r.onlyReasoner, r.pending], [2, true, true, [], [], []]);
      assert.equal(r.afterSelfLinks, undefined, 'nothing is filed as may follow');
      assert.match(r.message, /HermiT also concludes 2 links from a thing to itself \(Dax isFriendOf Dax; Donny isFriendOf Donny\)/);
      const after = { statements: (await api('GET', '/api/world-admin/tables/Statements')).rows, edits: await api('GET', '/api/edits') };
      assert.deepEqual(after, before, 'the self links were stated on scratch rows only: the world is as it was');
    } finally { app.stop(); }
  });
}

// A real difference, through the app: a class used as an individual. The page refuses a link to a class (Person is a class, not somebody), but an OWL
// file taken in may state one (the import keeps it: Dax is a friend of Person, a pun in OWL). No rule here concludes anything of it (a class has no
// candidate facts); HermiT does: Person is a friend of Dax. With friendship symmetric and transitive, HermiT also concludes self links, and until
// 2026-12-25 every such fact was filed as "may follow from a self link" and the page said the two agree. They differ, and the answer says so.
test('a class used as an individual: what HermiT concludes of it is a difference, self links or none', { skip, timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    const ttl = await (await fetch(`http://127.0.0.1:${PORT}/api/owl/ontology.ttl`)).text();
    const ns = ttl.match(/@prefix towns: <([^>]+)>/)[1];
    const taken = await fetch(`http://127.0.0.1:${PORT}/api/owl/import`, { method: 'POST', headers: { 'Content-Type': 'text/turtle' }, body: `${ttl}\n<${ns}Dax> <${ns}isFriendOf> <${ns}Person> .\n` });
    assert.equal(taken.status, 200, await taken.text());
    await api('POST', '/api/rules/symmetric/switch', { on: true });
    let r = await api('POST', '/api/owl/check');
    assert.deepEqual([r.agree, r.selfLinks, r.onlyReasoner], [false, [], ['Person isFriendOf Dax']], 'without self links the difference was always said');
    await api('PATCH', '/api/world-admin/tables/Properties/rows/isFriendOf', { IsTransitive: true });
    await api('POST', '/api/rules/transitive/switch', { on: true });
    r = await api('POST', '/api/owl/check');
    assert.equal(r.ran, true, r.reason);
    assert.ok(r.selfLinks.some(([s, , o]) => s === 'Dax' && o === 'Dax'), JSON.stringify(r.selfLinks));
    assert.equal(r.agree, false, `HermiT's self links hid what it concludes of a class used as an individual (filed as may follow: ${JSON.stringify(r.afterSelfLinks)})`);
    assert.equal(r.askings, 2, 'HermiT was asked again with its self links stated');
    assert.ok(r.onlyReasoner.includes('Person isFriendOf Dax'), JSON.stringify(r.onlyReasoner));
    assert.ok(r.onlyReasoner.every((f) => f.includes('Person')), `every difference is a fact about the class used as an individual: ${JSON.stringify(r.onlyReasoner)}`);
    assert.match(r.message, /^HermiT and this page differ on \d+ facts\. Only HermiT: .*Person isFriendOf Dax/);
  } finally { app.stop(); }
});
