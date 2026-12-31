# The front, sign-in, and a person's own engine

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## One build, run two ways: the front and a town (2026-12-14)

**There is one site for people: the front (2026-12-17).** Owner: "Why are there two modes? Why are we keeping the old mode?" Until this date a site
started without the two copy commands (plain `./start.sh`) was the one-town app, whose home was the old list of one town's versions with the rules/facts
mix bar (`towns.js`), and it looked as if days of work were gone. Now the site is always the front: sign in, your towns, each a street of its versions,
drag one house onto another. Without the copy commands every town runs in the site itself (`SITE`, as an admin's always does: one shared town in
memory on this machine); with them a member's runs in a copy. `RUN_AS=town` is a copy; `RUN_AS=engine` is the same one town with no door and no home,
ONLY for the tests (`startApp` sets it unless a test asks for the front). `towns.js`, its test and `POST /api/versions/mix` are deleted.

`SAAS-PLAN.md` is the design. What is built:

- **`RUN_AS=town` is a copy of the site that runs one town** (the switch is in `app/core/env.mjs`). It needs `TOWN_TOKEN`, `TOWN_TICKET` and
  `TOWN_FRONT_ORIGIN`, made by the front for that one copy, and answers nobody else: the front's own calls say the token (a header), the one browser shows
  the ticket once in the frame's address and keeps it as a cookie (`SameSite=Lax` on http; `None; Secure; Partitioned` on https, where the copy is another
  site inside the front's page). `POST /api/town {town, changes?, engine?}` lays the town over the copy's own files with `layTown` and begins again from
  them; `changes` are laid over it unsaved (a mix). `GET /api/town/saved` is what was saved in it. A copy has no home and no versions page; its header
  (`admin-shared.js`, `copy`) names a version in place, tells the page around it `town-saved` and `town-home`, and never reaches for `window.top` (`ROOT` is
  this site's own topmost window). A copy's pages frame each other, so its `frame-ancestors` names itself and the front.
- **The front starts copies with two commands** (`TOWN_COPY_START`, `TOWN_COPY_STOP`; `app/lib/copies.mjs`): start is run with `COPY_ID`, `COPY_PORT` and
  the copy's four settings in its ENVIRONMENT (never on a command line) and prints the copy's address; stop is run with `COPY_ID`. Where a copy runs is the
  commands' business: `town-copy/start-copy.sh` (a container of `southpark-town-copy:dev` on this machine; `./start.sh --front`), the tests'
  `testing/app/copy-as-process/` (the app as a process). Never put `docker` in `app/`. **A copy is a PERSON's town engine** (2026-12-15): `warm` starts
  it when they are home (`GET /api/home`), every browser they sign in from finds it (`ofPerson`), and every house they open is laid into it
  (`POST /api/houses/open {facts, rules?, engine?}`: `leave` keeps what was saved in the town there and parks what was not, under that house, until it is
  opened again; `lay` hands the copy the new one). Getting it ready is five friendly steps (owner, 2026-12-15): breaking ground, laying the foundations, teaching the town its rules,
  putting in the tools, moving everyone in last. The first two follow Control Plane's phases (`PHASE running|answering` lines of `town-copy/cpln/start-copy.mjs`);
  the ones after are paced over the fresh address's wait (`ADDRESS_WAIT_MS` in `copies.mjs`, measured about 50 s), and what the copy itself reports
  (`GET /api/town/boot`: `bootChecks`, and before the app starts `town-copy/boot-status.mjs` with the entrypoint's `TOWN_BOOT_LOG`) replaces them with
  their real states and times; moving everyone in is done only when the copy is ready. Home draws them in the band at the top right, beside the account icon (`#engine-status`: one line, its steps and Start / Restart / Stop under it on a click; `#account`: who is signed in and Sign out, the seed's `POST /api/auth/logout`; the seed's own pill is hidden by `::part(badge)` once signed in; owner, 2026-12-15), words `boot-*` and `account-*`. `/v2/town.html`
  frames it and has saves kept (`/api/copies/:id/pull`, `keepSaved`); going home leaves it running. **An engine is held by what its person DOES,
  never by a page being open** (owner, 2026-12-16): a click, a key, a scroll on home (`POST /api/copies/mine/touch`) or inside the town (the copy's
  `admin-shared.js` watches its own frames and posts `town-active` to `town.html`, which sends `/api/copies/:id/touch {active: true}`), each said at most
  every 15 s; `GET /api/copies/mine` and `touch {active: false}` only ask. One nobody has done anything in for `TOWN_COPY_IDLE_MS` (thirty minutes) is
  closed, its saves kept first; its status carries `offInMs`, the countdown beside Stop (`boot-off-in`). `POST /api/copies/mine/start|stop|restart` are home's buttons. With neither command set, a house opens in the site's own
  rows, as before.
- **An admin's towns run in the site itself, on every stage, Dev included; a member's in an engine of their own, Dev included** (owner, 2026-12-15: "ej and admin on dev run it locally - but make donny a user that opens up the external engine like it does on production"; `SITE` in `server.js`). The sign-in reads its session only under `/api`, so for a page the front reads it from the seed's own cookie with the seed's `readSession` (without it `/v2/` sent a signed-in admin home: "The town is not opening"): an admin passessuch a person passes the front's gate to every page
  and route, a house is laid into the front's own rows in memory (`layHere` with `files: false`, over `layTownInto`; the files stay the build's), and the
  front's header knows it (`/api/frame` `copy.site`: its logo pulls the saves and goes home). `siteOrCopy` gives SITE and a copy the same five operations,
  so a house is opened, kept and parked the same way wherever it runs. **The templates are the admins' towns, each at its newest version**
  (`people.templates()`), with the rulebook file's version 1; nothing is marked (`RulebookVersions.IsTemplate` is no longer read). The editors do not
  run for an admin's town yet: the front answers `/editor` before it knows who asks.
- **The front keeps towns for the people who sign in, and runs none itself** (2026-12-14). Sign-in is the platform's sign-in seed, mounted in
  `app/routes/door.mjs` only when the site is the front (`FRONT`: the two copy commands are set): `server/magic-links/` (never edit it: `UPGRADE.md` there), its
  `magic-links.config.json`, and in the rulebook `AppUsers`, `AppRoles` and two `ERBCustomizations` rows (the database's sign-in rules; `install.mjs`
  writes them, never by hand). Those tables, `Towns` and `ERBCustomizations` are `DATABASE_TABLES` (`hub.mjs`): no part of a town. On this machine the
  seed is "pick who you are" (`POST /api/auth/simulated/sign-in`); `POST /api/join {email}` makes somebody new a person, and on a published stage an
  address that asks for a code is made one first. `app/lib/people.mjs` is the one store of people, towns and a town's versions; every statement of it runs
  through the seed's `asSystem`, and WHO MAY SEE WHAT is its WHERE clauses and `houseFor` / `myCopy` in `app/routes/front.mjs` (a person's own towns; a template is
  everybody's to read, its owner's to open). `GET /api/home` is a person's towns, houses, the templates and their engine; `POST /api/towns {from, label}`
  starts a town from a template (`file` is the rulebook file's version 1). What the front answers anybody but an admin is `FRONT_API`:
  add a route there or it answers 403. Home is `app/public/v2/home.js`; a house is drawn by `v2/houses.js`.
- **Every statement the app makes on its own database says it is the system** (`app/lib/dbpool.mjs`, used by `dbtable.mjs` and the Postgres engine): the
  sign-in rules hold every table to row-level security on a published stage, where a bare connection sees no rows. Never open a `pg.Pool` on
  `DATABASE_URL` yourself. `testing/app/held-to-rls.test.mjs` fails without it (`new row violates row-level security policy`).
- **On the platform the site is the front, and its copies are Control Plane workloads** (2026-12-14): `effortless-app.json` `env` names
  `town-copy/cpln/start-copy.mjs` and `stop-copy.mjs` (REST, like the platform's own client; a `.mjs` command is run by the app's own node), the org, the
  GVC `talismans-southpark-ontology` and the copy's image. The one Secret is `TOWN_COPY_CPLN_TOKEN` (a key of the service account
  `southpark-town-copies`; `town-copy/cpln/access.yaml` is what it may do). **After a change to the app or a build, publish the copy's image**
  (`world-copy/publish-image.sh <tag>`; approved without asking, owner 2026-12-31) **and name the new tag in `effortless-app.json`**: a house runs
  the image, the site runs the release, and nothing checks that the two are level. A stage's first people are migration `0004-people-who-sign-in`.
  The sign-in tenant is the project's own (`tenantId` in `server/magic-links/magic-links.config.json`): with `STAGE` a published stage's name the door
  emails a code; unset, it is "pick who you are". `./start.sh` on this machine is still the site's own one town; `./start.sh --front` is the front with
  Docker copies.
