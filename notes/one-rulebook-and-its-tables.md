# One stored rulebook; the world as tables is written by the platform

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## One stored rulebook; the town as tables is written by the platform (2026-12-18)

Owner, 2026-12-17: "The idea that rules are tracked twice is the opposite of what we are going for"; the mapping between
the forms is to be platform tooling, for any rulebook, with "NO CHEATING"; and of the town as tables: generate real
formulas. `TOWNS-PLAN.md` ("One stored rulebook; the town as tables is generated") says what is done and what is next.

- **What is saved is ONE rulebook's rows**: `effortless-rulebook/effortless-rulebook.json`, the ontology form. A version,
  its hash, Undo, a town file laid over the build: all of them are its stored rows. A rule is a row of it (an axiom, a
  rule's switch, a property's place in the ontology, a class definition). Every other form is computed from those rows.
- **`town-tables/` is a build output, never edited**: the step `towntables` runs the catalog's `rulebook-to-ontology`
  with `-p direction=to-rulebook -p reasoning=true -p self_links=false -p property_switches=true` on the stored
  rulebook and writes `town-tables/effortless-rulebook.rulebook.json`: `Individuals`, a table for each property, and
  the formulas that conclude what the axioms state (`reasoning.py` of the tool; its runtime is in `app/platform/`).
  Every fact of a property is one row of the property's own table with one field that says it holds; the transitive
  rule is the rulebook's `closure` field (no rounds, any depth); the one row of `Reasoning` has a switch for each rule
  and each property and the totals, set from the stored rulebook's `Rules.IsEnabled` and `Properties.IsOutOfOntology`.
  `town-tables/` is laid out like any project the engines run: `effortless-typescript/` (with its compiled `dist/`),
  `postgres-bootstrap/`, `effortless-owl/`, and `workbook/`, the same formulas as a workbook.
- **`ERBFactSources` and `ERBCheckSources` are the contract** (tables of the generated rulebook): which table and
  field hold each kind of fact, which field says it was stated or is a conclusion, where each contradiction is
  reported. Whatever reads the generated tables reads those rows and names no table. It is what the hand-written
  model's `FactPatterns` said by hand.
