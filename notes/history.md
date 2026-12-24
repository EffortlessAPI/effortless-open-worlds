# History: what is gone

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## There is one app: the line of stops (2026-12-17)

Owner, 2026-12-17: "remove the legacy view - just show the new view ... we can remove that entire function - and just ALWAYS go to v2." The four
tabs (her page, the ontology form, the concept form, the town's page, OWL) are no longer an app: asked for on their own, at `/index.html`, `/admin.html`,
`/concepts.html`, `/sdlaf.html`, `/owl.html`, under `/v1/`, or at the bare address with a query, they redirect to the stop that shows the same thing (`LEGACY_STOP`
in `server.js`). The same files still answer INSIDE a stop (`?frame=` or `?embed=`), because the stops are built from them, and `versions.html`, `file.html` and
`editor.html` are not tabs (Save and More still go to them). The tests of the four-tab app (`explainer-page`, `admin-page`, `town-page`, `explainer-opens`, the
tab 4 card test) were deleted with it. Still to do, step 6 of `TOWNS-PLAN.md`: the framed pages move under `/v2/`, and her page, her script's comparison tests
(`testing/her-app/compare-*.mjs`) and the header's `#steps` tabs go. What follows describes the pages as they were built.

## The town model is the whole truth; her ontology is one projection of it (2026-12-02)

> **2026-12-18.** What follows describes the model that was written by hand. In the running app the direction was
> always the other way round: what is saved is the ontology-form rulebook, and this model's rows are re-made from it.
> The model is being replaced by tables the platform writes from the stored rulebook: see "One stored rulebook; the
> town as tables is written by the platform" above.

Owner, 2026-12-02: "the town model is the whole truth". Tab 4's town model (`town-model/`) says what
each of its tables and fields is in the ontology, in its own `ERBTables` and `ERBFields` rows (Parenthoods is the
property isParentOf with the inverse isChildOf, a subproperty of isAncestorOf and disjoint with isSpouseOf; Marriages
and Friendships are symmetric; Grandparenthoods is the chain; Ancestries is transitive; the grade and role records
state their rows switched on). Its build step `rulebooktoontology` runs the catalog tool `rulebook-to-ontology`,
which writes `town-model/ontology/` (OWL, SHACL, both forms, and the tool's runtime).
`testing/ontology/test_town_is_her_ontology.py` holds that the town's OWL contains every triple of her ontology's
(`ontology/effortless-rulebook.ttl`); what the town says beyond it is named in the test (today: `hasAge` is
functional, one cell). `testing/ontology/test_town_big_school_hermit.py` holds the big school's OWL definition to HermiT
(through the platform's `owl_reasoner.reason`): two distinct students are not a BigSchool, three are (each a BigSchoolStudent),
and three names not declared distinct are not, which is why the file declares the town's individuals `owl:AllDifferent`. `testing/ontology/test_big_school_follows_setting.py` holds that the three is the setting itself (`Reasoning.BigSchoolMinSize`, a school with at least that many students is big; `ERBFields` `MinCountFrom`), read each time the file is made: the build's own runtime, handed the town with the setting at 3, 5 and 1, writes 3, 5 and 1 (until 2026-12-10 it was "more than 3", four). A change to what the town says in the ontology is a row of ERBTables or ERBFields, never code.

Tab 4's "The town as an ontology" (`app/lib/town-ontology.mjs`, `/api/sdlaf/ontology*`) runs that runtime over the
LIVE rows: the properties with their axioms and where each came from, the open-world reading (OWL 2 RL, owlrl) and
the closed-world one (SHACL over the rows in hand, before and after the conclusions), and the `WorldCases` rows of
the town: each makes its `Edits` on a copy and asks both readings. Its words are the town's `PageTexts`.
`node --test testing/app/town-ontology.test.mjs` holds it.

**The town's file is where the facts come from.** The project's build starts with the step `townfacts`
(`town-model/tools/sdlaf-to-ontology.mjs`): her ontology rulebook's facts, cast and rule switches are
written from the town file before anything is built from it. The app's first look (`firstLook` in `app/core/state.mjs`) lays
the town file's facts over the rows before the first answer: when the two files are level nothing changes; when the
town says more, her ontology follows, as version 1. While the app runs, an edit on any tab is the same facts in both
(`town.edit` states the town's rows as her facts; an edit on tabs 1-3 is re-made into the town by `town.level()`),
and Make v1 writes both files. `testing/app/town-ontology.test.mjs` holds that a fact only the town file states is on
her page.

**Subclass (2026-12-02).** Her ontology's `Things.SubClassOf` names a class's broader class, and the Subclass rule
(our addition, off in her seed, `Rules.IsAddition`) concludes "x is a D" from "x is a C" when C is a kind of D
(`app/lib/candidates.mjs` writes its rule applications). Student is a kind of Person (`Things` Student, `SubClassOf`
Person); a class added on tabs 2-3 or in OWL (`rdfs:subClassOf` between two of the ontology's own classes, read by
`ontology_owl`) brings in more. The town mirrors the rule: `Reasoning.SubclassIsOn`, `Individuals.IsPersonBySubclass`,
FactPatterns `rule:subclass` and `concluded:isA:Person`; its `ERBFields` say `Individuals.IsAssertedStudent` is a type
field of the class Student, SubClassOf Person.

**Student, not Person, is what the Domain and range rule concludes (owner, 2026-12-04).** Her page's rule concludes
that whoever attends, or has a grade level or a role, is a Person; this rebuild's concludes Student ("on OUR end we
want to just BASICALLY search/replace person<->student - since that just tells the story better"), and Person is
only stated (or concluded from Student by the Subclass rule). `Properties.DomainClass` of attends, hasGradeLevel and
hasRole is Student; the Graph stop's footer says so (`PageTexts` footer-swap). Never put Person back as the domain. In the town,
the range check's SHACL shape targets the domain class, and nobody is stated a Student, so the case "A school nobody
said was a school" says Donny is one first.

**Drag and drop on tab 4's graph.** Drop one person on another and pick what links them (a link pattern of
`FactPatterns`); click a stated link to change it or take it away. Each is a `town.edit`, stated as her facts.
Its words are the town's `PageTexts` (`link-*`). `testing/app/town-ontology.test.mjs` drives it in headless Chrome.

## Four tabs, four sides of one town, and the SDLAF model: `town-model/` (2026-11-29)

> **2026-12-18.** History: the model this section describes was deleted on this date (see "The hand-written model is gone").

The app is four tabs, ordered from her page to the model, with the same header on every page
(`header` in `admin-shared.js`; see "One header on every page" below). Owner, 2026-11-29: "We are
looking at 4 different sides of the same coin ... we can change anything, and then switch to
another tab, and see those changes."

1. **Talisman's explainer** (`/`): her page, computed from the ontology rulebook. It is one page
   (there is no "original" and "tools" mode any more; `?step=1` and `?step=2` land on it). It
   follows the engine picked in the header like every tab; the `Engines` row marked `IsDefault`
   (TypeScript) is the one a first visit starts on. `testing/app/explainer-page.test.mjs` holds it.
2. **The ontology form** (`/admin.html`): every table of the ontology rulebook.
3. **The concept form** (`/concepts.html`): the same rows as concept tables.
4. **The town as a model** (`/sdlaf.html`): the same facts in the SDLAF rulebook.

No tab may show a different town. A change made on any tab is on the others at their next read,
and a tab that has not shown it yet carries a dot until it is visited (`towns.seen` in
`sessionStorage`). Her graph can stay open beside tabs 2-4 (Graph in the header: `/?embed=1` in a
frame, drawn again whenever the rows or the engine change; `admin-page.test.mjs` holds both).

`town-model/` is a project of its own inside this one (its own
`effortless.json`, generated substrates, editor on 43631-43633 and database
`erb_town_model`): the same world as an ordinary rulebook, with no statement
store and no rule engine. Its README maps each fact and rule to its field.

- **Only the fact pattern goes back and forth**: which individuals there are, which facts are
  stated, which rules are on. `app/lib/sdlaf.mjs` is the one mapping: `project` (her stated
  facts as the model's rows), `state` (the model's rows stated as her facts, through
  `explainer.stateFact`, the Add fact form's own path) and `outcome` (the model's computed
  flags, named as her facts). The two tools in `town-model/tools/` are that
  module on the two files.
- **`FactPatterns` (a table of the SDLAF rulebook) is the contract**: where each kind of fact
  lives and which flag shows each kind of conclusion. The mapping, the page and the tests read
  those rows. Never name an SDLAF table or field in `app/` code; add or change a pattern row.
- **The town's file is where the facts come from; the two stay level while the app runs.** The model's
  rows (`model` in `server.js`) are re-made from her ontology's rows whenever they change (`town.level()`);
  an edit to the model's rows is stated back at once (`town.edit`), and what her ontology refuses changes
  neither. At start and at build, the town file is laid first (see "The town model is the whole truth"). The SDLAF file keeps what is its own: its schema, its formulas, `FactPatterns`,
  its page's words (`PageTexts`) and any column no pattern names.
- **A town setting is a field of both rulebooks' one-world row (2026-12-10).** "A big school has at least N students" is
  `Reasoning.BigSchoolMinSize` in the town and `Graphs.BigSchoolMinSize` in the ontology (a `FactPatterns` row of kind `setting`
  names the town's field; the ontology's has the same name). `project` reads it from the ontology and `state` writes it back, so
  a changed setting is an unsaved change, is in the version a Save makes, and Switch brings it back. It was held only in the
  town until then, so changing it showed nothing to save. A new setting is a field on both rows with the same name, a `setting`
  pattern, and the project's build. `testing/app/setting-is-unsaved.test.mjs`.
- **Make v1 writes both files** (and the concept file); Save writes none (see "The rulebook's
  versions"). `node tools/ontology-to-sdlaf.mjs --check` in the SDLAF folder says whether the two
  are level; a test fails when the committed files are not.
- **The model computes for itself.** The same three engines run it, from its own generated
  code and database (`modelEngines`); the page reads computed values only from them. Its
  Postgres engine mirrors the live rows into `erb_town_model`, so nothing else
  may load that database while the app runs: `town-model/testing/test_sdlaf.py`
  and the app tests use `erb_town_model_test`, and a second copy of the app is
  given `SDLAF_DATABASE_URL`. (The model's own build does reload it; the engine then mirrors
  the live rows again on its next read.)
- **`node --test testing/app/two-rulebooks.test.mjs` is what "the two say the same" means**:
  hundreds of states from both sides, the same facts in effect, conclusions, contradictions
  and counts after every step. Run it when a change to either rulebook's formulas, to
  `FactPatterns` or to `sdlaf.mjs` is about to be committed. Two things it taught: a conclusion is a fact that holds
  and that nobody stated (so the model tells `Holds` from `IsConcluded`), and of a property
  with one current value the statement made last is the only one that can be in effect, even
  switched off (so the record tables keep switched-off rows).
- **The model's page (`app/public/sdlaf.js`) is drawn from `FactPatterns` and the rows.** Which
  rule answers for a conclusion, which count rolls it up and which totals head the page are
  columns and rows of `FactPatterns` (`Rule`, `CountField`, kind `total`); a picture is a lookup
  on `Individuals`, drawn with the one crop every picture has (2026-12-08: as wide as the circle, from the top,
  `xMidYMin slice`; `testing/app/portraits.test.mjs`). When the page wants to show something the rows do not say, add the
  field to the SDLAF rulebook; never read it out of a formula's text or join rows in the page.
  Its words are the SDLAF rulebook's own `PageTexts` (optional `group-<Table>` and
  `stat-<Field>` rows name a table or a count in plain words).
- A schema change to the SDLAF rulebook needs its build (`effortless build` in that folder)
  and the app restarted; the app does not rebuild it.
