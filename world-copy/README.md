# A copy of the world: one whole South Park site in one container

`notes/service-plan.md` says a signed-in person opens one saved version of their world, and the site starts a thrown-away copy
of the same build, running as that world. This folder is that copy as a Docker image: the app, its three engines and a
Postgres of its own, with nothing outside the container. It is the first piece of step 4 of the plan ("Opening a
house, on this machine"); the front that starts and stops copies is not built yet.

A copy keeps nothing. Its database is made when the container starts and goes with it, so Undo's record and the
versions saved inside a copy cannot outlive it. Stopping the container is a Discard.

## Build

From the project's folder (the build context is the project itself, as it is on disk now):

```bash
docker build -f world-copy/Dockerfile -t southpark-town-copy:dev .
```

The image holds what the project's last `effortless build` wrote (the generated SQL, OWL, TypeScript sources, the
explainer, the documentation pages if they are there). Build the project first; this build does not.
`world-copy/Dockerfile.dockerignore` is a list of what is let in, so a file nobody thought of stays out: no `.env*`,
no `node_modules`, no `.git`, no `.run`, no editor connection files, no tests.

## Run

The image's own world (the rulebook files it was built with):

```bash
docker run -d --name southpark-copy-test -p 127.0.0.1:43700:8080 southpark-town-copy:dev
curl -s http://127.0.0.1:43700/api/health
```

As a world of your own: mount a rulebook JSON and name it. It is laid over the image's rulebook file before the
app starts, and is the copy's version 1.

```bash
docker run -d --name southpark-copy-test -p 127.0.0.1:43700:8080 \
  -v "$PWD/testing/fixtures/full-world.json:/world/world.json:ro" -e WORLD_FILE=/world/world.json \
  southpark-town-copy:dev
```

`docker logs southpark-copy-test` shows each step of the start with its time, then the app's own lines.
`docker rm -f southpark-copy-test` throws the copy away.

A world file is a rulebook (each table `{ "data": [rows] }`), whole or only its world tables: a version as
`GET /api/rulebook.json` gives it, or `testing/fixtures/full-world.json`. Which tables are a world is the build's own
`__meta__` rows `version-fact-tables` and `version-rule-tables`. The same thing by hand, on the rulebook file:

```bash
node tools/lay-world.mjs <a built-in world's id, or a world file>
```

`tools/lay-world.mjs` is a command line over `app/lib/layworld.mjs` (`layWorld`), the one function that does it.

## What the start does (`entrypoint.sh`)

1. Makes a fresh Postgres cluster in `/var/lib/southpark/pgdata` and starts it on `127.0.0.1:5432` inside the
   container, trusting only that address. Not synced to disk (`fsync = off`): the data is thrown away anyway.
2. Makes `erb_talismans_southpark_ontology` and `erb_world_model` and loads each with
   `bash postgres-bootstrap/reset-rulebook-db.sh <url>` in its project folder, as the project's build does
   (`scripts/erb_project.py`, `reset_db`).
