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

- [ ] The pages a view frames (`admin.html`, `concepts.html`, `versions.html`, `file.html`, `editor.html`) are addressed without
      `/v1/`; the catalog, `Stops`, the header and the tests follow; `/v1/` answers nothing.
- [ ] The first explainer page and everything only it reads are deleted (page, script, styles, `GET /api/page` if nothing else
      asks it, its `PageTexts` rows).
- [ ] The header has one band and one way round (the row of views); `V1`, `#steps`, `#to-v2`, `data-app` are gone.
- [ ] A test that fails if `/v1/`, `LEGACY_STOP` or the old tabs come back.

Open: `/v2/` stays in the addresses of the pages for now (every film and 170 tests name them). It can be dropped in one
mechanical step once nothing else is moving.

## 2. One way of reasoning (the scale story, with nothing to explain away)

How it is on 2026-12-22 (measured, `testing/scale/scale.test.mjs`):

- The stored rulebook holds what was stated. The platform writes the world as tables from it (a table per property, a formula
  per rule, a `closure` field for a transitive rule) and every engine computes those. 1,025 individuals: within ten seconds of
  a change on TypeScript, Postgres and the OWL rules, the three agreeing on every one of 1,073,593 computed cells.
- A world of at most 12 individuals ALSO keeps every candidate fact and rule application as stored rows (`Statements`,
  `Firings`, `DisjointChecks`), reasoned in three rounds by the stored rulebook's own formulas. That second path existed so the
  first explainer page could show its conclusions card by card. It is why the committed rulebook is 6 MB (4 MB of it `Firings`)
  for ten individuals, why `town-files.test.mjs` caps a built-in world at 10, and why `TOWNS-PLAN.md` says "towns stay small".

So the platform scales, and the repository still reads as if it does not. Steps:

- [ ] (needs the owner's yes) Retire the step-by-step path: no candidate rows at any size; `Firings`, `DisjointChecks`, the
      round fields of `Statements` and `Graphs`, `candidates.mjs`, `tools/set-rounds.py` and the tests of rounds go. The stored
      rulebook is then facts, axioms, switches and words: about 0.6 MB. What is lost: the round-by-round ladder behind a
      conclusion in the stored rulebook (the explainer over the tables still opens the rule and its premises).
- [ ] The cap of 10 in `town-files.test.mjs` goes; a built-in world of 50 or more ships and is filmed.
- [ ] The README states the measured sizes and times, written from the scale test's own record, not typed.

## 3. "Town" is "world"

Kept, because it is right: Town is a TYPE of world (its namespace `ns/towns`, its visualizers the Street and the Town Hall,
the names of built-in worlds such as Bremen Musician Town).

Renamed, in this order (each a mechanical change with the whole record run after it):

- [ ] Words a person reads: the `PageTexts` and `TownTexts` rows where "town" means any world (199 rows mention it).
- [ ] Addresses and the API: `/towns/<name>/v<n>/...` to `/worlds/...`; `GET /api/town`, `POST /api/town/edit` and the rest
      to `/api/world...`.
- [ ] Files: `towns/` to `worlds/`, `<id>.town.json` to `<id>.world.json`, `town-tables/` to `world-tables/`, `town-copy/`,
      `TOWNS-PLAN.md`; code names (`townfile.mjs`, `laytown.mjs`, `TownTools`, `townNow`...).
- [ ] (needs the owner's yes: a published stage's database) Tables and fields: `Towns`, `TownTexts`, `TownTemplates`,
      `Graphs.TownId`..., `RulebookVersions.Town`, with a migration that carries the rows of a published stage.
- [ ] (needs the owner's yes, each a production name) The Loops branch, the Control Plane GVC, the copy's image and service
      account, the sign-in tenant.

## 4. Stop talking about it

- [ ] `notes/history.md` keeps what was; nothing else in the repository says "legacy", "previous app", "her page" or "tab 4".
- [ ] `TOWNS-PLAN.md` and `SAAS-PLAN.md` are closed: what is still to do moves here, the rest to `notes/`.
