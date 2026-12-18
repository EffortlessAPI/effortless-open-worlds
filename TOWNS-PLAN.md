# From one South Park project to Effortless Towns

Agreed with the owner on 2026-12-17. **Done so far: steps 1, 2 and the checkout's half of 3** (see "Where it stands" at the end). This file is the plan a session starts from; update
it as steps land, and delete it when the last one has.

## What the owner asked for

The project becomes a repository of its own, `EffortlessAPI/talismans-towns`, with its history, and this folder in
`effortless-rulebooks` becomes a sub-repo link to it. The product stops being about one town: a town is a file that is
imported and exported, the default town is generic (generic names, schools and portraits), and South Park, The
Simpsons, Friends and the rest are town files dropped in. Once a town exists, everything behaves exactly as today.

The owner wants no South Park content left in `effortless-rulebooks`, in its files or in its history.

## Decisions (owner, 2026-12-17)

- **The repository comes first.** As a sub-repo at the same place, the paths that reach into the big repo
  (`../../orchestration`, `../../scripts`) still resolve, so nothing has to change before the move.
- **History: main's**, the one squashed to a commit a day, not the backup branch's finer one.
- **Drop /v1/.** The line of stops is the app. What goes: the four-tab app, her standalone page (`/index.html`), and
  the tests that compare with her live page (`testing/her-app/compare-*.mjs`). What stays: the /v1/ pages that stops
  show in their frames (the ontology tables, the concept tables, the town graph); they move under /v2/.
- **The full scrub.** Not only the folder: every mention of South Park in old versions of every other file and in
  commit messages is rewritten out of `effortless-rulebooks`.
- **Town files are local for now**: drag and drop. Publishing them (ontologies.effortlessapi.com,
  effortlessapi.com/talismans-towns/) is the very last step.
- **Videos**: only files that take real room in git were to move, and there are none (see the numbers). The renders
  stay where they are, on disk.
- **The Claude sessions of this folder move with it**, once the new checkout exists.

