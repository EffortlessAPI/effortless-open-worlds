# A world is a file, and holds only its own kinds

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## A town is a file, and the platform carries what it does not model (2026-12-17)

Owner, 2026-12-17: the towns are data, never part of the platform ("ZERO references to any trademark IP in the public
repo"); "the rulebook stores all facts even if it does not model them beyond that"; and the three layers below must be
"REALLY PEDAGOGICALLY obvious". `towns/README.md` is the contract (the format, what the platform understands, what makes
a good town); `TOWNS-PLAN.md` is what is still to do.

- **A town is one file**, `towns/<id>.town.json`: who and what is in it, the facts in the order they were said, which
  rules are on, the settings, the portraits as descriptions (an emoji, typewriter characters, the parts of a face, a
  building: `app/lib/portraits.mjs` draws them, and the description rides inside the picture so it goes out again). It
  holds no rule. `app/lib/townfile.mjs` is the ONE mapping: `townRows(file, hub)` lays a file over this build as a whole
  version's rows (over `layTownInto`, the same function a copy of the site is handed its town by), `townFile(ws)` is a
  town's rows as its file again, `drawTown` draws a town that begins by chance. Never read or write a town file anywhere
  else, and never make a town's rows by hand.
- **The built-in towns are rows**: the rulebook's `TownTemplates` (id, label, what it is, its file, `IsDefault`,
  `IsRandom`). Bremen Musician Town is the default: it is version 1 of the rulebook files (`node tools/lay-town.mjs`,
  then build) and what a new person starts with. The others: St. Petersburg (Tom Sawyer, public domain), Plainville
  (drawn by chance each time), ASCII Town, Emoji Town, and Transitive Town (2026-12-19: five generations with only the parent links stated, so every
  ancestor is the Transitive rule's; four parent links from top to bottom is as far as three rounds reach, `transitive-town.test.mjs`). Home offers them under "Design a new town" (`GET /api/home`
  `templates`, `POST /api/towns {from: 'town:<id>'}`), takes any other town file dropped on the page
  (`POST /api/towns/import`), and gives each house back as a town file (`GET /api/houses/:key/town-file`). The admins'
  towns are offered after the built-in ones, as before. A new built-in town is its file and a row; never a name typed
  into code.
- **The three layers.** (1) The town file says everything true of the town. (2) The rulebook understands some kinds of
  fact and CARRIES the rest: a class or a kind of fact the platform does not have is a row like any other marked
  `IsCarried` (`Things`, `Properties`; the town model's `PropertyDefinitions` and `OtherProperties` say it too), its
  facts are stated like any others, and a carried kind of fact arrives out of the town's ontology (`IsOutOfOntology`:
  kept, none in effect, one tick away in the Town panel's group "Carried with this town"). No rule, table or drawing has
  to know a kind for a town to be whole, and it goes out again with the town. (3) The street draws some of what the
  rulebook understands: a thing stated to be of a class it has no drawing for (a Courthouse, a Bandstand) is
  `plan.others`, LISTED at the side as what it is ("In town, not drawn") and never drawn as a person, a house or a
  school; somebody who is of such a class and a person (a Teacher) is a person. Never make the street guess what a
  thing is, and never drop a fact because nothing models it.
- **Towns stay small, and a carried kind is free.** Every pair of individuals is a candidate row for every kind of
  link the platform models, and every triple one for each two-premise rule; each statement counts its rule applications
  in every round, so the work grows about as the fifth power of the town's size. The first town was 8 individuals (486
  statements); at 15 with three carried kinds it was 2,400 statements and 7,600 rule applications, and `compile-rulebook`
  and `rulebook-to-xlsx` timed out (2026-12-17). So a built-in town is **at most 10 individuals, people and places
  together** (`town-files.test.mjs` holds it), and a carried kind of link has NO candidate rows (`candidates.mjs`): only
  what is stated of it is a row, so a town carries any number of kinds at the cost of their facts. No rule concludes
  anything for a carried kind, its `symmetric` included. (Later: the tables do, once the kind is in the world's ontology, and a small
  world that has one in its ontology is read from its tables (`fromTables` in `app/lib/owl.mjs`). The stored rulebook still holds no candidate rows for
  it; `world-tables.test.mjs` holds those links to the reasoner and everything else to the stored rulebook. Do not give a carried kind candidate rows to
  make the two forms agree.)