- **The app stays up while its database is dropped and loaded again** (2026-12-25). The drop ends every connection. A request in the middle of its
  statements is refused in words and the next one opens a new connection. Until this date a connection the app was holding between two statements
  said so as an `error` nobody listened to, and the app's process ended: on GitHub's runner `app.test.mjs` failed with "fetch failed" every night.
  Every connection of `app/lib/dbpool.mjs` now has a listener for its whole life; a pool opened anywhere else needs the same
  (`pool.on('connect', (client) => client.on('error', ...))`). Test: `app.test.mjs`, "a connection the app holds when the database ends it".
- **What exists only in this machine's database is kept by the database step itself** (2026-12-20). A build's last step drops and reloads the
  database, and the people who joined, their towns, every saved version and the sign-in's signing key (`auth.ml_key`) exist ONLY there.
  `effortless.json` declares them (ProjectSettings `keepAcrossDatabaseReset`: `app_users,towns,rulebook_versions,auth.ml_key=replace`) and the
  platform's reset (`erb_project.reset_db`, parent repo) copies them out right before the drop and puts them back right after the load (a `pg_dump` of
  the server's own version; the copy is kept, its path printed). Until this date `tools/build.sh` copied them before the WHOLE build and put them back
  after it: a version saved during the build's minutes was lost, and the new key each reset makes signed everybody out. A sign-in lasts 30 days
  (`sessionHours` 720 in `server/magic-links/magic-links.config.json`, written into the seed's SQL by its `install.mjs`; that script rewrites the
  whole rulebook and loses number texts, so lay its one changed row in by hand: a bug of the seed's). Build with `tools/build.sh` (it fails when the
  build could not run). Push with `tools/push-with-loops.sh`: it pushes the Loops branch and keeps its one pull request into main open; main takes it only by "Squash and merge" (the only merge GitHub offers here since 2026-12-15). Never push the branch to main. **And there is no building one step**: `effortless build -id <step>` ran EVERY step, the database's reset with it
  (2026-12-18: a session meant to regenerate two files of `postgres-bootstrap/` that way and wiped this machine's three towns and eight
  saved versions; they were put back from the copy `tools/build.sh` had made ten minutes earlier, `$TMPDIR/towns-saved-<time>.sql`).
  Whatever the change, the only command is `tools/build.sh`; in the town model's folder a bare `effortless build` is safe (that
  database holds nothing of anybody's).
