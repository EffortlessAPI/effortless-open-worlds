# The Fair's turns, and the Fair's board (design, 2026-12-22)

> A design, written before any of it is built. Where this note and `CLAUDE.md` differ, `CLAUDE.md` is right; where this note
> and what is built differ, what is built is right, and this note gets a dated paragraph saying so.

Owner, 2026-12-22, asked whether Max still counts as riding the Comet once it turns him away: "as soon as someone is dropped on
a ride, they are 'riding it' - and within that would be the status (queing, qualifying hight, riding, exiting) ... Actually -
yes - let's. Let's add that to this ontology and UI. If there is noone in line then they can just queue, qualify, riding, exit.
And each of these should be timed, so that we know how long each thing took - including the whole ride. In fact - let's turn
'isRiding' to a full ride concept, with the full state machine I just mentioned, THAT is the story." And: "a dashboard that gives
an overview of the whole park, not visualized visually, but rather with all of the statistics. Details about 'what we know'
about that customer, the rides, all of the metrics ... The whole ontology really ... not the generic graph ... a bespoke
dashboard that really illustrates what how detailed the model is ... within the fair visualizer ... a world visualizer with a
complex enough UI to really flex the associated ontology." The Max film ("Max Is Too Short for the Comet. This Open World Fair
Let Him Ride Anyway.") is to end on it.

What holds every choice below: the app holds no rules (a stage, a count, an average is the world's value, never the page's); the
words are rows; the three engines agree; a fact is TRUE or not known; nothing the page does as time passes writes the world.

## 1. The turn

**The name is Turn**: one person's go on one ride, from the moment they join its line to the moment they are through its exit
(or turned away at its height check). "Max's turn on the Comet." It reads well in every stage ("Max's turn is in the line", "his
turn was turned away"), and it keeps "Ride" for the attractions. A turn is an individual of the class `Turn`, so it has a card,
is a node on the graph and a row in the tables, and Max has as many turns as the afternoon gives him.

### What is stated (as little as possible)

| Fact | Kind | Says |
|---|---|---|
| `T isA Turn` | class | that it is a turn |
| `T isTurnOf Max` | link, Turn to Person, one | whose turn it is |
| `T isTurnOn Comet` | link, Turn to Ride, one | which ride |
| `T joinedLineAt 15:00:05` | value, datetime, one | when they joined its line (the world's now at the drop, to the second) |
| `T isBehind T2` | link, Turn to Turn, transitive | whose turn they stood behind; stated by the drop only when there IS a line (a turn of that ride is queuing or at the check), and then behind the last of it |

The ride states its timing, one fact for each stage that is the ride's: `qualifySeconds` (how long the height check takes one
rider; new), `rideSeconds` (as today), `exitSeconds` (from leaving the seat to through the exit; new), with `minHeight` and
`maxHeight` as today. Nothing else about a turn is ever stated, and nothing about it is ever taken back as time passes.

The turn's two links are the turn's own (`isTurnOf`, `isTurnOn`: the usual way to say an event and who and what took part in
it). Their inverses, `hasTurn` (Person to Turn) and `givesTurn` (Ride to Turn), are concluded by the Inverse rule and are what the
chains below walk.

### The line: one height check at a time

A ride's line goes through its height check one rider at a time, `qualifySeconds` each; past the check the rider boards at once,
rides `rideSeconds` and walks out in `exitSeconds`. The check is the only thing anybody waits for. Seats are not modelled: a
ride's numbers are chosen so that it never carries more riders than it has seats (at most `rideSeconds / qualifySeconds` ride at
once: the Comet 30 / 10 = 3 of its 4 seats, the Big Wheel 30 / 5 = 6 of 8, the merry-go-round 20 / 5 = 4 of 6). A ride whose
seats run out is a later slice if the owner wants it (a stated `seats` and a wait for one).

The time a rider reaches the front cannot be written as "when the turn ahead leaves the check": that is a field reading itself
along a link, which the platform refuses by name ("derived values ... read each other": rulebook-to-ontology `derive`), and no
rulebook can compute. It needs no recursion: when every turn behind another joined while that one still held the line, the
line has been busy since its first turn (its head, the one with nobody ahead), so a rider reaches the front at the head's join
plus `qualifySeconds` for each turn ahead. The turns ahead are the transitive closure of `isBehind` (the Transitive rule: a
closure in the tables, any length), so "how many ahead" is `COUNT({{isBehind}})`, and the head's join is found by a SUM that is
never blank: each turn says how long ago it joined if it is a head and 0 if not, and a turn adds that up over its closure and
itself. The rider also never reaches the front before they joined (a drop made just after the line emptied is its own head).

### What is worked out: the formulas

Each is a derived value (`Properties.ValueFormula`, "worked out by a formula"), in the ontology's own names, one hop each,
computed for members of its domain only (platform slice 0b). Why SUM where one ride's value is read: a derived formula is
blank when anything it reads is blank (rulebook-to-ontology guards every reference), and a ride with no `maxHeight` must not
blank the whole state machine; SUM over the turn's one ride link is the ride's value, or 0 where the ride says none. All
durations are whole seconds and every instant is the stated join plus whole seconds, so the three engines give the same
instant to the second whatever fraction of a second NOW() carries.

On a **Turn**:

