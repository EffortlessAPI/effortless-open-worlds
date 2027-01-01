# Effortless Open Worlds

This project follows the Effortless Rulebook (ERB) methodology. Load the `effortless-orchestrator` skill first.

This file says how the project is NOW, and is kept short on purpose (`testing/app/working-notes.test.mjs` holds its size and
that every file it names exists). How each thing came to be, with dates and the owner's words, is in [notes/](notes/README.md):
read the note for an area before changing it. A new ruling goes here in a line or two, and its story in the note.

## What this is

An editor for open worlds. A world is facts somebody stated, rules that conclude more, views that show them, and engines that
compute them (generated TypeScript, Postgres views, OWL and SHACL rules), all of it rows of one rulebook. A world has a type:
Town, Administration (the platform's own catalog, as a world), Process, Garages and Pizza so far. The product a person uses is the **Open World
Editor**; the project is **Effortless Open Worlds**. "Town" is the word for a world of type Town only.

The README is the front page (under 12,000 characters, held by `readme.test.mjs`) and `docs/` the public detail, every page of
it linked from the README. `notes/` is working notes for whoever changes the code.

## The shape of it

- **One stored rulebook**: `effortless-rulebook/effortless-rulebook.json` (the ontology form). A version, Undo, a world file laid
  over the build: all are its stored rows. A rule is a row (an axiom, a rule's switch, a class definition), never code.
- **The world as tables is written from it by the platform**, never by hand: `world-tables/` at build time, and for the live rows
  on request (`app/lib/tables.mjs`, `tables-engine.mjs`). Every property is a table, every conclusion a formula, a transitive
  rule a `closure` field. What a page shows is what the tables conclude, on the engine the request names.
- **A world is one file**, `worlds/<id>.world.json`; `app/lib/worldfile.mjs` is the one mapping both ways. The built-in worlds are
  rows of `WorldTemplates`. The platform carries what it does not model (`IsCarried`): nothing is dropped because nothing draws it.
- **A page asks `GET /api/world` and changes the world with `POST /api/world/edit`**, each change said as the fact it is. A page
  names properties and classes, never a table. A test does the same through `testing/app/world.mjs`.
- **The app holds no rules.** If a page needs code that decides something about facts, the rulebook is missing a field. Words a
  person reads are rows (`WorldTexts`, `PageTexts`). What a picture draws is what the catalog says its visualizer implements.
- **`app/server.js` is wiring only**: it mounts each area's routes (a file of `app/routes/`) in the order they were always registered,
  which is behaviour; what the areas share (the rows, the engines, the write queue, the files) is `app/core/` (`server-is-wiring.test.mjs`).
- **Every view is a visualizer of the catalog** (`worlds/administration.world.json`, read by `app/lib/catalog.mjs`); a world names
  its views (`__meta__` `world-views`). A visualizer is an editor: a gesture on the picture is one change of the world.
- **A view's terms can be taken into a world of any type** (`GET /api/world/terms`, `{ op: 'bring', terms }`, `app/lib/terms.mjs`): which terms a view draws is
  the catalog's say, what a term is, is said by a type's taxonomy or a built-in world's file, and it is laid through `grow.mjs`. Never define a term a second time.
- **A saved world is read in today's words**: when the platform renames something a saved version's rows say (a page's address,
  a table), an entry of `app/lib/upgrades.mjs` brings those rows level as they are read; nothing is written back. A page, a route
  or a file of before gets no alias anywhere (`one-app.test.mjs`).
- **A world can grow into a bigger one of the same terms** (`growsInto` in its file, `{ op: 'grow', into }`, `app/lib/grow.mjs`): everything it had is
  kept, what the bigger world has is brought, and a term the two say differently refuses it by name. Never merge a differing term.
- **Open world**: a fact is TRUE or not known, never FALSE. No rule concludes a self link (decided; do not offer to change it).
  "Only" is concluded of an individual where a closure is stated (`Things.ClosedProperties`, a world file's `closed`), and an
  open world's "not" (`NotIn` without `IsClosedWorld`) only where it is proven: `worlds/README.md`, "Classes the world works out".
- **`app/platform/` is this repository's own Python** (the ontology form, its OWL writer, the live engines). Nothing outside the
  repository is read (`standalone.test.mjs`). The hosted Effortless tools are free and open: run them, never avoid them.

## It scales, and how

Measured by `testing/scale/scale.test.mjs` (`SCALE_BIG=1` for the largest): a world of 1,025 individuals answers within ten
seconds of a change on each of the three engines, and they agree cell for cell.

- **Two forms, on purpose** (owner, 2026-12-22: the small-world form "is part of what we are demonstrating here. A big part").
  A world of at most `__meta__` `step-by-step-reasoning-up-to` individuals (12) keeps every candidate fact and rule application
  as rows of the stored rulebook (`Statements`, `Firings`, `DisjointChecks`; `app/lib/candidates.mjs` is their one generator)
  and reasons over them in rounds: the conceptually friendly form, and the default for a small world on every engine. Never
  delete it or make it optional. Its price is size (6 MB for ten individuals, growing with the cube).
- Past the threshold there are no candidate rows: the stored rulebook holds what was stated, and the tables hold the
  conclusions. The two forms are held to each other by `testing/tables/world-tables.test.mjs`; where they differ, the tables
  are right.

## Building, running, testing

- **Build with `tools/build.sh`, and nothing else.** `effortless build -id <step>` runs every step, the database reset with it.
  From a session's shell: `export PATH="/usr/local/bin:/usr/local/share/dotnet:$PATH"` first (the CLI is a .NET program; the
  tests need the `python3` that has `psycopg2`, `rdflib` and `owlrl`).
- **Never edit a build output**: `world-tables/`, `effortless-*/`, `postgres-bootstrap/`, `ontology/`, `linkml/`, `explainer/`,
  `concept-rulebook/`, `app/public/rulespeak/`, `app/public/world-docs/`. Fix the rulebook, or the tool that wrote it.
- **Tests run on demand**, the one that covers the change, before a commit. `node testing/run-all.mjs` runs every file one at a
  time (`--under 30` the quick ones, `--red` the ones red in the record, `--record` writes `testing/test-record.json`, which says
  what is green and how long each takes). A new test file is recorded when it is written (`--unrecorded --record`; `test-record.test.mjs`
  fails while one is in no record). A test of behaviour starts from the tests' own world (`worldHub()`, `startApp` in
  `testing/her-app/lib.mjs`), never from version 1; a temporary folder is `tempDir(prefix)`.
- **No push starts the tests** (owner, 2027-01-01). They run when a pull request into main is opened and once a night, in parts on machines of their
  own (`run-all.mjs --shard 2/4`): the quick ones by `.github/workflows/tests.yml` (`--under 30`, logs in its `test-logs-<part>` artifacts). Here, run
  what covers the change, not the suite. A wall-clock limit in a test is times
  `SPEED_FACTOR` (1 here, 2 there); never raise a limit for this machine.
- **The slow ones** are `.github/workflows/nightly.yml` (`--over 30`, then `session-tests/run_all.py`, with Docker's ROBOT image, Java and the
  global CLI). A red there is a file to fix, never to skip.
- **On this machine you may always stop, build, test and start the app** (`./start.sh`, in the foreground, port 43210). An app a
  session starts has no chat (no `ANTHROPIC_API_KEY`: never read or set it): say so, and let the owner restart his own.
- A published stage's database is production: nothing in it (schema, rows, restart) without the owner's yes. Publishing the site itself is approved
  (owner, 2026-12-31).
- **The films are made from this checkout's commits, and borrow its installed packages.** The videos repository serves each film from a
  pinned commit of this one (so a rename here never changes a finished film), and starts that pinned app with the `node_modules`
  folders of this working tree: do not delete or reinstall them while films are being made.

## Committing

- The checkout is on the Loops line, `effortless-loops-talismans-towns`. Commit only your own files, by name; several sessions
  and Loops write here. Push with `tools/push-with-loops.sh`; main takes the branch only by "Squash and merge" of its pull request.
- After a change to the app or a build that a published house must see, the copy's image is published (`world-copy/publish-image.sh <tag>`, no need to ask; it
  tags the commit `image/<tag>`, which is how an earlier one is published again) and its tag named in `effortless-app.json`.

