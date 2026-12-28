# The engines, the rules in rounds, and the open world

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## The app holds no rules, on any engine

- `app/lib/workspace.mjs` holds the stored rows as they are now. Every write goes there.
- `app/lib/engines.mjs` computes everything else: Postgres reads `vw_*` views over the
  mirrored rows; TypeScript imports the generated SDK (`effortless-typescript/dist/erb_sdk.js`)
  into the server and calls its `evaluate(rows)` on the live rows, in-process (owner,
  2026-11-26: a TypeScript engine that went through Python defeated the point, which is
  that the ontology simply runs wherever it is needed); OWL runs the generated rules through
  the platform's `orchestration/live_substrates.py`. An engine is a row of the rulebook's
  `Engines` table plus an entry in `engines.mjs`.
- `app/lib/explainer.mjs` and the server (`app/routes/`, `app/core/`) read computed values from the engine and
  stored values from the workspace. A conclusion, card, alert, count, button state, label,
  layout or "next number" the page uses is always a field or a row. If a behaviour needs
  code that decides something about facts or rules, the rulebook is missing a field: add it
  there, and it then works on all three engines.
- What the app may do itself is presentation and plumbing: drawing, dragging, selection,
  sorting rows for display, interpreting a button's declared baseline and changes
  (`runScenario`), and giving a new name its rows.
- **The time shown beside an engine is the engine's own time to compute the rows**:
  `engine.tookMs(started)` on a page, `engine.lastMs` in Compare. TypeScript and OWL compute
  every table at once and keep the answer until a row changes, so timing the read
  (`Date.now() - started`) shows about 1 ms for a computation that took 100 or 1500. Found
  twice: Compare (2026-11-26) and both pages (2026-11-28, when "1 ms" on the model's page made
  it look as if those engines did not run). A test in `testing/app/app.test.mjs` holds each.
- **An answer is laid over the rows it was computed from** (2026-12-13). `townView` (`app/core/state.mjs`) reads the stored rows and asks the
  request's engine for everything else; Postgres takes a second and the rules engine longer, and the pages ask every few seconds, so
  a change can land while the engine works. The rows read afterwards then held a row the answer had never seen, and the street said
  in red "The engine computed no row Tessa|attends|BremenElementary of Enrollments". When the workspace's `version` moved while
  the engine worked, the engine is asked again. A new route that lays an engine's answers over stored rows does the same.
  `node --test testing/app/answers-are-for-the-rows.test.mjs` holds it on Postgres and on the rules.
