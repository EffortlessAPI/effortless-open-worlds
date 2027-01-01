# Plan

What is open, and only that. What was done and why is in `notes/` and in the git history; how things are is `CLAUDE.md`.
A line leaves this file when it is committed, pushed and green in `testing/test-record.json`.

## Needs the owner's yes (production)

- **Publish what is here.** The last release is of 2026-12-27 20:01 UTC, before the fixes and the sign-in's words of 2026-12-27 and 28.
- **The address `effortless-open-worlds.eapi.my`** answered nobody on 2026-12-28: its own DNS records were gone (the platform removes them
  only when the name is released). The ontologies site's buttons lead there.
- **After more work on the app or a build**, the copy's image is made again (`world-copy/publish-image.sh <tag>`, then the tag in
  `effortless-app.json`) before the next publish: an image and a site of different builds do not work together.
- **Names that still say something older**, each outside the repository: the Loops branch `effortless-loops-talismans-towns`, the
  Control Plane GVC, the copy's image name and its service account, the sign-in tenant, the stage's Secret `TOWN_COPY_CPLN_TOKEN`.

## Open, no yes needed

- **The Railroad Open World, the film**: all 21 scenes are filmed with the Mac's voices. Sound effects, real voices, the thumbnail and the final render are open (`notes/railroad-open-world.md`).
- **The Valley Line's worlds still say `towns#`**: their terms move to `railways`, where the Railroad Open World's are.
- **A film of Four Generations** (54 individuals): ancestor and grandparent brought in on camera, 477 conclusions from 123 facts.
- **The rulebook editors for an admin's world in the site itself** do not run: the front answers `/editor/...` before it knows who asks.
- **Sign-in on a stage**: the Sign in button's link (`login_url`) once the site has its address.
- **The chat's key inside a copy**, as a Secret.
- **Server code that decides something about facts** (found when the server was split into files, 2026-12-23), each a field the
  rulebook is missing: `sameValue`, `unwornPortrait`, the no-self-link check and the clock's top speed in
  `app/routes/world.mjs`; the `applies_to` words in `app/routes/discuss.mjs`; `saidByTables` in `app/core/rows.mjs`.
- **Two `fill` functions that differ**: the one in `app/core/rows.mjs` writes the word "undefined" for a value nobody gave, where
  `app/lib/explainer.mjs`'s throws. Making the first strict needs its callers read first.
- **`layHere` writes twice** (`app/core/state.mjs`: the lay, then the changes over it): when the second fails the first stays.
- **A late answer can be drawn over a newer world on every page but the graph**: each visualizer asks `/api/world` itself and draws
  whatever comes back. The graph drops an answer older than the one drawn (`rowsAt` and `boot` in the answer, 2026-12-23,
  `world-answers-in-order.test.mjs`); the others need the same, from one shared loader.
- **Three page tests are red on GitHub's runner and green here** (the run on aa97704, 2026-12-24: 202 of 206 files): `portraits`
  (the world says Dax wears the image at an address and his card still shows the portrait before), `save-flow` (a text typed on a
  stop is not taken in before Save) and `explainer-badge-waits` (the hover card stays open after the pointer leaves). Not explained;
  each file's log is the run's `test-logs`. `card-values-readable` failed there once (a date box 6 px too narrow: fonts).
- **The generic import does not reason over nested class expressions**: the Pizza ontology through `ontology-to-rulebook` concludes
  none of its 163 classifications (`session-tests/pizza-imported/`, construct by construct). Since 2026-12-25 a world says a union,
  "only" with a closure, an open world's complement and a nested restriction as rows, held to HermiT (`worlds/README.md`), and the
  tool reads those shapes from a file when every filler is a named class. Still open: the Pizza file's own shape, where a filler is
  itself an expression (`hasTopping only (Cheese or Vegetable)`), a closure stated of a class and not of an individual, and
  `rdfs:subClassOf` of a restriction. The numbers in that folder's README were not measured again.
- **A closure is not yet everywhere a fact is** (closures: `worlds/README.md`, "Classes the world works out"; 2026-12-25). It is
  stated and taken back through `POST /api/world/edit` (`{ op: 'close' }`), the world file, the OWL file and the tables. Not yet:
  comparing two versions says nothing of a closure stated in one and not in the other (`app/lib/compare.mjs` reports an individual
  only when it is in one version alone); the conversation has no tool that states one; and only the Pizzeria draws one (the graph
  beside a stop and the Board show what follows from it, and a broken one as a contradiction, and have no switch for it).