## Say "not known isn't no" sparingly (owner, 2026-12-31)

In narration, pages, docs and replies, do not present the open-world assumption ("that isn't a no", "it's not known until somebody
says") as a revelation. To people who work in open worlds it is as trivial as the sun coming up; to anybody else it is an abstract
sentence. Say it only where something on screen turns on it, in that example's own terms (Tomas hasn't voted yet), and never as a
film's payoff or closing line.

## Nothing borrowed

No file names somebody else's characters, show or picture site (`no-borrowed-names.test.mjs` reads every tracked file; never add
to its lists to make a mention pass). A screenshot that shows them is never committed. Every term is in this repository's own
namespace, `https://effortlessapi.github.io/effortless-open-worlds/ns/<type>#`, published from `docs/ns/` by
`tools/publish-namespace.py`. Never present a page as the original explainer's author's, and never copy her prose.

## Names that still say something older

Kept until the owner says otherwise, each a name outside this repository's files: the Loops branch
`effortless-loops-talismans-towns`, the Control Plane GVC, the copy's image and its service account, the sign-in tenant.

## A domain's terms live in a namespace of the domain (owner, 2026-12-25)

Every domain has a namespace named for it (`garages`, `kitchens`, `railways`, `process`...), and the terms of its worlds are minted there, never in `towns`. `towns`
(`ns/towns#`) is a legacy reference, from when every world was a town: a new term, class, property or widget binding never goes into it, and the namespaces of the
existing domains move out of it one domain at a time (a rename of a domain's namespace is a migration of its IRIs in the worlds, the catalog, the published pages and
the tests, done as one change with its tests, never by hand). Until a domain has moved, its terms still read `towns#`: that is what is old, not what to copy.

