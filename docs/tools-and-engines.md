# The tools and the engines

> This page came out of the README on 2026-12-17. It was written while the project was a rebuild of one explainer
> with a four-tab app. That app's addresses now open the line of stops ([the tour](tour.md)), and the examples here
> name the people of the tests' town, not of the default town. It is reworded as
> [TOWNS-PLAN.md](../TOWNS-PLAN.md) step 6 lands.

## What the rulebook tools add

| Tool | What it adds | Where |
|---|---|---|
| Interchangeable engines | The page computed by the **Postgres views**, the **generated TypeScript**, or the **generated OWL and SHACL rules**. Same rows, same page; a switch picks the engine. | "Computed by", in the header |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | "Compare the engines" |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | Every computed value on the page and in the admin |
| Documentation | Every rule in plain language, in 16 languages. | `/rulespeak/documentation.html` |
| Admin | Every table of the rulebook as an editable grid: rules, properties and their wiring, wording, layouts, buttons, the cast, the engines themselves. Edits apply at once on every engine. Save keeps the rows as the next version, in the app's database. | `/admin.html` |
| The concept form | The same ontology as ordinary tables: a table of individuals, a table per class, a table or a column per property, with each property's attributes beside it. Add a person, a class, a relationship or a column there and the page shows it. | `/concepts.html` |
| OWL, both ways | The ontology as the OWL an ontologist opens (Turtle): classes, properties with their axioms, individuals, the facts in effect, and the links to schema.org, FOAF and RELATIONSHIP. **Download the ontology as OWL** writes it from the rows as they are; **Import OWL** takes a Turtle file in as unsaved changes, and refuses by name what the model cannot hold. | More, in the header; [`ontology/`](../ontology/effortless-rulebook.ttl); the [namespace](https://effortlessapi.github.io/effortless-rulebooks/ns/southpark) |
| LinkML, both ways | The rulebook as a [LinkML](https://linkml.io) schema: a class per table, an attribute per field, a link as a range, and each lookup, aggregation and formula carried exactly as the rulebook writes it (`erb:formula`), since LinkML has no word for them. **LinkML schema** and **LinkML data** download the two files from the rows as they are (the data is an instance of the schema that LinkML's own validator accepts); **Import LinkML data** reads a data file back as unsaved changes. Each form has its own: the ontology form, the concept form (a class per class of the ontology), and the model. | More, in the header; [`linkml/`](../linkml/effortless-rulebook.linkml.yaml); the catalog's `rulebook-to-linkml` and `linkml-to-rulebook` |
| Ask HermiT | The exported OWL, with the axioms of the rules that are switched on, read by the HermiT reasoner; what it entails is held against what the page concludes, fact for fact. | "Ask HermiT", beside Compare |
| Excel | Export the current rows as a workbook with every rule as a live formula (about 30 s). Edit it in Excel and import it again (about 2 s): the edits arrive as unsaved changes. The concept form and the model export and import their own workbooks the same way. | More, in the header |
| Rulebook editor | The platform's generated editor for tables, fields and formulas, in its own container. A second one opens the concept rulebook and a third the model's. More links to the editor of the form the tab acts on and starts it when it is not running, and a Save made there comes back into the app: the rulebook file's as version 1, the concept rulebook's as the next version. | More, in the header |

The tools list itself is the rulebook's `RulebookTools` table, and the engines are its
`Engines` table.

**Both forms of the rulebook have the same tools.** The ontology form (things, properties,
statements) and the concept form (the same facts as tables) each have their own explainer,
documentation in 16 languages, Excel and LinkML export and import, rulebook editor and rulebook file,
and both compare the engines. A tool row says which form it is about (`RulebookTools.Form`):
the header's More lists the tools of the form the tab acts on: its Excel, the ontology as OWL, its LinkML, its
rulebook editor, the explainer, the documentation, the file and the versions. The build makes the concept
rulebook's documentation and explainer from the concept rulebook file, with the same two
generators, into `concept-rulebook/rulespeak/` and `concept-rulebook/explainer/`.

### What is hers, what Effortless added, and what each control does

- **One header on every page** (2026-11-29; one Effortless band since 2026-12-09). On the band: the app's name,
  which engine computes and Compare, Graph (her graph beside the other tabs), and one control for the version and Save
  (with what is unsaved, a name for the version,
  Discard and the versions beside it) and More (the two apps, Start blank, the tab's Excel, rulebook editor,
  documentation, explainer, file and the versions). Its second row is the four tabs, or the line of stops.
  One Save keeps every form's rows as the next version, so a change made on any tab is
  saved from any tab. What there is to say (a saved message, a conflict, how the engines compare) appears
  under them. The header stays at the top while the page scrolls.
- **One colour marks what Effortless added.** Save, the version, Graph and the notes inside
  her cards are violet. Nothing else on her page uses that colour: the rest follows her
  explainer, in her greens and oranges.
- **Controls come in three shapes, by what they do.** A *switch* (one track, the chosen one
  filled) picks one of a few and stays here: the view, the engine. A *button* does something
  to the rows: filled is the main one, red undoes work, a down or up arrow means a file
  leaves or comes in. An *underlined link* goes somewhere: `→` is another page of this app,
  `↗` opens in a new tab.
- **Two editors, one colour each.** The ontology form (blue) and the concept form (purple) are
  the two admin pages over the same rows; the model (green) is the fourth tab. The tab you are
  on, the edge of the engine row and More's own part wear the colour of the form.
- **The rulebook's version is in the header on every page.** Version 1 is the rulebook file,
  what the platform builds. Each Save that changes the rows makes the next version, kept in the
  app's own database (the rulebook's `RulebookVersions` table) and never in a file: Dev's
  versions go when its database is loaded again from the rulebook file (a build, Rebuild), a
  published site's stay in its database. With unsaved changes the label says so, because the
  page is then no longer that version. Rows that say what a version says are that version (each
  is named by a hash of what it says). **Save opens `/versions.html`, where the next version is a row
  of its own and must be named**; saved there, it comes back to the page you were on. Nothing else on
  that page works until the changes are saved or discarded. Ctrl or Command S is Save (a text typed on
  a stop is taken in first). **Undo and Redo** (the two buttons beside the version, Ctrl or Command Z)
  take the last change back and do it again, change by change, back to the last saved version: the
  record is the `RulebookEdits` table of the app's database. `/versions.html` switches to any version, resets to only
  version 1, and takes **just the data or just the rules** of a version (**Take data** keeps today's rules and makes the facts
  a version's; **Take rules** keeps today's facts and makes the rules a version's): the result is unsaved changes, and saving
  names the new combination, which has a hash of its own. A take that would leave a stated fact with no property or person
  to stand on is refused, by name. Which tables are the facts and which the rules are `__meta__` rows (`version-fact-tables`,
  `version-rule-tables`). **Make v1** makes a version the new version 1: the one thing that writes the
  rulebook file, the concept rulebook file and the model's file, so the platform builds it. The
  versions kept until then are set aside in the database, not deleted.

## One set of rows, three engines

The app keeps one copy of the rulebook's stored rows as they are right now (the
*workspace*). Every click on the page and every admin edit writes there. An engine computes
everything else from those rows:

| Engine | How it computes | A click takes about |
|---|---|---|
| Postgres views | The rows are mirrored into the generated base tables; values are columns of the generated `vw_*` views. | 0.4 s |
| TypeScript | The generated `effortless-typescript/` SDK, imported into the app's own process: a click is one `evaluate(rows)` call over the live rows. No database, no other process, no files, nothing regenerated. | 0.1 s |
| OWL and SHACL rules | The generated `effortless-owl/` ontology and rules are run over individuals written from the rows, by the harness's own OWL runner (a SPARQL engine executing the rules in `sh:order`). | 2.2 s |

The app holds no rule of its own on any engine. A fact such as "Stan attends South Park
Elementary" is a row, so ticking it is a data change: the TypeScript engine calls the same
compiled SDK again with the new rows. OWL goes through
[`orchestration/live_substrates.py`](../../../orchestration/live_substrates.py), a platform
tool that runs a substrate on live rows and compares substrates' answers with
`test-orchestrator.compare_values`. It works for any project that builds those substrates.

A request names its engine with the `X-ERB-Backend` header (`postgres`, `typescript`,
`owl`); the page remembers the choice.