3. If `WORLD_FILE` is set, lays that world over the rulebook file (`node tools/lay-world.mjs`).
4. Becomes the app: `node server.js` in `app/`, with `HOST=0.0.0.0`, `PORT=8080`, `NODE_ENV=production`,
   `DATABASE_URL` set to the database of step 2 (the app makes the one for the world's tables beside it).

Every wait has an end (Postgres 30 s, each database 300 s, the world 120 s). A step that fails prints what was
expected and the container exits 1; the app never starts on half a copy.

## Environment variables

| Name | What it does |
| --- | --- |
| `WORLD_FILE` | A path inside the container to the world's rulebook JSON. Unset: the image's own world. Set to a file that is not there: the container stops and says so. |
| `ANTHROPIC_API_KEY` | Read by the app when a Discuss message is sent, as everywhere else. Not in the image. Without it the chat answers that the key is missing; everything else works. |

`HOST`, `PORT`, `NODE_ENV` and `DATABASE_URL` are set by the entrypoint whatever the container
was handed: a copy always runs on its own database. Everything else the app reads (`app/core/env.mjs`) keeps its default.

## What is inside

- Debian bookworm with Node 20 (`node:20-bookworm-slim`, the base a published stage runs in), running as the user
  `node`, with `tini` as PID 1.
- Postgres 15 (Debian's package), started by the entrypoint.
- Python 3.11 with `rdflib`, `pyoxigraph`, `pyshacl` and `owlrl` at pinned versions, in `/opt/southpark-python`,
  first on `PATH`. The app's own check (every file each package's install recorded is there: `ensurePythonPackages` in
  `app/lib/engines.mjs`) passes, so it installs nothing.
- The project at `/srv/site/rulebook-examples/talismans-southpark-ontology`, with no repository around it: the app
  takes its own copies of the platform's Python (`app/platform/`), as on a published stage.
- `app/node_modules` from `npm ci` (express, pg, and the effortless CLI with Linux's binary).
- `effortless-typescript/dist/` for the stored rulebook and for the world's tables (`world-tables/`), compiled while the
  image is built from the generated sources; with `NODE_ENV=production` the app never compiles those. The compiler
  stays in the image (`effortless-typescript/node_modules`): a world with kinds of fact the build's world has not gets
  tables with other fields, and the app compiles the engine the catalog writes for them.
- `curl`, `inotify-tools` and `psmisc`: with the CLI and Postgres, the commands `edit-rulebook.sh --host` asks for.

Nothing is downloaded or compiled when a copy starts or computes. On 2026-12-14 a copy started with
`--network none` answered every page, computed the world on all three engines, compared them (no cell differed), read
the world as an ontology, and took a write.

Measured on that day, on a Mac with Docker Desktop (arm64): the image is 1.1 GB (0.4 GB of it Postgres, Python and
their libraries, 0.25 GB the Node base, 50 MB the two documentation pages); a copy answers `/api/health` 2 to 3 s
after `docker run`, with or without a world; it uses about 80 MiB before its first page and 95 to 170 MiB idle after
use; its peak, comparing the three engines on the tests' world three times over, was 432 MiB.

## What is not in it yet

- **The world by a request.** The plan has the front post the version's rulebook to a copy that is already running,
  guarded by a token made for that one copy. Today the world is a file named at the start.
- **Running as a world.** The switch that hides the version picker and everything else that belongs to the front,
  and Save telling the page around the copy that it saved. A copy today is the whole site as it is on this machine.
- **The concept rulebook file with a world.** `layWorld` writes the rulebook file, not
  `concept-rulebook/talismans-southpark-ontology-concepts.json`. A copy started with a world says that file "already
  said something other than the rulebook" until `POST /api/concepts/write-file` is called once (the app's own route;
  the rows are version 1 and saved at that moment, which is what it asks for).
- **The rulebook editors.** The commands they need are in the image and the app serves them under `/editor/<form>/`
  (there is no Docker in a copy), but starting one has not been tried here: each start runs the editor's own build
  against the hosted catalog and two `npm install`s, so it needs the network and takes minutes.
- **HermiT (Ask HermiT).** The image carries a Java 17 runtime and the pinned `robot.jar` in `/opt/southpark-robot` (`ROBOT_LOCAL_HOME`; about 210 MB),
  fetched while the image is built, and the build fails if the runner cannot find them. The JVM's heap is capped at 384 MB (`ROBOT_JAVA_ARGS`) so it cannot take
  the memory the app, its Postgres and the OWL engine share. Until 2026-12-28 the first check of every copy fetched them into `/tmp` on half a CPU, and a person
  watching the validator waited minutes. Test: `testing/app/world-copy-has-hermit.test.mjs`.
- **Excel, LinkML and Rebuild.** Excel and LinkML call the hosted catalog tools through the CLI, so they need the
  network. The header's Rebuild needs the whole repository and the local tool bus; it cannot work in a copy.
- **Control Plane.** Nothing here is pushed anywhere. On Control Plane a copy would be this image as a workload.

## Who starts a copy

The site itself, run as the front (`./start.sh --front`, or `WORLD_COPY_START` and `WORLD_COPY_STOP` in its environment):
`app/lib/copies.mjs` runs the start command with the copy's id, port and the three things only that copy and the front
know (`WORLD_TOKEN`, `WORLD_TICKET`, `WORLD_FRONT_ORIGIN`) in its environment, hands the copy its world (`POST /api/world`),
and runs the stop command when the house is closed or nobody has looked at it for ten minutes.

| Where | Start | Stop | State |
| --- | --- | --- | --- |
| Docker on this machine | `world-copy/start-copy.sh` | `world-copy/stop-copy.sh` | In use (`./start.sh --front`) |
| Control Plane | `world-copy/cpln/start-copy.mjs` | `world-copy/cpln/stop-copy.mjs` | Written, **not yet run** against Control Plane |
| A process (tests only) | `testing/app/copy-as-process/start-copy.mjs` | `…/stop-copy.mjs` | `testing/app/front.test.mjs` |

On Control Plane the front also needs, as settings of its stage: `TOWN_COPY_CPLN_TOKEN` (a Secret: a service-account
key that may make and delete workloads in one GVC), `WORLD_COPY_CPLN_ORG`, `WORLD_COPY_CPLN_GVC`, `WORLD_COPY_IMAGE` (this
image built for `linux/amd64` and pushed to the org's registry) and, since a workload pulls its image before it
answers, `WORLD_COPY_START_LIMIT_MS`.
