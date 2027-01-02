# The street and the pages of a view, as they were built

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## Two sets of pages: /v2/ is the line of stops, where the app opens; /v1/ is the previous app (2026-12-08)

Owner, 2026-12-08: "The line of ten stops is where the app opens"; the four tabs, the coin and Flip stay as the
previous app. And, the same day: "the new app should be at a different route. Like /v1/ old pages, /v2/ new pages".
The line of stops is built (its plan, `SLICE-PLAN.md`, was retired on 2026-12-14 and is in git history); what is being built now is `SAAS-PLAN.md`, a town per signed-in person. This is what is built.

- **`/v2/` is the new app**: every page made for the line of stops is a file of `app/public/v2/` and nowhere else.
  **`/v1/` is the previous app**: the pages of `app/public/` itself (the four tabs, versions, a file, starting an
  editor), which also answer at the addresses they always had (`/index.html`, `/admin.html`, `/?step=1`,
  `/?embed=1`), so a link of before and a film's address still work. A reader who came in under `/v1/` stays there
  (`V1` in `admin-shared.js` prefixes the header's links to pages of the previous app). A bare `/` goes home, `/v2/towns.html` (since 2026-12-14; see "Home is the town's saved versions").
  `admin-shared.js` and `style.css` are shared by both and stay at the root. A new page of the line goes in `v2/`;
  never add one to the root.

- **The stops are rows**: the rulebook's `Stops` table (number, names, what it shows, what can be added there, the
  page its left side shows, the form it acts on, the kind of file it has). `GET /api/stops` gives them in order.
  A new stop, another order or another left side is a row, never code.
- **Every stop is one page**, `/v2/?stop=<StopId>` (`app/public/v2/index.html`, `stops.js`): the header with the line of stops
  as the second row of its band (`RulebookAdmin.header` with `stops` and `stop`), the stop's own editor in the left frame
  (`Stops.EditorPath`, a page of `/v1/` or of `/v2/`), the town's graph in the right frame on every stop (`/v1/sdlaf.html?frame=graph`), and under
  them the stop's file buttons and Next. The page decides nothing about the town.
- **A page inside a stop is the same page, framed** (`?frame=editor`, `?frame=graph`, `?frame=tables`;
  `admin-shared.js` `FRAME`, `v2/framed.css`): its header is at work (words, engine, the look at how things stand) but
  only its tray is drawn. It tells the stop's page when it changed the rows (`erb-changed`), and the stop's page has
  the page beside it look at once (`erb-look`) and hands on the engine picked in the header (`erb-engine`). Never
  write a second copy of a page for a stop: frame the one there is, and put what differs in `framed.css`.
