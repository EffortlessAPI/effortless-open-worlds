# Rules for this project, as they were written

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## Rules for this project

- **Do not copy her prose or her embedded images into the repo.** Her article is
  subscriber-only and her page text and illustrations are hers. Short interface strings
  (headings, hints, rule explanations, source lines, card and alert wording) are
  `PageTexts` and other rows; her long explanatory sections are not. Portraits are drawn by the
  app from a town's description of a face or a place (`app/lib/portraits.mjs`): never a link to a picture of
  somebody else's character.
- **Never present the page as hers.** The byline and footer say it is a rebuild of her
  explainer and link to her article.
- **Tab 1 keeps her layout, cards and wording.** What Effortless adds there is the header, the
  hover on derived values, and `effortless-note` lines inside her cards (the town's three counts
  in her conclusions card); its wording is `PageTexts`. Never add a card of our own to tab 1.
- **What Effortless added looks like it.** A card it added is `class="card effortless"` with
  an `effortless-tag` inside; a note inside one of her cards is `effortless-note`. All of it
  is drawn in `--fx`, a colour her page never uses (`style.css`, last section). Do not name a
  class `fx`: the explainer tool's stylesheet (`dag.css`) owns `.fx` for a formula's text and
  turns the whole card monospace. Each editor page sets `--fx` to the colour of the form it
  edits (`--onto` on `/admin.html`, `--concept` on `/concepts.html`).
- **A control says what kind it is.** A switch is `.switch`; a button does something to the
  rows; a link that goes somewhere is underlined and carries `data-kind="page"` (another page
  of this app), `"newtab"` (opens beside it) or `"back"`; a button that moves a file carries
  `"download"` or `"upload"`. The stylesheet draws the mark and `nameKinds` gives it its
  words (`kind-*` in `PageTexts`). Never make a link look like a button, or a button like a link.
- **A version is named, and Save is the Versions page; Undo and Redo go change by change** (owner, 2026-12-09).
  The header's Save is a split button, "Save v<n>" (the next version, `pending.number`) and a ▾ that carries the red count
  of unsaved changes (10+ past ten; owner, 2026-12-10). The ▾ opens a popup in place (the change list, the name field focused,
  Save, Discard, a link to the versions page); the main part and Ctrl or Command S (`goSave` in `admin-shared.js`; a text
  typed on a stop is taken in first, through `window.erbSave`) open `/versions.html?save=1&return=<the page you were on>`, where the next version is a
  row of its own (`versions.pending` from `GET /api/versions`): a name is required (the server refuses a Save with
  none, `versions-name-required`; rows that say what a version says are that version and need none; a version
  taken in from a file names itself), Save v<n> goes back to `return`, and Switch, Make v1 and Reset wait (the
  server refuses them too) until the changes are saved or discarded. **Undo and Redo** are `RulebookEdits`, a
  table of the rulebook kept in the app's database like `RulebookVersions` (`DATABASE_TABLES` in `hub.mjs`; one
  shared reader of such tables, `lib/dbtable.mjs`; the record is `lib/edits.mjs`): `write()` in `app/core/state.mjs` diffs
  the rows before and after each write (`Workspace.diffSince`) and records it as one change; `POST
  /api/edits/undo|redo` applies it the other way (`applyEntries`). A change that makes the rows a new baseline
  (a Save, a Discard, a Switch, a file taken in) starts the record over (`Workspace.baseline`); a new change
  drops what was taken back. Because every write records, **a write needs the database**: with it unreachable the
  change is refused and undone, in words. The rows a change made only for the rules to read (candidates) are
  counted apart from the ones the reader changed (`isDerivedEntry`). `testing/app/undo.test.mjs` and
  `save-flow.test.mjs` hold it.
