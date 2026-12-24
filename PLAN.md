# Plan

What is open, and only that. What was done and why is in `notes/` and in the git history; how things are is `CLAUDE.md`.
A line leaves this file when it is committed, pushed and green in `testing/test-record.json`.

## Needs the owner's yes (production)

- **Publish the site.** The copy's image of 2026-12-24 is in the registry and named in `effortless-app.json`
  (`//image/southpark-town-copy:2026-12-24a`, built from the code of that morning: the server in `app/routes/`, shutdown that closes
  the copies). The site itself is on the release before 2026-12-22 until it is published, and an image and a site of different
  builds do not work together: publish from the Publish tab. After more work on the app or a build, the image is made again
  (`world-copy/publish-image.sh <tag>`, then the tag in `effortless-app.json`) before the publish.
- **The first publish that carries `migrations/0005-towns-are-worlds`.** It carries a stage's `towns` and each version's `town` into
  the renamed table and column. The site's release code was read on 2026-12-23 (`stages/publish.js`, never run against a stage): a
  table or column the rules no longer have is left in place, the new table is made first, the migration runs next in the same
  transaction, and the publish is held for a person to read it. So the rows are there to copy. In the held migration, leave the
  line `DROP TABLE towns` commented: uncommented, it runs before the copy. The site has no test of a renamed table.
- **Names that still say something older**, each outside the repository: the Loops branch `effortless-loops-talismans-towns`, the
  Control Plane GVC, the copy's image name and its service account, the sign-in tenant, the stage's Secret `TOWN_COPY_CPLN_TOKEN`
  (Production does not have that Secret yet).

## Open, no yes needed

- **A film of Four Generations** (54 individuals): ancestor and grandparent brought in on camera, 477 conclusions from 123 facts.
- **The rulebook editors for an admin's world in the site itself** do not run: the front answers `/editor/...` before it knows who asks.
- **Sign-in on a stage**: the Sign in button's link (`login_url`) once the site has its address, and a check against open sign-up.
- **The chat's key inside a copy**, as a Secret.
- **Server code that decides something about facts** (found when the server was split into files, 2026-12-23), each a field the
  rulebook is missing: `computeSays` and `changedSince` in `app/routes/versions.mjs` (a school's size setting by name, a place taken
  for a school, stated facts counted in code); `sameValue`, `unwornPortrait`, the no-self-link check and the clock's top speed in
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
- **The generic import does not reason over class expressions**: the Pizza ontology through `ontology-to-rulebook` concludes none
  of its 163 classifications (`session-tests/pizza-imported/`, with what the tool would need, construct by construct).
- **Scale past 1,025 individuals in one ancestor line**: at 2,049 Postgres and the OWL rules take half a minute
  (`docs/checks.md`, Scale).

## The HermiT validator: a visualizer that walks the world in the first person (owner, 2026-12-24)

Asked for while the Open World Shorts were being reviewed. His words: "hermit is currently REALLY underrepresented ... it could just be a
permanent button in the top right corner, no? As an outside reasoner checking the results? ... We should always be able to check in with that
conformance engine - and that could actually serve as a really consistent way to present this ... from any page we can click that - and it will
validate the conformance details of the full model - with hermit audit trail, and integrated explainability down to ground truth. In fact - let's
just make it its own visualizer - specifically - a hermit validator. The difference between this conformance tester would be that it would not be
ONTOLOGY shaped and instead it would be conceptually shaped - like the popup cards. And hermit would reason about a specific instance - with all of
its conclusions, rather than a more triple store validation model ... at the actual implementation it should be in any form that it needs to be. But
in the visualizer it should be editable like most of the visualizer popups handle - but in a generic way. Not the graph - but more like a graph
walker. So - it would be a visualizer from any specific node's perspective. Like a shifting 1st person experience ... very visual and interactive -
with a UI entirely designed (generically) to explore ... hermit would be integrated into that perspective of the ontology. And in each case, it would
be verifying N cells from a specific entity's perspective - and nothing else. And this is another place where switching the engine would be an
appropriate top level control."

What that is, in this project's terms (a design is to be written as `notes/the-validator.md` before code, and this section then shrinks to what is open):

- **A visualizer of the catalog like any other**, for every type of world, generic (it names no class and no property): the world seen from ONE
  thing. That thing in the middle (its portrait, its name, what it is), and around it, laid out as a card is and not as triples: what it is (each
  class: stated, concluded, defined), what is on record about it (ground truth), what follows (each with its rule), what is worked out (values of
  formulas), what is NOT known (kinds of fact the world keeps for things like it that say nothing of this one: the open world's blanks), and any
  contradiction it is part of. Everything it is linked to is a door: a click on a neighbour makes that neighbour the middle (the first person
  shifts), with the way back kept in view. Visual and interactive, not a table.
- **Every line says who vouches for it**, and the count of them is the header of the view ("N of N from Ella's point of view"): stated (ground
  truth); HermiT agrees (the outside reasoner entails it from the world's OWL); the engines agree (a value or a closed-world class OWL cannot say
  is held by Postgres, TypeScript and the OWL rules giving the same cell); HermiT also concludes (what the reasoner holds and this world does not:
  a link from a thing to itself); a difference, in red. Only this thing's cells are verified, and nothing else. A line's "why" is the explainer,
  down to ground truth, opened from the line.
- **It is an editor**, generically, the way a card is: a fact stated, taken back, a value changed, a kind of fact added, each said as the fact it
  is (`POST /api/world/edit`) and each followed by the same check of this point of view.
- **Which engine works the point of view out is a control at the top of the view**, beside the check itself.
- **The header's Ask HermiT, on every page, opens it** on whatever is picked there (or on the world, when nothing is), in place of today's one
  line of text. The world's competency questions and their answers (HermiT's, the rules', the closed world's: `POST /api/owl/ask`, on no page today)
  belong in it too.
- The page decides nothing: who vouches for a line is the server's answer (the facts check and the engines' comparison, asked about one thing), its
  words are rows, and what it draws is what the catalog says it implements. Tests come with it. Two things found on the way: the check's message
  says "Her page's reasoner never concludes one, so this page does not" (the first explainer's wording; it is a row to reword), and a link from a
  thing to itself cannot be stated from a page.

## Asked of the owner, not answered

- For a small world, what should "the default on Postgres" mean beyond what is there: today every picture reads the tables' answer on
  the engine picked, and the row-by-row form is what the Ontology view and the stored rulebook's explainer open.
- The page this began as (the first explainer page) is deleted. Say so if it should come back as a view.

## Not decided

- Billing: nobody has asked for it, nothing is built for it.
