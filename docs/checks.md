# How it is checked

[Back to the front page](../README.md)

## What holds the rules

Three engines made from the same formulas agree with each other by construction of the tools, so the check that
matters is against something that was not made from this rulebook: the HermiT reasoner, which reads the ontology as
OWL and knows nothing of this project. Until 2026-12-17 a second outside check ran her live page's own script beside
this app; it went when the world became this project's own ([Where it came from](origin.md)).

| Test | What it holds | Passing in the record of <!--r:record-date-->2026-12-25<!--/r--> |
|---|---|---|
| [`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) | **HermiT against the rulebook.** The live ontology written as OWL and read by HermiT, held against what each engine concluded, over random worlds with every rule and axioms the seed does not have; and cases made on purpose: a contradiction, a symmetric and transitive property (self links), and a file outside OWL 2 DL. | <!--r:tests:testing/app/owl-reasoner.test.mjs-->11 of 11<!--/r-->. The numbers are under [Checked against HermiT](ontologists.md#checked-against-hermit). |
| [`testing/app/owl-self-links.test.mjs`](../testing/app/owl-self-links.test.mjs) | **A self link HermiT concludes hides no difference.** Ask HermiT states HermiT's self links on a scratch copy of the rows, has the engine compute it and asks again, on each engine, leaving the world as it was; a fact only HermiT holds is a difference whatever self links there are: an engine made faulty on purpose, and a class used as an individual (taken in from an OWL file). | <!--r:tests:testing/app/owl-self-links.test.mjs-->not in the record yet<!--/r-->. |
| [`testing/app/validator-answer.test.mjs`](../testing/app/validator-answer.test.mjs) | **HermiT against what the pages show, one thing at a time.** The validator's answer on each engine: every line of a thing's point of view with who vouches for it (stated, HermiT, the engines), a contradiction, a world outside OWL 2 DL, self links, a formula's value and a closed-world class, a blank, the competency questions, and each kind of difference. | <!--r:tests:testing/app/validator-answer.test.mjs-->9 of 9<!--/r-->. Written 2026-12-24. |
| [`testing/app/rounds.test.mjs`](../testing/app/rounds.test.mjs) | The reasoning beyond what her page wires, on each engine: a rule reading another rule's conclusion (an inverse of what the symmetric rule concluded), an ancestor five parents away, and a wiring that needs seven rounds, which is counted and said. | <!--r:tests:testing/app/rounds.test.mjs-->13 of 13<!--/r-->. |
| [`testing/app/owl.test.mjs`](../testing/app/owl.test.mjs) | The ontology as OWL, out of the app and back in: the download is the writer's output for the live rows, a downloaded file imports as no change, an edited one as the matching change to review, and a file the model cannot hold is refused whole. | <!--r:tests:testing/app/owl.test.mjs-->8 of 8<!--/r-->. |
| [`testing/tables/world-tables.test.mjs`](../testing/tables/world-tables.test.mjs) | The world as tables, which the platform writes from the stored rulebook: on the committed world and on every built-in world, with every rule on, the rules as stored and each rule off, the tables conclude what the stored rulebook's own engine concludes and count the same; an OWL 2 RL reasoner concludes the same and the tables written back as OWL are the same ontology; and who is of each class the rulebook defines is what HermiT concludes from the definitions, at every setting. | <!--r:tests:testing/tables/world-tables.test.mjs-->5 of 5<!--/r-->. |
| [`testing/tables/class-expressions.test.mjs`](../testing/tables/class-expressions.test.mjs) | **The class expressions the OWL Pizza tutorial teaches, against HermiT.** A union, "only" with a closure, an open world's complement and a nested restriction, each a row of the rulebook's definitions, on a world of pizzas and toppings: the three engines say the same, and HermiT, asked about the world's own OWL, says the same classes of the same individuals, the same complements (who is proven not of a class), the same class that can have no member and the same two contradictions (a topping stated of an ice cream, a closure broken), in the step-by-step form and past its size. | <!--r:tests:testing/tables/class-expressions.test.mjs-->not in the record yet<!--/r-->. |
| [`testing/app/app.test.mjs`](../testing/app/app.test.mjs) | Editing, on each engine: a new property wired to the Symmetric rule by adding a row, a new name that finds its portrait, new wording, Save, Discard, and the engines still agreeing afterwards. Also the candidate generator against the rulebook's stored rows, the Excel round trip, and Make v1's refusal to overwrite a file someone else changed. | <!--r:tests:testing/app/app.test.mjs-->15 of 15<!--/r-->. |
| [`testing/app/open-world.test.mjs`](../testing/app/open-world.test.mjs) | Open world on each engine: a stated fact is TRUE, a fact nothing states or concludes is blank (not known, never FALSE), a rule's conclusion is TRUE, and switching a fact off leaves it not known. | <!--r:tests:testing/app/open-world.test.mjs-->4 of 4<!--/r-->. |
| [`testing/app/concepts.test.mjs`](../testing/app/concepts.test.mjs) | The concept form on each engine: a view of the same rows, and every kind of edit made there (a person, a class, a relationship, a column, symmetric, transitive, a subproperty) showing on the Graph stop; through Excel and through its file. | <!--r:tests:testing/app/concepts.test.mjs-->8 of 8<!--/r-->. |
| [`testing/app/editors.test.mjs`](../testing/app/editors.test.mjs) | The rulebook editors from the app's side: an editor is started from its link (and one that does not start says why), and a file an editor saved is taken in (the rulebook file as version 1, the concept rulebook as the next version) without the app writing a file, and never over something it would lose. | <!--r:tests:testing/app/editors.test.mjs-->10 of 10<!--/r-->. |
| [`testing/app/versions.test.mjs`](../testing/app/versions.test.mjs) | The versions: Save writes none of the three files and keeps the version in the app's database; Switch and Reset work from there; a database loaded again has only version 1; Make v1 writes the three files as the new version 1. | <!--r:tests:testing/app/versions.test.mjs-->8 of 8<!--/r-->. |
| [`testing/app/readme.test.mjs`](../testing/app/readme.test.mjs) | The README and these pages against the rulebook: every count they state that the rulebook can answer, and every file they link to. | <!--r:tests:testing/app/readme.test.mjs-->9 of 9<!--/r-->. |
| [`testing/app/results-figures.test.mjs`](../testing/app/results-figures.test.mjs) | **The figures in these pages are the measured ones.** Every figure marked in the README and these pages (the HermiT walk, the engines' grades, the scale curve, the counts in this table) is what `tools/write-results.mjs` writes from `testing/results/`, which the tests write when run with `RECORD_RESULTS=1` (a plain run only measures); a figure changed by hand fails. | <!--r:tests:testing/app/results-figures.test.mjs-->not in the record yet<!--/r-->. |
| [`testing/app/standalone.test.mjs`](../testing/app/standalone.test.mjs) | This repository stands alone: every build step stays inside it, no source file reaches above it, every link of these pages is inside it, and the build's own scripts on a copy with nothing around it write what is committed. | <!--r:tests:testing/app/standalone.test.mjs-->4 of 4<!--/r-->. |

```bash
node --test --test-concurrency=1 testing/app/          # every app test, one file at a time (about <!--r:minutes-app-->58<!--/r--> minutes)
node --test testing/app/owl-reasoner.test.mjs          # HermiT against the rulebook (needs Docker and obolibrary/robot)
node --test testing/app/standalone.test.mjs           # nothing outside this repository is read
```

The record of `node testing/run-all.mjs --record` holds <!--r:test-files-->249<!--/r--> test files in all, about <!--r:minutes-->61<!--/r--> minutes one at a time.

The app tests run their own server on their own database
(a copy of `erb_effortless_open_worlds_test_build_<the build's stamp>`, loaded on first use), so they never disturb a
running app, and they save only into temporary copies of the rulebook.

## Conformance

**What these scores say, and what they do not.** Every engine here is generated from the same formulas, so their
agreeing shows that the generators are faithful to the formulas. It does not show that the formulas are right.
The check that does is against something that was not made from this rulebook: the HermiT reasoner
([Checked against HermiT](ontologists.md#checked-against-hermit)).

Two levels, one rule for when two values are equal (`test-orchestrator.compare_values`):

- **Live, in the app.** "Compare the engines" computes every table on every available
  engine from the rows as they are at that moment and lists any value that differs. It
  found two real disagreements while this project was built, both recorded as findings
  against the OWL generator in the root rulebook (`cr-27-04`: a sum with a blank operand and
  a lookup through an empty link come out blank in the generated OWL rules; the formulas
  here were rewritten to avoid both).
- **The Effortless conformance harness** (in [effortless-rulebooks](https://github.com/effortlessapi/effortless-rulebooks),
  which grades many rulebooks on every target) graded each built substrate against the answer keys baked into
  the rulebook (the table below is its last recorded grading). For the OWL substrate it also asked
  HermiT (through ROBOT, in Docker) whether the generated file is OWL 2 DL and consistent. That file is the
  substrate's encoding of the rulebook's tables, with no axiom of the world in it, so the verdict says the encoding is
  sound OWL and nothing about the world; the world's own OWL is [`ontology/`](../ontology/effortless-rulebook.ttl).

<!--results:begin conformance-->
Graded 2026-12-18 (the date of that file: the harness records none), as the harness left it in `testing/_conformance_grades.json`; each rulebook's stored computed values, made by regenerate-answer-keys.sh from Postgres, so Postgres's own answer.

| Substrate | Values graded | Passed | |
|---|---:|---:|---|
| Postgres | 140,304 | 140,304 | The answer key is this engine's own answer, so this is not a check |
| TypeScript | 140,304 | 140,304 | Graded against the answer key |
| Python | 140,304 | 140,304 | Graded against the answer key |
| Excel | 140,304 | 140,304 | Graded against the answer key |
| OWL | 140,304 | 140,304 | Graded against the answer key |
<!--results:end conformance-->

On the run of 2026-12-01 HermiT also read the OWL substrate's file: OWL 2 DL, consistent, no unsatisfiable class (not repeated by the later grading above).

A run in which an engine does not pass now fails, and is recorded as what it was. The attempt before this one is
why: its TypeScript step failed to regenerate, it was graded at 38,340 of 56,426, and the record said success at 100%
with the counts of a run five days earlier. That was a defect of the harness, not of this project, and it is fixed there.

The run of 2026-11-26 before the first green one scored every value but HermiT found the generated
file inconsistent: the OWL generator had declared the property-to-property links on
`Properties` to be inverses of one another. Those links now live in `PropertyAxioms`, which
the generator reads correctly; the generator's defect is finding `cr-28-01`.

## Scale

[`testing/scale/scale.test.mjs`](../testing/scale/scale.test.mjs) lays a world of N individuals the platform's whole way, makes
one change as a page makes it, and asks every engine for the world after it. It holds each engine to ten seconds, to saying the
same links and classes as the others, and to saying where every conclusion is held. The world is families of four, each
family's first parent a child of the family before, so one line of ancestors runs the whole world: the worst case for a
transitive property, whose conclusions then grow with the square of the size.

![Seconds to answer after a change, by the size of the world, on each engine](../assets/scale-curve.svg)

<!--results:begin scale-->
| Individuals | Conclusions | The change | TypeScript | Postgres | OWL rules | Measured |
|---:|---:|---:|---:|---:|---:|---|
| 9 | 45 | 0.4 s | under 0.05 s | 0.9 s | 1.7 s | 2026-12-25 (7647ec0) |
| 65 | 604 | 0.3 s | under 0.05 s | 0.5 s | 0.8 s | 2026-12-25 (7647ec0) |
| 129 | 1,724 | 0.3 s | under 0.05 s | 0.7 s | 0.9 s | 2026-12-25 (7647ec0) |
| 257 | 5,500 | 0.5 s | under 0.05 s | 1.2 s | 1.5 s | 2026-12-25 (7647ec0) |
| 513 | 18,172 | 0.8 s | 0.1 s | 2.3 s | 2.5 s | 2026-12-23 |
| 1,025 | 69,116 | 2.0 s | 0.9 s | 7.2 s | 7.7 s | 2026-12-23 |
| 2,049 | 269,308 | 7.0 s | 3.6 s | 26.7 s | 29.5 s | 2026-12-23 |

Every size was measured on Apple M4 Pro, 14 cores, 48 GB (another test running now and then on the same machine). The engines said the same at every size.

- **The limit is between 1,025 and 2,049 individuals of this shape.** Up to 1,025 every engine answers a change inside 10 seconds; at 2,049 only TypeScript is inside it.
- **The time follows the conclusions, not the individuals.** From 1,025 to 2,049 the conclusions grow 3.9 times and each engine's time 3.7 to 4 times. A world of the same size whose families are not one unbroken line concludes far less and answers sooner; that was not measured here.
- **The first asking of a new set of fields is slower**, because the engine's part is made then (generated code, a database schema): at 2,049, TypeScript 7 s, the OWL rules 30 s, Postgres 120 s (rounded, as written on 2026-12-23). It happens once for every world of those fields.
- **The 1,025-individual run also compared the cells**: 1,073,593 cells the OWL rules computed against TypeScript's, 0 differing (65,792 ancestor links; 2026-12-19 and 2026-12-20; `SCALE_BIG=1`, as the README gave it then).
- **At 4,097 nothing past TypeScript was measured** (2026-12-23). TypeScript first answered in 28.7 s; Postgres's first asking was still running when the test's request gave up after five minutes.
<!--results:end scale-->

Each run writes its sizes into [`testing/results/scale.json`](../testing/results/scale.json) (the figures above come from there, with the date, commit and machine of each). To measure again: `SCALE_SIZES=9,65,129,257,513,1025,2049 SPEED_FACTOR=360 node --test testing/scale/scale.test.mjs` (the
factor lifts the ten-second limit, so a slow size is measured instead of failed). `SCALE_BIG=1` is the run that holds 1,025.

## The schema-level tests

[`session-tests/`](../session-tests/README.md) holds tests of OWL's own questions (open-world answers, schema-level subsumption, Pizza) on small schemas of their own, each against HermiT. Each test's folder keeps a `results.json`; this table is copied from them by `tools/write-results.mjs --collect`. They are other rulebooks than this project's, are not registered tests of the corpus, and `python3 session-tests/run_all.py` takes about twelve minutes.

<!--results:begin schema-tests-->
| Test | Run on | Questions | Agree with HermiT | What it leaves out |
|---|---|---:|---|---|
| [`open-world/`](../session-tests/open-world/) | 2026-12-01 | 65 | 65 of 65 | Five small worlds; the question lists and the rulebook are written by the script. |
| [`schema-el/`](../session-tests/schema-el/) | 2026-12-23 | 169 | 169 of 169 | 13 classes, restricted profile (EL) only; no individuals. |
| [`schema-alc/`](../session-tests/schema-alc/) | 2026-12-23 | 25 | 25 of 25 | 5 classes: reasoning by cases is exponential in the classes; no individuals. |
| [`schema-inverse/`](../session-tests/schema-inverse/) | 2026-12-23 | 25 | 25 of 25 | 5 classes; inverse pairs only: no number restrictions, sub-properties or chains with them. |
| [`schema-number/`](../session-tests/schema-number/) | 2026-12-23 | 36 | 36 of 36 | 6 classes, one property, counts up to 2. |
| [`schema-chain/`](../session-tests/schema-chain/) | 2026-12-23 | 100 | 100 of 100 | 10 classes; EL with role inclusions, no negation; chains of two properties. |
| [`schema-datatype/`](../session-tests/schema-datatype/) | 2026-12-23 | 81 | 81 of 81 | 9 classes; integer ranges only, one functional and one other data property. |
| [`pizza/`](../session-tests/pizza/) | 2026-12-01 | 445 | 445 of 445 | A model of Pizza with each defined class written as a formula; not a general OWL interpreter. |
| [`pizza-imported/`](../session-tests/pizza-imported/) | 2026-12-23 | 445 | HermiT says yes to 163; the rulebook concludes 0 as published, 13 with one prototype individual per class, 0 that HermiT does not | The generic importer keeps class expressions as Turtle that no formula reads: it concludes none as published and 13 with one prototype individual per class. |
<!--results:end schema-tests-->
