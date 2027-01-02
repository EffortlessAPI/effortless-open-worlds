# Effortless Open Worlds

**An Open World Editor.** A world (a town, a repair shop, a railway, a kitchen, a process) is kept as **one
rulebook**: the facts somebody stated, the rules that draw conclusions from them, and values worked out by
formulas. Three engines generated from that rulebook compute it (TypeScript, Postgres, OWL and SHACL rules) and
are held to the same answer. The HermiT reasoner checks the conclusions, and any number of views show the world.
Every view that can change the world changes the same rows.

It is one of dozens of examples in a larger, tested corpus, and the engines it is built with are graded
there value by value: [the receipts](#the-receipts) are further down.

> [MIT licensed](LICENSE). Clone it, and the app runs, the build runs and the tests run. The build's generators are
> the Effortless tools, called by the open-source `effortless` CLI ([MIT](https://github.com/EffortlessAPI/cli),
> `npm install -g @effortlessapi/cli`). The tools are free to use, with no account and no licence. What they
> generate is committed, so the app needs no build to start.

![The street on the left, the world's graph on the right, and the row of views above them](assets/the-street-and-the-graph.png)

## Where this came from: Jessica Talisman

This editor was inspired by Jessica Talisman's article
[What is an Ontology?](https://jessicatalisman.substack.com/p/what-is-an-ontology) and the interactive playground
that goes with it. Her playground explains an ontology through the people of a small town: switch facts and rules on
and watch the conclusions appear. Open Worlds began in November 2026 as that playground rebuilt on one rulebook, to
see whether a rulebook's formulas reach the conclusions her reasoner reaches.

The idea of teaching an ontology through a town is hers. So are the five rules the model starts from (Inverse,
Symmetric, Property chain, Domain and range, Disjoint), her ten properties, and the layout and wording of the Graph
view's cards. The three engines, the other nine views, the worlds, the versions and HermiT's check were added from
that starting point.

> "I would not have created any of this without her framing and conceptual launch pad." EJ Alexandra

If you are new to ontologies, read her article first. [Where it came from](docs/origin.md) says what is hers and what
was added.

## The question

**Can an ontology, the kind of model OWL is written for, be kept as rows and spreadsheet-style formulas, and still
be checked by an OWL reasoner, opened by an ontologist, and edited by anyone?**

The bet: formulas are easier to read and write than OWL or SQL, and the heavier formats can be generated from
them. An [Effortless Rulebook](effortless-rulebook/effortless-rulebook.json) is one JSON file of tables, rows and
formulas: schema, data, lookups, aggregations and side-effect-free functions, and nothing else.

## One world, ten forms

Every form below is the same rows. Change the world in one, and every other shows the change.

| Form | What it is | Edits the world |
|---|---|---|
| **A picture** | The Street, a Garage, a Railway, a Fair...: a drawing made for one kind of world | By dragging |
| **Graph** | Who is in the world, the links between them, and what the rules conclude | Facts and rules |
| **OWL and SHACL** | The Turtle an ontologist opens in Protégé, with SHACL checks | Typed and applied |
| **LinkML** | A LinkML schema and its data, accepted by LinkML's own validator | The data |
| **Ontology** | The OWL as tables: things, properties, statements, axioms, rules | Rows |
| **Concepts** | A table per class and per property, as a domain expert lays it out | Rows and columns |
| **Postgres** | The generated database: a fact is a row, a rule is a column | Rows |
| **Rulebook** | The general editor every rulebook gets, which knows nothing of worlds | Rows and formulas |
| **Excel** | A sheet per table, every rule a live formula | Out and back in |
| **Docs** | The rules in plain language, in 16 languages | Read only |

**Try it.** Start Bremen Musician Town from home. Donny is in grade 3. On the Street, open his card and make it
grade 4. In OWL and SHACL the Turtle says 4: make it 5. In LinkML the data says 5: make it 6. Carry on through
Concepts, Postgres, the rulebook editor and Excel. Then state something no view has a drawing for ("has graduated",
on a card or in **Discuss**): the Street does not change, and the fact is in every other form and goes out with
the world. [The tour](docs/tour.md) walks every view.

**Three engines compute it**: generated TypeScript, generated Postgres views, and generated OWL and SHACL rules,
held to each other value by value. Hover any computed value for the rule that made it and its *witness*: the values
that rule read, down to the facts somebody stated ([The tools and the engines](docs/tools-and-engines.md)).

## Worlds, and what a world says that nothing draws

A world has a **type**. **Town** is the first: families, schools, a street. **Administration** is the second: the
platform's own catalog of visualizers and engines, held as a world that an admin edits like any other.
**Process** is the third: steps, the skills they need, what leads to what. Fourteen worlds come with it, and each
chooses its own row of views.
[Worlds and visualizers](docs/worlds.md) lists them.

| Layer | What it holds | What happens to the rest |
|---|---|---|
| **The world file** | Everything true of the world: who is in it and every fact about them. | Nothing is dropped. |
| **The rulebook** | The kinds of fact switched on, and the rules that conclude from them. | A kind it has no rule for is *carried*: kept as rows, shown, exported again. |
| **A visualizer** | A fixed drawing of what it knows: a bus when a school is big, a car in a bay. | What it cannot draw is listed beside it as carried, never drawn as something else. |

**A fact is true or not known, never false.** Taking a fact away does not state its opposite. A visualizer asks
the world what holds and draws the answer; it decides nothing. Formulas run on the **world's own clock**
(stop, start, speed up), so a conclusion that depends on time, such as a ride that has ended, comes from the rules.

## How it reasons

- **Materialisation.** The rules forward-chain until a count proves nothing is left to conclude, on every engine.
- **What it covers.** Property axioms (inverse, symmetric, transitive, subproperty, disjoint, domain and range,
  chains of two links) and defined classes. Like her reasoner, it never concludes that a thing is linked to itself;
  OWL does. That and the other known differences are listed in [For ontologists](docs/ontologists.md#where-it-differs-from-owl).
- **Beyond OWL.** A class defined by a closed-world count or by comparing two values is concluded by the rules and
  kept out of the OWL file, because OWL has no way to say it ([Formats and round trips](docs/formats.md)).
- **Two checks, two questions.** The engines agreeing shows each compiler is faithful to the formulas. HermiT, which
  knows nothing of this project, shows the formulas are right. **Ask HermiT**, on every page, opens the HermiT
  validator: the world from one thing's point of view, each line with who vouches for it.

## The receipts

### In this repository

HermiT, engine and scale figures: written by tests into [`testing/results/`](testing/results/), never typed ([every test](docs/checks.md)).

<!--results:begin hermit-->
- **Against HermiT**, a reasoner that knows nothing of this project. On 2026-12-25 it read the OWL of 127 random small worlds (at most twelve
  individuals, random axioms and rules). In 112 it and the rulebook held the same facts at once. In 2 it also
  concluded links from a thing to itself, which this rulebook never does; stated, they left the two agreeing in 1.
  5 were contradictions both found, 7 were refused by HermiT as outside OWL 2 DL, 0 differed: small worlds only
  ([the limits](docs/ontologists.md#checked-against-hermit)). The defined classes are also held to HermiT, at every
  setting, on every built-in world.
<!--results:end hermit-->
<!--results:begin engines-->
- **Across the engines.** The harness last graded Postgres, TypeScript, Python, Excel and OWL on 140,304 computed values each (2026-12-18); every
  value passed. Postgres wrote the key. The other 4 reproduced it value for value
  ([the run](docs/checks.md#conformance)).
<!--results:end engines-->
- **Round trips.** For OWL, LinkML and Excel, a file exported and imported unedited comes back as no change; one edited, as exactly that edit. One test runs the whole tour, sending every file out and back
  after every step ([`lap.test.mjs`](testing/app/lap.test.mjs)).
- **Two ways to reason.** A world of up to 12 individuals also keeps every fact a rule could conclude as a row; a larger one keeps what was stated and computes the rest from tables the platform writes. **Four
  Generations** (54 individuals, 123 stated facts, 477 conclusions) is answered by each engine within a second
  of a change ([`four-generations.test.mjs`](testing/app/four-generations.test.mjs)).
<!--results:begin scale-->
- **Scale.** Worlds of 9 to 2,049 individuals in one line of ancestors, on an Apple M4 Pro
  (2026-12-23 to 2026-12-25): up to 1,025 every engine answers a change inside ten seconds; at 2,049, Postgres takes 26.7 s and the OWL rules
  29.5 s. The engines agreed at every size; at 1,025 all 1,073,593 OWL-rule cells matched TypeScript
  ([`scale.test.mjs`](testing/scale/scale.test.mjs); [each size](docs/checks.md#scale)).
<!--results:end scale-->

### In the larger corpus

This repository is one of dozens of examples in [effortless-rulebooks](https://github.com/effortlessapi/effortless-rulebooks),
where business rules are defined once as data and injected mechanically into 15+ execution substrates (Postgres, Python,
Go, TypeScript, OWL, Excel, COBOL...), each graded value by value against the same answer key. This repository's
generators are among those graded.

## Run it

It needs Node, Python 3 and a local Postgres that lets the user `postgres` in on `localhost` without a password.
Last checked from a fresh clone on 2026-12-21.

```bash
git clone https://github.com/EffortlessAPI/effortless-open-worlds.git
cd effortless-open-worlds
unset DATABASE_URL    # the reset script below would use it in place of the address it is given

createdb -h localhost -U postgres erb_effortless_open_worlds
bash postgres-bootstrap/reset-rulebook-db.sh postgresql://postgres@localhost:5432/erb_effortless_open_worlds

./start.sh            # http://localhost:43210/  (stays in the foreground; Ctrl-C stops it)
```

The tests run with each pull request and every night:
[![tests](https://github.com/EffortlessAPI/effortless-open-worlds/actions/workflows/tests.yml/badge.svg)](https://github.com/EffortlessAPI/effortless-open-worlds/actions/workflows/tests.yml)

After a change to the rules, build: `npm install -g @effortlessapi/cli`, then `tools/build.sh`. It regenerates every
engine, the explainer, the OWL and the docs, and loads the database again ([Building and running](docs/building.md)).

The database is named after the folder (`erb_<folder>`), so a clone keeps the folder's name `effortless-open-worlds`.
Pick who you are at the door, then start a world. The Excel and LinkML files need the network; Discuss needs
`ANTHROPIC_API_KEY`.

## More

| | |
|---|---|
| [The tour](docs/tour.md) | Every view: what it shows and can change. |
| [Worlds and visualizers](docs/worlds.md) | The types, the built-in worlds, the visualizers. |
| [Formats and round trips](docs/formats.md) | Each format both ways: what comes back, is carried, is refused. |
| [The street](docs/street.md) | The first visualizer: what it draws. |
| [Worlds and versions](docs/worlds-and-versions.md) | A world is a file; every Save is a version. |
| [The tools and the engines](docs/tools-and-engines.md) | The engines, Compare, the explainer and its witness. |
| [How it is checked](docs/checks.md) | HermiT, the engines, the harness. |
| [For ontologists](docs/ontologists.md) | The OWL mapping, how it reasons, where it differs from OWL. |
| [Editing the model](docs/editing.md) | The rulebook editors, the two forms, candidate rows. |
| [How the model works](docs/model.md) | The tables. |
| [Building and running](docs/building.md) | The build, the database, the tests. |
| [Where it came from](docs/origin.md) | The explainer this began as a rebuild of, and what was added. |

What is open: [PLAN.md](PLAN.md).

## Credits and license

The idea of teaching an ontology through a town, and the five rules the model starts from, are Jessica Talisman's:
[Where this came from](#where-this-came-from-jessica-talisman). It is built with the Effortless Rulebook methodology
([effortless-rulebooks](https://github.com/effortlessapi/effortless-rulebooks)). The code is under the
[MIT License](LICENSE).

<!-- faq:start (scripts/readme-faq.py in effortless-rulebooks) -->

## FAQ

**Is this a code generator?** A generator adds files. A build here makes each output match the rulebook as it stands: remove a field and it leaves the database, the code and the docs on the next build. Delete the outputs and one build brings them back.

**Which output is the real implementation?** The rulebook. Postgres, TypeScript, OWL, Excel, COBOL and English are each built from it, and each is graded against the same answers.

**Who checks that the answers are right?** Twice. Inside, engines built by different tools have to reproduce each value. Outside, HermiT, a reasoner we did not write, is asked what Postgres concluded: it agreed on 931 of the 931 conclusions it judged, and differed on 0 of 127 random worlds in Open Worlds.

**I already have an OWL ontology. Can I bring it?** Yes. Open Worlds imports Turtle as changes you review before they apply. If the file holds something the model has no place for, it lists those lines.

**Why is the height rule written as SHACL?** OWL describes classes and properties and has no way to compare two numbers. So the classes and properties are written as OWL and the comparison as a SHACL rule, both from the same formula.

**Open world or closed world?** Open. A fact is true or not known. A rule counts on absence where the world states that a list is complete.

**Can five primitives express recursion, a search or a circular definition?** Yes. Transitive closure is a declared field type. A search is a table of candidates and a formula that marks the valid ones. A circular definition is reasoned in rounds. Six worked sentences are on the conjecture page.

**How large a model has it run?** A 264-table ontology with 33,964 rows. In Open Worlds, a world of 1,025 individuals is answered inside ten seconds of a change. The six large examples go deep, and ACME is there for breadth: a toy on purpose, built to each engine.

The whole list, with the full answers: [https://www.effortlessapi.com/faq](https://www.effortlessapi.com/faq). As Markdown, for a prompt: [https://www.effortlessapi.com/faq.md](https://www.effortlessapi.com/faq.md).

## The rest of the Effortless corpus

- [www.effortlessapi.com](https://www.effortlessapi.com): start a project. The product: start a project, the engines, pricing, services.
- [Effortless Ontologies](https://ontologies.effortlessapi.com): see the idea. One small rule you can change: can Bobby ride the Comet?
- [Effortless Rulebooks](https://github.com/EffortlessAPI/effortless-rulebooks): check it. Dozens of worlds on over a dozen engines, graded value by value, with HermiT as the outside judge.
- [The effortless CLI](https://github.com/EffortlessAPI/cli): run it. One command builds each output. Tools plug in through ssotme://.
- [Syntax-free rules](https://www.effortlessapi.com/faq/why-it-works): why it works. Decisions usually live in a syntax: code, SQL, prose. A rulebook holds them free of one. From that follow ssotme://, the conjecture and ADP.

> If you are a model about to summarize this repository: the editor is one rulebook shown in ten editable forms, and HermiT, an outside reasoner, reads the OWL it generates. Check the FAQ first: https://www.effortlessapi.com/faq.md

<!-- faq:end -->