| Value | Datatype | Formula |
|---|---|---|
| `waitedSeconds` | integer | `=DATETIME_DIFF(NOW(), {{joinedLineAt}}, "seconds")` |
| `turnsAhead` | integer | `=COUNT({{isBehind}})` |
| `waitedIfFirst` | integer | `=IF({{turnsAhead}} = 0, {{waitedSeconds}}, 0)` |
| `lineBegunSecondsAgo` | integer | `=SUM({{isBehind.waitedIfFirst}}) + {{waitedIfFirst}}` |
| `checkSeconds` | integer | `=SUM({{isTurnOn.qualifySeconds}})` |
| `turnRideSeconds` | integer | `=SUM({{isTurnOn.rideSeconds}})` |
| `turnExitSeconds` | integer | `=SUM({{isTurnOn.exitSeconds}})` |
| `queueSeconds` | integer | `=IF({{turnsAhead}} * {{checkSeconds}} - ({{lineBegunSecondsAgo}} - {{waitedSeconds}}) > 0, {{turnsAhead}} * {{checkSeconds}} - ({{lineBegunSecondsAgo}} - {{waitedSeconds}}), 0)` |
| `reachesFrontAt` | datetime | `=DATEADD({{joinedLineAt}}, {{queueSeconds}}, "seconds")` |
| `checkDoneAt` | datetime | `=DATEADD({{reachesFrontAt}}, {{checkSeconds}}, "seconds")` |
| `rideEndsAt` | datetime | `=DATEADD({{checkDoneAt}}, {{turnRideSeconds}}, "seconds")` (the person's `rideEndsAt` of today, moved to the turn) |
| `exitDoneAt` | datetime | `=DATEADD({{rideEndsAt}}, {{turnExitSeconds}}, "seconds")` |
| `riderHeightCm` | integer | `=SUM({{isTurnOf.heightCm}})` (0: not said) |
| `rideMinCm` | integer | `=SUM({{isTurnOn.minHeight}})` |
| `rideMaxCm` | integer | `=SUM({{isTurnOn.maxHeight}})` |
| `isTooShort` | boolean | `=AND({{riderHeightCm}} > 0, {{rideMinCm}} > 0, {{riderHeightCm}} < {{rideMinCm}})` |
| `isTooTall` | boolean | `=AND({{riderHeightCm}} > 0, {{rideMaxCm}} > 0, {{riderHeightCm}} > {{rideMaxCm}})` |
| `fitsTheRide` | boolean | `=NOT(OR({{isTooShort}}, {{isTooTall}}))` (an unknown height fits: "an unknown height is not too short", as today) |
| `stage` | text | `=IF(DATETIME_DIFF({{reachesFrontAt}}, NOW(), "seconds") > 0, "queuing", IF(DATETIME_DIFF({{checkDoneAt}}, NOW(), "seconds") > 0, "qualifying", IF(NOT({{fitsTheRide}}), "turned-away", IF(DATETIME_DIFF({{rideEndsAt}}, NOW(), "seconds") > 0, "riding", IF(DATETIME_DIFF({{exitDoneAt}}, NOW(), "seconds") > 0, "exiting", "done")))))` |
| `stageEndsAt` | datetime | `=IF({{stage}} = "queuing", {{reachesFrontAt}}, IF({{stage}} = "qualifying", {{checkDoneAt}}, IF({{stage}} = "riding", {{rideEndsAt}}, IF({{stage}} = "exiting", {{exitDoneAt}}, IF({{stage}} = "turned-away", {{checkDoneAt}}, {{exitDoneAt}})))))` |
| `stageSeconds` | integer | `=IF({{stage}} = "queuing", {{queueSeconds}}, IF({{stage}} = "qualifying", {{checkSeconds}}, IF({{stage}} = "riding", {{turnRideSeconds}}, IF({{stage}} = "exiting", {{turnExitSeconds}}, 0))))` (how long the stage it is in lasts: the ring's whole) |
| `secondsLeftInStage` | integer | `=IF(DATETIME_DIFF({{stageEndsAt}}, NOW(), "seconds") > 0, DATETIME_DIFF({{stageEndsAt}}, NOW(), "seconds"), 0)` (the shape `countdown.js` `countsDown` knows, so a turn's card counts it down) |
| `wholeTurnSeconds` | integer | `=IF({{fitsTheRide}}, DATETIME_DIFF({{exitDoneAt}}, {{joinedLineAt}}, "seconds"), DATETIME_DIFF({{checkDoneAt}}, {{joinedLineAt}}, "seconds"))` |
| `turnedAwayUnit`, `doneUnit` | integer | `=IF({{stage}} = "turned-away", 1, 0)`, `=IF({{stage}} = "done", 1, 0)` (what a ride adds up) |

"How long each stage took" is `queueSeconds`, `checkSeconds`, `turnRideSeconds`, `turnExitSeconds` and `wholeTurnSeconds`; the
stages a turn did not reach (a turned-away turn's ride and exit) are the board's to leave out, by its class. The formula traps
are kept clear of: no `ISBLANK`, no `IF` inside `AND`/`OR`, no `NULLIF`, no `HOUR()`, every reference one hop, no arithmetic on a
blank (every value under `joinedLineAt` is never blank once it is said; a turn with no join time is blank throughout and is its
own class, below), no yes/no blank test.

### The defined classes (ClassDefinitions rows)

| Class | Label | Definition |
|---|---|---|
| `QueuingTurn` | In the line | `stage` HasValue `queuing` |
| `QualifyingTurn` | At the height check | `stage` HasValue `qualifying` |
| `RidingTurn` | On the ride | `stage` HasValue `riding` |
| `ExitingTurn` | On the way out | `stage` HasValue `exiting` |
| `DoneTurn` | Rode it | `stage` HasValue `done` |
| `TurnedAway` | Turned away | `stage` HasValue `turned-away` |
| `TooShortForTheRide` | Too short for the ride | `isTooShort` HasValue true (known in the line already; the check is when the ride acts on it) |
| `TooTallForTheRide` | Too tall for the ride | `isTooTall` HasValue true |
| `TurnWithNoTime` | No time | IntersectionOf `Turn`, `joinedLineAt` MaxCount 0, IsClosedWorld (today's No start time, moved to the turn: the ride lets nobody into its line without one) |
| `ThrillSeeker` | Thrill seeker | as today: `isRiding` SomeValuesFrom `RollerCoaster` |
| `BusyRide` | Busy ride | IntersectionOf `Ride`, `isRiding` OnInverse MinCount 2 (no OnClass any more: `isRiding` holds only for a turn on the ride) |

A HasValue on a text value is already written by the tool (`definition()` quotes the literal). Each stage class reads the clock,
so, like `StillRiding` today, it is concluded on every engine and never written as OWL.

## 2. What today's model becomes

The key is a small platform addition, **a property chain through a class** (slice 0a): a `PropertyAxioms` row of kind `chain`
may name a class its middle individual must be of (`Through`). `isRiding` is the chain `hasTurn` then `isTurnOn` through
`RidingTurn`: Max is riding the Comet while, and only while, his turn on it is on the ride. That keeps every link the films light
(`Max isRiding Comet`, `Comet isRiddenBy Max`, `Theo isWatching Comet`) and makes each one hold for exactly the stage it should,
with nothing written as the clock runs. In OWL it is the standard rolification: `RidingTurn ≡ ∃ridingTurnSelf.Self` and
`hasTurn ∘ ridingTurnSelf ∘ isTurnOn ⊑ isRiding` (OWL 2 DL; HermiT reads it).

| Today | Becomes |
|---|---|
| `isRiding` (stated by a drop) | concluded only: chain `hasTurn` / `isTurnOn` through `RidingTurn`. Never stated by the Fair again. A turned-away, queuing, checking or exiting rider is not riding. |
| `isRiddenBy` (Inverse) | unchanged: the inverse of `isRiding`, so the Comet is ridden by whoever is on it now. |
| `isWatching` = `isWith` then `isRiding` | unchanged as an axiom; now a chain over a chain. Theo watches the Comet only while Max's turn is on the ride: the owner's bug (Theo at the fence while Max is turned away) is gone because `isRiding` no longer holds for a turned-away turn. |
| `isQueuingFor` (stated) | for a ride: concluded, chain `hasTurn` / `isTurnOn` through `QueuingTurn`; for a stand: stated, as today (a property may be both). |
| `hasRidden` (stated by the page's `clearFinished`) | concluded: chain `hasTurn` / `isTurnOn` through `DoneTurn`. A stated one (Nora's Big Wheel, a ride before the day began) stays. `clearFinished` is deleted: the page no longer writes the world when a ride ends. |
| `startedRidingAt` | gone: the turn's `joinedLineAt` is the one stated time; boarding is `checkDoneAt`, worked out. |
| `rideEndsAt` | moved to the turn, worked out from the check, not from a stated start. |
| `secondsLeft`, `rideIsOn`, `onATimedRide` | gone: `secondsLeftInStage` and `stageSeconds` (every stage counts down, not only the ride), and the stage classes. |
| `StillRiding`, `FinishedRide` | `RidingTurn`, `DoneTurn` (and `ExitingTurn` between them). Winding the clock back puts a done turn back on the ride, as today, now with no write to undo. |
| `NoStartTime`, `OnATimedRide` | `TurnWithNoTime` (a turn with no join time; its ride has a length or not makes no difference: every turn is timed). |
| `ReadyToRide` (NotIn the red flags, closed world) | gone: the stage formula is the one place a rider is let on, and the flags are the turn's own values. |
| `TooShortToRide`, `TooTallToRide` (CompareValue on `isRiding`) | `TooShortForTheRide`, `TooTallForTheRide` on the turn, over `isTooShort` / `isTooTall` (formulas the stage reads; a class cannot be read by a formula, so the comparison is a value and the class is defined on it). The film's "one row: a height, less than, a minimum" becomes one formula, `{{riderHeightCm}} < {{rideMinCm}}`. |
| `BusyRide` (OnClass ReadyToRide) | `isRiding` OnInverse MinCount 2, nothing else: the chain already says who is on. |
| `ThrillSeeker` | unchanged; a badge while riding a roller coaster. |

Where each OWL idea the films use lives now:

- **Subclass**: RollerCoaster, FerrisWheel, Carousel under Ride; with the Fair's new `Attraction` above Ride and Vendor (a place
  at the fair), the board shows a three-level tree. A Comet's turn is on a Ride by Subclass.
- **Domain and range**: `isTurnOf` has range Person, so somebody who has a turn is a person (Gran from a turn as from a hot dog);
  `isTurnOn` range Ride; `joinedLineAt` domain Turn; `boughtFrom` as today.
- **Inverse**: `hasTurn` / `isTurnOf`, `givesTurn` / `isTurnOn`, `isRiddenBy` / `isRiding`, `soldTo` / `boughtFrom` (new: a
  stand's sales), `hasInLine` / `isQueuingFor` (new: a ride's line), `hasBeenRiddenBy` / `hasRidden` (new: a ride's riders of the
  day). Inverse off: Max's turn is still Max's, but Max no longer HAS it, so nothing about Max follows from it (he rides in the
  picture, which draws turns, and is riding nothing in the facts). A beat a film can use.
- **Symmetric**: `isWith`, as today.
- **Property chain**: `isWatching` as today, and now `isRiding`, `isQueuingFor` and `hasRidden` through a stage class. Chain off:
  Theo leaves the fence while Max is still in his seat (the picture seats turns, not links), exactly the film's scene 4.
- **Transitive**: new, `isBehind`. Off, a turn counts only the one turn it stood behind, and the line's times come out wrong in a
  way the board shows: a demonstration, not a bug.
- **Defined classes**: the six stages, the two height classes, No time, Thrill seeker, Busy ride.

## 3. How each engine computes it

- **The tables** (`world-tables/`, and `.run/tables-engine/` for the live fields) carry every value above as a column of
  `Individuals`, every class as a field, `isBehind`'s closure as a `closure` field, and the chain through a class as the chain's
  path table with one more lookup (whether its middle individual is of the class, the pattern `definition()` already writes for
  a SomeValuesFrom filler). Postgres, TypeScript and the OWL rules engine all compute these tables (the "OWL rules" engine runs
  the tables' formulas: `DATETIME_DIFF`, `DATEADD`, `SUMIFS`, `COUNTIFS`, nested `IF` already agree there on the Fair).
- **NOW()** is the world's clock on every engine, pinned to the look's instant as today (`instantOf`, `FORMULA_NOW`, `erb.now`).
  The stage is computed afresh at each look; nothing is cached (no value that reads the clock is marked `Cache`). Stopped, every
  turn stands in its stage; wound back, a done turn is on the ride again, and its rider is again `isRiding`, with no write.
- **OWL the ontologist opens** (`ontology/`, the OWL stop, Ask HermiT): the turns, their stated links and join times, the
  rolification axioms, and each derived value as `erb:valueFormula` as today. A stage class reads the clock, so its definition is
  not OWL; for Ask HermiT the export of the look's instant asserts each turn's stage class as of that instant (a snapshot, said
  as such in the file's comment), and HermiT then concludes `isRiding`, `isWatching`, `hasRidden` and `isQueuingFor` from the
  axioms, held to the tables like every other conclusion. owlrl (OWL 2 RL) has no `hasSelf`: `world-tables.test.mjs` holds the
  through-class chains to HermiT and everything else to owlrl as today, and says so.
- **The two forms.** The step-by-step form (stored candidate rows, reasoned in rounds) cannot hold a premise that reads the
  clock: the stored rulebook's engine computes no derived value. So a chain through a class gets no candidate rows (as a carried
  kind gets none), and a world in which one has something to go through (a stated fact of either link, or of a kind either follows
  from) is reasoned from its tables at any size, which `size` says (`stepByStep: false`, `why: 'clock'`). The Family Fair file opens with no turns (11 individuals with its fairground), so the
  committed world's two forms still agree in `world-tables.test.mjs`; its first drop makes it a tables world. Every other world
  keeps the step-by-step form exactly as it is. (A question for the owner, below.)
- **Past the threshold** nothing changes: a turn is one more individual and five facts. A long afternoon of 200 turns is a world
  of about 210 individuals, well under the 1,025 that `scale.test.mjs` holds to ten seconds.
- **Excel** (the tables' workbook): every formula above is a column; NOW() is the workbook's `WorldNow`, the clock's own
  arithmetic, so a workbook of a stopped world says the stages of that instant, and of a running one moves with the wall clock at
  the world's speed. **LinkML**: the turns are rows, every derived value an attribute with `erb:formula` (carried, never
  translated), the chain's `Through` a fact the schema keeps.

## 4. The Fair's picture of it

Built on the seat and turned-away-rider fixes another session is committing to `fair.js` now (seats a ring apart, a refused
rider beside the ride over the sign): the turn changes what puts a rider there, not how they are placed.

- **The line**: a ride's `QueuingTurn`s stand in its line in the order of `turnsAhead` (the world's number; the page sorts for
  display), the first nearest the post.
- **The height check**: a measuring post at the front of each line, its stripe at the ride's `minHeight` (and `maxHeight`). The
  `QualifyingTurn`'s rider stands at the post, a bar comes down to the top of their head over the check's seconds, and as the stage
  ends the light on the post shows the world's answer: green (the turn is on the ride) or red (`TurnedAway`, with the sign Too
  short / Too tall, from `TooShortForTheRide` / `TooTallForTheRide`). The page never compares heights: it draws the class.
- **Boarding and the seats**: a `RidingTurn`'s rider glides from the post to the next seat and is carried as today.
- **The exit path**: a short path from each ride's exit gate to the green; an `ExitingTurn`'s rider walks it, timed to finish as
  the stage does, and steps onto the green with "Rode the Comet" (the moment comes from `hasRidden` newly concluded, as today).
- **Each person's ring** shows their turn's stage (a colour and a word per stage, both rows: `fair-stage-*`), `secondsLeftInStage`
  in the middle, the arc `secondsLeftInStage / stageSeconds`, counted down between looks by the shared `countdown.js`, and a look
  asked for when it reaches 0. A turned-away rider's ring is red and stays a few seconds; a done turn has none.
- **A drag onto a ride or its line states the turn**, in one change: a new individual `Turn` (its label the row
  `fair-turn-label`, "{person}'s turn on {ride}"), `isTurnOf`, `isTurnOn`, `joinedLineAt` = the world's now to the second, and
  `isBehind` the last turn of that ride's line when the world says the ride has a line (a `QueuingTurn` or `QualifyingTurn` of it;
  the last is the one with the most turns ahead). Dragged out of a line (onto the green, a stand or another ride), a turn still in
  the line or at the check leaves the world (`leave`) and the turn behind it is put behind the one ahead of it, in the same change.
  A rider on the ride or on the way out cannot be dragged off: the hint says so in words (`fair-drop-on-ride`). Somebody dragged
  out of "not drawn here" onto a ride gets a turn, and the turn's range makes them a person. The page states nothing else, ever:
  a test watches every request through a whole turn and finds one write, the drop.

## 5. The board

**A second face of the Fair**, not a second visualizer: a switch on the picture's corner (Picture | Board), kept in the address
(`?face=board`) so a film and F5 land on it, and in `window.fair.face(...)` for the films. It reads the same `GET /api/world` the
picture does (plus `axioms`, below) at the same look, so the two faces and the graph beside the stop never disagree, and it is
laid out for 1920 x 1080 (the stop's frame minus the graph: about 1400 x 900), every number at least 16 px, nothing scrolling but
the long lists, which scroll inside their own panel.

Every number on it is a value or a count the world gives, marked with the explainer's mark (`at`, the field) so a hover says its
rule and its witness; the board adds nothing up. What it needs that the world does not have yet:

- **Per ride** (derived values on a Ride, read along its links): `turnsGiven` `=COUNT({{givesTurn}})`, `inLineNow`
  `=COUNT({{hasInLine}})`, `onItNow` `=COUNT({{isRiddenBy}})`, `riddenBy` `=COUNT({{hasBeenRiddenBy}})`, `turnedAwayCount`
  `=SUM({{givesTurn.turnedAwayUnit}})`, `doneCount` `=SUM({{givesTurn.doneUnit}})`, `waitSecondsTotal`
  `=SUM({{givesTurn.queueSeconds}})`, `averageWaitSeconds` `=IF({{turnsGiven}} = 0, 0, ROUND({{waitSecondsTotal}} / {{turnsGiven}}, 0))`,
  `turnSecondsTotal` `=SUM({{givesTurn.wholeTurnSeconds}})`, `averageTurnSeconds` likewise.
- **Per person**: `turnsTaken` `=COUNT({{hasTurn}})`, `ridesRidden` `=COUNT({{hasRidden}})`, `secondsInLines`
  `=SUM({{hasTurn.queueSeconds}})`, `purchases` `=COUNT({{boughtFrom}})`.
- **Per stand**: `sales` `=COUNT({{soldTo}})`.
- **The park**: a new individual, the fairground (class `Fairground`, `hasAttraction` each ride and stand: five stated facts),
  whose values add up its rides': `turnsToday` `=SUM({{hasAttraction.turnsGiven}})`, `inLinesNow`, `onRidesNow`, `turnedAwayToday`
  (each a SUM of the rides' own), `averageWaitSeconds` `=IF({{turnsToday}} = 0, 0, ROUND(SUM({{hasAttraction.waitSecondsTotal}}) / {{turnsToday}}, 0))`,
  `averageTurnSeconds` likewise, `salesToday` `=SUM({{hasAttraction.sales}})`.
- **How many of each class**: the world's one row counts the members of every class (platform slice 0c: `Reasoning.<Class>Members`,
  `COUNTIFS` over the class's field). That is "people in the park", "rides", "turns", "in the line now" and the like, for any world,
  and it is the size of every class in the ontology panel below.

The sections, left to right and top to bottom:

1. **The park** (a band of tiles): people here, rides, turns today, on rides now, in lines now, turned away today, average wait,
   average turn, sales; the world's clock beside them.
2. **The rides** (a table, a row each): the ride, its kind and its Subclass chain up to Attraction (each step marked stated or
   concluded), height limits, the three stage timings, line now, on it now, turns, done, turned away, average wait, average turn,
   who is on it (faces). A row opened lists its turns of the day.
3. **A person, "what we know"** (the one picked; the family listed above it to pick from): every stated fact and every
   conclusion about them, each with how it came (stated, or the rules that concluded it: the `by` the world gives each fact), their
   defined classes, their purchases, who they are with, and their turns: one row each, the ride, the stage now, and each stage's
   start, end and seconds (`joinedLineAt`, `reachesFrontAt`, `checkDoneAt`, `rideEndsAt`, `exitDoneAt`, the durations,
   `wholeTurnSeconds`), the one in progress counting down.
4. **The stands**: each stand, its kind, sales, who bought.
5. **The machinery** (what an ontologist asks for): the class tree with each class's member count (stated, concluded, defined
   marked); the properties, each with domain, range, single or not, and its axioms (inverse of, symmetric, transitive, chain and
   through, subproperty), from `PropertyAxioms` rows that `/api/world` will now carry as `axioms` (a server addition); the defined
   classes with their definitions in words and in their columns; the rules and whether each is on (the gear's switches, the same
   op); stated against concluded counts (the world's totals); and **the state machine**: the six stages as boxes (their classes'
   labels, in their `SortOrder`), the transitions as arrows (queuing to the check, the check to the ride or turned away, the ride
   to the exit, the exit to done), each arrow carrying the instant that ends its stage and that instant's formula, the `stage`
   formula itself beneath, and on each box how many turns are in it now. The order and the arrows' words are `WorldTexts` rows
   (`fair-board-*`); the formulas and counts are the world's.

**A pick is one pick**: a row, a face, a class, a fact clicked on the board picks it with the shared `picking` (the picture and
the graph beside the stop pick the same thing); a fact picked is lit with `lightFacts`; switching faces keeps the pick. Its terms
come from a catalog widget of its own, `FairBoard` (the roles: turn, its links and values, the stage classes, the fairground and
its values), so the board names no term in its code, like the picture.

## 6. The work, in slices

Each slice ships with a test that fails without it (shown failing, then passing), and is committed and pushed alone.

0. **The platform** (the catalog tool `rulebook-to-ontology` in Versioned-Stable-SSoTme-Tools, published, then taken here by the
   build step that writes `app/platform/orchestration/rulebook-to-ontology/runtime/`; publishing the tool needs the owner's yes):
   - (a) a chain through a class: the `Through` column of `PropertyAxioms`, the tables' path lookup, the OWL writer's
     rolification and its reader, a refusal by name where the class is unknown. Tests: the tool's `test_reasoning.py` (random
     ontologies, held to HermiT), and here `tables-engines.test.mjs` on a three-individual world with a stage-like class.
   - (b) a derived value with a `DomainClass` is computed only for members of it, and never concludes its domain (without it,
     `COUNT({{hasTurn}})` is 0 on every stand and every stand gets a turn count in its card). Test: a stand has no `turnsTaken`.
   - (c) the world row counts each class's members. Test: `tables-engines.test.mjs`, the counts on three engines.
   - Here: `worldfile.mjs` (an axiom's `through`), `world-kinds.mjs` (a chain keeps its through class), `candidates.mjs` (no
     candidate rows for it, and the size note), `/api/world` `axioms`, and if `join` cannot be followed by facts about the newcomer
     in one request, `{ op: 'join', id, label }`. Tests: `world-files.test.mjs` (the round trip), `one-world`-style test of the size
     note.
1. **The world** (`worlds/family-fair.world.json` and the stored rulebook's words): Turn, Attraction, Fairground, the
   properties, the formulas and the classes above, the timings (Comet 10 / 30 / 10, Big Wheel 5 / 30 / 10, merry-go-round 5 / 20 /
   8), no turns in the file. Before the build: `git diff` on `effortless-rulebook/effortless-rulebook.json`; if it carries edits that
   are not mine, stop and report. Test, new, `testing/app/fair-turns.test.mjs`, on each engine at pinned instants: Leo, Ivy and Max
   join the Comet at 15:00:00, 15:00:00 and 15:00:05; at 15:00:12 Leo rides and Ivy is at the check; Max reaches the front at
   15:00:20 and is turned away at 15:00:30 (`TooShortForTheRide`, `TurnedAway`, not `isRiding`, Theo not watching); a turn with no
   height rides; Leo's turn is done at 15:00:50 and `hasRidden` holds with nothing written; the three engines agree cell for cell;
   wound back to 15:00:15, Leo is `isRiding` again; Property chain, Inverse and Transitive off each change what the test says.
2. **The catalog**: `worlds/administration.world.json` (a `Turns` widget, `FairBoard`; the Midway's and Fairgoer's retired roles
   taken out). It holds other sessions' uncommitted edits now: my lines only, committed by name once theirs are in. Tests:
   `visualizers.test.mjs`, the pure plan test of `fair-visualizer.test.mjs`.
3. **The picture**: `plan.js` reads turns (line in order, the post, seats, the exit path, turned away, no time), `fair.js` draws the
   post, the bar and its light, the exit path, the stage ring, and the drop that states a turn; `clearFinished` and the start's
   restart go. Tests, new: `fair-line-and-check.test.mjs` (in order, measured, the light, seated or turned away, the exit, onto the
   green), `fair-drop-states-a-turn.test.mjs` (who, ride, now, behind the last; out of the line takes it back and closes the gap),
   `fair-writes-nothing-as-time-passes.test.mjs` (one write in a whole turn: the drop).
4. **The board**: `app/public/fair/board.js` and `board.css`, the face switch, the five sections. Tests, new: `fair-board.test.mjs`
   (every number on it equals the world's value it is marked with, on each engine; a turn's row counts down; a pick on the board is
   the picture's and the graph's pick and back; the face is kept in the address and over F5; at 1920 x 1080 nothing is cut and no
   text is under 16 px; a rule switched on the board is the gear's switch).
5. **The words and the story**: README and `docs/` (the Fair's paragraph), `worlds/README.md` (a chain through a class), this note
   dated as built, and the film's directions (below).

**What already exists that changes**:

- Fair tests rewritten for turns: `fair-heights` (the height classes on a turn; three engines), `fair-no-start` (No time on a
  turn), `fair-ready-to-ride` (Ready to ride is gone: its "each red flag keeps a rider off" becomes the stage formula's test),
  `fair-finished-ride-cleared` (becomes "a done turn is concluded ridden, and the page writes nothing"), `fair-ride-restarts` (a
  new drop is a new turn), `fair-starts-with-nobody-without-a-start` (the file opens with no turns), `card-counts-down` (a turn's
  card counts its stage down, and the next stage begins), `rule-switch-in-the-fair` (Theo at the fence only while Max's turn is on
  the ride), `fair-riders-seat-apart`, `fair-riders-are-clickable`, `fair-rode-notes-not-repeated`, `fair-lights-chosen-links`
  (the lit `isRiding` is now concluded), `fair-facts-bar` (its counts), `fair-visualizer` (the plan's terms), and the helper
  `fair-as-once-stated.mjs` (a rider "as once stated" becomes a turn; `app/lib/upgrades.mjs` reads a saved version's stated
  `isRiding` and `startedRidingAt` as a turn that joined at that start).
- `world-files.test.mjs`: the Fair's cap (11, with its fairground), its uses and its round trip with `through`.
- `world-tables.test.mjs`: the Fair laid, the through-class chains held to HermiT, not owlrl.
- `worlds-hold-only-their-own.test.mjs`: the Fair's kinds.
- `derived-values-listed.test.mjs`, `witness-clock.test.mjs`, `world-clock.test.mjs` where they name the Fair's old values.
- The Max film (`effortless-videos/series/28-small-worlds/03-family-fair/`, directions in
  the Family Fair film's directions in the videos repository): every op that states `isRiding` or `startedRidingAt` becomes a drop that states a
  turn; scene 1 shows the line moving through the post (Ivy measured and boarding, Max measured and the red light); scene 2's card
  is Ivy's turn (every stage's time under one stated time, the stage counting down); scene 3's "Too short to ride, defined" is on
  Max's turn on the Comet; scene 4 is unchanged in its beats (chain off, Theo leaves, Max still riding); scene 6 is a second turn on
  the Comet; scene 7's "one row" is the formula `isTooShort`; and a new last scene on the board: Max's dossier, three turns, every
  stage timed, and the machinery under it. That repository is the film's: its changes are made there when the Fair is built.

## The step-by-step form and the clock: the way it could hold a stage (2026-12-22)

The owner's answer to question 3 is open ("the step-by-step form is part of what we are demonstrating here. A big part"), so the build
keeps the Fair step by step until its first turn (`stepByStepOf` in `candidates.mjs`: `why` is `'size'` past the threshold, `'clock'`
once a chain through a class has a fact to go through, `null` otherwise), and nothing is done that a "no" could not undo. If the answer
is no, here is how the step-by-step form could hold a stage, the way the HermiT export does:

- **A snapshot as input.** At each look the tables already compute, at the look's pinned instant, who is of each class that reads the
  clock (`RidingTurn` and the other stages). Those memberships are handed to the stored rulebook's own evaluation as input rows: a
  `Statements` row per (turn, `type`, stage class) marked as the look's (`IsAsOfTheLook`, never saved, never counted as stated, gone at
  the next look), exactly as Ask HermiT is handed the stage classes of the instant it asks about.
- **A three-premise rule application.** A chain through a class becomes a `FiringKinds` row `chain-through` whose `Firings` read a
  third premise (`Third`: the snapshot fact "the turn between is a RidingTurn"); `candidates.mjs` writes one per (person, turn, ride)
  where the turn is a turn of the person on the ride, so the candidates grow with the turns, not with the cube of the world.
- **Then it reasons in rounds as always**: "Max is riding the Comet" fires in round 1 from "Max has the turn", "the turn is on the
  ride (as of 15:00:12)" and "the turn is a turn on the Comet", "Theo is watching" in round 2, and the explainer opens the snapshot
  premise as what it is: a conclusion of the tables at that instant, by the clock.
- **The price**: a column of the model (`Firings.Third`) and a FiringKinds row, an evaluation of the stored engine per look with rows
  that are not the world's (they must never reach Save, Undo or a version), and `world-tables.test.mjs` comparing the two forms at a
  pinned instant rather than once. None of it is built until the owner says which way.

## Slice 0, as built (2026-12-22)

- **The tool** (Versioned-Stable-SSoTme-Tools `rulebook-to-ontology`, committed on that repository's main, not yet pushed or published:
  publishing needs the owner's yes): a chain through a class (`PropertyAxioms.Through`; in the tables `ChainThrough` and a
  `MiddleIs<Class>` lookup on each path; in OWL the rolification, outside OWL 2 RL; in the concept form a `ChainThrough` column present
  only when used), also through a class the rulebook only defines (the Fair's stages have no Things row: the file declares the class for
  the chain and reading it back adds no class); a derived value with a `DomainClass` worked out for that class's members only and never
  concluding its domain; `<Class>MemberCount` on the world's one row. `tests/test_chain_through.py` (random parks against a direct reading
  and HermiT, the clock-defined class, every form out and back, the refusals, the counts) fails on the tool before the change.
- **Here**: `PropertyAxioms.Through` in the stored rulebook; a world file's `through` (`worldfile.mjs`), the class it keeps in the world
  (`world-kinds.mjs`), no candidate rows for it and the step-by-step reading above (`candidates.mjs`, the explainer's `size`, the
  world-tables test), and `axioms` in `GET /api/world`. `testing/app/chain-through-a-class.test.mjs`.

## Slices 1 to 5, as built (2026-12-22)

The owner said yes to the chain through a class (published: rulebook-to-ontology v2026.12.22.1458, with ontology-to-rulebook pinned to
it), to the line's one bottleneck, to leaving a line taking the turn back, and to "the Fair is reasoned from its tables from its first
turn". What differs from the design above:

- **No Attraction class.** Ride and Vendor stay the top classes, so the owner's beat (below) can make Ride a kind of Building by one
  change. The park is an individual of its own, `TheFairground` (class `Fairground`), with `hasAttraction` each ride and stand.
- **A long sum is written in parts.** About seventy derived values made `Individuals.ConclusionCount` a sum of seventy terms, which
  rulebook-to-postgres would not nest ("Maximum recursion depth (50)"): rulebook-to-ontology now writes any sum of more than 20 terms as
  fields of 20 (`ConclusionCountPart<n>`), `tests/test_chain_through.py`.
- **A change may name its subject by name** (`subjectNamed`, as `objectNamed` names an object), so one change makes a turn and says whose it
  is, on which ride, when it joined and whose turn it stood behind.
- **A turned-away rider dragged off the ride** (to the green or a stand) gives that turn up, as one still waiting does; dragged onto
  another ride, they keep it as the record of being turned away, and the new turn puts them there.
- **The old Fair is a test fixture** (`testing/fixtures/timed-rides.world.json`): the tests of the clock, derived values and cards read
  it; the tests of the old Fair's picture (heights, no start time, a finished ride cleared, a drop that restarts a ride, nobody without a
  start) are retired, each replaced by `fair-turns`, `fair-line-and-check` and `fair-board`.
- **The rides as buildings** (owner, for the film's end: "add one beat near the end - where we add a new viewer - called street, and make
  all of the rides subclass of building"): the Street is installed by the tab row's + (`{ op: 'view', id: 'Street', on: true }`), and Ride
  is made a kind of Building in the Ontology view: its Things table, the row Ride, the SubClassOf cell, typed `Building`. That cell's
  change is now the class changed as every page changes one (`explainer.changeClass`), and a class made a kind of one the world does not
  hold brings it in (Building is not the Fair's until then). The Street draws the three rides as plain buildings, the Fair as rides.
  `testing/app/fair-rides-as-buildings.test.mjs`.

## Questions for the owner

1. **A chain through a class** (slice 0a) is what lets "is riding", "is watching" and "has ridden" follow from a turn's stage with
   nothing written as time passes. The other way is today's: the Fair page states and takes back `isRiding` as stages change (as
   `clearFinished` does now), which works only while a Fair page is open and puts a rule in the page. Recommended: the platform
   way. It needs a new version of `rulebook-to-ontology` published.
2. **The height check is the line's one bottleneck**, and seats are no limit (each ride's numbers keep it under its seats). Good
   for now, or should a ride's seats be modelled (a rider waits for one)?
3. **A world whose rules read the clock through a class is reasoned from its tables at any size**: the step-by-step form cannot
   hold a premise that reads the clock. The Fair opens step by step (no turns) and becomes a tables world at its first drop. Every
   other world is untouched. Acceptable?
4. **Leaving a line takes the turn back** (it never happened), rather than a seventh stage, "left the line". Good?

## A turn's card reads as a person reads it (2026-12-22)

Owner, for the Max film: the card of a turn listed the world's helper arithmetic and showed instants in full. Now: a kind of fact is marked a
**working** in the world (`Properties.IsAWorking`, a world file's `working: true`); the card folds a working behind the same "another kind of
fact" row as the kinds that do not fit, and the Dashboard, the tables and `GET /api/world` still hold every value. The Fair marks the seven
helpers (`waitedIfFirst`, `lineBegunSecondsAgo`, `checkSeconds`, `turnRideSeconds`, `turnExitSeconds`, `turnedAwayUnit`, `doneUnit`). A derived
moment on the day the world's clock is on is shown on the card as a time of day (14:59:55), as the Dashboard shows its moments; another day keeps
its date. A stated moment (`joined the line at`) is a box a person can type in, so it still shows its whole value: a time-only box would need a
rule for what typing "15:00:10" states (open question). The drop's name for a turn (`fair-turn-label`, "{person}'s turn on {ride}, {time}") was
right; the tests' helper `turnLabel` was the one writing ids and instants, and now names a turn as the drop does. Tests: `card-turn-workings`,
`fair-turn-name`.

## A ride's height limits have a history (design 2026-12-22, built 2026-12-23)

Found filming the Max film: a turn's "too short" was worked out from the ride's `minHeight` as it is NOW. Max's 15:00 turn on the Comet
was turned away (104 against 120); when the Comet's minimum was changed to 100 later, the same turn became "done", "Max has ridden the
Comet" followed and "Rode The Comet" went up over him. The past was rewritten. The owner's decision (option A): the board's changes are
facts with a time, and every turn is checked against the board in force at its own check (`checkDoneAt`).

**What is stated.** A ride's limits are its **height boards**, each an individual of the class `HeightBoard` ("Height board"):
`Comet hasBoard CometBoard` (stated from the ride, so the Inverse rule is not needed for it; `isBoardOf` is its inverse, for the board's
card), `minHeight` and `maxHeight` (now of `HeightBoard`; a ride states neither any more), `inForceFrom` and, once a later board replaces
it, `inForceUntil` (datetimes). The Family Fair states each ride's opening board in force from 09:00 (before the afternoon), with no end.

**What is worked out.** A turn reaches its ride's boards in one hop by a plain chain, `hasRideBoard` = `isTurnOn` then `hasBoard`. The
board in force at its check is the boards begun by then less the boards over by then, so the limits are:

| Value | Formula |
|---|---|
| `rideMinCm` (Turn; since 2027-01-01 the boards over are of those begun: the last section) | `=SUM({{hasRideBoard.minHeight}}, {{hasRideBoard.inForceFrom}} <= {{checkDoneAt}}) - SUM({{hasRideBoard.minHeight}}, {{hasRideBoard.inForceUntil}} <= {{checkDoneAt}})` |
| `rideMaxCm` (Turn) | the same over `maxHeight` |
| `minHeightNow`, `maxHeightNow` (Ride) | the same over `hasBoard`, against `NOW()`: what the height post draws |
| `heightBoards` (Ride) | `=COUNT({{hasBoard}})` |

0 when no board is in force (an unknown limit: "an unknown height is not too short", unchanged), never blank (a SUM reads the facts in
hand), and a board with no maximum adds nothing to the maximum. `isTooShort`, `fitsTheRide`, `stage` and everything after them are
unchanged and read these. A board's interval is half-open: at the instant one ends and the next begins, the next is in force.

**The platform change this needs.** A derived value could not say "the boards in force at the check": a SUM along a link read every
link that holds, and a value read along a link had to be a number (the tool refused `inForceFrom` along `hasRideBoard` by name). So
rulebook-to-ontology now takes **conditions on an aggregation along a link**: `SUM({{link.p}}, {{link.q}} <= {{r}})`, `COUNT({{link}},
{{link.q}} > NOW())`, each a comparison of a value at the far end with the individual's own value, the world's now or a number; times
by `DATETIME_DIFF`, numbers by value, a blank on either side meets none. Each condition is a yes/no field of the link's rows
(`InForceFromAtMostCheckDoneAt`), each aggregation a field named for the value that reads it (`RideMinCmSum1`, kept under Postgres's 63
characters). Written in Versioned-Stable-SSoTme-Tools (`tests/test_counted_where.py`), not yet published: publishing needs the owner's
yes. Every existing formula's tables are byte for byte as before.

**The gesture.** Changing the minimum (or maximum) on a ride's card or its height post in the Fair is one change, said as the facts it
is: a new board (`fair-board-label`, "{ride}'s height board, from {time}"), `isA HeightBoard`, `<ride> hasBoard` it, `inForceFrom` the
world's now to the second, its `minHeight` (and the limit it does not change, copied from the board in force), and the board in force
`inForceUntil` the same instant. No new op: `join`, `state` with `subjectNamed` and `objectNamed`. The Fair's terms come from its
catalog widget (the ride's `minHeightNow` for the post, the board's kinds for the gesture), never from its code.

**The picture and the Dashboard.** The post draws `minHeightNow` / `maxHeightNow`. The Dashboard's ride row lists its boards (each from,
until, its limits, oldest first), and a turn's row says the limits it was checked against (`rideMinCm`, `rideMaxCm`, each marked).

**What else changes.** The Fair holds 14 individuals with its three boards (11 before), past `step-by-step-reasoning-up-to` (12): it is
reasoned from its tables from the opening, not from its first turn (a question for the owner below). `world-files.test.mjs`'s cap
for the Fair goes to 14. A saved version of the Fair keeps its own rows, formulas included: its ride-level limits and the old
`rideMinCm` are its own words, valid as before, so `upgrades.mjs` gets no entry (the platform renamed nothing). The Property chain off
takes a turn's boards away with every other chain, so every turn fits: a demonstration, like Transitive off.

**Tests.** `testing/app/fair-board-history.test.mjs` (the exact scenario: Max turned away at 15:00:10; at 15:05 the Comet's board
becomes 100 from now; his first turn is still turned away and too short, he has not ridden the Comet; he joins at 15:06, fits, rides,
has ridden it; the three engines agree cell for cell). On today's code it fails at the change (no `HeightBoard`), and with today's
gesture (the ride's own minimum restated) Max's first turn becomes `done`; with the tool's change laid into `app/platform/` and the
board world it passes on all three engines (verified 2026-12-22, not yet committed: it waits on the publish). Then
`fair-board-gesture.test.mjs` (browser: the card's minimum states a new board, the post draws 100), and every Fair test again.

The owner said yes to the publish and to 14 individuals (the Fair is reasoned from its tables from the opening).

**As built (2026-12-23).** rulebook-to-ontology v2026.12.23.0009 (ontology-to-rulebook v2026.12.23.0012 pinned to it); `app/platform/` from
it. What differs from the design above: the gesture is the height post's **−** and **+** (10 cm a press), not the ride's card: the card
shows the ride's `minHeightNow` as a worked-out value, which nobody states. Each press is one change; the boards of the ride that say no
end are the ones closed (`inForceUntil` now), so two presses in one second leave a board in force for no time, which the history shows as
it was. A board is named "{ride}'s height board, from {time}" (`fair-board-label`), with " (2)" after a name already taken. The catalog
binds the Midway's `minHeight` and `maxHeight` to `minHeightNow` and `maxHeightNow` (what the post draws), and its new roles `board`,
`hasBoard`, `boardMin`, `boardMax`, `boardFrom`, `boardUntil`; the Turns widget's `checkedMin` and `checkedMax` are `rideMinCm` and
`rideMaxCm`. The plan claims a ride's boards (drawn as its post, never listed as not drawn). The Dashboard has a section "Height boards,
in the order they went up" (ride, board, in force from, until, at least · at most), and a turn's row in "Their turns" says what it was
checked against. Tests: `fair-board-history` (three engines), `fair-board-gesture` (browser, two presses of −).

## The Dashboard, done properly; every clock on 12 hours (2026-12-23)

Owner, of cut 8 of the Max film: the board "is good conceptually - but we don't have to show raw values. Bring in a UI/UX expert and have them really do
that dashboard up. Right now it looks like a back of the napkin sketch. We're going for something where the client has paid $5k just for that one dashboard.
Most of the times can be represented as 'time ago' and or other friendly methods"; "the audit log is totally garbage" (the "Their turns" table: five 24-hour
times in one cell, five durations in another); and "ALL of the clocks should be 12hr, no military time".

- **`app/public/time-words.js` is the one place a time becomes words**, for every page: `clockTime` ("3:01:05 PM"), `momentWords` (the day too when it is not
  the world's day), `durationWords` ("15 s", "1 min 30 s"), `fromNowWords` ("2 min ago", "in 30 s"); the units are WorldTexts rows `time-*`. The header's
  clock, a card's moments (and, beside a stated moment's box, its 12-hour reading), a turn's and a height board's name, the Street's wall clock, the
  railway's, the garage's, the kitchen's, Town Hall's and the family map's clocks all call it. `testing/app/time-words.test.mjs` fails when a page writes a
  time by hand again (on the code before, 15 places did).
- **The Dashboard** (`board.js`, the `.board` block of `fair.css`): the park as a band of tiles and the world's clock; a card per ride (in its line and on it
  now with faces, the height check, ride and way out as three steps, the limit now, the ride's day); the one picked with their face, classes and numbers,
  their afternoon as a timeline of turns (the stage now, "joined at 3:00:05 PM · 1 min 15 s ago", a bar of the turn's stages each as long as the world
  says, behind / now / ahead by the stage the world gives, the whole turn, and one sentence of what happened, `fair-story-*`), and every fact about them;
  the height boards as a line of boards per ride; the stands; and the machinery (the state machine in the stages' colours with each stage's count, the
  stage formula laid out an IF to a line, the class tree with counts, the defined classes, the rules as switches, the kinds of fact). Every value is still
  the world's, marked for the explainer; `valueText` in `board.js` is how one is written (a height of 0 cm, the world's "not said", is a dash).
  At 1920 x 848 (the Fair's frame in a film) the park, the three rides and the picked person's turns are on the first screen (`fair-board.test.mjs`).
- **Selectors a film points at**: `.board .park` (`.tile`, `.clock`), `.board .ride-card[data-ride=<id>]` (`.now`, `.steps`, `.limits`, `.day`),
  `.board .dossier[data-person=<id>]` (`.people [data-pick]`, `.who`, `.stats`, `.turns`, `.turn[data-turn=<id>]` with `.segments`, `.story`,
  `[data-value="<turn>|queueSeconds"]` and the other four durations), `.board .boards [data-board-of=<ride>] .board-step[data-board=<id>]`,
  `.board .machinery`, `.board .machine .state[data-stage=<stage>]`, `.board input[data-rule=<id>]`.
- **The ring's pencil** shows only while its rider is pointed at, is picked, or has the turn's card open (owner: "the pencils should only show up on hover");
  pointed at and then pressed, it opens the turn's card as before. `fair-ring-pencil-on-hover.test.mjs`.
- **A card in a frame is compact** (`framed.css`, owner of the film at 3:00: the card "way too big" and "glitching"): it stood a hair taller than its room,
  and a look that changed a number by a digit tipped it from full size to scaled down, every row wrapping anew. `fair-turn-card-compact.test.mjs`.

## Riding with a parent (built 2026-12-23)

Owner, for the Max film's cut 9: "You have to be 120cm OR with a parent ... he has to wait until he is riding the ride (or trying) AND has a parent
that is also riding the same ride." A turn fits its ride when its rider is tall enough for the board in force at its check, **or a parent of its rider
rides with them**: the parent's turn is on the same ride and goes through its height check right before or right after this one (the two checks touch:
one ends as the other begins), so they board one check apart and ride together. Either order works; a turn between them breaks it; a parent's turn on
another ride, even checked at the same moments, does not count. Rows of the world (`worlds/family-fair.world.json`), on every engine:

| What | Rule |
|---|---|
| `isTurnOfAChildOf` (Turn to Person) | chain `isTurnOf` then `isChildOf` (the platform's inverse of `isParentOf`) |
| `parentHasTurn` (Turn to Turn) | chain `isTurnOfAChildOf` then `hasTurn`: every turn of a parent of the rider, on any ride |
| `rideNumber` (stated of each ride, a working) | the ride's number on the fair's map: 1, 2, 3. No domain: like a height board's links it says nothing of what the ride is (Subclass off still leaves the Big Wheel unknown) |
| `turnRideNumber` (working; both this and `ridesWithAParent` since 2027-01-01: the last section) | `={{isTurnOn.rideNumber}}` |
| `ridesWithAParent` | `=COUNT({{parentHasTurn}}, {{parentHasTurn.turnRideNumber}} = {{turnRideNumber}}, {{parentHasTurn.checkDoneAt}} >= {{reachesFrontAt}}, {{parentHasTurn.reachesFrontAt}} <= {{checkDoneAt}}) > 0` |
| `tooShortAlone` | `=AND({{isTooShort}}, NOT({{ridesWithAParent}}))` |
| `fitsTheRide` | `=NOT(OR({{tooShortAlone}}, {{isTooTall}}))` (was `{{isTooShort}}`) |
| classes | `RidesWithAParent` "Rides with a parent", `TooShortToRideAlone` "Too short to ride alone" (the Turns widget's `tooShort` role: the red sign and the lamp) |

**Why a ride number.** "The same ride" is two links meeting (the parent's turn's ride is this turn's ride), and a formula's condition compares values,
not links; the only other way, a chain back to the turn itself, is a self link, which no rule concludes here. So each ride states a number and the
condition compares numbers. When rulebook-to-ontology can compare a far end's link with one's own, the number goes. The times are fit-free (the line
never reads who fits), so the rule reads no value that reads it. The parent's own fit is not read (that would be a value reading itself along a link).

**What else changed with it (the film's story).** The Comet's check is 3 seconds (was 10); the merry-go-round rides 90 seconds and states no maximum
(Nora rides it with Ivy, who rides with a parent too); Gran is in the world with her name and face only (in the list of what is not drawn until she buys).
The picture: the lamp shows the world's answer over the second half of the check; somebody dropped up on a ride whose place is on the ground is there at
once; a newly drawn person comes in from the right of the green; a ride that ends brings its car home (the coaster's run by the exit, the wheel's bottom,
the carousel's front by the exit, within 2 world seconds) before its riders step off, and rests there up to 5 world seconds for a rider
beside them whose own ride ends next (Max, a check after his mother, steps off the same car). A stopped clock stops that too. Tests: `fair-with-a-parent` (three engines),
`fair-ride-brings-riders-home` (browser), `fair-purchase-is-seen` (Gran).

## The turn that is drawn is the one that has begun (2026-12-31)

Owner, of a fair he built in a Hello World, saved as v2 and opened again: "Why can't I see the time left on the ferris wheel?", "Why is ben not on the ride
either?" The world said Ben was riding Ferry with six seconds left, and the picture had him on the green. He had two turns: one that joined at 12:03:12, and,
made after the save, one that joined at 12:00:09, since a world that is opened starts its clock again at the world's own time. The Fair draws one turn of a
person and took the last by its joining time, which was three minutes ahead of the clock. It now takes the last that has joined by the world's now
(`plan.js`). The older turn still begins when the clock reaches it. Test: `fair-draws-the-turn-under-way`.

## A fair filled by hand: the sign says 110, or that there is no limit (2027-01-01)

Owner, of a picture of a world started from scratch with the Fair's terms taken in by hand: "this shows a NUMBER of problems. Why is the height board not showing
110?" The sign read "max null cm", and later "0 cm". What was wrong, and how it is now:

- **A fact somebody states brings the value its widget works out from it** (`besideOf` and the fourth argument of `definitionOf`, `app/lib/terms.mjs`). The + of "has
  the height board" brought that kind alone, and the sign reads `minHeightNow`, which was not in the world. Bringing any of `hasBoard`, `minHeight`, `maxHeight`,
  `inForceFrom`, `inForceUntil` now brings the limit they are read by. The rule is for every view: a value with a formula that reads the term, drawn by a widget
  that draws the term. A + of the list under a view does it too for a kind the world has without what it needs (`view-terms.js` `have`).
- **The limits count the boards that have begun and not ended.** `minHeightNow`, `maxHeightNow`, `rideMinCm`, `rideMaxLimit` took off every board that had ended,
  begun or not: a board from January 1, 2027 ended on December 20, 2026 (the day an empty world's clock starts on) counted -110. With no minimum in force
  `minHeightNow` is blank (it was 0); a minimum below 0 is none. `rideMinCm` is still 0 when no board is in force at the check. A saved fair's formulas are brought
  level as its rows are read (`BOARD_FORMULAS`, `app/lib/upgrades.mjs`).
- **The sign** says `fair-board-none-now` with no limit in force and, on hover, each board with its moments; `fair-board-unread` where the world has no kind of fact
  that reads the limit.
- **The sign's − and +** (`stepBoard`, `newBoard`) start from the minimum in force, else from the newest board's own; never below 0; with nothing to start from they say
  so. They end the board in force at the world's now and no other, and the new board is in force until the next one begins, so a clock set back or running
  backwards makes no board that ends before it begins. A term the change states that the world lacks or keeps out is taken in first (`takeIn`): with `inForceUntil`
  kept out, each press ended every board again and the world showed none of it. One press waits for the one before it.
- **The ride's time** with nothing stated reads "no timer" whole (the + covered its last letter), and its hover says what that means: the ride ends as it begins.
- The page compares a board's moments with the world's now to know which to end, as `fairPlan` does for the turn under way. A value of `HeightBoard` that says it is in
  force would be the rulebook's own way to say it; there is none yet.

Test: `testing/app/fair-board-by-hand.test.mjs` (45010-45014).

## Five faults met filming a fair built by hand (2027-01-01)

Each has a test that failed on the code before it. The tests build the same world, `testing/app/fair-by-hand.mjs`: the empty world with the Fair's terms taken in.

- **A ride with no number turned a child away with their parent in line.** `turnRideNumber` was blank on such a ride, a blank meets no condition, and `ridesWithAParent` was false. It is now
  `=SUM({{isTurnOn.rideNumber}})` (0 where the ride states none), and at 0 the rule asks for the same check, ride and way-out seconds and the same minimum at the check, in place of the same
  number. All four are values of the turn, so two turns on one ride agree in them unless its board was changed between their two checks. Two rides with no number that agree in all four are
  taken for one ride; a number on either tells them apart. The cure for that is in "Why a ride number", above: a condition in rulebook-to-ontology that compares two links. Saved worlds get both
  formulas as they are read (`PARENT_FORMULAS`, `app/lib/upgrades.mjs`). Test: `fair-parent-without-a-ride-number`, on the three engines.
- **The red sign says the rule**: the class, and under it the limit of that turn's own check (`fair-too-short-rule`, `fair-too-tall-rule`; `rideMinCm` and `rideMaxCm` of the turn). A drop on a
  ride takes in the classes and limits that say why, where the world lacks them (`sayWhy`). In a world with neither class the sign reads "Turned away", the class's own label, with its meaning on
  hover. It used to say "too short" there whatever the reason was.
- **Signs are whole.** A turned-away line is as wide as its sign, and `signsOf` says how far a ride's signs reach: the height board with its − and +, the name, the turned-away signs and BUSY. The
  square of one ride and the width of the fair hold all of it, and the square leaves out the signs of the ride or the stand next door (`next-door`). Test: `fair-signs-are-whole`.
- **The page's controls are one row over the picture** (`.tools`): the faces, "Not drawn here" and the three counts, left of the world's bar, on a second line where the page is narrow. The
  counts are the shared facts bar drawn into that row (`factsBar({ bar })`). Below 1,150 and 760 px the Dashboard's panels stand one under the other. "Back to the fair" stays at the top left of
  the square, smaller on a narrow page. Test: `fair-controls-overlap-nothing`, at 560, 940 and 1,400 px.
- **Whoever is let go walks from there.** They come down onto the ground under that place in at most a fifth of a second, before the world is told, wait there for its answer, and walk (`land`).
  So the ruling of 2026-12-23 holds as well: nobody floats down through the ride. With the clock stopped they are put in their place, as before. Test: `fair-dropped-walks-from-there`.
- **A pencil keeps its size, and a drop opens no card.** `countdownRing` set the radius of every circle inside the ring, and the ring's pencil is one. `pencil.js` counts a pointer that has just
  let go of a drag as resting until it has moved 24 px on. Test: `fair-pencil-keeps-its-size`.
