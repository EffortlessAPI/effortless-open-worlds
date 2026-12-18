# From one town to Effortless Towns

Agreed with the owner on 2026-12-17. This file is the plan a session starts from: update it as steps land, and delete
it when the last one has. "The first town" below is the one the project began with: the cast of a television show,
which the explainer this was rebuilt from uses as its example. Nothing in this repository names it any more
(`CLAUDE.md`, "Nothing here names somebody else's town").

## What the owner asked for

The project is a repository of its own, `EffortlessAPI/talismans-towns`, held in `effortless-rulebooks` as a sub-repo.
The product is not about one town: a town is a file that is imported and exported, the default town is generic, and
anybody else's town is a file dropped in. The owner wants no trace of the first town in either repository, in its
files or in its history.

## Decisions (owner, 2026-12-17)

- **History: main's**, one commit a day (this repository's main was squashed that way on 2026-12-17; the commits as
  they were are on the branch `backup/main-before-daily-squash-2026-12-17`).
- **Drop the four-tab app.** The line of stops is the app. Her standalone page and the tests that ran her live page's
  own script are gone. The pages the stops show in their frames stay; they still sit beside `/v2/`, not under it.
- **The full scrub**: every mention in every file, and then in history.
- **Town files are local for now**: drag and drop. Publishing them (ontologies.effortlessapi.com,
  effortlessapi.com/talismans-towns/) is the very last step.
- **The live names** (below) keep their names until each is renamed where it lives, with the owner's yes.

## Where it stands (2026-12-17, night)

**Done in this repository**

- Towns are files (`towns/README.md`), five built-in towns, Bremen Musician Town the default; carried kinds; the street
  lists what it has no drawing for.
- The front page is short and the detail is in `docs/`; a clone runs with Node, Python and Postgres (`docs/building.md`).
- **The first town is out of every tracked file** but the exceptions the test names
  (`testing/app/no-borrowed-names.test.mjs`): rows, page words, ids, the tests' town and every test, the namespace
  (`.../ns/towns#`), the links to pictures, the first session's transcript and output, the screenshots.

**Still carrying the old name, each a live thing renamed where it lives**

| Name | What it is | To rename it |
|---|---|---|
| `talismans-southpark-sdlaf`, `erb_talismans_southpark_sdlaf` | The town model's folder, its rulebook file and its database | A rename in this repository (the folder, `effortless.json` steps, `start.sh`, the tests, the engine's image). The owner's yes, because the Loops preview and a publish read the folder |
| `effortless-loops-talismans-southpark-ontology` | The branch Effortless Loops works on | In the platform (the project's slug) |
| `talismans-southpark-ontology` | The Control Plane GVC, the effortlessapi.com project, the project's folder inside the engine's image | Control Plane and the platform; then `effortless-app.json` and `town-copy/` |
| `southpark-town-copy`, `southpark-town-copies` | The engine's image and the service account that starts engines | Publish a renamed image (`town-copy/publish-image.sh`), a new service account and Secret |
| `talismans-southpark` | The sign-in tenant | magiclink.effortlessapi.com |
| `migrations/0001` to `0004` | What was run on the live stage's database (rows of the first town among them) | With that database: a new stage would run them again |

**Not done**

1. **The live site.** A publish from Loops puts this build on the stage; people's saved towns there are rows of that
   database and still hold the first town until each person changes them. The engine's image is the old build until
   `town-copy/publish-image.sh` is run and its tag named in `effortless-app.json`.
2. **The platform, `effortless-rulebooks`.** It names the first town in about 88 files: its own working notes, the
   root rulebook's rows, the old namespace's folder under `docs/ns/` (still served), `orchestration/rulebook-to-ontology/`
   and the tests that read THIS project as their example (`scripts/tests/test_ontology_form.py`, `test_ontology_owl.py`,
   `test_owl_reasoner.py`, `test_live_substrates.py`, `test_rulebook_layout.py`: they name the first town's people and
   fail on this checkout). Move them to the default town's people, then move the sub-repo's pointer. `app/platform/`
   here is a copy of those files and follows.
3. **History, both repositories.** Every old commit of this repository still holds the first town (and the files
   removed on 2026-12-17: the transcript, the post, the first session's output, the screenshots). Rewriting it changes
   every commit's id, needs the rulesets off for one push, and the backup branches deleted. In `effortless-rulebooks`
   the same, with its `backup/*` branches and `video/*` tags, and a request to GitHub Support for the pull requests'
   own records. Each is one explicit yes from the owner, on a quiet repository.
4. **The films.** The landing page links four films on YouTube that were made on the first town
   (`PageTexts` `landing-video-url`, `landing-short-*`). They are filmed again on the default town in
   `effortless-videos`; until then the rows link the old ones.
5. **The framed pages move under `/v2/`**, and the Graph stop's page loses what it kept from the four-tab app.
6. **Last**: publish town files; make this repository build with no big repository around it (what it borrows arrives
   through published tools, never a copy).

## Towns stay small

A town is at most 10 individuals. At 15 the build's own tools timed out (the rules' work grows about as the fifth
power of a town's size). A larger town needs the reasoning itself reshaped (fewer candidates per pair, or rounds that
do not count every rule application), which is its own piece of work.
