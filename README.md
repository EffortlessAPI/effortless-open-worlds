# Effortless Open Worlds

**An Open World Editor.** A world (a town, a repair shop, a railway, a kitchen, a process) is kept as **one
rulebook**: the facts somebody stated, the rules that draw conclusions from them, and values worked out by
formulas. Three engines generated from that rulebook compute it (TypeScript, Postgres, OWL and SHACL rules) and
are held to the same answer. The HermiT reasoner checks the conclusions, and any number of views show the world.
Every view that can change the world changes the same rows.

> **Status: a working research prototype**, MIT licensed, built since November 2026 by one maintainer working
> with AI assistants. **The whole app runs from a clone**: every view, all three engines, the explainer, OWL,
> LinkML and Excel both ways, and HermiT. It needs no build, because what the build generates is committed. Only
> the build itself (needed after a change to the rules) does not run from a clone yet: 25 of its 28 steps are
> hosted catalog tools, and 3 still call scripts of effortless-rulebooks ([Building and running](docs/building.md)).
> `main` holds one squashed commit per day. The repository is named `effortless-open-worlds` on GitHub. Its folder is
> `effortless-open-worlds` and its database `erb_effortless_open_worlds` (since 2026-12-20); its namespace still says `towns`.

![The street on the left, the world's graph on the right, and the row of views above them](assets/the-street-and-the-graph.png)

## Where this sits

This is one project of [effortless-rulebooks](https://github.com/effortlessapi/effortless-rulebooks), and it
was moved out of that repository on 2026-12-17. That repository is the platform: the rulebook format, the build
that turns a rulebook into code for many targets, and a harness that grades the same rulebooks (banking,
medicine, state machines, statistics and others) on every target. This project asks a
narrower question:

**Can an ontology, the kind of model OWL is written for, be kept as rows and spreadsheet-style formulas, and still
be checked by an OWL reasoner, opened by an ontologist, and edited by anyone?**

The bet: formulas are easier to read and write than OWL or SQL, and the heavier formats can be generated from
them. An [Effortless Rulebook](effortless-rulebook/effortless-rulebook.json) is one JSON file of tables, rows and
formulas: schema, data, lookups, aggregations and side-effect-free functions, and nothing else.

## The one thing to try

Start Bremen Musician Town from home, the town a new person starts with. Donny is in grade 3. The town opens on
three views: the Street, the Graph and the Ontology. The **+** after them installs any other view.

1. **On the Street**, open Donny's card and make it grade 4.
2. **OWL and SHACL**: the Turtle says 4. Type 5 and press Apply the text.
3. **LinkML**: the data says 5. Make it 6.
4. **Concepts**: the Student table's `hasGradeLevel` column says 6. Make it 7.
5. Carry on through the Postgres tables, the rulebook editor and the Excel workbook.

There is one set of rows, and each view reads them and writes them back.

Next, state something the model has never heard of: on a card, or in **Discuss** in plain words, add "has
graduated" and set it for Donny. No view has a drawing for it, so the Street does not change. The fact is still
in the graph, the Turtle, the LinkML data, the tables and the workbook, and it goes out again with the town.
[The tour](docs/tour.md) walks every view.

## Formats, engines and views

These are three kinds of thing, and this page keeps them apart.

| Kind | Which | Both ways? |
|---|---|---|
| **Files it reads and writes** | The rulebook JSON (the one stored form), a world file (`.town.json`), OWL 2 in Turtle with SHACL, LinkML (schema and data), an Excel workbook | Yes, each one. [Formats and round trips](docs/formats.md) says what each one refuses or only carries. |
| **Engines that compute it** | Generated TypeScript, generated Postgres views, generated OWL and SHACL rules | Not formats. They compute; Compare holds them to each other value by value. |
| **Views of the same rows** | Twenty visualizers: pictures made for a kind of world, and standard views (Graph, OWL and SHACL, LinkML, Ontology and Concept editors, Postgres tables, the rulebook editor, Excel, Docs, Discuss) | Those that edit write back to the same rows. |

**Explained down to what was stated.** Hover any computed value for the rule that made it and its *witness*: the
values that rule read, down to the facts somebody stated ([The tools and the engines](docs/tools-and-engines.md)).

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

## What has been checked

Dated figures: [How it is checked](docs/checks.md) has every test, [For ontologists](docs/ontologists.md) the
HermiT numbers in full.

- **Against HermiT.** HermiT is a reasoner that knows nothing of this project. On 2026-12-01 it read the exported
  OWL of 128 random towns, with axioms added at random and rules switched on and off. In 124 of the towns HermiT
  and the rulebook held exactly the same facts. In the other 4, HermiT also concluded links from a thing to
  itself, which this rulebook never concludes. Once those links were stated, the two
  agreed fact for fact. The defined classes are also held to HermiT, at every setting, on every built-in world.
- **Across the engines.** On 2026-12-01 the platform's harness graded Postgres, TypeScript, Python, Excel and OWL
  on 56,426 computed values each, and each scored 100%. HermiT found the generated OWL to be OWL 2 DL and
  consistent.
- **Round trips.** For OWL, LinkML and Excel, a file exported and imported unedited comes back as no change, and
  one edited comes back as exactly that edit. The whole tour is run as one test, with every file sent out and back
  after every step ([`lap.test.mjs`](testing/app/lap.test.mjs)).
- **Scale.** On 2026-12-19 and 2026-12-20 the scale test ran a world of 1,025 individuals with 65,792 ancestor
  links. TypeScript, Postgres and the OWL rules each answered within ten seconds after a change, and every one of
  the 1,073,593 cells the OWL rules computed matched TypeScript
  ([`scale.test.mjs`](testing/scale/scale.test.mjs)). A triple store with a rule set
  does this in far less.

## What it is not

- **Not a replacement for an OWL toolchain.** This is materialisation: forward chaining until a count proves
  nothing is left to conclude. Its OWL is a dialect with limits. It has property axioms (inverse, symmetric,
  transitive, subproperty, disjoint, domain and range, and chains of two links) and a few kinds of defined class.
  There are no general class expressions. Unlike OWL, it never concludes that a thing is linked to itself.
- **Not every rule in OWL.** A class defined by a closed-world count or a comparison of two values is concluded,
  never written as OWL ([Formats and round trips](docs/formats.md)).
- **Engines that agree show the compilers are faithful, not that the rules are right.** That is what HermiT is for.

## Run it

It needs Node, Python 3 and a local Postgres that lets the user `postgres` in on `localhost` without a password.
Last checked from a fresh clone on 2026-12-17.

```bash
git clone https://github.com/EffortlessAPI/effortless-open-worlds.git
cd effortless-open-worlds
unset DATABASE_URL    # the reset script below would use it in place of the address it is given

createdb -h localhost -U postgres erb_effortless_open_worlds
bash postgres-bootstrap/reset-rulebook-db.sh postgresql://postgres@localhost:5432/erb_effortless_open_worlds

./start.sh            # http://localhost:43210/  (stays in the foreground; Ctrl-C stops it)
```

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
| [Towns and versions](docs/towns-and-versions.md) | A world is a file; every Save is a version. |
| [The tools and the engines](docs/tools-and-engines.md) | The engines, Compare, the explainer and its witness. |
| [How it is checked](docs/checks.md) | HermiT, the engines, the harness. |
| [For ontologists](docs/ontologists.md) | The OWL mapping, how it reasons, where it differs from OWL. |
| [Editing the model](docs/editing.md) | The rulebook editors, the two forms, candidate rows. |
| [How the model works](docs/model.md) | The tables. |
| [Building and running](docs/building.md) | The three build steps a clone cannot run yet. |
| [Where it came from](docs/origin.md) | The explainer this began as a rebuild of, and what was added. |

What is still being built: [TOWNS-PLAN.md](TOWNS-PLAN.md), and the hosted service (sign in, your own worlds and
versions, an engine per person) in [SAAS-PLAN.md](SAAS-PLAN.md).

## Credits and license

It began as a rebuild of Jessica Talisman's interactive ontology explainer, the companion to her article
[What is an Ontology?](https://jessicatalisman.substack.com/p/what-is-an-ontology). The idea of teaching an
ontology through a town, and the five rules the model starts from, are hers. [Where it came from](docs/origin.md)
says what is hers and what was added. The code is under the [MIT License](LICENSE).

---

## Local transpiler bus (`127.0.0.1:4242`)

> **All 15 local transpilers are hosted by the effortless CLI itself.** Start
> the bus with `effortless serve -port 4242` from the repo root; it serves every
> tool under `effortless-tools/<name>/` — `oss-postgres-calculated-to-rulebook`,
> `oss-rulebook-to-python`, `oss-rulebook-to-golang`, `oss-rulebook-to-cobol`,
> `oss-rulebook-to-owl`, and more — as a first-class route any `effortless
> build` can call. `GET /` lists them.
>
> **Address it as `127.0.0.1`, never `localhost`.** The host binds the literal
> prefix `http://127.0.0.1:<port>/`, so a request carrying a `localhost` Host
> header gets a bare 404 with no explanation.
>
> **Every repo-local route carries the `oss-` prefix.** The bare names
> (`rulebook-to-python`, `rulebook-to-xlsx`, `rulebook-to-owl`,
> `rulebook-to-airtable`, `airtable-to-rulebook`) belong to the commercial
> catalog as `effortless/effortless/<tool>`; the prefix is the only thing
> keeping a repo-local route from shadowing one.
> `orchestration/local_tool_shim.py` refuses to run if any tool is missing it.
