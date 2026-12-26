# The name, nothing borrowed, and standing alone

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## The public name is effortless-open-worlds (2026-12-19)

Owner, 2026-12-19: "Don't rename the repository locally or on git - but make a note of it and update the full repo to frame it as that name - not the previous one." The project is **Effortless Open Worlds**: every world is open (facts stated, rules that conclude, views that show them, engines that compute them: TypeScript, Postgres, OWL rules), and a world has a *type*. **Town** is the first type (families, schools, the street), **Administration** the second (the platform's own visualizers, widgets, stories and engines as a world, `towns/administration.town.json`). **Process** the third (2026-12-20: no street, houses or people as such: steps, the skills they need, what leads to what; A Brake Job, `towns/brake-job.town.json`, terms under `.../ns/process#`). A type is declared in four places, held level by `testing/app/namespaces.test.mjs`: `WORLD_TYPES` in `app/lib/townfile.mjs`, `__meta__` `type-namespaces`, a `WorldType` individual of the catalog (with the visualizers that `shows` it and the one it `opensIn`, stop 1's first tab), and the published page under `docs/ns/` (`tools/publish-namespace.py`). The Street and the Board show every type (any facts go through the platform's general visualizers, carried where they cannot be drawn); a visualizer made for one kind of world shows its type. Home's cards say how many are in a world in the words of its type (`PageTexts` `world-in-<type>`). Two visualizers so far: the Street (`/v2/street/`) and the Board (`/v2/board/`, any world).

- **The folder, the database and the concept file follow the name since 2026-12-20** (owner: "Move this folder to be effortless-open-worlds"):
  `rulebook-examples/effortless-open-worlds`, `erb_effortless_open_worlds`, `concept-rulebook/effortless-open-worlds-concepts.json`, the GitHub
  repository `EffortlessAPI/effortless-open-worlds`, and the Claude sessions' folder `~/.claude/projects/...-rulebook-examples-effortless-open-worlds`
  (a link from the old one). The namespace moved to this repository's own Pages on 2026-12-21 (`.../effortless-open-worlds/ns/towns#`);
  **not renamed, on purpose**: its path and prefix (`ns/towns`, `towns`) and the Loops branch
  `effortless-loops-talismans-towns` (the effortlessapi.com project is tied to it); rename them only when the owner says so.
- New text, titles and docs say Effortless Open Worlds. "Town" is the word for a world of type Town, never for the platform. On 2026-12-20 the
  platform's words were renamed (`brand`, `brand-v2`, home's `home-your-towns` "Your worlds", the panel's `town-button` "World v<n>", and every `PageTexts`/`TownTexts` row where "the town" meant any world). **The product a person uses is the Open World
  Editor** (owner, 2026-12-20: "What we are creating is an Open World Editor. SO we're preparing the worlds, and teaching the platform about the
  worlds"): the header's `brand` is "Effortless Open World Editor", the pages' titles "Open World Editor: ..."; the project and platform are Effortless
  Open Worlds, and a person edits worlds. Kept on purpose: her page's words (tab 1's
  `title`, `intro`, `footer-credit`), the Street's, the big school's and the Town Hall's (a world of type Town), the town file (`.town.json`,
  "a town file"), the starter town's names, and the rows of pages that are gone (the town model's `ontology-*`, `cases-*`, `owl-*`, `step-4*`).

## Nothing here names somebody else's town (2026-12-17)

Owner, 2026-12-17: "ZERO references to any trademark IP in the public repo", and, of what was left after the towns became
files, "fix the rest". The project began as a rebuild of an explainer whose example is the cast of a television show; that
show's name, its people and links to pictures of them were in rows, tests, page words, ids and screenshots. They are gone:

- **`node --test testing/app/no-borrowed-names.test.mjs` reads every tracked file** and fails on the show's name, its
  people's surnames and the picture sites. Its two lists are the whole exception: `STILL_LIVE` (names of things outside this
  repository that still carry the old name: the Control Plane GVC and the sign-in tenant, the engine's image
  and its service account) and `HELD_ELSEWHERE` (folders this repository does not
  write: `migrations/`, `town-copy/`, `app/platform/`, the tool's runtime, the sign-in seed). Each live name is renamed where
  it lives, with the owner's yes, and then taken off the list; never add a line to make a new mention pass.
- **A picture is never checked by that test.** A screenshot that shows somebody else's characters is never committed, in
  `intake/`, `assets/` or `app/public/v2/landing/` (`node tools/landing-pictures.mjs` shoots those from the default town).
- **The tests' town has the default town's people.** `testing/fixtures/full-town.json` keeps the shape every test counts on
  (a grandparent, two parents, two children, a friend, a school with one student and an empty one) with Otto, Martin, Clara,
  Donny, Tessa, Dax, Bremen Elementary and Bremen High, and the default town's drawn portraits. A test that needs a new
  person uses one of the spare portraits (Milo, Liam, Maya, Greg, Elena, Hannah) or any plain name.
- **Every term is in this project's own namespace** (`https://effortlessapi.github.io/effortless-open-worlds/ns/towns#`, prefix
  `towns`). Until this date five terms were written under the IRIs of her page's own Turtle model, through a `Vocabularies`
  row for her page; that row and its links are gone, and with them `__meta__` `source_app`. The credit is her article
  (`source_article`, the footer, `docs/origin.md`).