- **A defined class is a row of `ClassDefinitions`** (a table of the stored rulebook since this date): Big school,
  At a big school, Empty building. The columns are OWL's (`IntersectionOf`, `OnProperty`, `OnInverse`, `HasValue`,
  `SomeValuesFrom`, `MinCount`, `OnClass`) and two that OWL cannot say: `MinCountFrom` names the setting that holds the
  number (`Graphs.BigSchoolMinSize`: the tables get a setting of the same name, so the slider changes a row and no
  formula), and `MaxCount` with `IsClosedWorld` counts over the facts in hand (nobody attends; of a value property, how many of its
  values are said: the Fair's No start time). Since 2026-12-20 a row
  may also compare two values across its link (`CompareValue`, `CompareOp` `<` `<=` `>` `>=`, `CompareToValue`: the
  Fair's Too short to ride is `isRiding` with `heightCm` `<` `minHeight`); a blank on either end never makes a member, and
  OWL cannot say it, so it is never written as OWL and a file read back keeps the row (`reasoning.py` `comparable`).
  A new defined class is a row there, never a formula typed anywhere.
- **Union, "only" with a closure, and an open world's "not" (2026-12-25; the class expressions the OWL Pizza tutorial teaches).**
  Three more things a `ClassDefinitions` row says, each OWL's own, written as OWL and held to HermiT
  (`testing/tables/class-expressions.test.mjs` on `testing/fixtures/pizza-lesson.world.json`; `rulebook-to-ontology`
  `tests/test_class_expressions.py`; the tool from v2026.12.25.1737):
  - `UnionOf`: a member is of at least one of the classes.
  - `AllValuesFrom` with `OnProperty`: every link of the property is to a member of the class. **Decided: in an open world
    this is concluded of an individual only where a closure is stated.** A closure is a statement about one individual
    and one kind of link, "the links stated are all it has": `Things.ClosedProperties` (a list of property ids on the
    individual's row), a world file's `"closed": [[individual, property]]`, one change of the world
    (`{ op: 'close', subject, property, on }`). The tables hold it as a stored yes/no field of `Individuals`
    (`<Property>IsClosed`), so closing a pizza changes a row and no formula. It is the STATED links that are all there are:
    a link of the kind that a rule concludes and nobody stated is a contradiction (`ERBCheckSources` kind `closure`). That
    reading was chosen over "the links that hold are all there are" because it is what the OWL says: the individual typed
    `hasTopping only {the values stated}`, a file written from the stored rows alone, about which HermiT concludes the same.
    A column on `Things` was chosen over a table of closures and over a fact of a made-up property: one row to patch, and it
    goes with the individual when it leaves.
  - `NotIn` **without** `IsClosedWorld` is OWL's complement. **Decided: it concludes only what is proven**, which is what
    HermiT concludes. The tables write `NotIs<Class>` on `Individuals`: of a class disjoint with it or with a class it is a
    kind of; or, the class being defined, its definition fails for certain (not of a class of its intersection, of none of
    its union, a link to something proven not of the class "only" names, or, for "some", the property closed and every link
    to something proven not of the class). A count, a value, a comparison and a closed-world definition prove nothing. A
    `NotIn` of a class nothing could ever prove that of is refused in words. With `IsClosedWorld`, `NotIn` is what it was.
  - What the tables say of a class beyond its members is their `ERBClassChecks` rows: `proven-not` (the field above) and
    `unsatisfiable` (a class that is a kind of two disjoint classes, or defined as both: a field of the one Reasoning row,
    counted in `CountOfUnsatisfiableClasses`; the world stays consistent, as HermiT says). `GET /api/world` gives them as
    `provenNot` and `unsatisfiable`, and the closures stated as `closed`.
  - A class has one `SubClassOf`, so "a kind of two classes" is a definition's `IntersectionOf` (the tutorial's cheesey
    vegetable topping). A restriction inside a restriction is two rows (a spicy pizza has some topping that is a spicy
    topping; a spicy topping has the spiciness Hot): nothing new was needed, and the test holds it.
- **The tables are a form of the running app too** (`FORMS.tables` in `app/routes/formats.mjs`, `app/lib/tables.mjs`): written
  from the live rows by the platform on request (the same call as the build step; `GET /api/tables/rulebook.json`),
  kept nowhere. Excel and LinkML go out and come back for it through the same loop as the other three forms (the jobs
  `tables-export`, `tables-import`, `tables-linkml-export`, `tables-linkml-import`). The way back is the platform's
  twice over: the tables are written as the ontology they state and laid over the live rows the way an OWL file is
  (`owl.take`), and what their one `Reasoning` row says (a rule's switch, a property's place in the ontology, a
  setting) is read by the tool's `reasoning.py said` and set on `Rules`, `Properties` and the one `Graphs` row
  (`saidByTables`). **The Excel stop is this form's since 2026-12-18** (`Stops` row `excel`, `Form` `tables`): its
  workbook is the generated one. The form has no rulebook editor of its own yet, so the header draws no editor link
  for it. `node --test testing/tables/tables-form.test.mjs` holds it: the workbook unedited comes back as no change,
  one cell edited as that one change, and a rule, a property and a setting changed in the tables' one row are the
  stored rulebook's afterwards.
- **The tables are computed in the running app by every engine of the platform** (`app/lib/tables-engine.mjs`): they
  are a rulebook, so they are run as the stored rulebook is, by `lib/engines.mjs` over a folder of what the catalog
  generates from them (TypeScript, the Postgres views, the OWL and SHACL rules). While the tables' fields are the
  build's the folder is `town-tables/`; a kind of fact somebody adds is a new table, so any other set of fields gets
  `.run/tables-engine/<a name for what the fields say>/`, shared by every app started from this project, where each
  engine's part is made by the catalog the first time that engine is asked (it needs the `effortless` command and
  the network) and moved into place whole. Postgres holds them in a schema of the app's own database, `town_tables`,
  loaded by the tables' generated reset script for the fields in use (the schema's comment says which); the app makes
  it, no build step does. The
  engine is the request's (`X-ERB-Backend`), as for the stored rulebook. `GET /api/tables/facts`, `/rows` and `/view`
  answer from it; `POST /api/tables/conformance` compares the engines cell for cell by the harness's own rule.
  `node --test testing/tables/tables-engines.test.mjs` holds the three engines to each other after every kind of
  change; `testing/tables/tables-engine.test.mjs` holds the tables to the stored rulebook's own engine.
- **The tables on Postgres are a schema of the app's own database, never a database of their own** (2026-12-18).
  Until this date the app made a database beside its own (`<the app's database>_tables`, copied from a template per set
  of fields). A published stage's role has its one database on a shared server and may make no other: asked for the
  tables there, Postgres answered the bare `permission denied to create database`. Now `database()` in
  `app/lib/tables-engine.mjs` makes the schema `town_tables` in the app's database and runs the tables' reset script
  with that schema the only one a statement finds (`options=-c search_path=town_tables` on the address; the generated
  SQL names no schema). It looks at the schema every time Postgres is asked: a build's database step makes the app's
  database again under a running app, and the schema with it. The Postgres engine (`lib/engines.mjs`) asks about
  `current_schema()`, never `public`. Where the app may not even make a schema, Postgres says so in words and names
  TypeScript and the rules; no engine is ever used in another's place. The reset script and the catalog still need
  `psql` and, for fields the build did not write, the `effortless` command: on a real stage that is not yet seen.
  `node --test testing/tables/tables-need-a-database.test.mjs` (a role that may not create a database).
- **Two things the three engines taught the tool, both fixed in `rulebook-to-ontology` (v2026.12.18.1236)**: the
  tables' `ERBTables` was keyed by `TableName`, so Postgres made up a key nothing could fill when rows were laid in
  (it is keyed by `ERBTableId` now, as every table it writes is keyed by an `...Id`); and "this value column says
  something" was `{{X}} <> ""`, which the OWL rules read as nothing said for a yes/no value (`is juggler: true`), so
  the rules counted one stated fact fewer than Postgres and TypeScript and would have missed a class concluded from
  it. A yes/no value is tested as `CONCAT({{X}}, "") <> ""`. Never test a boolean field's blank any other way in a
  formula that has to agree on all three: `{{X}} = TRUE()` or `= FALSE()` reads a blank as FALSE everywhere.
