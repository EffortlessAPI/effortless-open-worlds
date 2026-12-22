# The last steps to a standalone Effortless Open Worlds

Owner, 2026-12-22: "fully upgrade to v2. The word 'town' is really 'world'. And we can stop even TALKING about the 'legacy'
system once it's done ... This is a critical change, and takes the final couple of steps to get us to fully standalone
effortless open worlds repo." And of scale: "we definitely need this to NOT be dismissed as only a toy. It scales."

This file is the list, in the order it is being done, and what each step still needs. A step is struck when it is committed,
pushed and its tests are green in `testing/test-record.json`.

## 0. Know what is green (done first, so every later step can be judged)

- [x] `node testing/run-all.mjs --record`: every test file, one at a time; `testing/test-record.json` is the record.
- [ ] Every file that is red in the first record is fixed or deleted with its reason (a test of something that is gone).

## 1. One app (the previous app is deleted, not redirected)

What is left of the four-tab app, measured on 2026-12-22:

- `app/server.js`: the `/v1/` alias of `app/public/`, `LEGACY_STOP` and its redirects.
- `app/public/index.html`, `app.js`, `sdlaf.css`: the first explainer page, which no view shows.
- `app/public/admin-shared.js`: `V1`, the `#steps` tabs, `#to-v2`, the second band colour (`data-app`), with their styles.
- The catalog (`towns/administration.town.json`) and the `Stops` rows name `/v1/admin.html`, `/v1/concepts.html`,
  `/v1/index.html`, `/v1/editor.html` as pages: they become the same pages without `/v1/`.
- About forty test files say `/v1/` in an address.
- `PageTexts` rows only the old pages read (`step-*`, `apps-*`, `app-*`, `ontology-*`, `cases-*`, `owl-*` of the old model).

Steps:

- [x] The pages a view frames (`admin.html`, `concepts.html`, `versions.html`, `file.html`, `editor.html`) are addressed without
      `/v1/`; the catalog, `Stops`, the header and the tests follow; `/v1/` answers nothing.
- [x] The first explainer page is deleted (page, script, styles). Still to go with the rename's build: the `PageTexts` rows only
      it read. `GET /api/page` stays: it is the stored rulebook's own reading (the friendly form), which the tests and the
      conversation read.
- [x] The header has one band and one way round (the row of views); `V1`, the tabs, `#peek`, `#to-v2`, `data-app` are gone.
- [x] `testing/app/one-app.test.mjs` fails if `/v1/`, `LEGACY_STOP` or the old tabs come back. A world saved before is read in
      today's words by `app/lib/upgrades.mjs` (the one place: the rename adds its entries there).

Open: `/v2/` stays in the addresses of the pages for now (every film and 170 tests name them). It can be dropped in one
mechanical step once nothing else is moving.

## 2. Two ways of reasoning, said as what they are (the scale story, with nothing to explain away)

Owner, 2026-12-22, asked whether to delete the small-world path: "It's important that the small world tech is still the default
... The new version is not nearly as conceptually friendly. It's efficient, but not conceptually friendly, which is part of
what we are demonstrating here. A big part really." So both stay, and the repository says plainly which is which.

How it is on 2026-12-22 (measured, `testing/scale/scale.test.mjs`):

- **The friendly form, the default for a small world** (at most `__meta__` `step-by-step-reasoning-up-to` individuals, 12):
  every fact a rule could conclude is a row of `Statements`, every way a rule could conclude it a row of `Firings`, and the
  stored rulebook's own formulas reason over them in rounds. A reader opens a conclusion and sees the rule application and its
  premises as rows, on every engine, Postgres included. Its price is size: 6 MB for ten individuals, growing with the cube.
- **The efficient form, for any size**: the platform writes the world as tables from the stored facts (a table per property, a
  formula per rule, a `closure` field for a transitive rule) and every engine computes those. 1,025 individuals: within ten
  seconds of a change on TypeScript, Postgres and the OWL rules, agreeing on every one of 1,073,593 computed cells.
- The two are held to each other on every built-in world (`testing/tables/town-tables.test.mjs`).

What still reads as "a toy", and its step:

- [ ] `TOWNS-PLAN.md` says "towns stay small" and `town-files.test.mjs` caps a built-in world at 10: the cap is the friendly
      form's threshold, not the platform's, and both say so. A built-in world of 50 or more ships and is filmed.
- [ ] The README states the two forms, the threshold, and the measured sizes and times, written from the scale test's own
      record, not typed.
- [ ] Open, to ask the owner: what the pages show for a small world is the tables' answer today (`GET /api/town`), on every
      engine; the friendly form is what the Ontology view and the explainer of the stored rulebook open. Whether "the default
      on Postgres" should mean more than that.

## 3. "Town" is "world"

Kept, because it is right: Town is a TYPE of world (its namespace `ns/towns`, its visualizers the Street and the Town Hall,
the names of built-in worlds such as Bremen Musician Town).

Done on 2026-12-22, in one pass (the code names text ids of the rulebook, so the two could not be renamed apart), by a script with a
keep-list and a line-by-line review of what a blanket rename gets wrong (the type's own words, the Town Hall's, "in town" of a
world of type Town, a world's own description, two tests that are about an earlier rename and hold the old value on purpose):

- [x] Words a person reads; addresses and the API; files, folders and code names; the rulebook's tables, fields and text ids;
      build steps; this machine's database (its saved worlds and versions came through the build).
- [x] A saved world is read in today's words (`app/lib/upgrades.mjs`); a world file written as `effortless-town/1` is still read.
- [ ] (needs the owner's yes: a published stage's database) `migrations/0005-towns-are-worlds` carries a stage's towns and each
      version's town into the renamed table and column. Written, not run; read the stage's schema before the first publish.
- [ ] (needs the owner's yes: production) The copy's image must be published with the release that carries the rename: the site
      and a copy now speak `X-World-Token`, `WORLD_*` settings and `RUN_AS=world`, and an image built before does not.
- [ ] (needs the owner's yes, each a production name) The Loops branch, the Control Plane GVC, the copy's image name and service
      account, the sign-in tenant, the stage's Secret `TOWN_COPY_CPLN_TOKEN`.
- [ ] The rows of `PageTexts` and `WorldTexts` that only deleted pages read (`step-*`, `app-v1-*`, `ontology-*`, `cases-*`,
      `owl-*`, `title`, `lede`) are still rows: delete them with a test that every text row is read somewhere.

## 4. Stop talking about it

- [ ] `notes/history.md` keeps what was; nothing else in the repository says "legacy", "previous app", "her page" or "tab 4".
- [ ] `TOWNS-PLAN.md` and `SAAS-PLAN.md` are closed: what is still to do moves here, the rest to `notes/`.
