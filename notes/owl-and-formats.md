# OWL, HermiT, Excel, LinkML, and the two forms

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## The ontology as real OWL, and HermiT's reading of it (2026-12-01)

Three engines agreeing proves three compilers faithful to one set of formulas, not that the formulas are right.
So the ontology is also written as the OWL an ontologist opens, and a reasoner that knows nothing of this project
is asked the same questions.

- **One writer and reader, the platform's**: `orchestration/ontology_owl.py` (`to_owl`, `from_owl`; the tools
  `oss-ontology-rulebook-to-owl` and `oss-owl-to-ontology-rulebook`). `app/lib/owl.mjs` hands it the live rows with
  the request's engine's `IsInEffect`, the way `concepts.mjs` hands the mapping its rows, and an import ends in
  `concepts.load` (`ws.replaceAll` and `syncCandidates`): one store. Never write Turtle in the app, and never parse it there.
- **Three places hold the same file**: `ontology/effortless-rulebook.ttl` (the build step `ontologytoowl`),
  `docs/ns/towns/towns.ttl` beside `index.html` (what answers at the ontology's namespace IRI, served by
  GitHub Pages: `python3 tools/publish-namespace.py` after a build that changed a thing, property, axiom, link or
  stated fact), and the app's download from the live rows. `testing/app/owl.test.mjs` fails when the first two are
  not the export of the committed rulebook.
- **Every term is in this ontology's own namespace** (`__meta__` `model_namespace`), a reader's own included. `VocabularyLinks`
  Relation `is` still says a term IS an outside term, for a town that brings one; version 1 has no such row.
- **The import is the whole ontology**: what the file does not name goes, and what the model cannot hold refuses
  the whole file. It arrives as unsaved changes, like an Excel import, so it can be reviewed and discarded.
- **Ask HermiT** (`POST /api/owl/check`, `orchestration/owl_reasoner.py`): the export with only the axioms of the
  rules that are on (`to_owl(switched=True)`), reasoned by HermiT through ROBOT in Docker (the harness's own
  runner), held against the engine's `Statements.Holds`. HermiT is the answer key, never an engine: nothing it
  says goes into the rows. Its words are `owl-check-*` in `PageTexts`. The comparison applies no rule, so it never
  files a fact as following from a self link (2026-12-25: until then any self link excused every other fact only HermiT
  held, and the page said the two agree over a real difference). `owl_reasoner.settle` has the app state HermiT's self
  links on a scratch copy (`restated` in `app/lib/owl.mjs`: a copy of the workspace, its candidates, the request's
  engine's `evaluateRows`; Postgres in a transaction it rolls back), asks HermiT again, and compares exactly
  (`testing/app/owl-self-links.test.mjs`). A world reasoned from its tables cannot be computed on a copy yet: there the
  second asking fails by name. A world reasoned from its tables hands HermiT, as given, the memberships the tables hold of
  a class defined over the closed world that a chain begins from or goes through (Has no home stated, Child at home), and
  that class (2026-12-25, `live` in `app/lib/owl.mjs`): OWL cannot work such a membership out, so without it HermiT
  concluded none of where people live with no home stated, and the check of a world of 33 differed on 80 facts. The
  engines vouch for the membership; HermiT for what follows from it. The validator's own reading (`app/lib/validator.mjs` `vouch`) still files what HermiT
  holds beyond a self link as `after-self` and does not ask again.
- **Where there is no Docker (a published site) HermiT runs as a Java process** (2026-12-07): the runner
  (`take-test.py`, `_robot`) fetches a private JRE (Temurin 17, from Adoptium) and the pinned `robot.jar` (v1.9.11,
  sha256 checked) once into `towns-robot/` of the temporary folder and runs ROBOT on it; the first Ask HermiT
  there takes the download. Docker stays the way wherever it is installed with the image (`ROBOT_FORCE_LOCAL=1` takes
  the Java one, for a test). It needs the stage to reach github.com and api.adoptium.net.
  A JRE is taken only if its `java -version` runs (2026-12-27): macOS deletes files in the temporary folder that nobody has read for three days, one at a
  time, and a JRE fetched five days earlier had kept `bin/java` and lost `lib/jvm.cfg`, so every Ask HermiT failed, and went on failing until somebody deleted the
  folder. Now the runner fetches it again (`_starts` in `take-test.py`; `owl.test.mjs`, "left in pieces").
- `node --test testing/app/owl.test.mjs` (the file out and back in) and `node --test testing/app/owl-reasoner.test.mjs`
  (random towns, every rule, axioms the seed lacks; a few minutes; skipped with the reason when HermiT is not
  there). `python3 ../../scripts/tests/test_ontology_owl.py` and `test_owl_reasoner.py` hold the platform's side.

## A world's file declares only what the world holds (2026-12-27)

- A world of another type is laid over the platform's own rows (the Town's people, schools and families, and their links to schema.org, FOAF and
  RELATIONSHIP). Until this date the download and the OWL view wrote all of them: Pizza Bites' file declared `pizza:Juggles`, `pizza:School`,
  `pizza:isSpouseOf`, and under "Terms of other vocabularies" `foaf:Person`, `schema:School` and `rel:spouseOf`, none of which the world names.
