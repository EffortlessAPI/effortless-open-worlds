# Values worked out by a formula, and the world's clock

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## Values worked out by a formula, and the world's own clock (2026-12-20)

Owner, 2026-12-20: "I want to be able to have time based computations and conclusions", and "the full rulebook capabilities in the UI". Decided:
derived values are RULEBOOK FORMULAS; NOW() is THE WORLD'S OWN CLOCK, never the wall clock; a finished ride is CONCLUDED (and, since the owner's word of the
same evening, then CLEARED by the Fair page: below).

- **A derived value is a Properties row with a `ValueFormula`** (the stored rulebook's column; `formula` of a value property in a town file;
  `erb:valueFormula` in OWL; `ERBFields.ValueFormula` on the town's tables). The formula is in the ontology's own names (`{{heightCm}}`,
  `{{isRiding.rideSeconds}}`, `SUM`/`MIN`/`MAX({{link.value}})`, `COUNT({{link}})`, `NOW()`): towns/README.md, "A value worked out by a formula".
  The platform writes it as the tables' formulas (rulebook-to-ontology `reasoning.derive`), so every engine computes it; the app computes nothing.
  Nobody states one (`explainer.stateFact` and `townRows` refuse). `{ op: 'derive', label, formula, datatype, of }` of `/api/town/edit` adds one
  (through the rails' `rowAdd`); a formula the platform cannot compute is refused by name with the whole change. Discuss: `add_derived_value`.
  A class defined on one (`ClassDefinitions` `OnProperty` + `HasValue`) is concluded and is never OWL (a reasoner computes no value).
- **The world's clock is four fields of the one world row** (`Graphs` `ClockInstant`, `ClockSetAt`, `ClockIsRunning`, `ClockSpeed`; the tables'
  `Reasoning` has them, and `WorldNow`, the one line of clock arithmetic, as a formula). A setting like any other: unsaved, in every version, in a
  town file's `settings`. `{ op: 'clock', running, speed, at, by }` changes it, keeping the time where the engine computed it (`WorldNow` at that
  look's instant): never work the world's now out in the app or a page. `GET /api/town` `clock` and `GET /api/town/clock` say it; the clock on
  every page's band is `v2/world-clock.js` (words `clock-*` in PageTexts); Discuss: `set_clock`.
- **Each engine's NOW() is pinned to the instant of the look** while the clock runs (`instantOf` in `lib/tables-engine.mjs` sets the tables' sheet
  `now`; `lib/engines.mjs` hands it over the platform's way: `FORMULA_NOW` for TypeScript and the OWL rules' runner, `erb.now` for one Postgres
  reading), and what an engine keeps is kept for the rows AND that instant. Stopped, nothing depends on the time outside. Never cache a value that
  reads the clock: the tables never mark one `Cache` (a write refills a cache; time passing writes nothing).