Assumed, not yet confirmed by the owner: the live names (the Control Plane GVC `talismans-southpark-ontology`, the
copy's image, the sign-in tenant, the effortlessapi.com project) keep their names through the move and are renamed
later, each with the owner's yes, because each is production.

## The numbers (measured 2026-12-17)

- The folder: 142 commits on main since 2026-11-25; 72 MB tracked (testing 17, intake 14, app 10, the town model 8);
  484 MB on disk with build output. `effortless-rulebooks/.git` is 897 MB.
- Outside the folder, 88 files of `effortless-rulebooks` name South Park today: `scripts/tests/` (10),
  `orchestration/rulebook-to-ontology/` (6), `rulebook-examples/simpsons-paradox/` (5), the substrate graders (8),
  `docs/ns/southpark/` (the ontology's published namespace), the root `CLAUDE.md`, the root rulebook's rows, and one
  file each in several toys.
- On GitHub, 8 `backup/*` branches and 6 `video/*` tags hold the project, and pull requests 1 to 20 keep their own
  record of old history.
- `effortless-videos`: series 26 and 27 are 9 GB on disk and 10 MB in git (the renders are git-ignored), so nothing
  there is worth moving for size. It names South Park in `server/southpark/` (64 files) and both series. Whether that
  repository is in scope of "no South Park risk" is an open question for the owner.

## The steps, in order

Each step is tested and live before the next begins.

1. **Land what is open.** Squash the Loops pull request into main. The checkout must be quiet: no other session
   writing, and the uncommitted town model file (a Save made in the running app, 2026-12-17) settled by the owner:
   committed or discarded.
2. **Create `EffortlessAPI/talismans-towns`** from main's history of this folder (`git filter-repo
   --subdirectory-filter`), the folder's content at the repository's root. Scan it for secrets before the first push.
3. **Switch over.** The sub-repo link replaces the folder here (same place, so borrowed paths resolve). Loops and the
   effortlessapi.com project point at the new repository, with `publishToMain` as now. Proof: one build, the tests,
   and one publish from the new repository. Then copy the Claude sessions of this folder to the new checkout's
   session folder, trying one first.
4. **Make the platform generic where it leans on South Park**, in `effortless-rulebooks`, before any history is
   rewritten: the ontology form reads its definition from this project's rulebook (`orchestration/ontology_form.py`,
   `scripts/tests/test_ontology_form.py` and nine more tests), `inject --base` defaults to it, and the namespace is
   served from `docs/ns/southpark/`. Each needs a generic home or has to read the sub-repo. The platform's own tests
   pass afterwards.
5. **Rewrite `effortless-rulebooks`' history**: the folder and `docs/ns/southpark/` removed from every commit, every
   mention replaced in every other file and in commit messages. Consequences, all accepted by the owner in principle:
   every commit since the first mention gets a new ID; signatures on rewritten commits are lost; the `backup/*`
   branches and `video/*` tags that hold the project are deleted; every clone resets; the ruleset "main is a straight
   line" is switched off for the one push and back on. The videos' 169 pinned IDs are re-pointed at the new
   repository. Old commits stay fetchable by ID through the pull request records, which only GitHub Support can purge:
   file that request once the push is done.
6. **The product work, in the new repository**:
   - drop /v1/ (see Decisions);
   - **the town file**: one versioned file per town (`*.town.json`) holding the people and portraits, the places,
     the facts, which rules are on, the settings and what the street draws. Import is `app/lib/laytown.mjs`, which
     already lays `testing/fixtures/full-town.json` into the app and into a person's engine; export is new. A test
     holds that a town goes out and comes back unchanged;
   - **the generic default town**: the same shape as today's cast (two families, a grandparent, friends, siblings, a
     juggler, a small school and an empty one), with generic names and portraits made here and served by the app,
     never linked from Fandom. The tests' town becomes this one;
   - **South Park out of every name and word**: the project `talismans-towns`, the database `erb_talismans_towns`,
     the town model's folder, `PageTexts`, labels, tests, the READMEs;
   - **templates and accounts**: a new account starts with the generic town; "Add town" offers the towns of a
     templates folder (today: the admins' towns); a town file dropped on home is a new town; a git-ignored local
     folder holds the test towns (South Park among them).
   - **The proof of "exactly the same behaviour"**: the South Park town file, imported, passes the suite the project
     passes today.
7. **Last**: publish town files (ontologies.effortlessapi.com, effortlessapi.com/talismans-towns/); make the new
   repository build with no big repository around it (what it borrows arrives through published tools, the way
   `rulebook-to-ontology` hands over its runtime: never a copy); rename the live names.

## Where it stands

- **2026-12-17, steps 1 and 2 done.** The Loops pull request (#19 of effortless-rulebooks) was squashed into main; this
  repository was made from main's history of the folder (151 commits, the tip's content identical to the folder's; every
  file of every commit scanned for keys and tokens, none found). It is private, takes only squash merges into main and
  has the ruleset "main is a straight line". The Effortless Loops GitHub app is installed on every repository of the
  organisation, this one included.
- **Step 3, the checkout: done.** The folder was made a checkout of this repository in place (every file on disk kept:
  build output, node_modules, the running apps), and effortless-rulebooks holds it as a sub-repo. The Claude sessions did
  not have to move: the folder's path is the same. They move when the folder is renamed (step 6).
- **Step 3, the platform: done, not yet seen at work.** effortlessapi.com linked the project to effortless-rulebooks
  (`github_project_links`). The platform now follows a Local repo folder to another repository by itself
  (effortlessapi-www `99df3505`, `local-folder/publish.js` `followFolder`, with a test; deployed): on this machine, the
  next version saved or the next publish moves the link to this repository, the rulebook's place in it and the base
  commit, and says so in the laptop API's log. Nobody edits the link by hand. **Still to see:** one publish from Loops,
  whose log should show the folder's commits going to this repository and, because `publishToMain` is on, its pull
  request squashed into main. After it, delete the branch `effortless-loops-talismans-southpark-ontology` of
  effortless-rulebooks, which nothing uses any more. The first publish also writes `deploy/stages/<stage>.cpln.yaml`
  here (they were at the top of effortless-rulebooks and did not come along).
- **The videos repository** (effortless-videos): its 22 unpushed commits were pushed. Its two town series are not named
  for South Park (`26-one-town-five-days`, `27-one-model-ten-forms`); what is, is one video
  (`27.../10-a-day-in-south-park`), the film scripts' folder `server/southpark/` and the narration of 134 files. They are
  renamed with the app (step 6), because the films are of the app and are filmed again on the generic town; the videos'
  169 pinned IDs still resolve in effortless-rulebooks until its history is rewritten (step 5), and are re-pointed then.
- **Not settled:** the town model's rulebook file has an uncommitted change in this checkout (a Save made in the running
  app on 2026-12-17: no portraits, a big school of 4). A copy is at
  `~/development/talismans-towns-unsaved-model-2026-12-17.json`. The owner says whether it is kept.
- **Order changed:** the folder and the project are renamed (step 6's rename) BEFORE effortless-rulebooks' history is
  rewritten (step 5), so the sub-repo's path is not itself something to scrub.

## Where it stands, 2026-12-17 evening: towns are files

Built, tested and pushed (CLAUDE.md, "A town is a file, and the platform carries what it does not model", is how it
works; `towns/README.md` is the format):

- The town file, in and out (`app/lib/townfile.mjs`), portraits as descriptions (`portraits.mjs`), five built-in towns
  listed by the rulebook's `TownTemplates`, Bremen Musician Town as version 1 and the default.
- Carried kinds and classes (`IsCarried`), arriving switched off, with no candidate rows; the Town panel's group
  "Carried with this town".
- The street lists what it has no drawing for ("In town, not drawn") and never draws it as a person or a house.
- Home: the built-in towns as templates, a town file dropped on the page, a house downloaded as a town file.
- The names that follow the folder (database, concept file) do so everywhere.

**Found on the way, and decided by it:** a town is at most 10 individuals. At 15 the build's own tools timed out
(the rules' work grows about as the fifth power of a town's size). A larger town needs the reasoning itself reshaped
(fewer candidates per pair, or rounds that do not count every rule application), which is its own piece of work.

**Still South Park, in this repository** (the purge, step 6): the tests' town (`testing/fixtures/full-town.json`) and
every test that names its people; the folder `talismans-southpark-sdlaf` and its `WorldCases` rows (which name Stan);
`Scenarios`, `NodeLayouts`, `PortraitAliases` descriptions and other rows made for her page; `GraphId` `south-park`;
the README beyond the sections the tests hold; page words; `window.southparkStreet` and the `southpark.*` browser keys;
the namespace `docs/ns/southpark/`; this repository's history. `/v1/` and the comparison with her page go first, and
take most of the rows above with them.

**Not done:** the unofficial South Park file exists only on this machine (`towns-local/south-park.town.json`,
git-ignored; made from the tests' town). Nothing is hosted anywhere. The copy's image (`town-copy`) was not rebuilt or
published: a member's engine on a published stage runs the old image until the owner says to publish it.

**The next piece of work, before the big repository's pointer moves** (found 2026-12-17): five of the platform's own test
files in effortless-rulebooks read THIS project's version 1 as their example and name its old cast, so they fail on
this checkout now that version 1 is Bremen Musician Town: `scripts/tests/test_ontology_form.py` (12 of 36),
`test_ontology_owl.py` (3 of 23), `test_owl_reasoner.py` (6), `test_live_substrates.py` (4), `test_rulebook_layout.py`
(1). They hold the platform's mapping, which still works (the corpus round trip in the same files passes): what fails
is the names and counts of the example. Move them to the default town's people (Otto, Martin, Clara, Donny, Dax,
BremenElementary; the people they add become ordinary names) and to `talismans-towns-concepts.json`, and take the one
comparison with her live page's own Turtle model out (it needs her individuals). Until then effortless-rulebooks keeps
pointing at this repository's commit of before the towns (its tests pass on a fresh clone), and its
`docs/ns/southpark/` files are changed on this machine only (`tools/publish-namespace.py` wrote the default town's
export there, which this project's `owl.test.mjs` holds them to).
