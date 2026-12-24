# syntax=docker/dockerfile:1
# One whole copy of the South Park site, self-contained: the app, its three engines and a Postgres of its own.
# SAAS-PLAN.md: a signed-in person opens one saved version of their world, and the site starts a thrown-away copy of
# the same build, running as that world. This is that copy. See world-copy/README.md.
#
# Build it from the project's folder (the build context is the project itself; world-copy/Dockerfile.dockerignore
# says what of it goes in):
#
#   docker build -f world-copy/Dockerfile -t southpark-town-copy:dev .
#
# The same base as the image a published stage runs in (effortlessapi-www effortless-app-runtime: node:20-bookworm-slim)
# and the same system packages as its tool catalog (python3, postgresql, curl, inotify-tools, psmisc), so what runs
# here runs there.
FROM node:20-bookworm-slim

# Postgres (Debian's layout, /usr/lib/postgresql/<n>/bin, which edit-rulebook.sh --host also expects), Python, and what
# the rulebook editors need to run without Docker (curl, inotifywait, fuser). No cluster is made here: the entrypoint
# makes a fresh one at every start, as the user the container runs as. tini is PID 1: it passes a stop on to the app
# and collects what the app's children leave behind.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates postgresql-common \
    && sed -ri 's/^#?\s*create_main_cluster\s*=.*/create_main_cluster = false/' /etc/postgresql-common/createcluster.conf \
    && grep -qx 'create_main_cluster = false' /etc/postgresql-common/createcluster.conf \
    && apt-get install -y --no-install-recommends postgresql postgresql-contrib python3 python3-venv tzdata curl inotify-tools psmisc tini \
    && rm -rf /var/lib/apt/lists/*

# The Python packages of the OWL engine (rdflib, pyoxigraph) and of the world as an ontology (pyshacl, owlrl), in a
# Python of their own that is the `python3` on PATH. The app asks `python3 -c 'import rdflib, pyoxigraph, pyshacl, owlrl'`
# (app/lib/engines.mjs ensurePythonPackages) and installs them from PyPI into the temporary folder only when that
# fails: here it never fails, so nothing is installed when a copy runs. The versions are the ones the app installed
# on the machine this image was first built on (2026-12-14).
RUN python3 -m venv /opt/southpark-python \
    && /opt/southpark-python/bin/pip install --no-cache-dir --disable-pip-version-check \
       rdflib==7.6.0 pyoxigraph==0.5.14 pyshacl==0.40.2 owlrl==7.6.2 \
    && /opt/southpark-python/bin/python3 -c 'import rdflib, pyoxigraph, pyshacl, owlrl'
ENV PATH=/opt/southpark-python/bin:$PATH

# The project at a path of its own. The app runs its own Python (app/platform/: engines.mjs, concepts.mjs, hub.mjs) and
# reads nothing outside the repository. A published stage has the same shape.
ENV SOUTHPARK_PROJECT=/srv/site/rulebook-examples/talismans-southpark-ontology
RUN mkdir -p "$SOUTHPARK_PROJECT" /var/lib/southpark && chown -R node:node /srv/site /var/lib/southpark
USER node
WORKDIR $SOUTHPARK_PROJECT

# The generated TypeScript of the stored rulebook and of the world's tables (world-tables/, which the platform writes from
# it), compiled here from the sources the build wrote, so dist/ is there and is these sources'. With NODE_ENV=production
# and dist/ present the app never compiles them (engines.mjs TypeScriptSdkEngine.load). The compiler STAYS, in
# effortless-typescript/node_modules: a world handed to a copy may have kinds of fact the build's world has not, its
# tables then have other fields, and the app compiles the engine the catalog writes for them (lib/tables-engine.mjs,
# lib/compile-engine.mjs: the compiler of the project's own generated TypeScript).
COPY --chown=node:node effortless-typescript/package.json effortless-typescript/package-lock.json effortless-typescript/tsconfig.json effortless-typescript/erb_sdk.ts effortless-typescript/erb_runtime.ts effortless-typescript/main.ts effortless-typescript/
RUN cd effortless-typescript \
    && npm ci --include=dev --no-audit --no-fund \
    && npm run build \
    && test -f dist/erb_sdk.js && test -f dist/erb_runtime.js \
    && rm -rf /home/node/.npm
COPY --chown=node:node world-tables/effortless-typescript/package.json world-tables/effortless-typescript/tsconfig.json world-tables/effortless-typescript/erb_sdk.ts world-tables/effortless-typescript/erb_runtime.ts world-tables/effortless-typescript/main.ts world-tables/effortless-typescript/
RUN cd world-tables/effortless-typescript \
    && ln -s ../../effortless-typescript/node_modules node_modules \
    && ../../effortless-typescript/node_modules/.bin/tsc -p . \
    && rm node_modules \
    && test -f dist/erb_sdk.js && test -f dist/erb_runtime.js

# The app's packages (express, pg and the effortless CLI with this platform's binary), exactly as its lock file says.
COPY --chown=node:node app/package.json app/package-lock.json app/
RUN cd app && npm ci --omit=dev --no-audit --no-fund && rm -rf /home/node/.npm

# The rest of the project, as Dockerfile.dockerignore lets it in (no node_modules, no dist/, no .env*, no state of
# this machine).
COPY --chown=node:node . .

# Checked while the image is built, so a copy never finds out at its start: what the app reads is there, the two
# TypeScript builds load and have evaluate(), and the platform's Python is NOT around the project (the app's own
# copies are the ones taken).
RUN set -e; \
    for f in app/server.js app/lib/layworld.mjs tools/lay-world.mjs world-copy/entrypoint.sh \
             effortless-rulebook/effortless-rulebook.json \
             world-tables/effortless-rulebook.rulebook.json \
             postgres-bootstrap/reset-rulebook-db.sh world-tables/postgres-bootstrap/reset-rulebook-db.sh \
             app/platform/orchestration/live_substrates.py app/platform/orchestration/ontology_form.py \
             effortless-owl/src/ontology.owl world-tables/effortless-owl/src/ontology.owl \
             app/platform/orchestration/rulebook-to-ontology/runtime/ontology_to_rulebook.py \
             effortless-typescript/node_modules/.bin/tsc \
             explainer/rulebook-explainer-dag/explainer-dag.js; do \
      test -f "$f" || { echo "ERROR: $f is not in the image: build the project (effortless build) before building this image" >&2; exit 1; }; \
    done; \
    if find . -name '.env*' -not -path './app/node_modules/*' | grep -q .; then echo "ERROR: a .env file is in the image" >&2; exit 1; fi; \
    for d in effortless-typescript world-tables/effortless-typescript; do \
      node -e "import(process.argv[1]).then((m) => { if (typeof m.evaluate !== 'function') { console.error('ERROR: ' + process.argv[1] + ' has no evaluate()'); process.exit(1); } })" "$PWD/$d/dist/erb_sdk.js"; \
    done; \
    app/node_modules/.bin/effortless -version | grep -q . || { echo "ERROR: the effortless CLI (app/node_modules/.bin/effortless) does not run in this image: Excel, LinkML and the rulebook editors need it" >&2; exit 1; }; \
    rm -rf /home/node/.effortless /home/node/.ssotme

ENV NODE_ENV=production
EXPOSE 8080
ENTRYPOINT ["/usr/bin/tini", "--", "bash", "/srv/site/rulebook-examples/talismans-southpark-ontology/world-copy/entrypoint.sh"]
