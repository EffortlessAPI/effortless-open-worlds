# How it is checked

[Back to the front page](../README.md)

## What holds the rules

Three engines made from the same formulas agree with each other by construction of the tools, so the check that
matters is against something that was not made from this rulebook: the HermiT reasoner, which reads the ontology as
OWL and knows nothing of this project. Until 2026-12-17 a second outside check ran her live page's own script beside
this app; it went when the world became this project's own ([Where it came from](origin.md)).

| Test | What it holds | Result when last counted (2026-12-01) |
|---|---|---|
| [`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) | **HermiT against the rulebook.** The live ontology written as OWL and read by HermiT, held against what each engine concluded, over random worlds with every rule and axioms the seed does not have; and cases made on purpose: a contradiction, a symmetric and transitive property (self links), and a file outside OWL 2 DL. | 11 of 11 on 2026-12-25; the numbers are under [Checked against HermiT](ontologists.md#checked-against-hermit) |
| [`testing/app/owl-self-links.test.mjs`](../testing/app/owl-self-links.test.mjs) | **A self link HermiT concludes hides no difference.** Ask HermiT states HermiT's self links on a scratch copy of the rows, has the engine compute it and asks again, on each engine, leaving the world as it was; a fact only HermiT holds is a difference whatever self links there are: an engine made faulty on purpose, and a class used as an individual (taken in from an OWL file). | 5 of 5 on 2026-12-25 |
| [`testing/app/validator-answer.test.mjs`](../testing/app/validator-answer.test.mjs) | **HermiT against what the pages show, one thing at a time.** The validator's answer on each engine: every line of a thing's point of view with who vouches for it (stated, HermiT, the engines), a contradiction, a world outside OWL 2 DL, self links, a formula's value and a closed-world class, a blank, the competency questions, and each kind of difference. | Written 2026-12-24. |
| [`testing/app/rounds.test.mjs`](../testing/app/rounds.test.mjs) | The reasoning beyond what her page wires, on each engine: a rule reading another rule's conclusion (an inverse of what the symmetric rule concluded), an ancestor five parents away, and a wiring that needs seven rounds, which is counted and said. | 9 of 9 |
| [`testing/app/owl.test.mjs`](../testing/app/owl.test.mjs) | The ontology as OWL, out of the app and back in: the download is the writer's output for the live rows, a downloaded file imports as no change, an edited one as the matching change to review, and a file the model cannot hold is refused whole. | 5 of 5 |
| [`testing/tables/world-tables.test.mjs`](../testing/tables/world-tables.test.mjs) | The world as tables, which the platform writes from the stored rulebook: on the committed world and on every built-in world, with every rule on, the rules as stored and each rule off, the tables conclude what the stored rulebook's own engine concludes and count the same; an OWL 2 RL reasoner concludes the same and the tables written back as OWL are the same ontology; and who is of each class the rulebook defines is what HermiT concludes from the definitions, at every setting. | 5 of 5 |
| [`testing/app/app.test.mjs`](../testing/app/app.test.mjs) | Editing, on each engine: a new property wired to the Symmetric rule by adding a row, a new name that finds its portrait, new wording, Save, Discard, and the engines still agreeing afterwards. Also the candidate generator against the rulebook's stored rows, the Excel round trip, and Make v1's refusal to overwrite a file someone else changed. | 15 of 15 |
| [`testing/app/open-world.test.mjs`](../testing/app/open-world.test.mjs) | Open world on each engine: a stated fact is TRUE, a fact nothing states or concludes is blank (not known, never FALSE), a rule's conclusion is TRUE, and switching a fact off leaves it not known. | 4 of 4 |
| [`testing/app/concepts.test.mjs`](../testing/app/concepts.test.mjs) | The concept form on each engine: a view of the same rows, and every kind of edit made there (a person, a class, a relationship, a column, symmetric, transitive, a subproperty) showing on the Graph stop; through Excel and through its file. | 8 of 8 |
| [`testing/app/editors.test.mjs`](../testing/app/editors.test.mjs) | The rulebook editors from the app's side: an editor is started from its link (and one that does not start says why), and a file an editor saved is taken in (the rulebook file as version 1, the concept rulebook as the next version) without the app writing a file, and never over something it would lose. | 8 of 8 |
| [`testing/app/versions.test.mjs`](../testing/app/versions.test.mjs) | The versions: Save writes none of the three files and keeps the version in the app's database; Switch and Reset work from there; a database loaded again has only version 1; Make v1 writes the three files as the new version 1. | 8 of 8 |
| [`testing/app/readme.test.mjs`](../testing/app/readme.test.mjs) | The README and these pages against the rulebook: every count they state that the rulebook can answer, and every file they link to. | 8 of 8 |
| [`testing/app/standalone.test.mjs`](../testing/app/standalone.test.mjs) | This repository stands alone: every build step stays inside it, no source file reaches above it, every link of these pages is inside it, and the build's own scripts on a copy with nothing around it write what is committed. | 4 of 4 |

```bash
node --test --test-concurrency=1 testing/app/          # every app test, one file at a time (about 25 minutes)
node --test testing/app/owl-reasoner.test.mjs          # HermiT against the rulebook (needs Docker and obolibrary/robot)
node --test testing/app/standalone.test.mjs           # nothing outside this repository is read
```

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
  the rulebook. For the OWL substrate it also asked
  HermiT (through ROBOT, in Docker) whether the generated file is OWL 2 DL and consistent. That file is the
  substrate's encoding of the rulebook's tables, with no axiom of the world in it, so the verdict says the encoding is
  sound OWL and nothing about the world; the world's own OWL is [`ontology/`](../ontology/effortless-rulebook.ttl).

| The run of 2026-12-01 | Graded values | Score |
|---|---|---|
| effortless-postgres | 56,426 | 100% |
| effortless-typescript | 56,426 | 100% |
| effortless-python | 56,426 | 100% |
| effortless-xlsx | 56,426 | 100% |
| effortless-owl | 56,426 | 100%; HermiT on the substrate's file: OWL 2 DL, consistent, no unsatisfiable class |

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

| Individuals | Conclusions | The change | TypeScript | Postgres | OWL rules |
|---:|---:|---:|---:|---:|---:|
| 9 | 29 | 0.3 s | under 0.05 s | 0.8 s | 1.2 s |
| 65 | 476 | 0.2 s | under 0.05 s | 0.6 s | 0.6 s |
| 129 | 1,468 | 0.3 s | under 0.05 s | 0.8 s | 0.8 s |
| 257 | 4,988 | 0.4 s | under 0.05 s | 1.1 s | 1.1 s |
| 513 | 18,172 | 0.8 s | 0.1 s | 2.3 s | 2.5 s |
| 1,025 | 69,116 | 2.0 s | 0.9 s | 7.2 s | 7.7 s |
| 2,049 | 269,308 | 7.0 s | 3.6 s | 26.7 s | 29.5 s |

What the figures say:

- **The limit is between 1,025 and 2,049 individuals of this shape.** At 1,025 every engine answers inside ten seconds; at
  2,049 Postgres and the OWL rules take about half a minute and only TypeScript is inside it. The three engines said the same
  at every size, 2,049 included.
- **The time follows the conclusions, not the individuals.** From 1,025 to 2,049 the conclusions grow 3.9 times and each
  engine's time 3.7 to 4 times. A world of the same size whose families are not one unbroken line concludes far less and answers
  sooner; that was not measured here.
- **The first asking of a new set of fields is slower**, because the engine's part is made then (generated code, a database
  schema): at 2,049, TypeScript 7 s, the OWL rules 30 s, Postgres two minutes. It happens once for every world of those fields.
- **At 4,097 nothing past TypeScript was measured.** TypeScript first answered in 28.7 s; Postgres's first asking was still
  running when the test's request gave up after five minutes.

One run, on 2026-12-23, on an Apple M4 Pro (14 cores, 48 GB), with another test running now and then on the same machine.
To measure again: `SCALE_SIZES=9,65,129,257,513,1025,2049 SPEED_FACTOR=360 node --test testing/scale/scale.test.mjs` (the
factor lifts the ten-second limit, so a slow size is measured instead of failed). `SCALE_BIG=1` is the run that holds 1,025.
