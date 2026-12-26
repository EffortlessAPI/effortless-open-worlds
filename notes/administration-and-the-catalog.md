# Administration, and the catalog everyone reads

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## Administration, and the catalog everyone reads (2026-12-20)

Owner, 2026-12-19/20: "in an admin area within the tool, we need an entire town builder model - which is itself an open world implementation of this whole
platform"; "where is the admin functionality? I am logged in as an admin but I am not seeing ..."; who an administrator's change to the catalog reaches:
"Everyone".

- **An admin has an Administration entry** in the header of every town (`#administration`, `admin-shared.js`, shown when `GET /api/frame` says `who.admin`)
  and at home (`#home-administration`). It is `POST /api/administration` (admins only): the admin's own world of type Administration (The Platform), begun
  from the built-in one the first time (as `POST /api/towns {from: 'town:<id>'}` begins a town) and the same town after, at its newest house; the answer is
  its address on the stop whose left side is a visualizer's page, with the visualizer the catalog says that type opens in (`?visualizer=Board`). Inside a
  town the header asks the page around it to go there (`town-go`, `v2/town.js`, which keeps what was saved first).
- **The platform's catalog is the newest version an admin SAVED of a world of type Administration** (`people.newestOfType`, `savedCatalog` and
  `fromCatalog` in `app/routes/views.mjs`), read as the town file it is; while no admin has saved one, the built-in world (`catalog.mjs`). `/api/visualizers` and
  `/api/visualizers/:id` read it. A copy of the site (a member's engine) is handed it with every house it is laid (`POST /api/town` `catalog`; one that
  cannot be read is handed as its error). A saved catalog that cannot be read is an error naming that world and version, never the built-in one in its
  place; taking its house away (the bin at home) makes the newest one left the catalog. Not yet: a copy that is already running a house is not handed a
  catalog saved after that house was opened (it is at the next opening).
- `node --test testing/app/administration-entry.test.mjs`.
- **The catalog is the version a Save made current LAST, not the highest number** (2026-12-21: `people.newestOfType` orders by `SavedAt`, then number; a Save
  that IS a kept version, a change put back to what an older version says, saves that version again and so makes it current). `catalog-is-what-was-saved-last.test.mjs`.
- **Every picture draws exactly the widgets the catalog says it implements, and lists the rest** (owner, 2026-12-21, video 08). A widget the catalog does
  not state for a visualizer is not drawn (`term()` of its `plan.js`, `lens()` of the Workflow's `read.js`, return null; what it would draw is carried and
  listed at the side); a widget it states whose role it does not bind is an error that says so. An admin who saves "the Family Tree implements Pets" puts a
  pet at its person's feet in every tree, and one who swaps two bindings (Midway's tooShort and tooTall) changes every fair. The shipped catalog keeps the tree
  without Pets. `node --test testing/app/visualizers-draw-what-the-catalog-implements.test.mjs` (every picture, every widget removed in turn),
  `family-tree-pets.test.mjs`, `family-tree-pet-drawing.test.mjs`. (The Garage's plan joins them when its JobClock work is committed.)
- **A world's gear speaks its own words** (2026-12-21): a platform group (Family, School...) is listed only while a kind of fact in it is in the world, and a
  town file's `groups` (towns/README.md) are the world's own headings (The Platform's: Pictures, Stories, Engines, Parts of a picture, Kinds of world).
  `gear-is-the-worlds-own.test.mjs`.

## The catalog keeps up with the platform (2026-12-25)

Owner, 2026-12-25: "the pizza ontology doesn't load". The app said "The platform's catalog is the world "The Platform" v1 saved by EJ: The catalog (The
Platform) states 0 visualizers a world of type Pizza opens in". Opening Administration makes the admin's own The Platform, begun from the built-in catalog,
and its version 1 was the catalog for everyone from then on. The owner had opened it on 2026-12-21 and never changed it, so every type of world, visualizer and
widget shipped after that day (Pizza, Garages, the Pizzeria, the Class tree) was in no catalog, and a world of those types could not be opened.

- **The catalog is the built-in one as it is today, with what the admin CHANGED laid over it** (`catalogOverBuiltIn` in `app/lib/catalog.mjs`, called by
  `savedCatalog` in `app/routes/views.mjs`): what their newest saved version says that their world's first version (the built-in catalog of the day they
  began) does not, and what it no longer says. A fact by what it says, an individual or a definition by its id; a part that is no list is the saved one when
  the admin changed it. A fact the admin took away stays away though the built-in catalog states it; an admin who changed nothing reads today's catalog.
- Only a world of type Administration begun from the built-in catalog (`Worlds.StartedFrom` is its label) is read this way; one begun from a file somebody
  brought is the catalog as it was saved. A saved catalog that cannot be read is still an error that names it.
- `node --test testing/app/catalog-keeps-up-with-the-platform.test.mjs` (a catalog saved before Pizza and Garages, with an admin's change: both types open,
  the change is kept, a fact taken away stays away). Red without the change, with the owner's error.
