# Where it came from

[Back to the front page](../README.md)

Jessica Talisman's article [What is an Ontology?](https://jessicatalisman.substack.com/p/what-is-an-ontology)
explains ontologies through the people of a small town, and her
[interactive explainer](https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/) lets you switch
facts and rules on and watch conclusions appear. This project began in November 2026 as that explainer rebuilt on
one rulebook, to see whether a rulebook's formulas could reach the conclusions her reasoner reaches.

**What is hers:** the idea, the five rules (Inverse, Symmetric, Property chain, Domain and range, Disjoint), her ten
properties, the layout and wording of the Graph stop's cards. Her article and her page's long explanations and
illustrations are hers and are not copied here. The Graph stop says it is a rebuild of her explainer and links to
the original.

**What was added:** three more rules, the links to outside vocabularies, the three engines, the other nine stops,
versions, town files and sign-in. [For ontologists](ontologists.md#what-this-rebuild-added-to-her-ontology) lists
the additions to the ontology itself.

**The town it began with** was the cast of a television show, the one her article uses. That cast is no longer in
the towns this repository ships, and the names that remain in tests, labels and folders are being removed
([TOWNS-PLAN.md](../TOWNS-PLAN.md)). The film and the sections below are from that time and still say those names.

> The rest of this page came out of the README on 2026-12-17 and describes the earlier app: four tabs, with her page
> as the first. Those addresses now open the line of stops ([the tour](tour.md)).

## Watch: one town, four ways

[![Watch: Talisman's South Park Ontology, one town four ways](../assets/one-town-four-ways-player.png)](https://www.youtube.com/watch?v=mZ0x1KnJWsY)

▶ [**Play: Talisman's Southpark Ontology**](https://www.youtube.com/watch?v=mZ0x1KnJWsY)

A 33-minute walk through this project. It builds an ontology from an empty graph in Talisman's
explainer, one fact and one rule at a time. Then it shows where those facts and rules are written
down, changes the town from every tab, a general purpose rulebook editor and an Excel
workbook, and follows one change back through every tab. (It was filmed before the OWL file, the
HermiT check and the ancestor rules below existed.) If you work with ontologies,
[For ontologists](ontologists.md#for-ontologists) below says what this is in your terms, and what it is not.

The South Park characters are the work of Trey Parker and Matt Stone; the portraits are
Fandom images, linked (not copied) from the `Portraits` table. The page says it is a
rebuild of her explainer and links to the original.

```bash
effortless build                                                               # every substrate
python3 ../../scripts/erb_project.py talismans-southpark-ontology --reset-db   # load Postgres
./start.sh                                                                     # the app: http://localhost:43210/  (admin at /admin.html, concept form at /concepts.html)
./start.sh --editor                                                            # optional: the rulebook editor, http://localhost:43612 (the admin's link starts it too)
```

## Two sides of one coin, and the forms down the line

Talisman's explainer and the town are two sides of one coin: the same town, seen from either side. **Flip**
in the header turns one over to the other. After them, down the line, are the same facts in the forms an
ontologist works in, ending at the OWL and SHACL the build writes.

- **Talisman's explainer.** Her page as she built it: the facts, the five rules, the conclusions,
  computed from the ontology rulebook. Hover a dotted value for the rule behind it. Three rules this
  rebuild added (Subproperty, Transitive, Subclass) are listed under hers, marked as ours and switched off.
- **The town: a rulebook.** The other side of the coin: the same facts said only as what the town is
  ([talismans-southpark-sdlaf/](../talismans-southpark-sdlaf/README.md)): people, parenthoods,
  marriages, friendships and enrollments, with each rule a formula and a profile of
  everything that follows about each person.

Down the line:

1. **The concept form.** The same ontology as ordinary tables: a table per class, a table or a
   column per property.
2. **The ontology form.** Every table of the ontology rulebook: things, properties, statements.
3. **OWL and SHACL** (`/owl.html`). The town as `rulebook-to-ontology` writes it from the live rows: each
   property with its axioms, what a reasoner concludes in the open world (OWL 2 RL), what the SHACL checks find
   in the closed world, the town's world cases asked of both, and the two files themselves.

Change a fact on any tab and the others show it; a tab that has not shown the change yet
carries a dot. **Graph** in the header keeps her graph open beside the other tabs and draws it
again after every change. Her ontology and the model are two
rulebooks; what goes between them is the fact pattern (who there is, what is stated, which
rules are on), and a test walks both through hundreds of states to hold them to the same
conclusions (`node --test testing/app/two-rulebooks.test.mjs`).

## Differences from her page

- **Her prose and illustrations.** The long explanatory sections of her page, her article,
  and her Person, School and Student illustrations are hers and are not copied. Those three
  nodes use simple icons, and the page links to her article instead.
- **Attribution.** The page says it is a rebuild of her explainer and links to the original.
- **Towns of one's own.** Her page keeps its state in the visitor's browser. Here a town is rows on a server: each
  person who signs in has their own towns ([Towns and versions](towns-and-versions.md)).
- **A link to a class.** Her page lets a class name (Person) be typed as an ordinary name.
  Here that fact is stored and shown (and written to the OWL file, where a class used as an
  individual is a pun), but no rule concludes anything from it; her page and HermiT do.
- **Student, not Person, from the Domain and range rule.** Her rule concludes Person; this one concludes Student, a
  kind of Person, and Person is stated (see [What this rebuild added](ontologists.md#what-this-rebuild-added-to-her-ontology)).
- **Three more rules, one more property, and links to other vocabularies**, each marked as an
  addition and switched off until a reader turns it on (see
  [What this rebuild added](ontologists.md#what-this-rebuild-added-to-her-ontology)).
- **Her Turtle file.** Her page offers a small model of its classes, role and grade as Turtle.
  Here the whole ontology is the download, and her file's triples are among its own.

## The session this started from

This project began in a chat session that tested whether a rulebook can answer what an
ontology stack answers: open-world conclusions, schema-level reasoning against HermiT with
no data, the Pizza tutorial ontology, and then a first South Park rulebook.
[`FINDINGS.md`](../FINDINGS.md) is the digest: each claim, its test, the result, the limits
recorded with it, and which results can be checked from this repo. The transcript itself is
[`conversation.txt`](../conversation.txt); it reverses several of its own early positions, so
read the digest first.

The session's scripts were not kept, so [`session-tests/`](../session-tests/README.md) tests the
same claims again (2026-12-01): 65 of 65 open-world answers, 169 of 169 and 25 of 25
schema-level questions, and 253 of 253 Pizza classifications agree with HermiT, computed by
`compile-rulebook` and by the generated TypeScript. `python3 session-tests/run_all.py` runs
them. Read them for what they are: the schemas are small (13 and 5 classes), a script writes the
candidate rows and the formulas decide which hold, and the test with disjunction lists every
combination of classes a thing could belong to, which doubles with each class. That folder's
README says so under Limits.

## How the Excel import came to work

Until 2026-11-26 the import never answered for this rulebook. Its workbook holds 31,456
formula cells, and the catalog's `xlsx-to-rulebook` recalculated all of them in Python
before reading the file: 107 seconds and 4.1 GB on a laptop, against the published tool's
half a CPU, 1 GB and 120-second limit. The recalculation also produced nothing; its results
were thrown away by two coding errors, on every workbook of any size. The values were in the
file all along, because Excel and `rulebook-to-xlsx` both save each formula's result next to
it. The tool now reads them (root finding `cr-29-01`), and
`testing/app/app.test.mjs` exports, edits one cell and imports on every run.
