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

## The clock's box, copied and pasted, and a card's calendar (2026-12-27)

Owner, 2026-12-27, of two screenshots: "The time window needs to be better designed. We need to be able to set the time. But also copy/paste that time. The
speed should be a slider rather than a series of buttons. And all of the wrapping is kind of distracting at this point. That date time entry clearly knows
it's a date - but has no date helper capabilities."

- **The box of the world's clock** (`app/public/world-clock.js`, looks in `stops.css`): the time and its day are text a person can select, beside Copy,
  which copies the shown instant as ISO-8601 to the second (`2026-12-25T18:05:18Z`). **How time goes is one slider** (owner, 2027-01-01: "The timeUI
  should just have 1 slider"): the middle is paused, seven clicks right are 1, 10, 60, 300, 1200, 4800 and 19200 times (`SPEEDS`), seven left the same
  backwards (a speed below 0; the clock op takes up to 19200 either way), said as it moves and set when let go; Pause puts it in the middle (stopped).
  The speed and wind buttons are gone (the op's `by` stays, for Discuss). A speed set elsewhere stands at the nearest click by ratio and is said with one
  decimal. "Set to" is a field
  a time is pasted or typed into, read by `readInstant` of `time-words.js` (ISO, or "6:05:18 PM 2026-12-25" as the box shows it and a person selects it),
  set on Enter or Set; what cannot be read is said (`clock-unreadable`) and nothing is set. The browser's date and time chooser is behind a calendar beside
  the field and writes what it chooses into it. Nothing wraps at the band's width or 360 px wide. Words: PageTexts
  `clock-pause`, `clock-runs-back`, `clock-copy`, `clock-copied`,
  `clock-paste`, `clock-pick`, `clock-unreadable` and their titles. Test: `world-clock-panel.test.mjs` (`world-clock-speeds.test.mjs`: the speeds the op takes).
- **A moment on a card has a calendar** (`graph.js`, the card's box of a kind of fact whose Datatype is `xsd:dateTime`), under the box before the time as a
  person reads it (beside it, it took the width a whole date and time needs: `card-values-readable.test.mjs`). It opens the browser's chooser at the box's
  time (UTC); what is chosen is written in the box at once in the shape the box held (`fromPicker`: the zone it had when it was UTC's, none when it
  had none) and stated as a typed value is, once, when the chooser is left or Enter is pressed in it. While the chooser has the caret the card is not
  drawn again (`fillPop` waits, as for a list), so it stays open while the clock runs. The box still takes a typed or pasted value; the time under it is
  as before. Word: WorldTexts `card-pick-moment`. Test: `card-moment-picker.test.mjs`. A browser's chooser is a window no test drives: the test records
  that the calendar opened it and chooses in the box behind it.