- Now `app/lib/owl.mjs` hands the tool the rows less the platform's kinds the world does not hold (`world-kinds.mjs` `withoutHidden`, the same rule
  as the gear, the graph and the world file), and a vocabulary only their links name goes with them. An import is laid over the same rows and the
  rows left out are given back (`withHidden`), so a file read back is still no change.
- **Each domain keeps its taxonomy (owner, 2026-12-28: "Each domain should keep that taxonomy. Towns. fairs. garages. etc.").** The platform's own
  rows are the Town's taxonomy, so a world of type Town declares every one of them in its OWL, the kinds it switched off among them (Bremen's
  `isGrandparentOf` and `isAncestorOf`, and so `isParentOf rdfs:subPropertyOf isAncestorOf`); only a world of another type leaves out what it does not
  hold of them (`world-kinds.mjs` `hiddenFromOwl`). The gear, the graph and the world file still leave out what a Town does not hold. The Corner
  Kitchen, the Fair and the Valley Line are still typed Town, so their files declare the Town's taxonomy until their domains move to namespaces of their
  own. From 846f8fa to this date a Town's file left its switched-off kinds out. The build's
  `ontology/` file and `docs/ns/towns/towns.ttl` are still the export of the whole rulebook, every term of the type, so `.../ns/towns#isAncestorOf`
  still answers. The other types' pages (`tools/publish-namespace.py`) are drawn from the rows the world holds, the Turtle and the `index.html` both.
- Tests: `testing/app/owl.test.mjs`, "a Pizza world's file declares only what the world holds", and its first test (Bremen declares grandparent and ancestor).
- The world's tables are still written from every row (`app/lib/tables.mjs`; the tables engine computes from them), so the OWL they state is laid
  over every row (`owl.take(..., { everyRow: true })`). Laid over the world's rows alone, as the change above first did, the tables' definitions of
  the Town's classes named classes and properties the base did not have, and the Corner Kitchen's workbook sent out and straight back was refused
  on `BigSchool`, `BigSchoolStudent` and `Juggles` (`testing/tables/workbook-instants.test.mjs`).

## Closures and class expressions in the file, and classes HermiT says nothing can be (2026-12-25)

- **A closure is written with the definitions and left out with them.** The file an ontologist opens (the download, the
  OWL stop, `ontology/`) types each closed individual `p only {the values it states}` and declares the individuals
  distinct. Since 2026-12-28 the file HermiT reads (`switched`) has them too, with the axioms of the rules that are on
  (`owl_reasoner.py` `_hermit_file`; `notes/the-validator.md`, "Defined classes and closures"): until then it had neither,
  and HermiT could vouch for no defined class. Read back (`from_owl`), a file's closures are the
  closures (`Things.ClosedProperties`); a file with none says nothing about them; a typing of that shape whose list is
  not the values the file states is refused by name. `UnionOf`, `AllValuesFrom` and an open world's `NotIn` come back as
  the row they were.
- **HermiT's answer names the classes that can have no member** (`owl_reasoner.reason`, `unsatisfiable`). ROBOT stops at
  such a class and writes no answer, so until this date a world with one was reported as "HermiT did not reason over the
  file". Now the classes are kept as HermiT's finding and the individuals are asked about a second time with each such
  class's own axioms left out (what it is a kind of, what it is defined as, what it is disjoint with). This file and
  `effortless-rulebooks` `orchestration/owl_reasoner.py` are the same file.

## Each form out to a file format and back: Excel and LinkML (2026-12-06)

`FORMS` in `app/routes/formats.mjs` is the one description of each form a catalog tool is handed (the ontology form, the
concept form, the town's model): `rulebook(engine)` is its live rows as a rulebook, `take(...)` loads a rulebook a
tool wrote back, the form's own way, as unsaved changes. Every format's routes are made from it in one loop. Until
this date the Excel export and import were written out three times, once per form.

- **Excel**: `rulebook-to-xlsx` and `xlsx-to-rulebook`. **LinkML**: `rulebook-to-linkml` (the form as a LinkML
  schema and its rows as LinkML data, two downloads of one job: `?file=schema|data`) and `linkml-to-rulebook`
  (handed LinkML data and the live rulebook: the data is the whole data, laid in place of the rows). The mapping is
  the catalog tool's (Versioned-Stable-SSoTme-Tools, `tools/effortless/rulebook-to-linkml`, held there to LinkML's
  own validator): never read or write LinkML in the app.