- **The Fair is timed by conclusions**: `rideEndsAt`, `secondsLeft`, `rideIsOn` (towns/family-fair.town.json), `StillRiding` and `FinishedRide`.
  A drag states `startedRidingAt` at the world's now; a finished rider steps off with "Rode the Comet". **The Fair page clears a finished ride**
  (owner, 2026-12-20: "When a player finishes a ride, it needs to remove that ride from them"; asked whether the page or the server should: "The fair
  page should clear it"): once the world concludes `FinishedRide`, `clearFinished` in `v2/fair/fair.js` states `hasRidden`, takes back the stated
  riding link (either end) and the start, in one change. It happens while a Fair page is open: a world nobody looks at keeps a finished ride until
  one does, and a wound-back clock does not put a cleared rider back on. `node --test testing/app/fair-finished-ride-cleared.test.mjs`.
  **BUSY counts who is still riding** (`BusyRide` `OnClass` `StillRiding`, as BigSchool counts Students): a rider whose ride is over, or who never
  started (the file's own riders), is riding it and is not counted, so the opening Comet is not busy until two are started on it
  (`fair-heights.test.mjs`). The Fairgoer widget binds `rideIsOn` (the countdown runs while it is true), so it is no carried fact.
  **A ride that has a length lets nobody on without a start** (owner, 2026-12-20: "The ride should refuse entry if they don't have a start
  riding time unless the ride has no duration"): `NoStartTime` is `OnATimedRide` (the derived `onATimedRide`, `MAX({{isRiding.rideSeconds}}) > 0`)
  with `startedRidingAt` `MaxCount` 0 `IsClosedWorld`: a definition may ask a VALUE property how many of its values are said, in the closed world
  (rulebook-to-ontology `reasoning.py` `_absent`; never OWL). The Midway's role `noStart` turns such a rider away beside the ride under a sign
  (`fair-no-start`), and a drag onto the ride states the start and lets them on. `node --test testing/app/fair-no-start.test.mjs`.
  **A drop onto a ride restarts the ride** (owner, 2026-12-20: "otherwise it looks like they have already finished the ride"): the Fair takes back the
  start it read and states the world's now. **A value is taken back as a page READ it** (`{ op: 'unstate', value }`): the engine spells a time its own
  way, so the stated fact is the one whose value means the same (`sameValue` in `app/routes/world.mjs`: a time by its instant, a number by its value), and one
  nobody stated is refused by name; until then the unstate found nothing and did nothing, the old start stayed and the ride was over at once. And
  Postgres's times are instants (`normalize` in `lib/engines.mjs`): a Date was written out as "Sun Dec 20 2026 ...". `testing/app/fair-ride-restarts.test.mjs`.
- **A card adds a derived value**: Add a property's fifth choice, "worked out by a formula" (the formula and what it gives), is the same
  `{ op: 'derive' }`; a derived value on a card is a computed chip (its formula on hover, the explainer's mark), never a box, and Add a fact
  never offers it. What came of a change made in a card is said inside it too (`.card-said`: framed as the card alone, the tray is hidden).
  `node --test testing/app/card-derived-value.test.mjs`. A refused formula is the tool's words (ontology_to_rulebook.py says a ReasoningError
  on stderr, exit 1, never a traceback).
- **A derived value is a conclusion, and is listed as one** (owner, 2026-12-20, of the Fair: "I expected all of the fair properties for riding the
  rides, timeouts, and all of that to be in the facts, conclusions or definitions"): the tables count each derived value an individual has among its
  conclusions (rulebook-to-ontology `reasoning.py` `totals`: `Individuals.ConclusionCount`, so `CountOfConclusions`), and What follows lists it beside
  the links and classes the rules conclude (`TownTools.facts` `follows`, the graph's `#inferences` `li[data-derived]`, the street's list), its formula
  on hover (`derived-title`) and the explainer's mark on the value. The lists still add up to the world's count. `testing/app/derived-values-listed.test.mjs`.
- **The explainer's witness computes at the look's instant**: `GET /api/tables/rows` says `at` (the instant the engine's NOW() was pinned to;
  null while the clock is stopped) and the page hands it over (`X.setRows(rows, { now: at })`; rulebook-to-explainer-dag gives it to the
  generated runtime as FORMULA_NOW). `node --test testing/app/witness-clock.test.mjs`.
- `node --test testing/app/world-clock.test.mjs` (three engines at one clock, stopped, wound, sped; `derive`; the town file; Discuss),
  `testing/app/fair-heights.test.mjs` (the timed ride).

## A moment is a time of day in every list (2026-12-25)

Found by the frame-by-frame review of the films: the cards, the pictures and the world's clock wrote a moment on a 12-hour clock, and the lists wrote it as
stored ("is due at 2026-12-21T17:30:00+00:00"): the words under a picture (`street/widgets/notes.js`), the lists of the counts (`street/scene/factsbar.js`)
and the lists and lines beside the graph (`graph.js`: the stated list, the concluded values, the line under whoever is picked). Each now writes a value
through `valueWords` of `app/public/time-words.js` (the graph through its own `timeOfDay`, the same module): a kind of fact whose Datatype is `xsd:dateTime`
is said as `momentWords` says it, anything else as the world spells it. What a list takes back is still the value as the page read it (`f.value`), never
the words. Not done: a working's seconds (PLAN.md). Test: `moments-as-a-person-reads-them`.