- **Readings of Postgres that overlap are one reading** (2026-12-13). Postgres keeps no answer: every asking reads every view (43 of
  them for the ontology). The street asks every few seconds, the graph and the header ask too, and each began a reading of its own;
  on a busy machine a reading took longer than the pages wait, they piled up, and the graph showed a change a quarter of a minute
  after the street. `PostgresEngine.answers()` now shares a reading among the askings that arrive while it runs, for the same rows
  (the workspace's `version`); when it ends nothing is kept. Never turn that into an answer kept between askings.
  `node --test testing/app/postgres-reads-are-shared.test.mjs`.
- **The Postgres engine writes only the rows that changed** (2026-12-20). `sync` in `lib/engines.mjs` inserts the rows that are new,
  updates the ones that differ and deletes the ones that are gone, each by the base table's primary key against what the database holds.
  It emptied and refilled every table on every change until this date, and the town's tables are laid whole after every change, so each
  change was a whole load of the database and every cache the generated SQL keeps was refilled: 51 s over a world of 1,025 after one
  parent link was taken away (12 s after this fix, and 7.4-8.2 s with rulebook-to-postgres's fixes of the same day). Never go back to
  replacing a table whole. `node --test testing/app/postgres-writes-what-changed.test.mjs`; `SCALE_BIG=1` of `testing/scale/scale.test.mjs`
  holds Postgres to ten seconds at 1,025.
- **What a write costs on Postgres does not grow with the paths through the rules** (2026-12-25). The Street's homes (two chains to a house over
  three kinds of home) took the tables from a few hundred paths of lookups to 3,237, and rulebook-to-postgres wrote a scan, with a temporary table
  of its own, for every path: the tables' trigger function was 25,000 lines, each change made 1,240 temporary tables and planned 7,000 statements,
  the commit dropped them, and the next change did it again. Postgres answered 16 to 20 s after a change here and 22 s on GitHub's runner, the
  same for a world of 9 as for 257 (the scale test, four-generations and the family map's sixteen were red). The tool now writes one scan for each
  lookup, all of them rows of one table (rulebook-to-postgres v2026.12.25.2119, its `MemoScanCountTests`): the same change is 0.07 s in the
  database the first time a connection makes one and 0.01 s after, and at 1,025 the mirror's write went from 12.9 s to 1.6 s. A rule added to the
  platform adds lookups, never paths: if Postgres is slow after a change again, time the first statement of a transaction and its commit
  (`EXPLAIN ANALYZE` names the trigger) before looking anywhere else.
- **An edit asks the engine for the stated facts, never for the cube of the candidates (2026-12-27).** Owner: an edit on the published site took about 4 s
  on TypeScript, "and it should be taking like 30-100ms". On a world of twelve (Ann's Brakes: 5,300 candidate rows, the step-by-step form) an edit took 500 ms
  here, and almost all of it was three readings that read no candidate, each computing the whole ontology (170 ms each: the facts in effect for the world's
  tables, a thing's columns for `GET /api/world`, the numbers a next fact takes in `nextNumbers`), plus the platform's writer of the world's tables run on a
  document the size of the cube (280 ms: `rulebook_to_ontology.forms` laid out the concept form and the ontology form and wrote the SHACL shapes, to throw them
  away; `forms(only=...)`, rulebook-to-ontology, now makes the one form asked for). Now: `candidates.mjs` `withoutCandidates` (no candidate fact, no rule
  application, no check) and `withoutRuleApplications` (the candidate facts kept) are the rows a reading that needs no round is handed, through
  `readerWithout` (`engines.mjs`); the TypeScript engine says its copies are computed by their rows (`computesCopiesByTheirRows`), Postgres and the OWL rules
  do not (a copy is a transaction there, or a run), so they read the live rows as ever. `tables.mjs` does not run the writer again for what it has read (a
  hash of the document it was handed). 255 ms here after, 500 before. What is left is the writer's process (150 ms: Python and rdflib starting, the graph
  read and the formulas written) which a fact edit still pays whole; an edit that patched the tables' rows would not (it has to be the one mapping's own
  doing, never a copy of it in the app). `node --test testing/app/stated-facts-are-read-alone.test.mjs` holds that what is read without the candidates is what
  is read with them, in every built-in world, and that the whole ontology is not computed for it.
- **The tables' Postgres part is one for every app** (2026-12-25). The command that makes it names the build's database (`erb_world_tables`), never
  the app's: the part says which command made it, so while the command named the app's own database every app with another one (each test file)
  deleted the part and made it again, sometimes under an app that was loading it ("spawn bash ENOENT").
  `node --test testing/tables/postgres-part-is-shared.test.mjs`.
- **Her page's record summary stands when its subject has left town** (2026-12-13). `recordSummary` (`lib/explainer.mjs`) summarises
  what is stated about the thing `PageTexts` `record-subject` names (Donny). Anybody can leave town now, Donny too; with him gone it
  threw, so tab 1 had nothing to show and the conversation's `describe_town` (which reads that page) answered with an error about
  Donny: an assistant asked to build a town from nothing said so on camera. Nothing is stated about somebody who is not here, and the
  summary says that in its usual words. `node --test testing/app/discuss-empty-town.test.mjs` (the model is stood in for).
- **While the app runs, its databases hold the app's rows, not the file's.** A build's database
  step and any reset drop a project's tables and load them from the rulebook file. The Postgres
  engine sees that a table it filled is no longer the one there (`filled` in `engines.mjs`) and
  mirrors the live rows again; until 2026-11-28 it went on answering for the file's rows, without
  a word. So anything that needs the file's rows in a project's own database
  (a conformance grade) still needs the app stopped; the tests keep
  databases of their own.
- Do not add another way to run a substrate, compare values, or write the rulebook.
  TypeScript is computed by the SDK's own `evaluate()`, which is the same computation
  (`erbCompute` in `erb_runtime.ts`) the conformance runner `main.ts` performs; a fix to
  how TypeScript computes goes in the `rulebook-to-typescript` tool, never in the app.
  Running OWL on live rows and comparing answers belong in
  `orchestration/live_substrates.py` (it reuses the harness's runner contract, OWL runner
  and `compare_values`); writing the rulebook file belongs in `app/lib/hub.mjs`.

## Open world: a fact is TRUE or not known, never FALSE (2026-11-27)

Her page: "Removing a statement alone does not say that its opposite is true." `Statements.Holds`,
`HoldsBeforeChain`, `HoldsBeforeTyping` and `IsConclusion` are `IF(<condition>, TRUE())`: TRUE when stated or
concluded, blank (not known) otherwise. Never write a formula that makes a fact about the cast FALSE. A
predicate still reads a blank as FALSE (`erbBlankLogic=coerce`, kept on purpose: a premise that is not known never
fires a rule, exactly as in her reasoner). `normalize()` in `app/lib/engines.mjs` keeps a blank boolean blank (null).
`node --test testing/app/open-world.test.mjs` holds it on every engine.

**"Not" and "only" in an open world (2026-12-25).** A class is still TRUE or not known, and beside it the tables may hold
that an individual is PROVEN not of a class (`NotIs<Class>`, written only for a class some definition's open-world `NotIn`
reads). That is a second positive fact, never the absence of the first: the open Margherita is neither a vegetarian pizza
nor proven not one. "Only" (`AllValuesFrom`) is concluded where a closure is stated, never from the facts in hand alone.
Both are in [one-rulebook-and-its-tables.md](one-rulebook-and-its-tables.md); never read a blank class as "is not one" in
a page or a formula.

## Candidate rows are data, with one generator

`Statements`, `Firings` and `DisjointChecks` hold every candidate over the cast.
`app/lib/candidates.mjs` is the only code that decides which candidate rows exist; a test
proves the rulebook file's own candidates are exactly its output. Anything that adds or
removes a thing, a literal fact, a property or a property axiom must call `syncCandidates`
afterwards (the admin's write path and the Add fact form do). After editing `Things`,
`Properties` or `PropertyAxioms` in the rulebook FILE by hand, run `node tools/sync-candidates.mjs`
(`--check` says what would change): an axiom with no candidate rows concludes nothing, without a word.
Since 2026-12-25 which rows there are also depends on what is STATED (no candidate a stated fact rules out: a house is
nobody's parent), so every logged write ends by making them level (`levelCandidates` in `app/core/state.mjs`), whatever
path made the change; a fact stated that a stated fact rules out gets its row and keeps it while it is said, and two
disjoint classes of one individual are a `DisjointChecks` row as two disjoint kinds of link are
(`testing/app/street-homes-are-the-worlds.test.mjs`).

## Every rule, in rounds, and a count of what is left (2026-12-01)

Her page's reasoner is a loop: apply every rule to everything known, again, until nothing is new. A
rulebook's fields form a DAG, so the loop is unrolled: `Firings.FiredInRound<n>Unit` reads the premises'
`HoldsAfterRound<n-1>`, `Statements.CountOfFiringsInRound<n>` counts them, and a fact holds after round n when
it is in effect or that count is not zero (`HoldsAfterRound1` and `2`; the third is `Holds`: three rounds since
2026-12-08, owner: "we're only ever using 3"). A rule application
that fires in one round fires in every later one, so no round reads the same fact's earlier "holds": what the
explainer opens behind a conclusion is its rule application and its premises, never a ladder of rounds. There is no stratum by kind of rule any more: until this date inverse and symmetric
ran first, then the chain, then domain and range, and wiring that fed an earlier stratum (an inverse
of a symmetric property, a chain over a chained property) gave a wrong answer in silence.

- **`Graphs.IsComplete` is the proof that nothing was passed over.** `Firings.PendingUnit` is 1 when a
  rule is on, its premises hold and its conclusion does not; `Graphs.CountOfPendingConclusions` counts
  the facts so missed. Zero means the facts that hold are closed under every rule that is on: exactly
  what the stated facts entail. Not zero is said on every engine and on the page (`incomplete-note`):
  never make a page that shows conclusions without it, and never "fix" a red count by hiding it. More
  rounds are more fields: `python3 tools/set-rounds.py 8` writes them (five fields a round, the Postgres
  step's `memo_fields`, and `Graphs.Rounds`, the number the page's wording reads), and the town's
  Transitive rule to the same number (`Ancestries`, `AncestryPaths`); then build the town and this project.
  Never write a round's fields by hand, and never give the two different numbers.
- **A two-premise rule doubles its reach each round** (both premises may be conclusions), so a
  transitive property reaches 2^(n-1) links by round n: an ancestor four parents away at the outside, three when a
  link is stated from the child's end (the Inverse rule takes a round). The town's rounds reach 2^n links.
- **Her order is kept.** `Firings.Round` is the round an application first fires in, and `OrderKey` /
  `SnapPosition` place a conclusion where her loop finds it. Her five rules never conclude anything
  after round 2, so her cards are in her order exactly; later rounds are ordered by round, then by
  the fact's own sort order. `OrderKey` must stay under 2^53: a round is 10^15.
- **No rule concludes that a thing is linked to itself** (her reasoner refuses those: `add` returns
  when subject and object are the same). OWL does conclude such links, and what follows from them.
  It is one of the places this ontology and an OWL reasoner part ways (all of them, with their tests:
  docs/ontologists.md, "Where it differs from OWL"), and Ask HermiT checks it by stating the links on a
  copy and asking again, never by assuming what follows. It is decided (owner, 2026-12-01, asked whether
  to keep her rule or conclude self links like OWL: "just follow hers"): do not add self links, and do
  not offer to.

## What this rebuild added to her ontology (2026-12-01)

Her page has five rules, ten properties and no links to other vocabularies. Three things were added,
each marked as ours wherever it shows:

- **Two rules**, `subproperty` (`rdfs:subPropertyOf`: a `PropertyAxioms` row of kind `subproperty`,
  `Property` the narrower, `First` the broader) and `transitive` (`Properties.IsTransitive`). They are
  `Rules` rows with `IsAddition` TRUE, switched off like her five. The page API gives her five as
  `rules` and these as `addedRules`; tab 1 draws them inside her rules card under an `effortless-tag`,
  and a conclusion one of them drew is an `effortless-note`. Never put an added rule in `rules`: the
  comparison with her page reads that list.
- **`isAncestorOf`**: transitive, with `isParentOf` a subproperty of it. Her grandparent chain is
  untouched.
- **`Vocabularies` and `VocabularyLinks`**: every term is in this ontology's own namespace (`__meta__` `model_namespace`,
  served from `docs/ns/towns/` by GitHub Pages) and may be linked to schema.org, FOAF or
  RELATIONSHIP by a row whose `Relation` is the predicate. Before adding a link, read the outside
  term's own definition and check which way it points. RELATIONSHIP's family terms (`parentOf`, `childOf`,
  `grandparentOf`, `ancestorOf`) are NOT linked: the vocabulary words them from opposite sides, so whichever
  reading is taken one of them is reversed (an ontologist's review caught `ancestorOf`, linked until 2026-12-03).
  Link only a term whose own definition settles its direction; a symmetric one (`spouseOf`, `friendOf`) is safe.

## Formula traps found here (all three engines must agree)

- **Arithmetic on a blank, and a lookup through an empty link.** Postgres, TypeScript and
  Python coerce a blank number to 0 and compute a lookup through an empty link as the
  target's formula on a blank row; the generated OWL rules leave both blank. Write formulas
  so that neither is reached: guard the sum (`IF({{Holds}}, 100000 + {{Key}}, 0)`) and make
  a calculated field blank on a blank row (`IF({{Kind}} = "", "", ...)`). "Compare the
  engines" finds these at once.
- **Wide order keys.** `Firings.OrderKey` and its relatives are datatype `number`: they
  reach 2e15, which overflows a Postgres `integer`.
- **A lookup through an empty link inside a rule's premises.** `Firings.Second` is blank for a
  one-premise rule, and `SecondHoldsAfterRound<n>` is then FALSE on Postgres and TypeScript and blank
  on OWL. Every formula that reads it writes `OR({{Second}} = "", {{SecondHolds...}})`.