- **The rulebook's versions: version 1 is the file, the rest are rows of the app's database**
  (`app/lib/versions.mjs`, `/versions.html`; owner, 2026-11-29: "THE PLATFORM and THE RUNNING APP
  are two VERY DIFFERENT things ... v2, v3, v4 are EPHEMERAL at the project level"). Version 1 is
  the rulebook file as the app finds it (git's, or a release's), whatever number its `__meta__`
  carries; the platform builds it, and Effortless Loops watches it. Every Save is the next version,
  one row of the rulebook's `RulebookVersions` table in the app's own database (`DATABASE_URL`):
  read from `vw_rulebook_versions`, written to the base table, plain SQL. A database the build loads
  again has only version 1, so Dev's later versions go with it; a published stage's database keeps
  its own; an app started again on the same database still has them. A version is named by the
  SHA-256 of what it says (`contentHash`: every table's fields and stored rows, without the
  `rulebook-version` and `version-name` rows of `__meta__`), so rows that say what a version says
  are that version. "Unsaved" means: differs from the version the rows are at (`Workspace.saved`,
  made by `settle`). **Only Make v1 writes the rulebook file, the concept file and the model file**
  (`Workspace.writeFile`), and sets the versions kept so far aside (`SetAsideAt`), not deleted:
  that is the moment the platform should rebuild. Save, Switch, Reset, Discard, a conflict and a
  file taken in write no file. A rulebook file saved from outside is the new version 1; the versions
  in the database stay. `RulebookVersions` is in `DATABASE_TABLES` (`app/lib/hub.mjs`): no part of
  the town (not rows, not hashed, not mirrored by an engine, not in Excel or the concept form).
  `.rulebook-versions/` on disk was the store until 2026-11-29 and is no longer read. The committed
  rulebook files carry version 1: keep it so.
- **Take data and Take rules (versions page, 2026-12-10; the buttons read Just Data and Just Rules, after a database and a rulebook icon, since
  2026-12-11)**: `POST /api/versions/<n>/take/data|rules` (`takeFromVersion` in `app/routes/versions.mjs`) lays
  just a version's facts over today's rules, or just its rules over today's facts, as unsaved changes (no `settle`), so Save names the
  combination as the next version, or goes to the version that already says the same (the pending row's `twin`). Which tables are the
  facts and which the rules are the `__meta__` rows `version-fact-tables` and `version-rule-tables` (which holds `Graphs` since 2026-12-12, so the big-school setting is a rule: Just Rules moves it, Just Data leaves it, owner: "a small school should get big by moving the rules, and a big school small by just changing the data"), read from **version 1** (a saved
  version's own `__meta__` is its content and may predate them); every other table (words, layout) is untouched. After the rows are laid
  `syncCandidates` runs; stated facts it would drop (`lostStated`: no property or person left to stand on) make the take refuse, by name,
  with nothing changed. Known limit: Switch lays a version's `PageTexts` too, so a saved version that predates a new page text lacks it.
  `testing/app/take-versions.test.mjs`. **Every row says what its version says about the schools** (owner, 2026-12-12: "make the
  setting part of the rules, and the count as part of the data side of things ... the data are the facts"): under Rules, how many
  students make a school big (`Graphs.BigSchoolMinSize`); under Data, each place somebody attends and how many attend it
  (`Things.CountAsPlace` where `NodeKind` is `place`), and the unsaved row says the combination a take made. A version is not the live
  rows, so the default engine computes it over the version's own rows (`saysOfSchools` in `app/routes/versions.mjs`, the TypeScript engine's
  `evaluateRows`); the page counts nothing. `testing/app/version-schools.test.mjs`. **No row of the versions page moves when another version becomes current** (owner, 2026-12-11): every
  row holds the same buttons in the same places (on the current row they are `.held`: unseen, inert, with "current" over Switch's), and a
  switch that worked says nothing in the header's tray, whose message would push the list down; the line above the list says it.
- **What a reader opens with the explainer is the rule, never the sentence that words it** (owner, 2026-11-30: the film
  drilled into "Otto is grandparent of Donny" and spent its layers on how the English is spelled). A conclusion is marked
  as the fact that holds (`Statements.Holds` on tab 1; the conclusion flag its `FactPatterns` row names on tab 4); the card
  or sentence that words it (`Firings.CardText`, `Words`, `Name`) is plain text and carries no mark. Tab 4 has the
  explainer too, built from the model's own rulebook (`/sdlaf-model/explainer/`) and run on the model's own rows
  (`GET /api/sdlaf/rows`) with the model's own generated TypeScript, which the server serves from
  `effortless-typescript/` as the explainer's own `typescript/` folder (a folder named in `init()` is remembered for the
  whole site and would send tab 1's witness to the model's code). A new derived value on a page gets its mark
  (`dag(...)` in `sdlaf.js`, built from the pattern and the field, never a table name typed into the page).
  `node --test testing/app/explainer-opens.test.mjs` holds it: every mark names a real field and row, and what opens
  behind a conclusion contains no wording field.
- **The ontology's own tables lead, and the rest is one fold away** (owner, 2026-11-30: "group the ontology tables at the
  top - and then have a collapsable UI/UX section with the rest of the infrastructure tables"; a fact's line in the file
  showed 63 values, 51 of them computed). Which tables are the ontology's own is a row of the rulebook: `__meta__`
  `ontology-tables`, a list in the order they are shown. Tab 2's list (`admin.js`) shows those first and folds every other
  table under "Behind the page"; the meta tables (`isMeta` in `admin-shared.js`: `ERB*` and `__meta__`) keep their switch
  inside that section. The rulebook file page (`file.js`) opens on the same view of the file: the ontology's tables with
  their stored fields and rows only, each other table one line until it is picked under Go to, and a switch each for the
  computed fields and for the other tables. The file itself is not changed by any of it. A new table is "behind the
  page" unless that row names it; never type a table's name into a page to say where it is listed. Tab 3's list
  (`concepts.js`) does the same by what the mapping says each table is: the individuals, classes, relationships and
  values lead, and the rest of the concept rulebook (its Schema rows, the linked tables, `__meta__`) is folded under
  the same line. Tab 3's grids show a table's rows in the order of their keys: an edit to a fact is a new statement,
  so in the mapping's own order the row just edited jumped to the end (owner, 2026-12-01: "always sort by the id or
  name column"). Tab 2 shows the file's own order, which an edit never changes. `node --test
  testing/app/admin-page.test.mjs` holds all three pages.
- **A test asks `tempDir(prefix)` (in `testing/her-app/lib.mjs`) for a temporary folder, and never calls
  `fs.mkdtempSync` itself**: the folder is removed when the test's process ends. Until 2026-12-02 no test removed
  its folders; 2,486 of them (1.8 GB) filled the disk, Docker Desktop stopped and a test failed with "No space left
  on device". `node --test testing/app/temp-folders.test.mjs` holds it.
- **Tests start from the committed rulebooks** (`committed`, `committedHub` and `startApp` in
  `testing/her-app/lib.mjs`), never from the project's own files, which hold whatever was last saved.
- **Make v1 writes stored rows only** (`writeHub` in `app/lib/hub.mjs`): never schema, never computed
  values, and never over a file that changed on disk since it was loaded.
- **Loading the database**: the build's last step (`init-db`, `scripts/reset-project-db.py`) drops, creates and
  loads `erb_effortless_open_worlds`; `python3 ../../scripts/erb_project.py effortless-open-worlds --reset-db`
  does the same without a build. (Until 2026-11-26 the step failed on most builds; this note said so until 2026-12-01.)
- **The documentation step writes inside the app's folder** (`app/public/rulespeak/`, served at `/rulespeak/`): the
  28 MB page is not committed, and a published stage has only what is committed plus what the steps inside the app's
  folder make at publish. Written to the project root it answered 404 on the published site (2026-12-02). Anything
  generated, not committed and served by the app goes inside `app/`.
- **The documentation step calls `rulebook-to-documentation` itself** and writes `documentation.*` there: the
  forwarding `rulebook-to-rulespeak` answered "no files" for all 16 languages of this rulebook (root finding `cr-29-03`:
  it ran out of memory; fixed and published as v2026.12.01.2346, which hands back all 16). The step stays as it is: it
  is the same tool, called directly. It keeps the name `rulebooktorulespeak`, which the canonical project shape looks for.
- **Start the app in the foreground** (`./start.sh`). A detached server is refused by
  Postgres.app's client check and the Postgres engine reports itself unavailable.
- **The rulebook editor** runs in its own container with its own database, on ports
  43611 (API), 43612 (UI), 43613 (Postgres), pinned in `start.sh`. Its Save rewrites the
  rulebook file with computed copies baked in; the app takes the file in (next rule).
- **A rulebook editor is a link, and the app starts it.** `GET /api/editor?form=` says whether a
  form's editor is running, `POST /api/editor/start?form=` runs this project's own
  `./start.sh --editor` or `--concept-editor` (never a second launcher), and `/editor.html`
  is where a link goes while its editor is not running. The header's More draws the link of the
  form the page acts on, on every page; never show an editor as a note with no link.
- **🛑 Every rulebook editor RUNS, everywhere the app runs, the published site included. Turning an
  editor off, hiding its link, or saying it is "not available here" is NEVER a fix and never an
  option to offer** (owner, 2026-11-29: the editor is the point of the demo; a site where it cannot
  run "literally defeats the entire purpose"). When an editor cannot start somewhere (no Docker on
  a published site, a missing tool, a port), the bug is that it cannot start: make it start there,
  in the platform when the platform is what lacks it. A message that says why it has not started
  yet is fine as a stopgap beside that work, never instead of it.
- **Where there is no Docker (a published site), the editors run here, under `/editor/<form>/` of
  the app** (2026-11-29). `start.sh` runs the generated `edit-rulebook.sh --host` (the same editor
  as this user: its own Postgres cluster, build and state in a folder of its own, on the pinned
  ports plus a `*_VITE_PORT` for its page), and the app starts it with `EDITOR_BASE_PATH=/editor/<form>/`
  and passes every request under that path on to it (the pass-through before `express.json` in
  `app/routes/door.mjs`). With Docker it is the container on its own port, as before. The tools that make
  this work are the platform's: `effortless-rulebook-editor` (`--host`, `EDITOR_BASE_PATH`),
  `rulebook-to-vite-admin-portal` (its `lib/base.js`), and the stage's `rulebook-editor` tool
  (`needs` in `effortless-app.json`: Postgres, the CLI, curl, inotify-tools, psmisc).
  `testing/app/editors.test.mjs` holds the app's side.
- **A file saved from outside the app is taken in by the server, in one place**: `takeFiles` in
  `app/core/state.mjs`, which runs when a page asks how things stand (`GET /api/town-admin/changes`, every
  few seconds, from the header in `admin-shared.js`). The rules for what is taken and what
  waits are the table in the README's "The rulebook editors"; `testing/app/editors.test.mjs`
  holds each row. Do not add a file watcher or a second poller, and never take a file over
  unsaved changes or over a later version: what would be lost is not ours to choose.
  A house laid in the site itself (an admin's world, `layHere` without files) is not the file's rows: a file changed
  on disk is then version 1 and the house stays open (2026-12-29, `open-house-outlives-the-file.test.mjs`; it had put
  the file's world in place of the owner's open Family Fair).
- **A conflict is the reader's to settle** (2026-11-28). When the rulebook file changed on disk
  and was not taken in by itself, the state every page loads carries `conflict` (`conflict()` in
  `app/core/state.mjs`), and `showConflict` (`admin-shared.js`) puts the two choices in the header's
  `#conflict`: `POST /api/town-admin/conflict` with `keep: 'mine'` (the file is version 1 now, and the
  rows here are kept as the next version in the database) or `keep: 'file'` (the unsaved changes
  are dropped and the file is taken by `takeHub`, the same code as when nothing is unsaved).
  Neither writes a file. Its
  words are `conflict-*` in `PageTexts`. A test in `editors.test.mjs` and one in
  `admin-page.test.mjs` hold it.
- **One header on every page** (owner, 2026-11-28: "the header being consistent across the whole
  UI/UX", with the engine, saving the changes "from anywhere anytime there are changes", Excel and
  the rulebook editor in it). `RulebookAdmin.header` (`admin-shared.js`) draws it into each page's
  `#app-header` as ONE Effortless band (owner, 2026-12-09: the plain header "SORT of LOOKS like it is part of the
  legacy app itself"; "The pills and the save, versions, settings, more are just a single Effortless Header"): the
  mark, Effortless and the app's name; the engine and Compare; Graph (tabs 2-4); the version with Save and its list
  of what is unsaved, as one control; and More (the two apps, Start blank, the form's Excel both ways, its rulebook
  editor, documentation, explainer and file, and the versions). Its second row is the app's way round: the line of
  stops on `/v2/`, the four tabs on `/v1/`. The two apps wear the band in two colours (`data-app`, `.band` in
  `style.css`); neither is the colour of the page under it. Never put a control on the band that More can hold, and
  never style a page's own content like the band. Under it, the tray (`#message`, `#conflict`, `#conformance`). A page that is no tab (versions, a file, starting an editor) goes
  back to the tab it came from (`?from=`, the header's `#back`). Owner, 2026-11-29: "the 'more' tab
  can expand a popup with all of the OTHER places to go based on which of the 4 tabs we're on". `GET /api/frame?form=` gives it everything in one request: the
  ontology's `PageTexts`, the form's engines (the model computes on its own), its tools and
  editor, and how things stand. The header is also the one poller (`/api/town-admin/changes` every few
  seconds) and calls the page's `reload()`; a page calls `H.refresh()` after its own writes. A page
  keeps its content and gives the header `onEngine`, `reload` and `quiet`; it never draws an
  engine switch, a Save, an Excel button or an editor link of its own. Its words are `bar-*` and
  `sub-*` in `PageTexts`; `node --test testing/app/admin-page.test.mjs` holds "a change made
  anywhere is saved from anywhere". The count to save (`unsavedTotal`) is the ontology's rows
  plus the model's that follow them; a Save and a file taken in (`takeHub`) settle both.
- **Start blank is a row, not code** (2026-12-08). Start blank (`#blank`, in the header's More on every page) runs the
  `Scenarios` row `blank`: fact baseline `all-off` and a `ScenarioRuleSettings` row per rule, off. Its `ButtonGroup`
  is `header`, a group her page does not draw, so tab 1 keeps her seven buttons. A rule added to `Rules` needs its
  `blank:<rule>` row, or Start blank leaves it on: `node --test testing/app/admin-page.test.mjs` holds that every
  rule is off afterwards.
- **Several sessions and Effortless Loops work in this one checkout** (it sits on the Loops line, `effortless-loops-talismans-towns`: until 2026-12-19 the folder was on a branch of the first town's name, which the
  owner had deleted here and online: the project has nothing to do with that town; the owner
  publishes to Production from the Loops editor). Commit only your own files, by name; never `git add -A`, a stash or a checkout of the folder. Loops rebuilds
  the generated files inside `app/` within seconds of a change to the rulebook, so they change under you.
- **The town model's rulebook file changed under you while the owner used the app, until 2026-12-18** (nothing saves into it any more; a diff of it in the working tree is his town of before, never to be committed): the model's rulebook editor (the
  Rulebook stop) saves `town-model/effortless-rulebook/...-rulebook.json` with the town he is working
  on, computed values baked in. That is his work in progress, never the project's version 1. Commit that file only when
  you changed it yourself, and look at its diff first: on 2026-12-17 a commit made from the list of changed files took
  his town in, and the file had to be put back.
- **Nothing in the server waits on another process without a time limit.** `layOut`
  (`app/lib/hub.mjs`) runs `scripts/rulebook_layout.py` synchronously inside Make v1 (it ran inside every Save then); on
  2026-11-27 it piped the document to the script's stdin, the pipe stalled twice while the
  machine was short of memory, and the app answered nothing for hours. The document goes over
  as a file now and the call ends after 30 s with an error. Any new call of this kind gets
  both.

## The panel under the version button shows one part at a time (2026-12-31)

Owner, of Pick rules, Avatars and Versions one under the other: "They are very different things ... If we click versions it needs to go to the versions." Three
tabs now stand at the panel's top, the versions first, and the version button opens it on the versions every time. The rows "Start again from" (The full world,
The basic world, Empty world) are gone from it, and so are the picks' hover words about them: a world is started from a template at home. The route
`POST /api/world/reset/:id` and its `Scenarios` rows are used by tests alone. Test: `world-panel-one-part`.