- **The generated reset script loads the database its ENVIRONMENT names before the one it is handed**
  (`DATABASE_URL="${DATABASE_URL:-$1}"`). The app's environment names the app's own database, so a script run from
  the app is given its target both ways (`database` in `tables-engine.mjs`): handed only the argument, it loaded the
  tables' SQL into the app's own database.
- **The Postgres stop is the town's tables** (`app/public/v2/stop-tables.html`, `GET /api/tables/view`): one table at
  a time, every value computed by the engine picked in the header, the candidate rows nothing uses left out until
  asked for. A stored cell that says a fact (the contract's `StatedField`, or a column the Schema rows say is a
  property) is ticked or typed there, and a new row is two people picked for a link or a name for a newcomer; each
  is sent as the fact it is (`/api/town/edit`). The page names no table.
- **The stored rulebook is the town; the model's file is never laid over it** (2026-12-18). Until this date the app's
  first look laid `town-model/`'s rulebook file over the rows ("the town model is the whole truth"). That file is
  also where the model's rulebook editor saves a town in progress; on the owner's machine it no longer fitted the
  stored rulebook's properties, the laying was refused and tried again on EVERY request (a copy of all rows, a
  failure and two restores each time), and every row's version moved with every poll: every request was slow, a
  built-in town opened as the default one, and the street said "The town changed six times while its tables were
  being computed". `testing/app/stored-rulebook-is-the-town.test.mjs`. A look at how things stand must never move
  `ws.version`: anything that asks about "the rows as they are" depends on it.
- **The rulebook file is hashed only when it was written again** (`hashOnDisk` in `lib/hub.mjs`: by what the file
  system says of the file). Every look asked several times whether the 5 MB file had been saved from outside, each
  a read and a SHA-256; three frames of one stop page polling queued the server's one thread to over a second a poll.
  `testing/app/poll-reads-file-once.test.mjs`.
- **A page that shows the town asks `GET /api/town`, and changes it with `POST /api/town/edit`** (`townNow` in
  `app/core/state.mjs`). The answer is what holds in the town's tables, read through their own contract by the server
  (`facts` in `app/lib/tables-engine.mjs`: `links`, `isA`, `values`, each with whether it was stated or concluded and
  by which kinds of rule, `checks`, `totals`), beside what is stored and is no conclusion: who is in town with their
  picture, the one world row, the classes, properties, rules and defined classes there are, the pages' catalogs and
  words. A page asks by property and by class and names no table. A change is said as what it is, `{ op: 'state' |
  'unstate', subject, property, object | value }`, `{ op: 'rule' | 'property', ..., on }`, `{ op: 'set', values }`,
  `{ op: 'join', label, portrait }`, `{ op: 'class', label, subClassOf }`, `{ op: 'leave', id }`: each is the stored rulebook's own operation (the ones her
  Add fact form and rule switches use), all of a request in one write. What a page may `set` on the world row is
  what rows name: a street feature's switch, a defined class's switch and the setting it reads, and the `__meta__`
  list `street-settings`.
- **What somebody is, is a class, and a class is a row anybody can add** (2026-12-19; owner: "let's make the 'isA' connected to a general
  purpose, extendable class model"). Asked to say "Mr. Carter is a Mechanic", the conversation stated `isA` with a name that was no class: a
  stray individual named Mechanic was made, the fact named it as a class, and the town's tables could not be written any more ("names a class
  that is not a class"), so no page had a town to show. Now `stateFact` (`app/lib/explainer.mjs`), which every way of stating a fact ends
  in, refuses a fact whose subject is no individual, whose object under the `type` property is no class, or whose object under a link is no
  individual, in words, and the write is undone. A class is added with `explainer.classNamed` (`{ op: 'class', label, subClassOf }` of
  `/api/town/edit`; the conversation's `add_class`, with `kind_of`): a `Things` row of `Kind` `class`, `IsCarried` true, exactly the row a
  town file's class is laid as, so it goes out in the town's file again, is a chip on every card, a node on the graph, a class in the OWL and a
  field of the tables, and the Subclass rule reads its `SubClassOf` on every engine. What the street does with whoever is one is the next rule but one (a Person, a School, a Building, or unknown). A name typed for the object of "is a" is a class there is
  (by name or id, whatever the case), never a newcomer. `node --test testing/app/discuss.test.mjs` and `testing/tables/tables-engines.test.mjs`
  (the three engines on a town with a class added) hold it.
- **A world includes classes as it includes kinds of fact** (owner, 2026-12-20, approving the class switch: a world that is no school has
  no School and no Student). `Things.IsOutOfOntology` on a class row switches it out, as `Properties.IsOutOfOntology` does a kind of fact:
  nobody is one, stated or concluded, nothing follows from being one (a class it is a kind of, a definition that reads it), and the facts
  that say somebody is one are kept. The tables carry it as `Reasoning.<Class>ClassIsIn` (rulebook-to-ontology `reasoning.py` `gated`;
  `said` gives it back, `saidByTables` sets the row), the OWL HermiT is asked about leaves the class out (`without_properties_out`), a
  town file says `"uses": { "<Class>": false }` (a class is in unless it says false; `townfile.mjs`), `layTownInto` keeps the WORLD'S
  switch on the platform's own class rows (a town saved before it has every class in), `/api/town` says `classes[].in`, a page's pick is
  `type:<ThingId>` (TownTools: a kind of fact that is on needs the classes of its domain and range, so ticking one brings them in and
  they are held while it is on), the op is `{ op: 'uses', class, on }` (`property` for a kind of fact), the conversation's tool `include`.
  Saying somebody IS one brings the class in (`explainer.stateFact`), and so does adding a class that is a kind of one (`classNamed`).
  The stored rulebook's own engine does not read it (`Statements.IsInEffect` reads only the property's switch): what a page shows is the
  tables'. The built-in worlds that are no school say `School` and `Student` false (and `Person`, `Building` where nothing is one).
  `node --test testing/app/world-includes-classes.test.mjs`.
- **The world row's id is `world`** (2026-12-21; it was `town`, and the town's tables already said `world`): `Graphs.GraphId` and the `Graph`
  of every Statements, DisjointChecks and Scenarios row. A version saved before keeps `town` when it is opened alone; rows put together from
  two versions (a mix, a house dropped on another, facts pulled from a version) name the world of the rows they are laid into (`oneWorld` in
  `laytown.mjs`, called by `layTownInto` and `layRows`). `node --test testing/app/one-world.test.mjs`.
