# Versions, home, and addresses

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## A town is a complete snapshot, and nothing of it is in the browser (2026-12-14)

`SAAS-PLAN.md` is the design of towns as a service (a town per signed-in person, each a list of snapshots) and says what is built. Its first rule is in
force now: **what belongs to the town is rows, never browser storage.** What the street draws (each `StreetFeatures` row names its `SwitchField`), the speed of
its day (`StreetSpeed`) and its note (`StreetNoteIsClosed`) are fields of the one world row of both rulebooks (`Reasoning` in the town, `Graphs` in the
ontology, same names), carried by `streetFields` in `app/lib/sdlaf.mjs` the way a setting is: an unsaved change, in every version, undone by Undo. This reversed the owner's rule of 2026-12-13 (the street's settings in `localStorage`, `Workspace.apart`, not versioned); those keys and that code are gone. A
feature is off only when its field says false (a version saved before the fields existed draws everything). A new drawing is a `StreetFeatures` row, its
boolean field on both world rows, and the builds. The layout of the screen (dividers, open sections, the editor's switches) is the PERSON's, not the town's: it
stays in the browser until the launcher can keep it for a signed-in person, and is never a row of the town. `?features=` still sets the street for a film or a
test and writes nothing. `node --test testing/app/street-settings.test.mjs`.

## Home is the town's saved versions, as houses; each has its engine (2026-12-14)

Owner, 2026-12-14: "The landing page should show a single town version for the connected user. And when they click it THEN and only then would it show
this full page ... [ v2 - saved just now ] [ v1 - saved 10m ago ] [ + add a new town from a template ]", and "each version having an associated (default)
runtime - so that we can reclaim that whole top computed by section".

- **The bare address is home**: `/` goes to `/v2/towns.html` (`app/public/v2/towns.*`). Every saved version is a house, newest first (by number), with its
  number and how long ago it was saved, who was in town at its windows, what it says, and what changed since the version it was saved from; the last card
  adds a new town from a template (the `Scenarios` rows of `ButtonGroup reset`, until templates are marked versions). The page decides nothing: every figure
  is `GET /api/versions` (`versionsView`: `saysOfSchools` per version, kept by the hash of what the version says; `since`; `engine`; `engines`; `town`).
  Its words are `towns-*` in `PageTexts`. The logo (the name is **Effortless Open World Editor** since 2026-12-20, "One model, any view" its subtitle; it was Effortless Town Designer and "One model, ten forms") is the way home from the town. **The product is a town designer** (owner, 2026-12-15: "It should be a town designer. That should be the framing throughout the project."): a person designs towns, each design a street of saved houses, opened in their own town designer (the engine). Every word a person reads says so; code keeps its names (copies, `Towns`).
- **A mix** is the rules of one version with the facts of another, laid at once (`takeParts`, `POST /api/versions/mix {rules, facts, engine}`): unsaved, so
  it is the next house once named and saved, and it says what it is a mix of until then. Refused over unsaved changes, as a switch is. Which tables are a
  version's facts and rules are the `__meta__` rows `version-fact-tables` and `version-rule-tables` (the competency questions are with the rules).
- **A house at home has a bin and an engine of its own** (owner, 2026-12-15): `DELETE /api/houses/:key` (the last house takes its town with it, `people.deleteHouse`); the engine picked on a house is kept with it (`POST /api/houses/:key/engine`, its `RulebookVersions.Engine`), so a refresh and the next opening use it.
- **At home a house is dropped on another to mix them** (owner, 2026-12-15: no Open button, no mix buttons, no mix box at the foot). A click on the house
  opens it; a card dragged onto another opens a list of what the dropped house brings: its people and places and each kind of its facts (ticked) and its
  settings (NOT ticked: the rules are the house dropped on's unless asked). `POST /api/houses/open {into, from, take: {people, kinds, settings}}`
  (`factsTaken` in `app/routes/front.mjs`): the town is the house dropped on, the dropped house's facts laid over it unsaved, so a Save is the next house of the town
  dropped on. Words `home-drop-*`. `testing/app/front.test.mjs` holds both sides.
- **The engine is the running app's, and a version remembers its own.** `runningEngine()` in `app/core/rows.mjs` answers every request that names no engine;
  `POST /api/engine {id}` changes it (a house's switch, or More); a Save records it (`RulebookVersions.Engine`), and a version is opened on the engine it was
  saved with unless the request names another. Nothing about the engine is kept in the browser (`erb.backend` is gone). The header's band has no Computed by
  row: the switch, Compare and Ask HermiT are in More, with the same ids. A request may still name an engine (`X-ERB-Backend`, `?backend=`): tests, Compare.
- `node --test testing/app/towns-page.test.mjs` holds all of it.

## Every place has an address, and F5 comes back to it (2026-12-19)

Owner, 2026-12-19: "the entire app needs to use /urls/like/this/{with_town_names for example}/and/other urls. F5 should always take us back to the same
place we were. (including the active tab that we are on)".

- **Home is `/towns`; a house is `/towns/<town>/v<number>`; the place in it is the last part**: `/towns/tiny-town/v3/street` (a stop), `/…/versions`,
  `/…/file`, `/…/editor`. `/` and `/v2/towns.html` go to `/towns`. A town's part of the address is its name as a slug (`townSlugs` in `app/routes/front.mjs`: two
  towns of one person with the same name are `my-town` and `my-town-2`, in the order they were made; `GET /api/home` gives each town its `slug`).
  Renaming a town changes its address; an address that names no house of the person's goes home.
- **The page at a house's address is `v2/town.html` (`town.js`), for every town**, in a copy or in the site itself (an admin's): it opens the house
  the address names (`POST /api/houses/open {at: {town, number}}`: as a click at home does, so a house that is open there already stays as it is, unsaved
  changes and all), frames the town, and keeps its own address where the person is. Home only goes to the address (`open` in `home.js`). There is no
  `town.html#…` any more, and an admin's town is no longer the top page of the browser: it is in the same frame, of this site.
- **The town's pages say where they are** (`town-at`, from `ROOT` in `admin-shared.js`, each time a page of the town loads or its history changes), and
  `town.js` maps it both ways (`inner`, `outer`: `/v2/?stop=street` is `/street`, `/versions.html` is `/versions`). `ROOT` stops at the window whose
  parent says `townDoor`; `DOOR` is "there is a page around this town", and it, not `copy.site`, decides that the logo, a Save and what the person does
  are SAID to that page (`town-home`, `town-saved`, `town-active`). A Save moves the address to the new house's number (`pull` answers `at`).
- A new page of the town that is opened at the top of the town (not inside a stop) gets its name in `PAGES` of `town.js`, or it has no address.
- `node --test testing/app/town-address.test.mjs` (a house, a stop, the versions page, a reload at each, a pasted address, one that names nothing);
  `front.test.mjs` holds the addresses for a town in a copy of its own.

## The header says which world is open, and the name is changed there (2027-01-01)

Owner, 2027-01-01, of a picture of the header: "You can't tell me which world we are editing here, can you? The editable name of the world needs to be visible
from that header - prominantly - with the logo of the world in fact. The administration button can go under the more list."

- **The picture and the name are `world` of `GET /api/frame`, and of `GET /api/views`** (`worldSaid` in `app/routes/views.mjs`), which the header asks again
  whenever the rows have moved on, so an Undo, a switch of version and a rename made elsewhere show. The picture is the one Home's cards use (`worldPicture`).
  At the front a member is told no world there: the one open in the site is an admin's.
- **A rename is an edit of the world**: `{ op: 'rename', world: true, label }` of `POST /api/world/edit`, the world row's `Label`. It is unsaved until Save, and
  Undo takes it back. A blank name is refused by the server, in the words of `bar-world-name-blank`.
- **The name is in two places, and they are one name** (`called`, `keepName` in `app/routes/front.mjs`): the person's list of worlds (`Worlds.Label`: Home and
  the address) and the open world's row. A house is opened by the list's name, whatever its version was saved with. A name given in the open world reaches the
  list at once, before any Save (the header says `world-renamed`, and `world.js` asks for what the engine holds), and the address follows. A rename through
  `POST /api/worlds/:id/rename` is made in the open world too. The conversation kept in the browser by the world's name moves with it.
- **The browser's tab** says the world first: a page gives its own words to `H.title(...)`, never to `document.title`.
- Administration is an entry of More. `node --test testing/app/world-name-in-the-header.test.mjs`.