- **`testing/answer-keys` is of 2026-12-19.** It still names the tables of before the rename (`town_texts.json`), and lacks every field added since
  (`Statements.IsOnRecord`, `OnRecordUnit`, `Properties.CountOfStatedFacts` among them). Nothing in this repository reads it: it is the answer key of
  the platform's conformance harness (effortless-rulebooks `orchestration/regenerate-answer-keys.sh`, graded by `scripts/run-conformance.py`, whose
  record `tools/results.mjs` publishes as "Graded 2026-12-18" in `docs/checks.md`). Bringing it level writes every computed value of the stored
  rulebook again and the instant they are as of, then a build and a grading of every engine: to be run when nobody else is changing the rulebook.
- **Scale past 1,025 individuals in one ancestor line**: at 2,049 Postgres and the OWL rules take half a minute
  (`docs/checks.md`, Scale).

## The Pizza worlds, the Pizzeria and the Class tree (owner, 2026-12-25; built: `notes/the-pizzeria.md`)

- **A kind of link with one value is not written as a functional property.** A pizza has one base and a topping one spiciness on
  the page (`single`), and the OWL says nothing of it, so HermiT would accept two bases. A teacher of the exercise expects
  `owl:FunctionalProperty`.
- **What follows from being of a class cannot be said.** The exercise says a real Italian pizza has only thin and crispy bases: a
  subclass axiom with "only". A definition says what makes somebody a member, never what a member must then be.
- **A Pizza world's OWL still names the platform's first kinds** (`pizza:Person`, `pizza:isParentOf`, `pizza:BigSchool`), though the
  world holds none of them and no page lists them: the export writes every row of the rulebook. The Garages export does the same.
  It goes with moving each domain's terms into its own namespace.
- **A third picture**: the menu as a card for a projector, each pizza a line with the classes it earns.
- **A world grows into a built-in world only** (`{ op: 'grow', into }`, `app/lib/grow.mjs`; 2026-12-26). A world file a person brings cannot be grown
  into yet: the growth itself takes any two files, and the route reads its target from the rulebook's `WorldTemplates`.
- **The Street's own gear does not offer a growth.** The offer is drawn by the world bar's gear (every other visualizer, and the Graph view). The
  Street draws its gear itself, in its Ontology half.
- **A growth is compared row by row.** Comparing two versions lists what a growth brought as its classes, kinds of fact and facts, with no line that
  says the world grew into another.
- **Pizza Bites has no oven of its own.** Twelve individuals are the film's cast, and an oven would be the thirteenth. The oven that holds so many
  pizzas (`Oven`, `holds`, `FullOven`) is the shop's, and comes with growing.

## The HermiT validator (owner, 2026-12-24; built and reviewed by use: `notes/the-validator.md`)

Built, reviewed, pushed and green (`validator-answer`, `validator-page`, `hermit-anywhere`): the view, its server, the header's Ask HermiT as a window.
The review's findings and what changed are the last sections of the note. Open:

- **The owner has not looked at it yet.** It is on this machine once the app is started again (Ask HermiT on any page, or the + of the row of views).
- **HermiT could vouch for a class whose definition OWL 2 DL can say** (Big school: a least number of links; Arrived: a value on record). Today every
  defined class is the engines' to vouch for. The work is the catalog tool's (`rulebook-to-ontology` writes the file HermiT reads): the note says which
  definitions it could carry and what a least number needs (the individuals declared different).
- **A door cannot be dragged onto another** to state a link between two things that are not the middle: stating is the ring on a concluded line, a blank,
  the State a fact popup and the card.
- **The validator's parts are not tested by leaving one out of the catalog** (the page reads the catalog once, from a file).
- **A check takes one to three seconds after a change** (HermiT is a new process each asking, twice for a world with a contradiction). What is on
  record and a contradiction show at once; the green seal waits for HermiT. A reasoner kept running between askings would shorten it.
- **A published stage has not run it**: there HermiT is a Java process fetched on the first asking, and the engines' comparison needs each engine's part.
- **A view's column name over 63 bytes** is cut short by Postgres (the hosted `rulebook-to-postgres` writes it whole): the app now finds the column by the
  name as the database kept it (`cutShort` in `app/lib/engines.mjs`); the tool could shorten such a name itself, as it does a function's.

## Comparing two versions (owner, 2026-12-24; `notes/comparing-versions.md`)

Built and pushed: the answer on each engine, the page, Compare at home and on the versions page, and a version said in its own
world's words. Open:

- **A built-in world's card at home says nothing of what follows.** A person's house says its own version's count since 2026-12-25
  (`GET /api/houses/follows`, `house-says-what-follows`); a world nobody saved has no house to ask for.
- The comparison on a published front (it is computed by the front, in the schema `world_tables_compare`): not yet seen on a stage.

## Found by a frame-by-frame review of five films of the app (2026-12-24), the app's to fix once

From `series/29-open-world-shorts/REVIEW-second-cuts.md` in the videos repository; each is on screen in a film and no film can work round it.