- **Somebody else's town** (a show's, a film's) is a file outside this repository: `towns-local/` is git-ignored,
  and such a file is dropped on home like any other. Nothing of this repository may name it.
- **A setting is asked for only while what reads it is on** (owner, 2026-12-17: "the dialog box will get simpler until
  the big school specifically is enabled"): "A big school has at least N students" is in the graph's gear and the Town
  panel only while Big school is ticked, at the FOOT of the box, so ticking it moves nothing above. Which pick reads
  which setting is a `PickLinks` row of the town model (`defined:isA:BigSchool|reads|setting:BigSchoolMinSize`), never
  a name in the page (`settingsHtml` in `sdlaf.js`). `testing/app/big-school-setting.test.mjs`.
- **The project's names follow its folder** (`talismans-towns` since 2026-12-17): the app's database is
  `erb_<folder>` (`erb_talismans_towns`; `app/core/env.mjs`, `start.sh`, `tools/build.sh`, `effortless.json`) and the
  concept file is `<folder>-concepts.json`. Until this date the folder had been renamed while `start.sh`, the build
  script and the build steps still said the old names, so the build reset one database and the app read another. The town model's
  folder is `town-model/` and its database `erb_town_model` since 2026-12-18 (owner: "keep going"; it was the last name inside the
  repository). Still under the old name, each a production name that needs the owner's yes: the Control Plane GVC, the copy's
  image and the sign-in tenant (the Loops branch is `effortless-loops-talismans-towns` since 2026-12-19).
- **What a job makes is in a folder of the running app's own** (`.run/<port>/<kind>`, `freshDir` in `app/routes/formats.mjs`). Every app
  started from this folder (the owner's, the Loops preview, each app a test starts) shared `.run/<kind>` until
  2026-12-17, and each job began by emptying it: a test's export emptied the folder under the owner's app between
  "exported" and the download ("It SAYS that it has downloaded the excel doc - but there's never actually a file").
  Never keep anything a person is about to fetch where another running app writes.
  `testing/app/exports-are-each-apps-own.test.mjs`.
- `node --test testing/app/town-files.test.mjs` holds the files, the round trip, what is carried and the default;
  `testing/app/street.test.mjs` holds "a thing of a class the street does not draw".

## A world holds only its own kinds (2026-12-21)

Owner, 2026-12-21: "in all of these videos/examples, can we get rid of all the unused predicates like families, parent of, grandparent of, etc.
Those are all from the first town's ontology ... they just clutter up the board. Remove them from the templates themselves."
`app/lib/world-kinds.mjs` is the ONE place that says which of the platform's kinds (is parent of ... has role; Person, Building, School, Student;
the school's defined classes) a world holds, and it is called by the three places that need it: `townRows` (lay time: which platform kinds a file's
world has in), `townNow` in `app/core/state.mjs` (the view every page reads: hidden kinds are left out of `properties`, `classes`, `definitions` and `kinds`,
so the gear, the graph, the Board and the + menus never list them) and `townFile` (the file out: no line for a kind the world does not hold).
- **A platform kind is the world's own** when its file says `uses: true`, a fact of it is stated (a class: somebody is of it), or a kind that is in
  needs it (domain and range, an inverse's other end, a chain's parts, what an axiom ties it to, a formula or the world's own definition reads it,
  a class's broader classes). Anything else is NOT PART OF THE WORLD (hidden); a template file does not name it in `uses`. The rows stay in the rulebook
  (the engines' tables are written from them): `{ op: 'property' | 'uses', on: true }` brings one back, and `uses: true` in a file does.
- **A world that brings no kinds of fact of its own** (a blank world, the hand-made ones) hides nothing: the platform's are its vocabulary.
- **An axiom keeps only what a kind that is in cannot do without**: an inverse's other end, and a chain's parts for the kind the chain concludes. What a
  kind is a part of (grandparent over parent), a subproperty's broader kind, a disjoint or transitive partner are NOT kept by it: switched off, unstated and
  unread, they are hidden (the Fair states parents, and lists no grandparent or ancestor; Bremen's off grandparent and ancestor are not listed either). A
  world that wants one says `uses: true` (Transitive Town: `isAncestorOf`).
- `testing/app/worlds-hold-only-their-own.test.mjs` (43456): the Garage, Kitchen, Railway, Town Hall and the brake job list no family, person-detail
  or school kind anywhere; the Fair keeps the family it states; Linden and Bremen keep theirs; the file says nothing of what is not held.
- A page that asks whether a kind is in the world must treat a kind absent from `view.properties` as OUT (`family-map/plan.js`; `family-tree/plan.js`
  still reads absent as in: change `inOntology` there the same way when its rewrite lands).

## The tests have a town of their own (2026-12-14)

Version 1 is whatever town was last made the starting point (on 2026-12-14 the owner made a six-individual town version 1, and about thirty tests that
expected Otto failed). A test of how the app BEHAVES starts from `townHub()` / `townModel()` (`testing/her-app/lib.mjs`): `testing/fixtures/full-town.json`
(her eight individuals, every rule on) laid over the COMMITTED build's two rulebook files by `app/lib/laytown.mjs`, the same function a copy of the site is
handed its town by. `startApp` uses it by default. `committedHub()` / `committed(path)` are only for a test ABOUT the committed files (the README's counts,
the files being level, what is published). A field added since the fixture was made keeps the build's own value. Never point a behaviour test at version 1.

## The Town Hall's worked-out values name their class (2026-12-25)

Found when the validator was reviewed: a person's card listed "candidates with the most votes 0", a number of the hall's, above "has the most votes yes".
A worked-out value with no `domain` is worked out for every individual, so the hall's counts were computed, as 0, for each person, ward and shop. The
Town Hall's file now says the class of each of its fourteen formulas, as the Family Fair's does: the election's counts are the hall's (`Capitol`), a
candidate's standing the candidate's (`Candidate`), a regulation's time the regulation's (`Regulation`). What the world concludes from them (Leading,
Elected, Lost, Tied, In a runoff, Passed, In force) is as it was, on the three engines. Test: `town-hall-values-name-their-class`; every test that reads
the Town Hall was run after it.

## The Ledger, a world of invoices and payments (2027-01-01)

Owner, 2027-01-01: "effectively we should be able to design a new accounting world, with customers, and payments, and invoices, and tax returns, and more - all
through th graph interface." `worlds/the-ledger.world.json` is a start on one, to open from home and go on building in the graph.

- It is of type `World`, like Hello World: no domain's taxonomy under it, every term its own, in `ns/world#`. The published page of that namespace is made from
  Hello World, so it does not list these terms. If accounting becomes a domain with a type of its own, the terms move to its namespace then.
- 23 individuals, 87 stated facts. It is past the 12 a world reasons step by step, so it is reasoned from its tables.
- Six kinds of link, each with its inverse, because a formula reads a link from the end it starts at: an invoice's payments are `isPaidBy`, a customer's invoices
  `isBilled`. The chain needs one too: a customer `isServedBy` a firm is `isLookedAfterBy`, then `worksAt`. Nobody looks after Felix, so no firm serves Felix.
- What an invoice owes is `{{amount}} - {{amountPaidSoFar}}` with no `IF` around it: an invoice whose amount nobody has said has a blank there on the three engines,
  and is neither paid nor overdue. A guard that gave 0 would call it paid in full.
- The clock stands at 2027-01-15 09:00 UTC. Invoice 105 is overdue then; set the clock to 1 February and invoices 103 and 106 are too.
- A file cannot name a picture of the library (the `Pictures` table), so each portrait is that row's description, copied, as choosing a picture on a page does.
- Its `WorldTemplates` row comes before the older worlds at home, and so does the railroad's now: that row had gone in last, and `home-templates-order` was red for it.

Test: `testing/app/the-ledger.test.mjs`.