- **The town's graph beside a stop is where the town is edited by hand** (`sdlaf.js`, `GRAPH`: `?frame=graph`;
  owner, 2026-12-09). The totals; under them the graph, which keeps its room and stays at the top (a frame too
  short scrolls), with what follows as a narrow panel to its right that scrolls on its own (small plain text in the
  conclusion's colour, its two ends in bold, the rule on hover; there only while something follows); then the rule
  switches, always there (a name and a tick; what a rule says is its hover, the label's `title`). **The foot is one small block pinned to the bottom of
  the frame** (owner, 2026-12-13: "compress that bottom 3 inches (and growing) section ... so that it is just pinned at the bottom of that page, and the graph can
  take as much room as is left, after a scrolling right panel"): the key, the rule switches and the settings are the last rows of the grid (small type, no gaps,
  about 70 px), the graph's row takes the rest (`minmax(0, 1fr)`, the svg 100% of it, no `max-height`), and the page does not scroll unless the frame is under
  420 px (`testing/app/graph-bottom.test.mjs`); the picture is still sized by its width (its viewBox is as wide as the layout), so the room it gains is under it,
  for a person dragged lower. **What follows is resizable** (the bar down its
  edge, `.follows-bar`, kept as `towns.follows`; double-click puts it back) and starts wide enough for most of
  its lines on one line. **In a frame taller than wide** (4:5 or taller: a phone, the vertical shorts; owner,
  2026-12-12) the graph is across the top, the lists under it and the rule switches at the bottom (`v2/framed.css`;
  `testing/app/graph-portrait.test.mjs`). **Who is picked stands out** (the rest step back, their links are strong, nobody wears a
  border until there is something to say with it) and **a rule or conclusion pointed at overrides the pick** for as
  long as it is pointed at (`#graph.lighting` in `framed.css`: `.lit` is full strength whoever is picked). **Hover is how this
  app says more without taking room**: a new explanation is a hover, not a paragraph. What somebody is (stated, or
  concluded by Domain and range or Subclass) is a node of its own with an "is a" line, as on her page (`class:<Name>`
  nodes; no ring, no pencil). Whoever is picked on the graph is found on the page beside it (`erb-select`, relayed
  by the stop's page; `reveal` in `admin-shared.js` searches any page, and a page of text answers with its own
  `window.erbReveal`). A person dragged by the middle moves and stays; a click in
  the middle picks them and a click on the canvas lets go, as on the town's own page; an arrow drawn from the RING
  round a person (`.ring`, `data-link-from`) is the link to be (`rubber`: edge to edge), and the menu it opens is a
  small menu with an x and a bin; the pencil on a person, pointed at, opens their card beside them (`popPerson`: the
  People tab's own card, not modal; Close, Escape or a click outside closes it); whoever no link names waits under
  the picture; the how-to is the one pop-up (`body[data-pop-open]`; never `data-pop` on the body: the buttons carry
  that). **The two sides of a stop are resized by the bar between them, and either can have the whole page**
  (`stops.js`: kept in the browser as `towns.stops.split`, so the next stop is the same). **The Postgres stop is the town's whole model**
  (`TABLES`: `?frame=tables`): one table at a time, and a candidate row is listed only when a fact pattern of its
  table marks it (`tableView`). Both are the town page itself with a mode, never a copy, and neither changes tab 4
  of the previous app; their looks are in `v2/framed.css`, their words in the town's `PageTexts`.
- **A stop's file goes out and comes back through the header's own controls** for the stop's form (the ones in
  More): the buttons under a stop press them (`FILES` in `stops.js`). There is one export and one import of each
  format, the `FORMS` loop in `app/routes/formats.mjs`.
- **Her page is `/v1/` (and `/index.html`)**, never the bare `/`: the previous app's first tab and every test of
  her page say `/index.html`.
- **More has no cards of the two apps any more (2026-12-19)** (owner: "The 'More' Button from like 3 days ago seems to be
  back. We retired the entire legacy talismans 2 sided coin concept last week."). From 2026-12-09 More opened on two
  cards, the line of stops and "One town, four sides" (a link to `/v1/`); the four-tab app was retired on 2026-12-17 and
  the cards outlived it. They, their pictures and their styles are gone from `admin-shared.js` and `style.css` (the
  `apps-*` and `app-*` `PageTexts` rows are unused). A page served under `/v1/` (`/v1/versions.html`) still wears the
  previous app's band with its `#to-v2` link. There is no settings page: More is where the settings are.
  `node --test testing/app/more-has-no-two-apps.test.mjs`.
- **A page that is no stop and no tab stays in the app it was opened from** (the versions, a file, starting an
  editor; owner, 2026-12-09: the versions page opened from a stop wore the previous app's header). The header
  remembers the app and the stop for the browser tab (`towns.at` in `sessionStorage`); with nothing remembered
  such a page is the line of stops, and under `/v1/` it is the previous app. Its Back goes to the stop, or the tab,
  it was opened from.
- **A table editor inside a stop gives the rows the room** (owner, 2026-12-09; `?frame=editor` on the ontology
  form and the concept form: `compactEditor`, `rowOf` and `binCell` in `admin-shared.js`, the last section of
  `v2/framed.css`). No paragraph over the rows (a table's description is its name's hover); the name, the filters and
  Add a row are one line; a bin ends each row; three switches lead the tools, kept in the browser
  (`towns.editor`): the list of tables, the card of what the table is, the key column (which also shows while a
  row is added). Each switch is named by what it switches (the list's and the card's own labels, the key field's
  name), so they need no words of their own. The same pages as tabs of the previous app are as they were.
- **Text on a stop is shown as code** (`v2/code.js`, `CodeView`: Turtle, YAML, JSON coloured by what each piece
  is; `read` for a text that is read, `edit` for a textarea, which keeps its id and value over a coloured sheet).
  A new text view uses it; never a bare `<pre>` or `<textarea>`.
- **The street (stop 1; the Bespoke App, then Schooling, then named for the first town from 2026-12-10 to 2026-12-17; StopId `street`) is the town's street** (2026-12-10; `app/public/v2/street/`, served at
  `/v2/street/` since 2026-12-18: a page made for this town, so it may name a property or a class, and no table). It does something
  with the town other than edit it, and everything it does is client-side orchestration of facts the town already says
  (`GET /api/town`: see "One stored rulebook"; what follows names the hand-written model's fields where it was written before that date): `plan.js` decides who lives with whom (spouses together; every child lives with their parents, at a school or not
  (owner, 2026-12-10); everybody else has a house of their own) and `street.js` runs the day (who walks, who rides the
  school bus when `IsBigSchool` says the school is big, back home in the afternoon). It states no fact and holds no rule of the
  ontology: a place somebody attends that is not known to be a school yet is no house and no school, and is said so. A change
  to the town on any tab is on the street within seconds. `node --test testing/app/street.test.mjs` holds the rules (Node, on
  rows made for the purpose) and the day (a real browser, on the real model). The school office page stays in `office/`,
  unlinked from the line.
- **The street edits the town in one way (2026-12-10)**: anybody is dragged onto a school or any other building (`startDrag`, `moveStudent` in
  `street.js`): one `POST /api/sdlaf/edit` (remove the child's `Enrollments` row at the old school, insert one at the new), then the street
  looks again at once, so which schools are big is the model's own answer; the stop's graph is told (`erb-changed`). Nothing else on the street
  writes. A child whose school is big wears a bus badge, read from the model's `AttendsBigSchool` (`plan.people[].bigSchool`). The speed is the clock's (see below) and the town's. `testing/app/street.test.mjs` drags with the mouse
  (`drag` in `testing/app/browser.mjs`). The graph beside a stop wears the same badges (see "The street's badges on the graph"); the cards
  of the town page do not yet.
- **Who lives where on the street (2026-12-10; priorities 2026-12-13)**: `plan.js` joins, in this order of priority: **the physical address a person says** (owner, 2026-12-13, which REPLACES "spouses always": "the house NUMBER overrides everything else. No house numbers then get matched with the same housing arrangements that currently drive the town. But it means that we can put anyone in the same house by just explicitly setting their address": whoever says the same address, in the same words, lives in one house, married or not; two spouses who say two addresses live in two houses, and a join that would put two addresses in one house is never made), then **spouses** (a spouse who says none lives at the address of the one who does), then each child who says no address of their own to a parent, except a child who is a parent too (so a grandparent lives alone); a child whose parents live in two houses is `shared` between them and the street picks the house at random at every layout and every new day. Parents do not walk children to school (removed in c28dd105): a child who walks, walks alone.
- **The park, the juggler, the fights and the rules (2026-12-13)**: to the right of the houses (after the stop's note) the street has a playground of its own (`L.park`, class `park`). **Every afternoon**, when the bell goes, everybody who has a friend (`plan.friends`: friends both ways, or one way mirrored by the Symmetric rule) walks to it (`L.players`: from the school's front if they go to one, from the house if not), plays there (`playAt`, the same swings, slide and seesaw as a school's yard), and walks home from it before home time: the bus does not take them, and the walks are made quicker when the park is far, so there is always time to play. **The juggler** (`isJuggler` said true: a third property of a person, made like the other two) goes instead to the spot just right of the playground (`L.juggleSpot`), puts on a clown hat (`.clown`) and juggles three balls (`.balls`), and ignores their friends (a friend who juggles is no playmate). **Siblings** (`plan.siblings`: `is sibling of` said, from either end) who live in one house fight each night: they shake and a cloud of dust and stars (`.fight`, `street.fights()`) is over the pair. A school or any other building has the edit pencil a person has (`structurePencil`: it opens that individual's card). **The rules are switched under the street** (`#rules`, `rulesRow`: FactPatterns kind switch, the same edit of the world row as the graph's own switches), so the street mirrors the graph's rules; the graph's lists of stated and concluded facts are not mirrored. The stop's note ("1 Bremen ...") starts closed (version 1 says `StreetNoteIsClosed` true, and a town that says nothing has it closed; owner, 2026-12-16) and opens from its ?; open it is yellow with an x; closed it is a yellow ? in the scene's top right corner, just left of the clock and the full-screen button (`#words-open`; owner, 2026-12-13), the town's `StreetNoteIsClosed`, and the note's slot in the row of houses is gone.
- **The picks are three kinds of thing, told apart and CONNECTED (2026-12-13; owner: "the RULES and properties and classes are all totally mixed together ... Inverse is a parent of certain property. Symmetry of others")**: inside each group, bands Links (round pills, with a glyph badge for each rule that acts on them), Rules (square tabs: glyph, name, and a line built from rows, "is parent of ⇄ is child of", "is grandparent of = is parent of ∘ is parent of") and Works out (dashed equations: "Big school ≡ School with ≥ 2 Student that attends it"). All of it is derived: a rule acts on the links whose axiom row (`ERBTables`, one row per table, named for its first link by `OntologyLabel`; a property with no table of its own contributes only `IsSymmetric`) has the rule's `AxiomColumn` set, and the other end of its line is the value in that cell; a class reads its `ERBFields` OWL definition; what no column states is a `PickLinks` row (`produces`, `counts`, `reads`, `needs`); `FactPatterns.RuleGlyph` is the mark. A rule is ticked in ONE place (its group); another group it also acts on shows a dotted ghost line that jumps to it. Ticking a pick switches on everything it needs, in one change (`requiredOf`: a friend link brings Symmetric, At a big school brings Big school, which brings attends and Domain and range); a pick that a ticked pick needs is LOCKED, and its hover says by whom. Pointing at or focusing a pick keeps what it is connected to at full strength (`relatedOf`, `data-pick`/`data-related`). `testing/app/town-panel.test.mjs`.
- **A computed field never carries a switch of the pages (2026-12-13; owner: "if it is a school, with 5 students, and only 2 are needed, then it is a big school ... the UI is the thing that should be checking what is and is not on")**: `Individuals.IsBigSchool`, `AttendsBigSchool` and `IsEmptyBuilding` are computed from the facts and the setting (`BigSchoolMinSize`) alone, whatever any switch says. The switch cells (`Reasoning`/`Graphs` `BigSchoolIsOn`, `BigSchoolStudentIsOn`, `EmptyBuildingIsOn`, named by the `defined` FactPatterns rows' `SwitchField`) stay as stored data, so a version remembers them, and are read ONLY by the pages: `classOn` in `sdlaf.js` (cards, the graph's marks, What is defined) and `shows()` in `street/plan.js` (the BIG sign, the bus, the EMPTY sign). Still baked into computed fields, and the same shape of problem: `Statements.IsInEffect` reads `PropertyIsOutOfOntology`, and `project()` drops the facts of a property that is out (the town never computes them); the rules' own switches (`InverseIsOn`...) are her page's rules, not pages' switches.
- **The Town panel is the header's version, dropped from the top right (2026-12-13; owner: the Town button and the versions page "do effectively the same thing ... combine them and have the big list popup ... from the top right in the header", replacing "move it to the LEFT side")**: `?frame=town` is a mode of `sdlaf.js` (`TOWN`) that is only the panel; the stop's page (`v2/index.html`, `v2/stops.js`) holds it as a frame `#stop-panel` (a direct child of the body, fixed under the header at the right, 640 px wide, kept loaded and shown with `.open`). The header's version (`#version`, "Rulebook v<n> ▾") opens and closes it on a stop (`stops.js` takes its `href` away; the versions page is still one link away in the panel's foot and in More); the street has NO Town button, and the header's own dirty mark and Save badge say what is unsaved. Messages: `erb-town-open {section, from}` / `erb-town-close` (the version, Escape, or a click on any other frame or the page), `erb-person-added {id, from}`, `erb-lit {key}`. `erb-town-label` is still sent by the panel and kept, unused. The graph's bar, in the top right corner, has the + (the people to add), the gear beside it (`#props-open`: the relationships and rules that can be used, as a thumbnail; its pop-up opens under the bar; owner, 2026-12-15: "Move the settings button up to the top right corner next to the add people"; it was alone in the bottom right corner of the frame from 2026-12-13) and the `?`. The street has no rules row and no school size: the panel has them. **The street's gear (`#street-gear`, beside the ? and the clock) opens its settings**: the street's features (the town's `StreetFeatures` catalog, grouped by `StreetFeatureGroups`; no `IsOn` column) on and off, All and None per group and for all, each a field of the town's world row (see "A town is a complete snapshot"): an unsaved change, in a version; `?features=all|none|a,b|-a,-b` is session-only (a film or a test); `window.townStreet.features()/setFeatures()/openSettings()`; `plan(view, { off })` in `plan.js`. `testing/app/street-settings.test.mjs`, `town-panel.test.mjs`.
- **The town is ONE pop-up beside a stop, "Town v<n>" (2026-12-13; owner: "combine the whole 'the town' functionality along with the versioning ... fewer buttons")**: the graph bar has two controls, `#town-open` and the how-to; `renderTownPop` and its helpers in `sdlaf.js` draw everything from rows. Top to bottom: the town's one big setting as a 1-5 slider (`FactPatterns` kind `setting`); **Versions** (the unsaved row with the name field, Save and Discard; every saved version is the button that switches to it, with a line of what it picks from `GET /api/versions`; the templates `Scenarios` rows of `ButtonGroup reset`: full, basic and empty town; Pull facts; Undo/Redo); **Avatars** (every `Portraits` row: a click adds that person and the cell goes grey; "all leave"); **Pick rules** (the defined classes, her rules and ours, every relationship and value). Every chip's hover is its definition, built from rows: an `ERBTables` row's axioms for a relationship, the `ERBFields` row's OWL definition and the formula for a defined class, the field's description and the `AxiomColumn` of the switch pattern for a rule. **Just Rules and Just Data are GONE**: a version is switched to whole (exactly that rulebook and all its settings; the templates are version 1 plus a scenario) and **Pull facts** (`POST /api/versions/<n>/pull`, `pullFromVersion` in `server.js`, `RulebookAdmin.pullChooser` in `admin-shared.js`, also on `/versions.html`) takes only the kinds of facts ticked (a property each; its property comes into the ontology) and optionally the people; the ticks are remembered in the browser (`towns.pull`); the result is unsaved. **Everything is a switch, none special**: every property of her ontology is a `PropertyDefinitions` row (`Properties.IsOutOfOntology` in the hub: its facts are kept, none in effect, and no rule concludes it: `Firings.Applies`, and the town's `Reasoning.GrandparentIsDefined` / `AncestorIsDefined`; 2026-12-15, so grandparent and ancestor, which nobody states, can be switched off; `testing/app/concluded-property-off.test.mjs`), the three defined classes (Big school, At a big school, Empty building) have switch cells `Reasoning.<X>IsOn` (hub `Graphs.<X>IsOn`, carried by `FactPatterns.SwitchField`) that their formulas read. **What the street draws is not in the town pop-up; it is switched at the street's gear and is the town's** (since 2026-12-14; `Workspace.apart` is gone). `PickKind` on `ERBFields`/`ERBTables` marks which fields and tables are pickable. **The picks are grouped by story and related to each other, all from rows (2026-12-13; owner: "they're related ... we can't really have friends and siblings without inverse ... store the different templates that they should each be included in")**: the town's `PickGroups` table (FactPatterns kind `groups`: Family; Friends and siblings; School; About a person; a group is a row) and a `PickGroup` on each pick (`PropertyDefinitions.PickGroup`, which `project` carries from the hub's `Properties.PickGroup`; `FactPatterns.PickGroup` on each switch and defined row); a pick with no group (a property an AI just added) is listed under Other. What a relationship NEEDS is read, never listed twice: the rule whose `FactPatterns.AxiomColumn` is set on the relationship's axiom row (its `ERBTables` row, or its `OtherProperties` row) and whose `IsRequired` is true (Inverse for a child link, Symmetric for a friend or sibling link; Subproperty, Transitive, Chain, Disjoint only enrich): ticking the relationship switches the rule on in the same change, and a relationship whose needed rule is off wears a "needs Symmetric" tag. Each group has All and None. **Templates**: a `Scenarios` row of `ButtonGroup reset` has `PicksDefault` and the hub's `ScenarioPicks` rows (`PickKind` relationship | rule | defined, `Pick`, `IsOn`) list only what differs from it (`runScenario`), so editing a template as a set is editing its rows, and every pick's hover says which templates it is in (`GET /api/town/resets`). `ScenarioPropertySettings` and `ScenarioClassSettings` are gone. Designs: the scratchpad's design/ and design2/ folders of the session of 2026-12-13. `node --test testing/app/town-panel.test.mjs`, `town-pop.test.mjs`.
- **What the street can draw is a list of rows (2026-12-13; owner: "The UI just shows what it is given ... it has no understanding of what gives someone a sibling, or what makes someone a juggler, or a bus rider ... we should be able to simulate how many (which) of the features are/are not developed")**: the town's `StreetFeatures` table (`StreetFeatureId`, `Label`, `Description`, `StreetFeatureGroup`, `SwitchField`, `SortOrder`; `FactPatterns` row `features`, whose `FlagField` names the column that holds each row's switch) has one row for each thing `plan.js` and `street.js` can draw: `friendsPlay`, `juggler`, `siblingFights`, `favoriteColor`, `address`, `studentCap`, `goToSchool` (off, nobody goes to school: everybody is home all morning and no bus runs; the schools and who attends them stay in the town; owner, 2026-12-16), `bigSchool`, `schoolBus` (the bus is the big school's, so it runs only where `bigSchool` and `goToSchool` are on) and `emptySchool`. **A feature is off ONLY when its switch (a field of the world row) says false**: a town with no such table (the rows made for the purpose in `street.test.mjs`) draws everything; that is the contract, not a fallback. Off, `plan()` leaves it out, so the street does not draw it and it has no effect on the day; the FACT stays in the model, on the graph and in the lists. The street decides nothing about the facts. **The switches are the town's** (2026-12-14, see "A town is a complete snapshot"): an unsaved change, in every version, undone by Undo; a template or a reset brings version 1's. `node --test testing/app/street-settings.test.mjs` holds the gear on the real model, and the plan's rules are in `street.test.mjs` ("a street feature a row says is off"). A new drawing is a row here, its boolean field on both world rows, a `draws('<id>')` in `plan.js` and its way of drawing in `street.js`.
- **A favorite color and a physical address (2026-12-13)**: two properties of a person, `hasFavoriteColor` and `hasAddress`, made the way the card's "+ property" makes one (`Properties` in her ontology, `OtherProperties` in the town; values are `OtherFacts` rows, the latest `StatedSeq` the current one). **Version 1 says both for the cast, with the addresses of the houses the street made without them (101, 102, 103 Main St), so the houses are as they were; with nobody saying one (the basic town) the people live as they always did, and the houses are numbered by the street.** A color (any CSS color: a name, `#rrggbb`) colours the outside of the person's picture (`.fav` ring, `.person.has-color`; one the browser does not know is said in the picture's hover and not drawn). **Every house has a number** (a plate on the roof, `address-plate`; owner, 2026-12-13): the address somebody in it says (whoever says the same one, in the same words whatever their case and spacing, lives in it, and it overrides a marriage and a parent's house), or, where nobody says one, the next number after the stated ones (`101 Main St` when none is stated; in the cast's order), gated by the `address` street feature (off: no numbers, no plates). Spouses who say two addresses live in two houses (`why` says so). `testing/app/street.test.mjs` holds the rules (rows made for the purpose) and the picture (the real model).
- **A student wears a graduation cap on a badge (2026-12-11; owner: "student credentials")**: anybody the model's `IsStudent` says is one (stated, or concluded by Domain and range) has a blue badge with a white mortarboard at the lower left of their picture, as the big school's bus badge is at the lower right (`.student-badge` beside `.badge` in `syncPeople`, `plan.people[].student`); both can be worn. `testing/app/street.test.mjs` holds both.
- **The street's badges on the graph (2026-12-11; owner: "consistent markers so that we are always showing a consistent state")**: beside a
  stop (`?frame=graph`) each individual wears the street's markers while their class holds: a cap for a student, a bus for one at a big
  school, a BIG sign on a big school, an EMPTY sign on an empty building (`badgeSvg` in `sdlaf.js`, looks in `v2/framed.css`). Which class
  wears which badge is the column `FactPatterns.Badge` of the town rulebook (`student`, `bus`, `big`, `empty`), never a class named in the page; a badge put on pops in. Tab 4 of the
  previous app draws none. `node --test testing/app/graph-badges.test.mjs` holds it on two engines.
- **The graph beside the street tells the street which links to draw (2026-12-12; owner: "hover over a name in the right side ...
  turn on all the immediate relationships from that one individual ... IN the app. move out and the lines go away"; "if we hover over
  the predicate it should focus on that ONE specific line"; "they should mirror the town graph")**: a name pointed at (`data-who` on
  the names of `triple` in `sdlaf.js`, or a person on the graph) is every link of that individual, the rest of a line (its predicate)
  or a link on the graph is that one link, and what is picked (below) is drawn as though it were pointed at. `tellBeside` sends them
  as `erb-links` (the facts of `F.facts`, a sibling's other link among them), the stop's page passes it on (`stops.js`), and the
  street draws each as the graph draws an edge (`showRelated`, `drawRelated` in `street.js`): straight, fanned 32 apart only when
  two people share several, the graph's stroke widths, arrowheads and small haloed words. The street works none of it out, and
  draws no links while nothing is pointed at or picked.
- **A click picks beside a stop, and lit lines are one box per run (2026-12-12; owner: "click should select - and that then stays
  as though it is always hovered ... Click another one and it selects that persistently. Ctrl+ click selects multiple items";
  "they should highlight in groups if they are right next to each other")**: a click on a name picks that individual, on the rest
  of a line picks its fact; a click on another picks that one instead, Ctrl-click or Command-click adds or lets go (a Mac's
  Ctrl-click comes as `contextmenu`), a click on the only one picked lets it go, Escape lets everything go (`picks` in `sdlaf.js`;
  the person picked on the graph counts too). Lines lit by a rule pointed at (`rule-lit`) or by what is picked are boxed, and
  `groupLit` gives each run `hl`, `hl-first` and `hl-last`; `v2/framed.css` draws the box inside the lines (inset shadows only: a
  ring outside a line spilled onto the next one). `node --test testing/app/follows-and-street-links.test.mjs` holds both.
- **Empty building (2026-12-10)**: a defined class of the town model (`Individuals.IsEmptyBuilding`: a school nobody attends; `FactPatterns` row
  `defined:isA:EmptyBuilding`, words `class-name-EmptyBuilding`), shown beside School on a card like Big school, never stated, and the same on all
  three engines (`testing/app/empty-building.test.mjs`). It is the town's alone: her ontology has no closed-world "nobody attends", and the town's
  `ERBFields` has no row for it (OWL cannot conclude absence), so the town's OWL does not carry it. On the street (`plan.schools[].empty`) it is a shuttered school, its playground bare (sand and fence, no swings, slide or seesaw: `playground(..., { equipment: false })`; owner, 2026-12-13), that takes a drop like any other, with an EMPTY neon sign across its front (2026-12-11, owner: "Just like we get the BIG sign, we need an EMPTY sign and badge": `emptyNeon` in `street.js`, cold blue, flickering on and off as the BIG sign does, after the BIG sign has gone out when a big school's last student leaves); a place nothing says is a school (no class stated or concluded) is drawn as a person, so it must be stated a School first.
- **Riders are in the bus (2026-12-10)**: a child on the bus is drawn at a window of it (side on: along its six windows; end on: at the windscreen or rear
  window), clipped to them (`bus-clip-<school>`, its polygons moved with the bus each frame) and carried exactly with it, never easing after it (they ease in over
  a quarter second as they step on, `p.ride`, and are clipped to the windows only once they are at theirs: 2026-12-27, when they were clipped for the last
  fifth of the way, a frame showed them through a window up to 44 away, and `street.test.mjs` now looks at every frame, not only its samples). The bus turns through every angle (it is drawn for the heading it has), corners are swung wide
  (`rounded(..., 30)`) and the end of each road is a turning circle (`L.pads`, drawn, with `uTurn`'s wide half ellipse). `testing/app/street.test.mjs` samples them
  while it moves at 10x.
- **The night goes by 1.5 times as fast as the day (2026-12-13; owner: "have the nighttime go 1.5x as fast as it does right now")**: `advance` in `street.js` is the clock's one
  step, and for the hours the picture is dark (`isNight`, the same test `render` darkens by) it goes `NIGHT_PACE` times as far. At 2x a day is about 28 s, not 30.
  `node --test testing/app/street-night.test.mjs`.
- **The picture ends at the road down its right side (2026-12-19; owner: "This right margin can be clipped")**: `layout` in `street.js` makes the picture
  `RX + 26` wide, the right edge of that road, as the roads along the rows run off its left edge. The list of unknowns and the tools stand over the picture's
  top right corner, so they now stand a little further over the row of houses.
- **The street has music, a tune for each part of its day (2026-12-19; owner: "Let's give the UI music. A track for each part of the day.")**:
  `app/public/v2/street/scene/music.js`. Six parts (`partOf(u)`: waking, the walk to school, the school day, the walk home, the evening, the night),
  each a track of four bars written there as notes and played by the browser's own synthesiser (Web Audio): no recording is loaded, so nothing is
  anybody else's, and a new tune is notes in `TRACKS`. A day is half a minute at 2x, so every track keeps ONE pulse and one key and the tune changes at
  the next half bar, in time. A browser plays nothing unasked: the music is off until the note button (`#street-music`, beside the clock) is pressed, and
  whether it is on is the PERSON's (`towns.music` in the browser), never a row of the town. Its words are `TownTexts` `music-on`, `music-off` and
  `music-track-<part>`. `window.street.music()` says what plays. `node --test testing/app/street-music.test.mjs`.
- **Night and plants (2026-12-10)**: the ground, sidewalks, road, mountains and plants go dark with the sky (`daylight`, `lightTheGround`, once the hour moves
  by a hundredth). Small trees and shrubs (`drawPlants`) fill the yard behind the second row and beside the buildings, deterministic for a street's width,
  never in the alley beside a building (`zx`), in front of a building or in its playground. Since 2026-12-17 (owner: "very repetitive and not realistic at all, even for a cartoon") they grow in groves with clearings between them (a density over a few grove centres, never a grid): spruces, firs, bare winter trees, bushes, rocks and tufts, each of its own size, green, lean and snow, smaller further back.
- **Somebody nothing is known about has no house (2026-12-17; owner: "there should be list of unknowns over on the right side. don't put them in a house")**: an individual with a face and nothing else (no class, link, school, age, grade, role, nothing said about or naming them) is `plan.unknowns`, drawn as the list `#unknowns` at the right of the scene under its tools; a click opens their card. Without a face it is still the empty building. `testing/app/street.test.mjs`.
- **The street is two rows and a U (2026-12-10; owner: more mobile friendly)**: the houses on top, the schools and other buildings on a second row (the first
  moved down by `DY`, in the group `layers.row2`), and the street a U round the right side: the road under the houses, down the right, the road under
  the second row. Children who walk go out of the house, along the sidewalk to the zebra crossing at the side of the school (`zx`), across, down the
  alley beside the building and along its front. A bus keeps to the street and to its right (the halves of each road): out of its place in front of
  the school, to the left of the front door (`lotX`), to the end of the road under the second row, round (`uTurn`), east, up the right, west along
  the houses (a stop each), to the end, round, and back; it passes its place and reverses into it (`rev` points: the nose stays west while it
  moves east). It is a box drawn for the angle it has (`drawBus`, `busGeom`: a side, a corner of it, the front, the rear, with windows, lights and wheels on the faces that show), so it turns through every angle (`b.h`, smoothed).
  At school the children stand at the front (`STAND`), walk in through the front door, along behind the wall (each person is wrapped in a group that
  is clipped to the school's windows and door while they are inside: `windowRects`, `clipId`), out at the side to the playground, and back the same way
  (`schoolPath`, `schoolTimes`). The day runs at four speeds (1x, 2x, 4x, 10x: `SPEEDS`; the town's `StreetSpeed`, 2x in version 1 and for a town that says none: `DEFAULT_PACE`, owner, 2026-12-16); there is no line of controls over the street any more (owner, 2026-12-13: no Pause, no speed button, no slider, no time text): a small analog clock in the top right corner of the scene (`#wall-clock`) shows the time, with the day and phase as its hover, and each press slows the day down one step (after 2x, the fastest again). `street.jump(at)`, `street.resume()` and `street.setTime(at)` are the tests' own way of moving the day.
- **Street details (2026-12-10)**: the pencil on an avatar opens that person's card right beside them, in the street (`showCard`: the town page framed as
  `?frame=card`, kept loaded and asked for the next person by a message; never a card on the graph, which may be collapsed). At school the children play in the
  playground (`playSpot`: swings, ladder and slide, seesaw, running about; `where()` still says "at school", the drawing does the play). A school becoming big
  or small is staged (`visualBig`, `watchBig`): small -> big, the building grows and then the neon sign flickers on; big -> small, the sign flickers out and then
  the building is small.
- **People have bodies, and live in the house small (2026-12-10; owner's idea)**: each person is a big head on a small body (`bodyOf` in `street.js`: a coat of their
  own colour, arms and legs that swing while they walk). At home they are a small version of themselves behind the wall of their house; to go out
  they come to the front door and out of it, growing and growing a body (their size and the body's opacity follow how far out of the house they are:
  `INSIDE_Y`..`LAWN_Y`), and to go home they walk to the door and shrink back in (`render`). `where()` still answers where somebody stands (the
  lawn); the drawing alone does the door. A house has two floors for up to four people (`nests` in `layout`): the children (and the guests, children
  of parents who live apart) upstairs, the adults downstairs, in the corners; they are 0.7 of full size (`INSIDE`), close in towards the middle (`IN_X`), and labelled in white (`.name-in`). Feet are on the lawn and sidewalk (`LAWN_Y`, `WALK_Y`, `CURB_Y` are the head's height).
- **Street structures (2026-12-10)**: every individual that is not a person is a structure (`plan.structures`: `kind` `school` for a place known
  to be a school, `building` for a place somebody attends that nothing says is a school yet; the street draws a plain building for the
  latter and used to draw nothing). A kind is one entry of `STRUCTURES` in `street.js` and a `kind` in `plan.js`; a school has a
  playground. A big school is a bigger building (two floors, 110 wider) with a parking lot in front of its playground: the bus is in the lot whenever it is not on its route and drives out onto the road a little (`DRIVE`) before it is wanted (`busAt`). The BIG neon sign flickers for 1500 ms (`FLICKER_MS`, `neon-on` and `neon-off`) and a redraw of the street joins a flicker
  part way (`flickering`, a negative `animation-delay`): until 2026-12-10 the next redraw (any change to the town) cut it to a ~250 ms blink.
- **A property whose values are individuals is a link on the town editor** (2026-12-10; owner: a sibling added through Discuss "did not
  show up in the UI at all"). One of her properties the model has no table for (`FactPatterns` kind `properties`, `ValueIsIndividual`)
  is stated as an other fact; `otherLinks()` in `sdlaf.js` makes a link pattern from that row and the property's own (same fields,
  `PropertyField` set), so the graph draws it, a drop of one person on another offers it, the cards list it and it is stated and taken
  away like any link. Open: the Symmetric rule's mirror of such a property (the model has no field that concludes it, as
  `Friendships.MirrorIsConcluded` does for friends), so Tessa's card does not say "is sibling of Donny" yet. `testing/app/other-links.test.mjs`.
- **Discuss is a conversation that changes the town, and a button, not a stop** (owner, 2026-12-10: "back to 10 tabs + a chat icon on the right"; it was stop 11 for a day). `chatButton` in `admin-shared.js` ends the second row of the band on every page of `/v2/` and opens a small panel under it holding `v2/stop-discuss.html?frame=editor`; the panel goes on a click anywhere else (another frame tells the page with `erb-pointer`, as every framed page does; the window losing focus and Escape do too) and comes back with the conversation, which the page keeps loaded and the tab keeps (`sessionStorage`). Its words are `chat-*` in `PageTexts`. A stop's hover is `Label: Shows`, so a stop that is only its number when the band narrows still says its whole name. `testing/app/discuss.test.mjs` drives it with real clicks. (owner, 2026-12-10: "we talk to the chatbot about the
  conceptual changes, and it updates the model"). `v2/stop-discuss.*` is the panel's page; `POST /api/discuss` (`lib/discuss.mjs`) runs a
  language model with eight tools (describe the town; state or unstate a fact; switch a rule; add a person; add a class; add a property
  for people or for schools; set a setting). Each tool is an operation the pages already use, handed in by `app/routes/discuss.mjs` (`explainer.addFact`,
  `switchFact`, `switchRule`, `addThing`, `concepts.edit` addColumn, `town.edit`) and each is one `write()`, so what the chat did is
  undone and saved like any other change; the model decides nothing the pages cannot. **The model is reached with
  `ANTHROPIC_API_KEY` from the app's environment, read when a message is sent (owner's explicit yes, 2026-12-10)**; a missing key is
  an error that says so, with no other route and no stand-in. `DISCUSS_API_URL` names another Messages-API address and exists only so
  `testing/app/discuss.test.mjs` can stand in for the service (nothing in a test uses a key or costs anything). A property added by
  the conversation or from a card is the concept form's `addColumn` (`Person` or `School`), never a table made by code.
- **(Until 2026-12-18; the editor on the Rulebook stop is the town's tables' now, see "The Rulebook stop is the generated editor on the town's tables".)** The model's rulebook editor was made level with the town when it was opened, and again whenever it built again after that (2026-12-13)**: an editor's own Rebuild loads the file's rows (version 1), which the owner saw as "the rulebook does not match the current town"; `keepEditorLevel` (the look at `GET /api/town-admin/changes`) puts the town's rows back once the editor's boot page says it built again, and never while the file changed since (that is the editor's own Save, waiting to be taken in). `testing/app/editors.test.mjs` holds it. Before that it was leveled at the opening only (2026-12-10; owner: "leave the
  editor out of all updates except when the rulebook tab is selected directly", after keeping it level on every write had it in the way
  and the editor stopped starting): `followTownEditor` in `app/core/state.mjs` (over `mirrorOf` in `lib/engines.mjs`, the Postgres engine's own
  mirror) runs when `GET` or `POST /api/editor` is asked for that form (`openedEditor`), which `editor.html` does when the stop or a
  link opens it, before the page goes to the editor. The state of an editor that follows says `follows: true`, so the header's
  link to it goes through `editor.html` even while it runs (`editorHref`). No write and no look of the header touches the editor's
  database (`GET /api/town-admin/changes` says how it stood at the last opening as `editor`). It writes no file. An editor that is not
  running is no error; one rebuilt from the file loads the file's rows and the next opening puts the town's back; one built before
  the town's schema changed is asked to rebuild once. Tests start the app with `SDLAF_EDITOR_PG_PORT=1` (`startApp`) so they never
  touch a real editor's database. **An editor's launcher is given the app's own `effortless` command** (`cliEnv`, as the jobs are):
  without Docker `edit-rulebook.sh --host` needs it, and a preview's trimmed PATH has none.
- **Docs (stop 10) is the documentation of the town's tables in all 16 languages**, with the language picker: the build
  step `townrulebooktodocumentation` runs `rulebook-to-documentation -p languages=all -p rulespeak=true` on the tables the
  step `towntables` wrote (`town-tables/effortless-rulebook.rulebook.json`; until 2026-12-18 on the hand-written model's
  rulebook) and writes `app/public/town-docs/` (the large `documentation.html` is not committed, like the ontology's; a
  published stage makes it at publish because it is inside the app's folder). The stop's form is `tables`.
- **Stops made for the line** are `v2/stop-*.html` with their script: `stop-owl` (the ontology's Turtle edited on the
  page: Apply the text is `POST /api/owl/import`, the platform's one reader; the SHACL beside it is the town's and
  only read), `stop-linkml` (the stop's form as a LinkML schema and data, written by the server's `linkml-export`
  job from the live rows; the data is edited on the page and Apply the text is the `linkml-import` job, the same
  two jobs the header's More starts; the schema is read) and `stop-file` (a stop whose form is a file worked on in a
  tool of its own).
- The line's words are `line-*`, `stop-*`, `brand*` and `app-*` in `PageTexts`. The campaign's words (the drinks of the
  coffee post) never appear in the app.
- **A job that takes a file may say what the file is after its kind** (`linkml-import?name=data.json`):
  `RulebookAdmin.jobs` finds the job by the kind alone. Until 2026-12-08 it looked the whole address up, so the
  header's own Import LinkML data ran the job, showed an error and never loaded the result.
- `node --test testing/app/stops-page.test.mjs` holds all of it in headless Chrome.
- **`node --test testing/app/lap.test.mjs` is the lap** (several minutes): from Start blank, one change at each stop,
  made the way that stop makes it, and after EVERY change the ontology's OWL, the concept form's LinkML data and the
  town's workbook each go out and come straight back with no error and nothing changed. A stop that gains a way to
  change the town gains its step there; what a stop cannot do yet is a `todo` in that file with the reason, never a
  gap. Run it before a change to an export, an import, `FORMS`, `sdlaf.mjs` or either rulebook's facts is pushed.

- **The street's day is the world's clock (2026-12-23; Family Fair film: the sky went to night while the world's clock read 15:08)**: a world with a clock (`view.clock`, running or stopped) tells the street the hour (`uOfHour`, the inverse of `hourOf`, in `scene/clock.js`; `worldNowOf` for the moving reading); the sky, light, wall clock and people follow it. A day taken in hand (the picker's speed, Morning/Day/Evening/Night, `setTime`, `jump`, `setPace`, `resume`) is the street's own (`byHand`), as is any world with no clock. `testing/app/street-sky-follows-world-clock.test.mjs`. The graph shows whoever the pointer is on as though picked, and the street no longer moves under a still pointer: a test that lets go of somebody moves the pointer off them (`street-settings`).

- **Where people live is the world's (2026-12-25; owner: "I want whatever the RIGHT answer is - and do not want to do anything later")**: the paragraphs
  above that say `plan.js` decides who lives with whom, numbers houses or picks a house "at random", and that `street.js` marries somebody dropped on a
  house, are history. A home is a House of the world (platform class `House`, disjoint with Person), its number and street stated of it (`houseNumber`,
  `onStreet`); `hasHome` (stated) is under `keepsHouseAt`, which is under `livesAt`, and the rulebook concludes the rest with two chains that begin FROM a class:
  `spouseHome` (lives at their spouse's home: `isSpouseOf` then `hasHome`, from `HasNoHomeStated`) under `keepsHouseAt`, and `parentHome` (lives at a
  parent's home: `isChildOf` then `keepsHouseAt`, from `ChildAtHome`: `HasNoHomeStated` and `NotAParent`, closed world) under `livesAt`. Every link
  goes from a person to a house, so nothing links a person to themself. The chain from a class is rulebook-to-ontology's (v2026.12.25.1123,
  `PropertyAxioms.From`). Two designs came before it the same day: a chain whose head is one of its own links (makes their home with, then lives at),
  whose closure rulebook-to-owl cannot write (`StepFrom is not a relationship`); then a transitive person-to-person `homeWith`, which HermiT, handed
  the memberships the tables hold of the closed-world classes (`app/lib/owl.mjs`), read as two spouses with no home each making their home with
  themself (a self link the tables never conclude, in a world past the step-by-step size, where the rows with it stated cannot be computed). No class
  here may intersect a class whose membership reads these links (a domain of Person on them made Person read `parentHome`): `livesAt`,
  `keepsHouseAt` and the two chains have no domain, only the range House. rulebook-to-postgres cut a memo table's name at 63 characters without
  making it unique (two counts of one long link were one table: `duplicate key ... erb_memo_..._pkey`); it ends a longer one in a hash since
  v2026.12.25.1515 (`MemoLongNameTests`). The owner's address ruling (2026-12-13, "we can put anyone in the same house by just explicitly setting
  their address") is a stated `hasHome`; "every house has a number" is each House's stated number, and a new home made on the street (the empty lot)
  takes `Graphs.NextHouseNumber` (`{ op: 'home' }`). A child of parents in two houses lives at both and is drawn at the first in the world's order.
  Dropped on another house a person is asked what is true (their home; a spouse there); dragged out, which stated fact to take back; the world
  reports a marriage of a parent and child (the `disjoint:isParentOf~isSpouseOf` axiom). Every sentence the street shows is a `WorldTexts` row
  (`street-*`). A saved world's or an old file's addresses are read as homes (`upgrades.mjs`). Bremen and the other Town worlds state their homes, so
  they stay step by step (candidates.mjs: no candidate a stated fact rules out, and a world's size is what one kind of link can join). The step-by-step
  form holds no candidates for a chain from a class, nor for the kinds only it makes true (`spouseHome`, `parentHome`), as it holds none for a
  carried kind: a home somebody follows is the tables' conclusion alone, and a world stays step by step when a child with no home stated is added (her page's
  rounds, `rounds.test.mjs`).
  `node --test testing/app/street-homes-are-the-worlds.test.mjs`.

## The row of tabs scrolls, the graph's card stays whole, and the graph at phone width (2027-01-01)

- **Every tab keeps its name.** Owner, of a header that read 1 Graph, 2, 3, 4, 5: "they should probably always be expanded and then scroll ... we don't want
  anyone to have to click through 5 tabs to find what they want." The tabs are one row that scrolls sideways (`stops.css` `.line-stops`), the tab shown is
  brought into sight when the line is drawn (`line` in `admin-shared.js`), and the + stays at the end of what is in sight. Until then a band under 1180 px
  showed a tab as its number. Test: `discuss.test.mjs`, "when the line narrows every tab keeps its name".
- **The first tab is never out of reach.** The row is scrolled no further than the tab shown needs (not at all when it fits), worked out afresh when the row or
  the window changes size; a wheel or a drag takes it back to the first tab, and its left edge fades while there is more that way (`scrollingRow` in
  `admin-shared.js`). Test: `tabs-row-scrolls.test.mjs`.
- **The graph's card is whole in the window.** Owner: "The Graph editor popup cards often scroll off the bottom of the page. Let's make those movable and
  resizable. It should remember the size with a max width/height. Ultimately - it can never get clipped." It was placed once, when it opened, and a fold
  opened in it grew it past the window's foot (270 px past, in the test). `wholePop` in `graph.js` puts it back inside whenever its size or the window's
  changes; a grip along its top moves it; its corner sizes it (the browser's own resize grip) and that size is kept in the browser (`worlds.graph.card.size`)
  for the next card, never more than the window has room for. The card in a frame of its own (`?frame=card`, beside a picture) is moved by the page around it
  as before. Test: `graph-card-stays-whole.test.mjs`.
- **At phone width** (found while a film was made of the graph 560 to 600 px wide) the hint over the unlinked is laid in as many lines as the picture's width
  needs, with the unlinked under its last line, and "Nothing is concluded yet" starts inside its list. Test: `graph-narrow-page.test.mjs`.
- **What the graph has to say lies over the picture.** "Cora has joined the world" stood in a bar above the graph, and when it went the graph jumped up under the
  pointer. `graph.js` puts the header's tray into the picture's own place of the page's grid (`framed.css`, top left, the pointer goes through it), in the
  graph alone and beside a view. Test: `graph-message-moves-nothing.test.mjs`.

## Five faults from filming a world built by hand (2027-01-01)

- **A popup of the Street opens when the pointer moves onto the thing.** A browser says `pointerover` when a thing is drawn under a pointer that lies still, so the page opened with "Where they
  live is not known" already up. `street.js` opens it on a real move (`lastMove` in `scene/pencil.js`, which the pencils use too), and closes it when the pointer leaves the page's frame as well.
  A finger's press still opens it. Test: `street-hover-needs-a-move.test.mjs`.
- **A − or + that was pressed stays under the pointer.** The popup stays where it is from the press until it goes, without its arrow once the school is drawn elsewhere; it does not follow the
  count to its new place. Pointed at again, the count has it beside it. Test: `street-pressed-control-stays.test.mjs`.
- **Whoever is held is drawn above the rest of the street**, whole, in a layer of its own (`held`), until the world has answered the drop. Standing where a school's wall is used to clip them to its
  windows, and somebody on the bus stayed on it while they were dragged. Test: `street-held-above-everything.test.mjs`.
- **A menu between two things offers the kinds of fact that fit them**: `WorldTools.statable` with `WorldTools.fitting`, asked by the graph, the Street and the Board. Somebody known only as a Person
  may attend a school (Student is a kind of Person); nobody is a House. The graph no longer offers a kind that narrower kinds or a chain make true (lives at), which a card still can. A transitive
  kind made by hand is offered. Test: `link-menu-fits-the-ends.test.mjs`.
- **A spouse taken in for the Street comes with "lives at their spouse's home"**, and a parent with "lives at a parent's home". The rule is `definitionOf`'s (`terms.mjs`): a kind that a chain works
  out beginning with the fact comes too, when it is a narrower kind of one the same widget draws (lives at). Over the catalog of this date that is these two and no other view's. It comes only where the
  world lacks it and nothing it needs is kept out or is the name of a thing there; the fact is stated either way. The classes on the way (has no home stated) start hidden, as in the built-in
  worlds. Test: `street-spouse-brings-the-home.test.mjs`.
