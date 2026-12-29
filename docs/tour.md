# The tour: the views, and Discuss

[Back to the front page](../README.md)

A world opens on a row of views: the tabs it names, then a **+** that installs any other visualizer of the catalog
([Worlds and visualizers](worlds.md)). Bremen Musician Town starts with the Street, the Graph and the Ontology.
Each view is one form the same world is shown in, and most have the world's graph beside them, so each one shows
itself to be one more view of exactly that graph. A change made on either side is on the other within seconds.

![The Concept editor on the left, the same graph on the right](../assets/the-concept-editor.png)

## The stops

Each view is a visualizer of the catalog, and what the frame does with its page is a row of the rulebook's `Stops`
table. A new view, or another order, is data and not code. The ten below are the ones the tour walks; the numbers
are the tour's order, not the tabs'.

| | Stop | What it shows | What you can change there |
|---|---|---|---|
| 1 | **The street** | The world's day, worked out in the page from the world's facts: who lives where, who goes to school, on foot or by bus. See [The street](street.md). | Drag anybody onto a school or another building and they attend it. Everything else, on the graph beside it. |
| 2 | **Graph** | The cast, the links between them and what follows from the rules. | A fact, by the form or by dragging one person onto another. A rule, by its switch. |
| 3 | **OWL and SHACL** | The Turtle an ontologist opens, and the SHACL checks beside it. | An axiom or a fact, typed into the text and applied. The SHACL is only read. |
| 4 | **LinkML** | The same model as a LinkML schema and its data. | An individual or a fact, in the data. The schema is only read. |
| 5 | **Ontology** | The OWL as tables: things, properties, statements, axioms and rules. | A property, an axiom or a statement. |
| 6 | **Concepts** | A table per class and per property, as a domain expert would lay it out. | A class, a property or a row. |
| 7 | **Postgres** | The world as the tables of the database generated from the rulebook, where a fact is a row and a rule is a column. | A row: a person, or a link between two people. |
| 8 | **Rulebook** | The general-purpose editor every Effortless rulebook gets: a tool that knows nothing about the world edits it. | A row, a field or a formula. Its own Save brings the change back. |
| 9 | **Excel** | The workbook: a sheet per table, and every rule a live formula. | A row or a cell, in Excel. The file goes out and comes back with the buttons under the stop. |
| 10 | **Docs** | The rules in plain language, in 16 languages. | Nothing: this stop is only read. |

## One change, carried down the line

Bremen Musician Town starts with Donny in grade 3.

1. On the street, open Donny's card in the graph (the pencil on his picture) and make it grade 4.
2. Go to OWL and SHACL. The Turtle says 4. Type 5 and press **Apply the text**.
3. Go to LinkML. The data says 5. Make it 6 and apply.
4. Go to Concepts. In the Student table, the `hasGradeLevel` column says 6. Make it 7.
5. Go to Postgres, then Rulebook, then Excel, and do the same. (The Rulebook stop starts the generated editor the
   first time it is opened, which takes a few minutes.)

The count on the header's Save shows the changes as unsaved until you name and save them as the next version.
**Undo** takes them back one at a time.

[`testing/app/lap.test.mjs`](../testing/app/lap.test.mjs) is this walk as a test. It starts from a blank world,
makes one change at each stop the way that stop makes it, and after every change sends the ontology's OWL, the
concept form's LinkML data and the world's workbook out and straight back in, with no error and nothing changed.

## Something the model has never heard of

A person's card has **+ property**: a new property for people or for schools, as text, a number or a link. Add
"has graduated" and set it for Donny.

- The street has no drawing for it, so the street does not change.
- Every card now shows it, and so does the graph's list of what is stated.
- It is a property in the Ontology editor and a column in the Concept editor, and it is written to the Turtle, the
  LinkML and the workbook like any other property: as rows, since nothing about it is code.
- It is saved with the version and exported with the world.

## The HermiT validator

**Ask HermiT**, on the header of every page, opens the world from one thing's point of view, as a window over the
page: on whoever is picked on that page, or on the first of the world when nobody is. The same view can be a tab of
its own (the **+** of the row of views: HermiT validator).

- **The thing is in the middle**, with what it is, what is on record about it, what is worked out, and what is not
  known. Everything it is linked to stands round it as a door, with the lines between the two. A stated line is solid
  and a concluded one dashed. Click a door and that thing becomes the middle; the trail at the top is the way back.
- **Every line wears a mark for who vouches for it**, and the header counts them ("13 of 13 lines about Ella are
  vouched for"): on record (somebody stated it); HermiT agrees (the outside reasoner reaches it too, from the world
  read as OWL 2 DL); by the engines alone (a value worked out by a formula, or a class worked out by a definition,
  which the file HermiT reads does not state: Postgres, TypeScript and the OWL rules give the same cell). The small
  **i** after a line opens its rule and the values it came from, down to what was stated.
- **The seal says what was checked.** Green: every line is vouched for and HermiT answered. Amber: every line is
  vouched for by the engines alone, because HermiT gave no answer (it could not be reached, or the world is outside
  OWL 2 DL even without the axioms that only forbid). Red: a contradiction, a difference, or a line nobody else
  could be asked about. Grey: nothing is said about the thing, so nothing was checked.
- **What HermiT holds and the world does not** (a link from a thing to itself) is listed as that, with the world's
  own decision beside it. A difference would be red.
- **A contradiction** is red, in the middle and on the door of the other thing in it. HermiT reads such a world as
  inconsistent and gives no list, so it is asked a second time without the axioms that only forbid, and then vouches
  for everything the rules still conclude. The same second asking answers for a world outside OWL 2 DL.
- **It is an editor**: a cross takes a stated line back, a ring puts a concluded line on record, a blank is a place
  to state a fact, a value is typed where it stands, and the pencil opens the thing's card. Each change is followed
  by the same check.
- **The world's competency questions about the thing** stand right under it, each with four answers: this world's,
  HermiT's, and a closed world's before and after the rules have run. This world never says no (a fact holds or is
  not known); HermiT says "does not hold" when stating the fact would contradict what is on record.
- **The engine is a switch at its top**: the point of view is worked out again on the engine picked.

Only the lines of the thing in the middle are checked, and the header says how many lines that is. HermiT is asked
about the whole world once for a state of its rows (about a second), so a walk to the next thing costs nothing. In a
world whose clock runs the engines are held against each other again at each check, all at one instant.
[`testing/app/validator-answer.test.mjs`](../testing/app/validator-answer.test.mjs) holds what it answers on each
engine, and [`validator-page.test.mjs`](../testing/app/validator-page.test.mjs) the page.

## Discuss

The **Discuss** button at the right end of the line opens a conversation. Say in words what should change (a
person, a fact, a rule switched on, a setting, a new kind of fact) and a language model changes the world with the
same operations the pages use, while the graph beside it shows the change. What the conversation did is undone and
saved like any other change.

It needs `ANTHROPIC_API_KEY` in the environment `./start.sh` runs in. Without it, sending a message says so.

## The header

One header is on every page.

- **The version and Save.** Version 1 is the rulebook file. Every Save is the next version. See
  [Worlds and versions](worlds-and-versions.md).
- **Undo and Redo**, change by change, back to the last saved version.
- **Ask HermiT** opens the [HermiT validator](#the-hermit-validator) over the page.
- **More.** Which engine computes the world, Compare (every computed value on all three engines, any difference
  listed), the stop's file out and in, the explainer, the documentation, the versions.

Hover a dotted value anywhere for the rule behind it and the values it came from, down to the facts somebody
stated. [The tools and the engines](tools-and-engines.md) says more.