- **A new format is two tools named in that loop**, with its words in `PageTexts` (`linkml-*`; the model's own two
  are `imported-linkml` and `import-stale-linkml` in the town's `PageTexts`) and a `RulebookTools` row for each
  form. Never add a format's routes to one form by hand.
- **A formula is carried, never translated**: LinkML has no lookup across classes and no aggregation, so each
  derived field is an attribute with `erb:formula` and `erb:fieldType`. Do not ask the tool for `equals_expression`:
  a formula translated in part would be a fourth engine that nothing grades.
- `linkml/` (and `town-model/linkml/`) is the build step `rulebooktolinkml`: the schema alone
  (`-p data=none`), a build output.
- `node --test testing/app/linkml.test.mjs` holds the three forms and the header's controls.

## This rulebook is also the definition of the ontology form

`orchestration/ontology_form.py` (the tools `oss-rulebook-to-ontology-rulebook` and `oss-ontology-rulebook-to-rulebook`)
reads the model tables here (`Graphs`, `Rules`, `FiringKinds`, `Things`, `Portraits`, `PortraitAliases`, `Properties`,
`PropertyAxioms`, `Statements`, `Firings`, `DisjointChecks`) as the shape any rulebook is written into. After changing
any of their fields, run `python3 ../../scripts/tests/test_ontology_form.py` from here. `Vocabularies` and `VocabularyLinks` are
not concepts: the mapping keeps them as the base has them, less the links of a thing or property that is gone.

## The concept form is a view of the same rows, never a second store

`/concepts.html` shows the live rows as their concept rulebook (a table of individuals, a
table per class, a table or a column per property, `ERBTables` and `ERBFields`) and edits
them there. See "Two forms of one rulebook" in the README.

- **The mapping is the platform's.** `orchestration/ontology_form.py` decides what a
  concept table is, makes a class's and a property's table (`edit_concepts`), and turns a
  concept rulebook back into ontology rows (`inject` over a base). `app/lib/concepts.mjs`
  hands it the live rows and loads the answer; `app/public/concepts.js` sends the mapping's
  own edits (`{ op: 'addClass' | 'addProperty' | 'addColumn' | 'retarget' | 'patch' | ... }`).
  Never decide in the app what a table is, and never shape a concept table there.
- **Nothing is computed for it.** The mapping needs which facts are in effect and the next
  numbers a new fact takes. `concepts.mjs` reads `Statements.IsInEffect` and the `Graphs`
  next numbers from the request's engine and hands them over.
- **One store.** A concept edit ends in `ws.replaceAll` and `syncCandidates`, like an Excel
  import. Do not keep a concept document in the server between requests.
- **Vocabulary is tables and rows.** What structure cannot say goes in `ERBTables` and
  `ERBFields`; `__meta__` says only which form the document is in.
- **`ERBTables` and `ERBFields` are the platform's Schema module** (one row per table, one
  per field, the module's own columns first), with the ontology's attributes as further
  columns. Rows about other tables and fields are the mirror; the mapping reads only the rows
  of classes, properties and property columns.
- **The concept rulebook is also a file**, `concept-rulebook/effortless-open-worlds-concepts.json`:
  a build output (the `concept-rulebook` step runs `scripts/extract-concept-rulebook.py`): the
  concept form of version 1, which Make v1 also writes (Save never does). An editor's Save of it
  that the app takes in is the next version, in the database; `conceptFileVersion` in `app/core/state.mjs`
  is the version the file is the form of. Never edit it by hand as if it were the hub: an edit there counts only
  when the app takes the file in (by itself after its rulebook editor's Save, see Rules; or
  `POST /api/concepts/load-file`). A test fails when the
  committed file no longer matches the hub; run the step again.
- **Its rulebook editor** is a second container on ports 43621 (API), 43622 (UI), 43623
  (Postgres), generated into `concept-rulebook/` like the first one in `effortless-rulebook/`.
  The concept form's link starts it (`./start.sh --concept-editor` by hand).
- **Both forms have the same tools, each made from its own rulebook.** A `RulebookTools` row
  says which form it is about (`Form`: `ontology` or `concept`); `GET /api/tools?form=` gives
  one form's list and `toolList` (in `admin-shared.js`) draws it in the header's More menu. The
  concept rulebook's documentation and explainer are build steps on the concept file
  (`conceptrulebooktorulespeak`, `conceptrulebooktoexplainerdag`, `conceptexplainertypescript`,
  after `concept-rulebook`), served under `/concept-rulebook/`. A tool added for one form is
  added for the other: a test fails when the two lists differ by name, or when a listed link
  does not answer.
- Its wording is `concepts-*` in `PageTexts`. `node --test testing/app/concepts.test.mjs`
  covers it on each engine, through Excel and through the file;
  `python3 ../../scripts/tests/test_ontology_form.py` covers the mapping.