- **The street draws a Person, a School and a Building, each only once the town concludes it; everything else is unknown** (owner,
  2026-12-19: "we should be able to make the person, school, building the main things that the UI can handle. If it is not any of those
  things - then it's unknown - but as soon as one of those things can be concluded, then it should show that thing in a house, or as a
  school or building"; asked whether somebody with a spouse and nothing that concludes Person is in a house: "Unknown until concluded").
  `Building` is a class of the platform (`Things`), `School` is a kind of it (`SubClassOf`), and Empty building is defined over Building
  (`ClassDefinitions`: "Buildings are what are empty. And schools are buildings"; its pick needs the Subclass rule, a `PickLinks` row).
  The street reads `isA` from `/api/town` and guesses nothing: `School` is a school, `Building` that is no School a building beside the
  schools (named for its narrower class: Library), `Person` or `Student` somebody in a house, and anything else waits in the list of
  unknowns, whatever is said of it. So a class says what it is a kind of: a town file's class has `subClassOf` (Teacher: Person;
  Bandstand: Building), and a class anybody adds is a kind of the class `__meta__` `new-class-kind-of` names (Person: "If the isA thing
  is not a building, then it is a person") unless it is said to be a kind of Building. The Subclass rule concludes the rest, on every
  engine. Never make the street decide what a thing of an unfamiliar class is, and never draw as a person somebody nothing concludes is one.
- **The platform's own classes are the build's, in every town** (2026-12-19; `layTownInto` in `app/lib/laytown.mjs`): a town laid over
  the build (a house opened, a copy handed its town, the tests' fixture) gets this build's rows of `Things` for the classes no town
  brought (`Kind` class, `IsCarried` not true), whatever its own rows say of them and whether or not it has them, as a town file does.
  A town saved before the platform had Building is laid with it, and with School as a kind of it.
- **Whoever is a parent or a spouse is a Person** (owner, 2026-12-19, of a town whose parents and spouses waited in the list of unknowns: "Parent of
  should be a subclass of person", "same for spouse of"). `Properties.DomainClass` of `isParentOf` and `isSpouseOf` is `Person`, so the Domain and range
  rule concludes it (a child link stated from the child's end gets there through the Inverse rule first), and by the tables' rows both links now need
  Domain and range, as a sibling link does. A parent's child is a Person too (`RangeClass` of `isParentOf`, owner 2026-12-19: Tiny Town's grandchild, only ever a child, stayed unknown and her parent had a house with nobody in it). Nothing is said of the one married to beyond the symmetric mirror.
  **A town's own row wins where it says something, and the build's fills where it says nothing**: `layTownInto` lays this build's `DomainClass` and
  `RangeClass` on a kind of fact of the platform's own whose row in the town names no class, so a town saved before a domain was given is laid with it
  (as a town file is). The price: a town that TOOK a platform property's domain away gets it back when the house is opened again.
  `node --test testing/app/parents-and-spouses-are-people.test.mjs`.
- **The street is the first page on it** (`app/public/v2/street/`, served at `/v2/street/`; it was a page of the
  hand-written model's folder until this date). `plan.js` asks which links hold and who is of which class; it may name
  a property or a class (it is a page made for this town), never a table.
- **A town is built on the street without leaving it** (owner, 2026-12-18, on a recording of ASCII Town: "a settings
  and a plus button here where we can fully do everything we want to with the town right from here ... maybe three
  pop-ups: one for what is stated, one for what is inferred and one for what is defined"). `app/public/v2/town-tools.js`
  (`TownTools`) reads what the town offers to change it with from `/api/town` and says each change as an op of
  `/api/town/edit`: who could join (`waiting`, `joinOp`, `leaveOps`), the three lists (`facts`: stated, follows,
  defined; they add up to the town's own counts), the picks with what each needs (`picks`, `pickOps`: a property's id,
  `rule:<RuleId>`, `class:<ClassDefinitionId>`, as `PickLinks` names them; what a kind of fact needs is read from a
  rule's `AxiomColumn` and `IsRequired` and the tables' Schema rows) and the links a reader may state (`linkable`).
  It draws nothing. The street draws them: `#street-join` (the plus), the picks inside the gear's box under the
  street's features (`.ss-picks`; they are no `section`, which the features are), `#town-facts` beside the town's name
  with `#facts-pop`, and `#link-menu` when one person is dropped on another (`personAt`, on the street or in the list
  of unknowns). Every word of them is a `TownTexts` row that was there already (`join-*`, `leave-all-*`,
  `stated-title`, `inferences-title`, `defined-title`, `pick-*`, `link-menu-title`). The graph, the panel and the
  cards use `TownTools` too since they ask `/api/town` (`v2/graph.js`: `joinable`, `needsOf`, `requiredOf`, `heldBy`,
  `pickEdits` are calls of it; a link is the pick `rel:<id>` on that page and the bare id in the tools): never a
  third reading. By the tables' rows a property whose domain is a class (has favorite color: Person) needs Domain
  and range, on every page. `node --test testing/app/street-builds-a-town.test.mjs`.
- **What the pages are shown with is rows of the stored rulebook**, moved out of the hand-written model on this
  date: the street's catalog (`StreetFeatures`, `StreetFeatureGroups`), the panel's groups and connections
  (`PickGroups`, `PickLinks`: a pick is `rule:<RuleId>`, `class:<ClassDefinitionId>`, a property's id or
  `setting:<field>`), the words of the pages that show the town (`TownTexts`), and the columns `Rules.Glyph`,
  `PickGroup`, `AxiomColumn`, `IsRequired`; `ClassDefinitions.SwitchField`, `Badge`, `PickGroup`; `Things.Badge`;
  `Properties.InverseWording`, `Lineage`.
- **The build no longer writes the town model's file into the stored rulebook** (the step `townfacts` is gone): the
  stored rulebook is where a town's facts are, and the model's file, which the owner's editor saves his town in
  progress into, is never laid over it by a build.
- **The graph beside a stop, the Town panel and a card are the page `/v2/graph.html`** (`v2/graph.js`; 2026-12-18:
  they were modes of the fourth tab's page, `sdlaf.html` and `sdlaf.js`, which read the hand-written model and are
  deleted; an address of before, `sdlaf.html?frame=graph|town|card`, goes to the page). It asks `GET /api/town` and
  writes `POST /api/town/edit`, and names no table: where a fact is held comes with the fact (`at`: the table, the
  row's key and the fields that say it holds or is concluded, from the tables' contract), so a mark of the explainer
  is `dag(at, field)`. What it shows that the old page could not: the conclusions are the tables' (21 on the tests'
  town where the hand-written model said 15: it never read the domain of has address or has favorite color, nor the
  mirror of a sibling link), and a kind of link somebody adds is drawn, offered and concluded like any other. What
  it does not show: how many conclusions each rule drew (the tables count conclusions by table, never by rule).
  In the page a rule's switch is `input[data-rule="<RuleId>"]`, a class's is `input[data-world="<its SwitchField>"]`,
  a pick is `rel:<PropertyId>`, `rule:<RuleId>` or `class:<ClassDefinitionId>`, a class chip is `data-class` (stated
  or concluded) or `data-defined`, a value box `data-value`, the name `data-name`.
- **The graph lays out any kind of world** (2026-12-19; owner: "make it generic ... I want to be able to tackle lots of different domains"; `layout`
  in `v2/graph.js`): a stated link points down the picture (its subject a row above its object; `Properties.Lineage` 'below' turns it round, a
  symmetric property puts both ends on one row), things of one type (the narrowest class each is of) share a row where no link runs between them
  and stand together in it, the classes stand under everybody (a broader class under its kinds), each row is ordered to cross the fewest lines, and
  the picture's viewBox holds every line and label drawn (a line between two of the top row bows above it). Until then only Lineage placed anybody
  and any other world stood in a grid. `node --test testing/app/graph-any-world.test.mjs` (Rosa's Garage), `graph-layout.test.mjs` (a family).
- **The explainer of the town's tables** is `town-tables/explainer/` (the steps `towntablesexplainerdag` and
  `towntablesexplainertypescript`, served at `/town-tables/explainer/`): what the page's marks open, with the witness
  computed from the tables' rows as they are (`GET /api/tables/rows`). **It is the explainer of the fields the town has
  now** (2026-12-19): `town-tables/explainer/` while they are the build's; for any other set of fields (a kind of fact
  or a class somebody added), `tablesEngine.explainer` has the catalog write one into `.run/tables-engine/<fields>/explainer/`
  the first time it is asked for (`rulebook-to-explainer-dag`, and `rulebook-to-typescript` for its witness: the layout
  of the two build steps), and the route `/town-tables/explainer` serves that one. A page's files are never held up by
  the making (until it is made they are the build's); `stamp.json` waits for it and names it, the explainer takes the
  newer one in place (its own way of following a build), and `explain()` in `graph.js` lets no mark open, and hands over
  no rows, before the stamp the page holds is the one served. Until this date every town was explained by the build's
  formulas over its own rows: behind "Person, concluded" of a newcomer who was one by the domain of a property the
  conversation had just added, the card said "is person concluded = blank, is person = blank" (owner: "This feels
  pretty big bug, no?"). `node --test testing/app/explainer-follows-the-town.test.mjs`.
- **The small i after a fact IS the explainer's mark** (`whyIcon` in `graph.js`, `.why-icon` in `style.css`): the
  explainer puts its own mark inside the icon and the stylesheet lays it, unseen, over the whole icon, so the icon is
  what is pointed at. Until 2026-12-18 the icon only sat beside a much smaller mark, and on camera it took the owner
  four tries to open the card; a card in the street's frame opened nothing, because that frame hid everything of the
  body but the card (`framed.css`: the explainer's own layers are let through), and a card opened between two looks
  at the town had no marks until the next look (`fillPop`). A class that is stated says why too. The explainer
  itself placed a tall card over a cell by a guess of its height, off the bottom of the window: fixed in
  `rulebook-to-explainer-dag` v2026.12.18.1726. `node --test testing/app/concluded-icons.test.mjs`.
- **A test asks the town with `testing/app/town.mjs`** (`townOf`, `change`, `ruleIsOn`, `isIn`, `holds`, `linksOf`,
  `are`, `valueOf`, `townSays`, `showCard`): `GET /api/town` and `POST /api/town/edit`, the pages' own two calls.
  A new test never asks `/api/sdlaf`. `openPage(...).errors()` (`browser.mjs`) is what a page threw.
- **A name typed where an individual is wanted** (`objectNamed` on a `state`, a `join`) is somebody in town by that
  name; else, whatever its case, the portrait nobody wears that answers to it, as that individual wearing it (owner,
  2026-12-13); else a newcomer by that name. The server decides it (`unwornPortrait` in `app/routes/world.mjs`), never a page.
- **The Rulebook stop is the generated editor on the town's tables** (2026-12-18; `Stops` row `rulebook`, `Form`
  `tables`; it was the hand-written model's editor). The tables are written from the stored rulebook, so their editor
  runs on a COPY of them in a folder of the running app's own (`TABLES_EDITOR_DIR`, `.run/<port>/tables-editor`): the
  generated editor's files (`town-tables/docker`, `town-tables/edit-rulebook.sh`, the build step `towntableseditor`) and
  the tables as they were when it was last handed them. `./start.sh --tables-editor` starts it (the app does, when the
  stop or More opens it: `prepareTablesEditor` in `app/core/state.mjs`), on ports 43661 (API), 43662 (UI), 43663 (Postgres), 43664.
  - **Opened, it is handed the town as it is** (`followTablesEditor`; owner, 2026-12-10: only when somebody goes to
    it, never after every change). While the tables' fields are the ones it was built from (`.fields-handed` in its
    folder), its database gets the rows: the Postgres engine's own mirror (`tablesEngine.follower`), in a few
    milliseconds. When they are not (a kind of fact somebody added is a new table), the tables are written into its
    folder and it is asked to build again (`POST <its page>/__boot/rebuild`: about 25 s; Docker Desktop does not pass
    on that the file changed, so it is asked). The look every page makes (`keepEditorLevel`) puts the town back after
    the editor's own Rebuild. Never hand rows to an editor that was asked to build and has not yet (`building`).
  - **Its Save rewrites its file, and what that says is taken in** by `takeFiles`, the way a workbook of the tables is
    (`tables.take`, `saidByTables`): as the next version when nothing is unsaved here; joining the unsaved changes when
    the editor held those very rows (`editorLevelled.version === ws.version` and it has not built since); and not at
    all when the town changed here since it was handed it (the reader is told: `file-tables-*` in `PageTexts`). A fact
    is a row of its property's table (`IsStated`), so a new fact in the editor is a NEW ROW; a rule's switch, a
    property's place in the ontology and a setting are cells of the one `Reasoning` row.
  - A stand-in for the editor's rebuilt database must be loaded by the tables' generated reset script, never copied
    from a template database: the mirror knows a rebuilt table by its new id, and a copy keeps the old ids.
  - `node --test testing/app/editors.test.mjs` (a stand-in editor and database); the real editor was run end to end by
    hand on 2026-12-18 (handed the town, a cell and a new row changed in it, saved, taken in over an unsaved change).
- **The hand-written model is gone (2026-12-18)**: `town-model/`, `app/lib/sdlaf.mjs`, `app/lib/town-ontology.mjs`,
  `FactPatterns`, every `/api/sdlaf` route, the model's workspace, engines, file and database in `server.js`
  (`SDLAF_*`), the fifth tab's page (`owl.html`), the school office page, and the tests of the model itself
  (`two-rulebooks`, `office`, `town-ontology`, `rule-order`, `stored-rulebook-is-the-town`, the model form's LinkML,
  `testing/ontology/test_town_*.py`). There is ONE rulebook that is written by hand, the stored one; the town as tables
  is written from it by the platform. The sections further down that describe the model ("The town model is the whole
  truth", "Four tabs, four sides of one town, and the SDLAF model", and every mention of `FactPatterns`, `sdlaf.js`,
  `/api/sdlaf`, `Reasoning`/`Individuals` as the model's tables, `town.level()`) are history: they say how a thing
  came to be, never how it is. How it is: a page asks `GET /api/town` and writes `POST /api/town/edit`; a test uses
  `testing/app/town.mjs`; a town is laid over ONE file (`layTown({ hubPath, town })`); Save, Make v1 and a version
  concern the stored rulebook's rows alone (`unsavedTotal` is its changed rows); `tools/set-rounds.py` writes the
  stored rulebook's rounds only (the tables' transitive rule is a closure).
- **The copy's image carries the town's tables** (`town-copy/Dockerfile`, `Dockerfile.dockerignore`, `entrypoint.sh`):
  `town-tables/` is let in, its TypeScript is compiled while the image is built, ONE database is loaded (the app makes
  the tables' schema in it), and the TypeScript compiler stays in the image (`effortless-typescript/node_modules`),
  because a town handed to a copy may have kinds of fact the build's town has not: its tables then have other fields,
  and the app compiles the engine the catalog writes for them.
- **The classes the stored rulebook defines are in its OWL, and held to HermiT** (`ClassDefinitions` rows; the tool's
  `ontology_owl.to_owl`, `defined_by_rows`). Each is written as the `owl:equivalentClass` it is; the number a
  definition takes from a setting (`MinCountFrom`) is pinned at the setting's value; the individuals are declared
  `owl:AllDifferent`, because a least number counts them (without it HermiT finds no big school); a closed-world
  count (Empty building) is left out, since OWL cannot conclude absence.
  - **The file the OWL stop shows, the download, the build's `ontology/` file and the published namespace all say
    them** (since `rulebook-to-ontology` v2026.12.18.2217). The one file that does not is the one HermiT is asked to
    hold the RULES against (`switched`: Ask HermiT): a definition is no rule with a switch.
  - **Read back, the file is the same rows** (`from_owl`, `_definitions_of_the_file`, `_lay_definitions`). A number
    edited in the file is the town's SETTING changed (`Graphs.BigSchoolMinSize`): the row goes on taking its number
    from the setting. A definition taken out of the file is its row removed; one changed is its row changed; a
    closed-world row, which the file never held, stays; a file that names no definition says nothing about them.
  - `testing/tables/platform_calls.py defined` asks HermiT who is of each class, and `town-tables.test.mjs` holds the tables
    to that on the committed town at settings 1, 2, 3 and 5 and on every built-in town. `owl.test.mjs` holds the file
    and the way back in the running app.
  - **The tables hold the definitions as rows too, and written back as OWL they say them** (since
    `rulebook-to-ontology` v2026.12.18.2326): the generated tables have a `ClassDefinitions` table, the rows the
    stored rulebook has (a number from a setting is `Reasoning.<setting>` there), and `rulebook_to_ontology.forms` on
    the tables writes the same file as on the stored rulebook: the same ontology, triple for triple, definitions
    included (`town-tables.test.mjs`). The fields that compute a defined class are written from those rows when the
    tables are written; a definition edited in the tables (a workbook, the editor) comes back as the stored
    rulebook's row changed, and the tables are then written again. The way to the tables itself asks for the file
    without them (`forms(definitions=False)`): the definitions are handed over as rows, never as OWL to read again.
- **The file HermiT is asked about is the ontology for one state of the switches: the rules that are on, and the kinds of fact that are in**
  (2026-12-19; `to_owl(switched=True)`, `without_properties_out` in the tool, v2026.12.19.1302). A kind that is switched out of the ontology goes
  with its facts, every axiom that names it and its links. Until then its axioms were left in: with grandparent and ancestor off (how every
  built-in town starts since that day, with has role, favorite color and juggler; owner: "that is too many relationships by default") the page
  said HermiT disagreed on every ancestor and grandparent link. A competency question about a kind that is out is not asked, and says so
  (`ask` in `owl_reasoner.py`). The file an ontologist opens says neither switch, so `town-tables.test.mjs` holds a reasoner to the tables with
  every rule on and every kind of the platform's own in. `owl-reasoner.test.mjs` ("a kind of fact switched out of the ontology").
- **An axiom keeps what its row holds besides the five columns the mapping models** (2026-12-19; `inject` in the tool's `ontology_form.py`,
  v2026.12.19.1332): `PropertyAxioms.IsCarried` (whose axiom it is) was lost, and every axiom came back as changed, when the ontology went out
  as OWL and came back. `python3 ../../scripts/tests/test_ontology_owl.py` holds it.
- **`node --test testing/tables/town-tables.test.mjs`** holds it: `town-tables/` is what the platform writes from the
  committed rulebook; on the committed town, with the rules as stored, every rule on and each rule off, the tables'
  engine concludes what the stored rulebook's engine concludes and counts the same; owlrl concludes the same and the
  tables written back as OWL are the same ontology; the defined classes are what HermiT concludes from them at every
  setting; and the same on each built-in town, whose tables are written and compiled for it (that last test calls
  the catalog and takes a few minutes). The tool's own tests (`Versioned-Stable-SSoTme-Tools`,
  `rulebook-to-ontology/tests/test_reasoning.py`) hold the formulas to owlrl and HermiT on random ontologies.
- **A step's folder is never named after a conformance substrate** (`xlsx`, `owl`, `python`...): `owl.test.mjs` refuses
  it, because the harness would grade that substrate against this project. The tables' workbook is `workbook/`.
- **A carried kind of link gets its rules in the tables**: there every property is a table like any other, so a
  symmetric kind somebody brings is mirrored once it is switched into the ontology. The stored rulebook's own engine
  still concludes nothing for a carried kind (it has no candidate rows); where the two differ, the tables are right.

## Changes that say what a kind of fact, an axiom or a class is (2027-01-01)

The server half of [the graph as a world builder](the-graph-as-a-world-builder.md). Until this date a page made a kind of fact
through the rails, naming the table `Properties` and its columns, and composed an axiom's id itself. Each of these is an op of
`POST /api/world/edit` (`changeWorld` in `app/routes/world.mjs`), and the kinds and axioms are made in one module, `app/lib/kinds.mjs`.

- **`{ op: 'kind', label, inverseLabel?, from?, to?, single?, symmetric?, transitive?, datatype? }`** makes a kind of fact. With `datatype`
  (`text`, `number`, `integer`, `yes/no`, `moment`) it is a value, one at a time unless `single: false`; without it, a link, many
  unless `single: true`. `from` and `to` are classes by name or id. A name the world has no class by is made one, as "is a" makes one.
- **`{ op: 'kind', property, ... }`** changes what is said of one and leaves the rest. `from`, `to` and `inverseLabel` are cleared
  with `null`. The id stays when the words change, so new words can give an id that is taken: the next one is used (`worksAt2`).
- **`{ op: 'axiom', kind, property, first, second?, on }`**, `kind` being `inverse`, `subproperty`, `chain` or `disjoint`. The id is
  `axiomId` in `worldfile.mjs`, the one a world file's axiom has. An inverse is said of both kinds (two rows), as OWL's is, and taken back of
  both. A kind of fact has one inverse and one chain: a second is refused by name, and `on: false` for the old one may go in the
  same change. `on: false` for an axiom nobody stated changes nothing.
- **A rule that is off is switched on** with the axiom it reads (`FiringKinds.Rule` says which), for `symmetric`, `transitive`, `from`,
  `to`, each kind of axiom and `disjointWith`. Taking the axiom back leaves the rule as it is.
- **`{ op: 'class', label | class, disjointWith }`** takes the whole list, by names or ids; `null` or `[]` clears it. In `GET /api/world` a class says
  `disjointWith` (its own list) and `disjointSaidBy` (the classes that list it), with its `portrait` and `image`.
- **`{ op: 'remove', table: 'Things', key }`** takes a class of the world's own away (`removeClass` in `explainer.mjs`; the rails refused it until this date), with what was said with it:
  who is stated to be one (they stay in the world), what it is never together with, and the class a kind of fact runs from or to. A class that was a kind of it is a kind of what it was a
  kind of. Its own definition goes too. One that another definition or a chain reads is refused, by the names of what reads it. `class-removed.test.mjs`.
- **`{ op: 'portrait' }` and `{ op: 'picture' }`** take a class of the world's own. Its picture is in the world's file (`classes[].portrait`).
- **`{ op: 'derive', property, formula?, label? }`** changes a worked-out value. Its class and datatype are changed with `op: 'kind'`.
- **A kind of fact is named by its id or its words** in `state`, `unstate`, `kind`, `axiom` and `derive`, so one change can make a kind and state a
  fact of it. The answer's `kinds` lists the ids that `kind` and `derive` made or changed.
- **The platform's own are refused in words**: the kinds of fact, axioms and classes of the world's type. A world file does not say
  them, so a change would be gone when the world goes out as a file or grows. The rails (`add`, `change`, `remove`) still let a
  page change a platform kind of fact, with that loss.
- **`GET /api/owl/ontology.ttl?of=<id>`** is what the whole file says of one thing, under the file's prefixes: `turtleOf` in `app/lib/owl.mjs` cuts
  it from the writer's text. An id the world does not have is a 404.

Two things were put right on the way. A Person somebody made in a world started from scratch no longer makes each later class a kind of Person
(`classNamed`: that default is for the platform's Person). And a world with a class and a spare portrait of one id (a class Library beside
the spare portrait Library) wrote a file that was refused when it came back: the spare portrait goes out under the next free id.

A chain that extends its own head by one link (`a` follows from `b` and then `a`) is computed by TypeScript and Postgres, and the OWL rules fail to
build for it: `rulebook-to-owl` stops with "closure ABSteps.ABStepsClosure: ABSteps.StepFrom is not a relationship". That is the hosted tool's to fix.

Tests: `kind-of-fact-op`, `axiom-op`, `class-says-more`, `derive-changed` and `turtle-of-one-thing`, in `testing/app/`.