- **A working's seconds in the lists beside the graph** ("seconds past its serving time -4800", "seconds past its due time 600": the kinds of fact a
  world marks as workings). A card folds them behind a row, and since 2026-12-26 the words under a picture leave them out, with a yes/no the world works
  out as no (`street/widgets/notes.js`, `visualizer-notes`). The lists of the counts and the lists beside the graph still write each as a number: they
  list every conclusion the world counts, so leaving one out there needs a ruling on what the count then says. (A moment is a time of day in every list
  since 2026-12-25: `moments-as-a-person-reads-them`.)
- **The OWL text's header comment** tells the reader "Change the rulebook, not this file" in a tab whose button is Apply the text, and the tab
  opens on it. The words are the catalog tool's (`rulebook-to-ontology`, `ontology_owl.py`, where the file's first lines are written; `shapes.py`
  says the same of the shapes): the app's copy under `app/platform/` is the tool's runtime and is never edited, so it is a change of the tool, its
  publish and a build here. Right for a build's output, wrong for a world's text, which the platform takes back in.
- **A world's Turtle carries another world's classes** (the kitchen's file has `towns:BigSchool`): the export writes every row of the rulebook, and
  it goes with moving each domain's terms into its own namespace (the Pizza section above says the same).
- **The Kitchen: what the driver said is not a fact of its own.** Since 2026-12-25 the van's phone says what the world holds of a call (the manager has
  been asked, the driver has been called) and the sign under it the delivery's facts, so the answer is the due time somebody then states
  (`kitchen-call-says-facts`). A kind of fact for the driver's words ("the driver said ...") is a new term, and a new term of the kitchen waits for the
  kitchen's own namespace (`CLAUDE.md`, "A domain's terms live in a namespace of the domain").
- **The Street's header clock** does not agree with the day the street is drawing (8:54 PM in the header over a morning) when the Street's day
  is taken in hand: its picker's Morning, Day, Evening and Night, its speeds, and a film's `jump`, `setPace` and `resume` run a day of the
  Street's own (a day a minute, the walk to school given more of it than the clock gives), and the header shows the world's clock. Left alone
  the Street follows the world's clock and the two agree. To agree always, a time picked on the Street has to BE the world's clock (one change
  of the world, which a film's hooks do not make today: they leave the world unchanged on purpose), and a pace the world's clock speed. That is
  the Street's day redone on the world's clock, with its 26 tests; not begun.
- **"Every delivery of the dish has a time" is the Kitchen's plan's to say, not yet the world's.** The Manager's desk says "Not known" for a dish
  whose supplier has no due time (`kitchen-call-says-facts`): `plan.js` reads it off the deliveries (`timed`). A class of the world would say it on
  every engine; it is a new term, and waits for the kitchen's own namespace.

## Asked of the owner, not answered

- For a small world, what should "the default on Postgres" mean beyond what is there: today every picture reads the tables' answer on
  the engine picked, and the row-by-row form is what the Ontology view and the stored rulebook's explainer open.
- The page this began as (the first explainer page) is deleted. Say so if it should come back as a view.

## Not decided

- Billing: nobody has asked for it, nothing is built for it.

## Left open by the session that took Town out of the other worlds (2027-01-01)

- **Worlds that are not towns and still have the type Town** move to a type of their own, one at a time: the Corner Kitchen first (`Kitchens`), then the
  railways, fairs (the landing page names them: change both together), town halls and help desks. Each move takes the domain's terms out of `towns`
  (`CLAUDE.md`, "A domain's terms live in a namespace of the domain"). A Corner Kitchen somebody saved before keeps its old table shape.
- **A picture of its own for each template**, so that no two cards in the list look alike.
- **Ownership in the Garage's picture** shows when a car or its owner is pointed at. Showing it without pointing was offered to the owner, not decided.
- **The tests on GitHub.** They run when a pull request into main is opened and once a night; the night's run is read from main, so it starts once pull
  request 25 is merged. The slow parts 2 and 3 failed on 2027-01-01 because each asked the hosted tool for the same pages; the `pages` job of
  `nightly.yml` is the fix and has not run yet (`gh workflow run nightly.yml --ref effortless-loops-talismans-towns`). The same day `witness-clock` and
  `witness-survives-a-look` failed there ("The page never showed: the explainer, set up by the page") and pass on the owner's machine: cause not found.
- **`readme.test.mjs` is red**: the README is over its 12,000 characters. What to cut is the owner's to say.
- **Publishes since 2026-12-29 have not merged the pull request into main**, though `effortless-app.json` says `publishToMain`. Not looked into.
- **Asked of the owner, not answered**: is the Ferry meant to be a Ferris wheel (it is drawn as a roller coaster); should opening a saved world leave old
  turns waiting in its future; on the graph, which popup covers the node (the small box of values, or the card the pencil opens); is "add more" still
  wanted on the Ontology tab.