## Formula traps (all three engines must agree)

- Arithmetic on a blank, and a lookup through an empty link: guard both (`IF({{Holds}}, 100000 + {{Key}}, 0)`); the OWL rules
  leave them blank where Postgres and TypeScript coerce.
- A yes/no value's blank is tested as `CONCAT({{X}}, "") <> ""`, never `{{X}} <> ""`.
- `HOUR()` is not translated by rulebook-to-typescript: compare instants with `DATETIME_DIFF`.
- Never cache a value that reads the clock. `NOW()` is the world's own clock, pinned per look on every engine.

## "Town" was the platform's word until 2026-12-22

The notes below, the older plans and the git history say "town" where the platform now says "world": a route under /api/town is
under `/api/world`, a file towns/(id).town.json is `worlds/<id>.world.json`, the table TownTexts is `WorldTexts`, the module
townfile is `worldfile.mjs`, TownTools is `WorldTools`, the folder town-tables is `world-tables/`, and so on. Read them that way. What still says town on purpose: the type `Town`
and its namespace (`ns/towns`, prefix `towns`), Town Hall and its words, the names of worlds and of things in them, a world's own
description of itself, and the names outside the repository listed above. A new name never says town for "any world".

## Notes, by area

| Before changing | Read |
|---|---|
| the stored rulebook, the tables, `/api/world`, class definitions, the Rulebook view's editor | [notes/one-rulebook-and-its-tables.md](notes/one-rulebook-and-its-tables.md) |
| a world file, carried kinds, which kinds a world holds, the tests' world | [notes/worlds-are-files.md](notes/worlds-are-files.md) |
| a visualizer, the views row, a hosted visualizer | [notes/visualizers-and-views.md](notes/visualizers-and-views.md) |
| the engines, candidate rows, rounds, what the app may compute | [notes/engines-and-reasoning.md](notes/engines-and-reasoning.md) |
| OWL, HermiT, Excel, LinkML, the concept form | [notes/owl-and-formats.md](notes/owl-and-formats.md) |
| Save, versions, home, addresses | [notes/versions-home-and-addresses.md](notes/versions-home-and-addresses.md) |
| comparing two versions, what a version says of itself | [notes/comparing-versions.md](notes/comparing-versions.md) |
| a derived value, the world's clock, the Fair's timing | [notes/derived-values-and-the-clock.md](notes/derived-values-and-the-clock.md) |
| Administration, the catalog | [notes/administration-and-the-catalog.md](notes/administration-and-the-catalog.md) |
| sign-in, a person's engine, the copy's image, the database reset | [notes/the-front-and-engines-of-ones-own.md](notes/the-front-and-engines-of-ones-own.md) |
| the street, the graph beside a view, the pages of a view | [notes/the-street-and-the-stops.md](notes/the-street-and-the-stops.md) |
| the Fair's turns and its board (a design, 2026-12-22) | [notes/the-fair-turns-and-its-board.md](notes/the-fair-turns-and-its-board.md) |
| the HermiT validator, who vouches for a line, Ask HermiT | [notes/the-validator.md](notes/the-validator.md) |
| a Pizza world, the Pizzeria, the Class tree, a pizza's stages and the Orders board | [notes/the-pizzeria.md](notes/the-pizzeria.md) |
| a railway with engines and bridges, the Control room, the film about one | [notes/railroad-open-world.md](notes/railroad-open-world.md) |
| the graph as a world builder (a design) | [notes/the-graph-as-a-world-builder.md](notes/the-graph-as-a-world-builder.md) |
| the header, Save and Undo, the editors, files taken in | [notes/project-rules.md](notes/project-rules.md) |
| names, the namespace, standing alone | [notes/names-and-standing-alone.md](notes/names-and-standing-alone.md) |
| (what is gone: the hand-written model, the four tabs) | [notes/history.md](notes/history.md) |
| (the two plans this was built to, closed) | [notes/towns-plan.md](notes/towns-plan.md), [notes/service-plan.md](notes/service-plan.md) |

`PLAN.md` is what is open, and only that. `FINDINGS.md` is the digest of the session this began from.

## Effortless Loops

This project is also worked on in Effortless Loops: @LOOPS.md

## Prose about the product: two numbers go loose, and nothing hedges (owner, 2026-12-31)

This covers page copy, READMEs, FAQ answers, film narration, and a session's own replies and reviews.

- A count of example and toy projects becomes "dozens of examples". A count of execution substrates becomes "over a
  dozen substrates". Those two and no others: other measured figures (values graded, scores, dates) stay.
- No sentence says what a result does not show, prove, claim or certify, and none grades our own product ("kept as a
  demonstration", "this narrow comparison", "the build runs, and nothing more is claimed"). A result is a row in a
  results table, with its date.
- The six large examples are the ones that go deep. ACME is there for breadth: a toy on purpose, built to each engine.
- No selling language either. In a review or a reply, do not report the difference between a loose count and an exact
  one as a finding, and do not praise candour.
