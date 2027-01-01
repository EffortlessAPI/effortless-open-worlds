# Building and running

[Back to the front page](../README.md)

## Running the app

What the build generates is committed (the SQL, the TypeScript, Python and OWL substrates, the workbook, the
explainer), so a clone runs with no build. The steps are on the [front page](../README.md#run-it): make the
database, load it with its generated reset script, `./start.sh`.

- **`unset DATABASE_URL` before loading a database.** The generated `reset-rulebook-db.sh` takes the address in
  `DATABASE_URL` in place of the one it is given as an argument. With that variable set in your shell, the script
  loads that database and not the one you named.
- **The database is named for the folder**, `erb_<folder>` with hyphens as underscores. The world's tables are in a
  schema of it, `world_tables`, which the app makes the first time they are asked of Postgres.
- **`./start.sh` takes port 43210** and stops whatever was listening there.

## Building

Build after a change to the rules (the rulebook, `effortless-rulebook/effortless-rulebook.json`):

```bash
npm install -g @effortlessapi/cli      # once: the effortless CLI (open source, MIT; Node is all it needs)
tools/build.sh                         # every step of effortless.json, then the database loaded again
```

Of the build's steps, all but four call the Effortless tools (`compile-rulebook`, `rulebook-to-postgres`,
`rulebook-to-typescript`, `rulebook-to-ontology` and the rest), which the CLI reaches over the network. They are free
to use, with no account and no licence. The other four are this repository's own scripts in [`tools/`](../tools/), over the Python in
[`app/platform/`](../app/platform/README.md):

- `/ontology`: [`tools/ontology-to-owl.py`](../tools/ontology-to-owl.py) writes the ontology as OWL;
- `/concept-rulebook`: [`tools/extract-concept-rulebook.py`](../tools/extract-concept-rulebook.py) writes the concept form;
- `/world-tables/effortless-typescript`: [`tools/compile-tables-engine.mjs`](../tools/compile-tables-engine.mjs) compiles the tables' engine;
- `/postgres-bootstrap`, last: [`tools/reset-db.py`](../tools/reset-db.py) drops `erb_<folder>`, makes it again and loads
  it. The tables `effortless.json` names under `keepAcrossDatabaseReset` (the people who joined, their worlds, every
  saved version, the sign-in's key) are copied out right before the drop and put back right after. With
  `DATABASE_URL` set, that database is loaded in place and never dropped.

`tools/build.sh` fails when a step failed or the build could not run, and prints where its log is.
[`testing/app/standalone.test.mjs`](../testing/app/standalone.test.mjs) holds that nothing in the build, the app or
the tests reads outside this repository.

## Tests

The tests use databases of their own (every name begins `erb_<folder>_test`; the build's SQL is loaded once into
`erb_<folder>_test_build_<the build's stamp>` and copied for each app a test starts) and temporary copies of the rulebook,
so they never touch a running app, or a copy of the project at another build. Run the one that covers what you changed; the whole folder takes about <!--r:minutes-app-->58<!--/r--> minutes (the record of <!--r:record-date-->2026-12-25<!--/r-->).

```bash
node --test testing/app/open-world.test.mjs      # the three engines, open world
node --test testing/app/standalone.test.mjs      # nothing outside this repository is read
node --test testing/app/street.test.mjs          # needs Google Chrome
```

## What needs more than Node, Python and Postgres

| What | Needs |
|---|---|
| The Excel stop's export and import, the LinkML stop | The network: they call the Effortless tools through the `effortless` CLI, which `npm install` brings with the app |
| Ask HermiT | Docker with the `obolibrary/robot` image, or the network once (a private Java runtime and ROBOT are fetched) |
| The Rulebook stop | Docker, or without it a local run of the same editor; a first start takes a few minutes |
| Discuss | `ANTHROPIC_API_KEY` in the environment |
| The app's Python (the OWL rules, the SHACL checks, the database reset) and the tests | `python3 -m pip install psycopg2-binary rdflib owlrl pyshacl pyoxigraph pyyaml tzdata openpyxl`: the list the tests' workflow installs on a clean machine ([`tests.yml`](../.github/workflows/tests.yml)) |
| The street's tests and the other page tests | Google Chrome (on Linux `google-chrome` or `chromium` on the PATH; `CHROME_PATH` names any other) |

## The history

`main` holds one commit per day up to 2026-12-16: the day's commits were squashed when this project was moved out,
so the history says what changed each day and not why each line did. The reasons are in
[`notes/`](../notes/README.md), the working notes of the people and the assistants who built it, one page for each area
and dated entry by entry; [`CLAUDE.md`](../CLAUDE.md) is only the short statement of how the project is now (since
2026-12-22; the long dated history that was once in it moved there). They are not the way in: the front page is.

## Notes on the build

`app/public/rulespeak/documentation.html` holds all 16 languages and is 28 MB, so it is generated by
the build and not committed; the per-language Markdown files (`documentation.<lang>.md`, beside it)
are. The step writes inside the app's folder so that a published site makes the page when it is
published. The step is named `rulebooktorulespeak` and calls `rulebook-to-documentation` itself.

`./start.sh` keeps the server in the foreground. On a machine with Postgres.app, a
detached server is refused by its client check, and the Postgres engine then reports
itself unavailable (the other engines keep working).