- **`tools/build.sh` fails when the build could not be run, and a session's shell needs `dotnet` on its PATH** (2026-12-19). The `effortless` command
  is a .NET program; from a session's shell it died with "Failed to run CLI: Error: spawn dotnet ENOENT" before its first step, and the script said
  "built" and exited 0, because it read only the CLI's "FAILED: <step>" lines. It keeps the command's exit now and prints the log's last lines. Before
  a build from a session: `export PATH="/usr/local/share/dotnet:$PATH"` (and node's and Postgres.app's folders). The tests need the `python3` of
  `/usr/local/bin` first on the PATH: it has `psycopg2`, `rdflib` and `owlrl`; `/usr/bin`'s has no `psycopg2` (Compare the engines fails with
  "No module named 'psycopg2'") and Homebrew's has no `rdflib`.
  `node --test testing/app/build-says-when-it-did-not-run.test.mjs`.
- **A published image is the commit it is tagged with** (`git tag image/<tag>`, pushed by the script): the script builds that commit, with this
  machine's git-ignored build outputs beside it, so uncommitted work stays out. To publish an earlier one again, check out its tag, build the project
  and run the script under a new tag. A local image (`docker build -f world-copy/Dockerfile -t southpark-town-copy:dev .`) is the working tree:
  rebuild it after a build or a change to the app, or a copy runs yesterday's pages.
- Tests: `town-copy.test.mjs`, `front.test.mjs`, `held-to-rls.test.mjs`. They use ports 438xx.
- **Anybody with an email may join, and no engine starts before the email is confirmed** (owner, 2026-12-28: "before starting up an engine for any
  user, we need to confirm their email address. At least for now"). An address that asks for a code is made a person first, and is a name in the table
  and nothing more until the code comes back: each route that starts an engine needs a session, and a published stage gives one only for the emailed
  code or the button beside it. `email-before-engine.test.mjs` runs the site as a published stage does and holds it. The sign-in screen said "Only
  people this app has approved get one", the seed's words for an app that approves people; `<ml-gate anyone>` (seed 2.6.0) says what is so here.