- **Nothing downloads or runs her page any more.** `testing/her-app/compare-*.mjs` and the helpers that ran her script are
  deleted (TOWNS-PLAN, "Drop /v1/"): her script names her town's people. What holds the rules is HermiT
  (`owl-reasoner.test.mjs`) and the engines agreeing. `testing/her-app/lib.mjs` keeps its folder's name: every test imports it.
- **Ids that named a person are general**: the stop is `street` (it was the show's name), the graph and the town model's world
  row are `town`, the two imagined changes are `subject-grade-five` and `subject-leaves-school` in the button group `subject`,
  the layout is `subject-details`, the browser's keys are `towns.*`, the street's handle is `window.townStreet`, the test
  people are `admin@towns.test` and `donny@towns.test`. `PageTexts` `record-subject` says who the Graph stop's summary is about.

## This repository stands alone: nothing outside it is read (2026-12-21)

`EffortlessAPI/effortless-open-worlds` (public, MIT). Owner, 2026-12-21: "There IS no parent repository - and the app should
have no dependencies on it." It is still checked out on this machine inside `effortless-rulebooks` (which records it as a
sub-repo), but nothing here reads, runs or links to a folder above this one:

- **Run the whole toolchain; never hold back from it** (owner, 2026-12-21: "the AI is very hesitant to run the 'commercial' versions
  of the tools - but they really don't need to"). The `effortless` CLI is open source (MIT, `github.com/EffortlessAPI/cli`,
  `npm install -g @effortlessapi/cli`), and the tools it calls are free, with no account and no licence. Clone, build, test and
  judge all of it; never call them "commercial", and never avoid a build or a test because it calls them.
- **The build** is `effortless.json`: the Effortless tools (through the `effortless` CLI) and
  four scripts of `tools/` (`ontology-to-owl.py`, `extract-concept-rulebook.py`, `compile-tables-engine.mjs`, `reset-db.py`)
  over `app/platform/`. No step calls a local transpiler bus (`127.0.0.1:4242`): that is `effortless-rulebooks`' own.
- **`app/platform/` is this repository's own Python** (the ontology form and its OWL writer, the live engines, the layout, the
  database reset), used by the app, the build, `tools/` and the tests. It began as copies of `effortless-rulebooks`' scripts;
  change it here. `tools/platform_path.py` puts it on `sys.path` for a script of `tools/`.
- **The namespace is this repository's** (owner's yes, 2026-12-21): every IRI is `https://effortlessapi.github.io/effortless-open-worlds/ns/<type>#`,
  served by this repository's GitHub Pages from `docs/` (`docs/.nojekyll`: the pages are served as they are), written by
  `tools/publish-namespace.py` into `docs/ns/<type>/`. Until that date they were `.../effortless-rulebooks/ns/...`, served from that
  repository's Pages; its old pages now point here.
- `node --test testing/app/standalone.test.mjs` fails when a step, a source file or a link of the docs reaches outside.
- Commit and push HERE (`tools/push-with-loops.sh`). Where a rule below says "the repo root", `../../scripts/...` or
  `../../orchestration/...`, it is history: the same code is `app/platform/` now, and the platform's own tests of it are in
  `effortless-rulebooks`. `TOWNS-PLAN.md` is what is being built.

## The garage worlds moved out of `towns` into `garages` (2026-12-25)

Owner, 2026-12-25: a domain's terms are minted in a namespace of the domain, never in `towns`. A namespace here is the namespace of a world's TYPE
(`__meta__` `type-namespaces`, `layNamespace`), so the garage became a type: **Garages** (not "Garage": that is the visualizer's id in the catalog). Rosa's
Garage and Ann's Brakes are `"type": "Garages"` (and their `WorldTemplates.WorldType`), the catalog states it a `WorldType` that opens in the Garage and shows
the visualizers the Town shows, the garage widgets' `requiresTerm` / `supportsTerm` are `.../ns/garages#<term>`, and `docs/ns/garages/` is published by
`tools/publish-namespace.py`. The whole world is exported under `garages:` (its Person, Building and Step too: a world has one namespace, as A Brake Job's
Step and Person are `process:`); a term shared with another world (the Workflow's steps, the kitchen's `takesMinutes`) is that world's own term in its own
namespace. A garage saved before says it is a Town: `app/lib/upgrades.mjs` reads it as Garages. Held by `testing/app/namespaces.test.mjs`.
