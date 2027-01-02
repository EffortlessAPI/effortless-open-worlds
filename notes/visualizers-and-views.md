# Visualizers, and the one row of views

> Working notes moved out of `CLAUDE.md` on 2026-12-22, word for word. Each paragraph is dated and says how a thing came to
> be on that date; later paragraphs correct earlier ones. Where a note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## Seven visualizers, each a tab of stop 1 (2026-12-20)

Owner, 2026-12-19: "we need 1 or 2 others so that the concept of the visualizer per tab makes more sense", REAL ones, "like we've talked about for
repair shops and some other workflow based thing". A visualizer is an individual of class Visualizer in the Administration world
(`towns/administration.town.json`: `hasPage`, `hosting`, `shows`, `implements`), read by `app/lib/catalog.mjs`; stop 1 has one tab for each.

- **Street** (`/v2/street/`), **Board** (`/v2/board/`, any world as lanes by class; kept for now, the owner: "for now - keep both"),
  **Garage** (`/v2/garage/`, with Rosa's Garage, `towns/rosas-garage.town.json`) and **Workflow** (`/v2/workflow/`, with A Brake Job, a world of type Process,
  `towns/brake-job.town.json`: no people, no street); the same day three more (owner: "That garage scenario is REALLY fucking cool ... With
  more visualizers, it will just be more and more clear that the facts, the rules, and the visualizers are all working together"):
  **Fair** (`/v2/fair/`, Family Fair: subclass, inverse, symmetric plus a chain, two defined classes a town file brings), **Railway**
  (`/v2/railway/`, The Valley Line: symmetric track, a transitive reach over it, a chain for where a train can get) and **Kitchen**
  (`/v2/kitchen/`, The Corner Kitchen: three chains, one over another, with subclass and inverse). Each test turns a rule off and shows the
  picture change.
- **Each reads only `GET /api/town` and its widgets' bindings** (`GET /api/visualizers/<id>`): the terms it draws are the catalog's `binds role=Term`,
  never typed into the drawing code (the Garage's `plan.js` and the Workflow's tests hold it). What a world has that a visualizer cannot draw is listed
  at its side as carried (`unknownsInto` in `street/widgets/unknowns.js`), and a world with none of its terms opens and says so.
- **A visualizer is an editor** (owner, 2026-12-21: "The whole thing should be a really nice workflow editor ... the bespoke editor is the conceptual front end
  for the entire ontology, tip-to-tail"): a change is made on the picture itself, and each gesture is one change of the world said as the facts it is
  (`POST /api/town/edit`), the page deciding nothing about what follows. The Workflow: a step's handle (the dot on its right edge) dragged onto another
  step states "leads to" (a drop hint says the fact first), dragged onto the empty board asks a name there and states "leads to" a newcomer in one change
  (`objectNamed`; Domain and range then makes it a step), and an arrow clicked is picked and its cross takes the stated fact away (a concluded one has no
  cross). `node --test testing/app/workflow-editor.test.mjs`. A visualizer that can only be looked at, with every change sent to a card's form, is not done.
  **The Board is one too** (2026-12-21; any world, the Platform's catalog most of all): a box dragged onto another asks which kind of fact joins them
  (`TownTools.statable`: the kinds a reader may state, their domain and range read against the classes of the two boxes, the way round that fits; the
  Railway's drop menu reads the same function), the drop hint says the fact first (or "choose how ... are linked"), and a fact stated already is offered to be
  taken back; an arrow clicked is picked and its cross takes the stated fact away (a concluded one has a grey cross that takes nothing); a box dragged onto the
  bin that shows while dragging leaves the world (`leave`); a box of the Unknown lane is dragged out of it onto any box the same way. Words are `board-*` of
  `TownTexts`. `node --test testing/app/board-editor.test.mjs` (43441).
- **Their pieces are shared, never copied**: the card that opens on a click (`street/scene/card.js`), a person's body (`street/scene/person.js`), the
  links drawn on hover (`street/widgets/links.js`, with `anchorOf` for a scene of its own), the list of what is carried.
- **A job on the Garage runs on the world's clock** (2026-12-21; owner: "have each job work like the ferris wheel"): the catalog's widget `JobClock`
  binds a vehicle's quote, drop-off, promise, seconds past the promise, is late, work in its steps, and the classes Not safe to drive and Ready to go; the
  Garage draws a ring over the car (green to the promise, then red counting how late: the shared `street/scene/countdown.js`, the Fair's ring too), a sign
  on the car, and brings a car that is ready to go down off the lift. `Hoist` `raisedOn` (`isOnLift`) holds a car up with nobody under it; `WaitingRoom`
  `fuming`/`furious` puts the word over a customer. A mechanic is dragged onto a car (its job), the workbench (no job) or the lot (clocked out), each the
  world's facts. The world is Ann's Brakes (`towns/anns-brakes.town.json`). `node --test testing/app/garage-job-clock.test.mjs`.
- **Every gear is one picks box** (2026-12-21; owner: "the advanced version of the settings page has both the settings AND the rules ... just one nice
  blue button"): the street's gear (its Ontology half) and the world bar's on every other visualizer and beside every view (`graph.js`, `?frame=bar` and
  `?frame=graph`) draw `app/public/v2/picks-box.js` (`PicksBox.make`, over `TownTools.picks`; looks `picks-box.css`): the kinds of thing, the kinds of fact,
  and in Advanced the rules and the classes the world works out, kept as `towns.street.picks` in the browser. A rule is switched there on camera, never in
  the versions panel. The world bar's frame is never taller than the window (its box scrolls). `node --test testing/app/world-bar.test.mjs`. **An open box has a room of its own and never lies over the picture** (2026-12-21, Town Hall film: it covered the results board and the bakery): while the gear's or the + box is open (at most 420 px wide) `worldbar.js` keeps that much of the page's right side free (`html.world-bar-open body { margin-right }`, `worldbar.css`) and the picture, drawn to the width it has, is drawn beside it. `node --test testing/app/world-bar-box-clears-the-picture.test.mjs` (the stop page at 1800 x 979).
- **What they show is concluded by the rules, not by the page** (the Street's homes too since 2026-12-25: who lives where is the world's `livesAt`; notes/the-street-and-the-stops.md): the Garage's customer waits by the bay of the chain `waitsBy` (owns, then is parked
  in); the Workflow's "comes before" is transitive with "leads to" under it (14 links from 6 stated). The Workflow's "ready" (every step before it is
  done) is a rule of the world too (2026-12-23): the definitions `DoneStep`, `OpenStep`, `WaitingStep` and `ReadyStep` (not done, not waiting; closed
  world) are rows of `ClassDefinitions` in `anns-brakes` and `brake-job`, `StepCard` binds the roles `ready`, `waiting` and `open` to them, and
  `workflow/read.js` takes a step's state from the class `GET /api/world` puts it in, on the engine the request names (`?backend=`); what a step
  "waits for" is the steps before it that are in Not done. A world that defines neither draws no ready or waiting state (`open`), never a computed one.
  `node --test testing/app/workflow-ready-is-a-rule.test.mjs`. A Railway train runs the shortest way over the track in service to where it
  heads, calling at the stations on the way and nowhere else, and back (`routeOf` in `railway/plan.js`, `legsOf` in `railway.js`). From 2026-12-21 it
  called at every station the chain says it `canGetTo` ("The trains should visit all of the places that they visit"); on 2026-12-22 the owner asked for
  Old Bess "not go to Millbrook, and instead just go up and down the mountain", which that rule could not do.
- **The Railway, 2026-12-22 (owner, of the Valley Flyer film)**: a piece of track can be OUT OF SERVICE (`isOutOfServiceTo` in the day-one world, bound
  as the catalog's RailTrack role `closed`, a term the widget supports, not one it requires): drawn where it lies, barred over its bridge, no train on it and no
  reach lit over it; in a world that has that kind, a click on a piece of track asks in service, out of service or take back (elsewhere it is taken up at
  once, as before). A station clock on the first station's roof tells the world's own time (the clock face is shared with the Kitchen's wall clock:
  `clockFace` in `street/scene/clock.js`). A train in the depot or at the end of a line stands with its whole length on the track. In a stop's frame the
  picture is never taller than the frame, so maximised it is not cut off. Later the same day (the owner, of take 6): every piece of track is double
  (`LINE`), a train on the line on its left so two trains pass; the line is spread across the picture (its last station at the right); a station grown out
  of one whose next column is taken rises over the gap between them (`grow` in `mapOf`: Millbrook, Ashford, up to Pinecrest, down to Hollow End, a
  triangle), and a piece of track from a station up in the hills comes into the lower station level along its platform (`wayOf`: its last `KNEE`), so
  it never runs through a house; a train calls only at stations, never at those bends; a train sets out from every leg's start with its whole length on the track; a train with no known way says "no known way to", never "can't
  reach" (an open world); `railway.place(id, leg, s)` puts a train where another page left it (a film's next scene). A pencil (`street/scene/pencil.js`, every
  visualizer's) opens its card only when the pointer moved onto it and rested: one carried under a still pointer by a moving train opens nothing. Tests: `testing/app/railway-visualizer.test.mjs`.
  Of take 7 (owner): "We need one countdown of 'time left' that actually moves in the right direction" (the Follows list counted the day-one world's
  minutes to go down as seconds, and each look put them back up), and "make all of the tracks longer ... the trains just slightly smaller ... almost 3
  inches off the tracks to the right" (the drawing kept 1120 x 640 inside a wider frame). The world's value is now `timeLeft`, seconds, bound as the
  RailTrain role `wait`; the tag, the Follows list and a card show a count as a clock reads it (`clockText`) and count it down between looks; a formula that
  does arithmetic on the seconds is no count (`countsDown` in `countdown.js`); a look that comes back a moment late never moves a count up (`meet`); a card and the facts lists keep
  their counts with its `countsShown`, so each second stands for at least half of one even when a look comes just as the count has stepped (2026-12-28); and the
  Railway reads each look as of the instant that keeps its clock going on (`steadyReadAt` in `clock.js`), so the station clock and the tag always make the
  departure. In a stop's frame the drawing takes the shape of its room (`aspectOfPlace`, `scene/room.js`), the line is spread across it (`EDGE`), and the trains are drawn at
  `TRAIN` of their size; the stop's page scrolls its header off, so the picture is drawn for the part of the frame on the screen (it stood 42 px past the
  window's foot). The depot stands in the widest stretch of meadow clear of every station and the river (`depotPlace`). A design pass the same day: one
  light (the sun high on the right, every surface lit on its right), two mountain ranges in haze, no black outlines, one shared bed of ballast and
  sleepers under all the rails (a hill track joins the main line as track, not a pile), bridges built along their own track, dark train tags with the
  train's paint. Test: `testing/app/railway-time-left.test.mjs`.
- Their words are `garage-*` and `workflow-*` rows of `TownTexts`. Tests: `testing/app/garage-visualizer.test.mjs` (44011-44013),
  `workflow-visualizer.test.mjs` (44021-44022), `visualizers.test.mjs`.

## The Family Map, and the one town past ten individuals (2026-12-21)

Owner, 2026-12-21: a second visualizer of the Linden Family (same family, same rules) that is no literal tree, "where the great-grandparents live in a
retirement home, and the grandparents live in the country, and the parents live in the city with their kids", made for the story "Before Great-Grandma
Forgets" (Hugo's school project: the oldest person in his family, before Maple Court's visiting hours end at six). **Family Map** (`/v2/family-map/`):
the city, the country and the lake across the picture, each person in front of the place the world says they live (`livesIn`), a visit (`isVisiting`)
drawn as the car of the visitor's home driving along the road (a visitor who is no person, Pip, stays in the car asleep), the sky and a wall clock on
the world's own clock, a sign that says whether a place is open (the derived `isOpenNow`), the picked one's ancestors lit gold wherever they live, the year
their oldest ancestor was born (the derived `oldestAncestorBornIn` = `MIN({{isDescendantOf.bornIn}})`, `isDescendantOf` the inverse of `isAncestorOf`), people
who live nowhere on a cloud "Not on the map", and a contradiction between two people drawn red between them. Its widgets are the catalog's (`Homes`,
`Visit`, `VisitingHours`, `OldestAncestor`, with `Generations`, `Couples`, `Lineage`), its words `map-*` of `TownTexts` (and the tree's `tree-menu-*`,
`tree-lineage-*`). It shares the links widget, which bends a line up over things that stand in one row by the scene's `bowOf` (`street/widgets/links.js`),
and the world's now with the Fair (`worldNowOf` in `street/scene/clock.js`). Tests: `testing/app/family-map-visualizer.test.mjs` (43465-43467).

- **The Family Tree is an editor too** (2026-12-21, video 06's second pass): somebody who could join (Wren) is dragged out of its list of what it does not
  draw onto somebody on the tree and the tree's menu states the link (`dragOutOfList` in `street/widgets/unknowns.js`, shared with the Family Map's list: one
  ghost, one drop). `node --test testing/app/family-tree-drag-from-list.test.mjs`.
- **The Linden Family has 14 individuals** (its four homes: Flat 4B, Flat 7A, Holly Farm, Maple Court) and 16 once Lena and Greta (its portraits) join:
  the one built-in Town past the cap of 10, by name in `town-files.test.mjs`. Measured on 2026-12-21: past 12 a world has no candidate rows (39 stated
  facts, a 0.48 MB rulebook, where at 10 it held 780 candidate statements and 2,542 rule applications, 1.24 MB); each engine's first answer (its tables
  made for the world's fields) took TypeScript 3.1 s, Postgres 10.4 s, the OWL rules 6.8 s (at 10: 0.6, 8.5, 7.7 s), and after a change at 16 under a
  second each, the three agreeing on all 2,401 cells. A world past 12 is not reasoned step by step in the stored rulebook: what the pages show is the tables'.
- **Visiting hours are instants, not hours of the day**: `HOUR()` is not translated by rulebook-to-typescript ("Unknown function: HOUR", 2026-12-21), so
  `isOpenNow` compares the world's `NOW()` with `visitingFrom` and `visitingUntil` by `DATETIME_DIFF`, as the Fair's rides do. They hold for one day.
- **The inverse of ancestor is `isDescendantOf`, never `hasAncestor`**: of an inverse pair, the property with more stated facts, else the one first by
  name, is the table the tools write (rulebook-to-ontology `ontology_to_rulebook.py`), and the transitive closure runs over that table's direct links,
  which for the other one of the pair need the Inverse rule. Named `hasAncestor` (before `isAncestorOf`), Inverse off took every ancestor of Hugo but his
  mother (a tool bug: a transitive property's closure must not hang on the Inverse switch; reported, not fixed here). `isDescendantOf` sorts after it.
- **Inverse off empties `isDescendantOf`, so the oldest year is not known** (not wrong): the map does not guess. The 06 film's world (pinned before this date)
  is unchanged; the Family Tree draws the four homes as carried.

## One row of views, and any view on any world (2026-12-20)

Owner, 2026-12-20: "can the OWL & SHACL, Postgres, etc all just be 'standard visualizers'?"; the list of tabs is to be "extensible, and itself (potentially)
part of the world ... click a PLUS after docs ... get a list of visualizers that have not been installed yet"; "every visualizer can be added to any world".

- **Every stop is a visualizer of the catalog**: `Graph`, `OwlAndShacl`, `LinkML`, `OntologyEditor`, `ConceptEditor`, `PostgresTables`, `RulebookEditor`,
  `Excel`, `Docs` beside the pictures, each with `hasPage`, `hosting`, and the values `reads` (facts, tables, ontology form, concept form, a file),
  `writes` (facts, a form, an import, nothing) and `hasDescription` (what the + list says). One that is a page of the platform's own `wearsStop` its
  `Stops` row: the row keeps only what the frame does with that page (`Form`, `FileKind`, `OpensAlone`, `ChipLabel`, `Adds`, and its own words for
  `stop-file`/`stop-linkml`); its page, name and description are the catalog's. `Stops.EditorPath` and `Number` are no longer read by the line.
- **A world names its views**: the `__meta__` row `world-views` (a list of visualizer ids, in order), the view part of a saved world (`version-view-meta`,
  beside `version-view-fields`): saved with a version, taken by a view take, laid with a town (`layViewMeta` in `laytown.mjs`), carried in its file as
  `views`. It is a `__meta__` row and not a table because every engine is generated from the rulebook's tables: a table needs a build of all of them.
  A world that names none starts with what the catalog says of its type (`viewsOf` in `catalog.mjs`): the visualizer it `opensIn`, then each it
  `startsWith` (the Graph and the Ontology), and the + offers what it `offersNext` first (Docs, then Discuss), then every other visualizer (owner,
  2026-12-20: "a demo can start with one world, and add the [visualizers] themselves"; a world starts with "its domain-specific visualizer and the Graph,
  and the Ontology view"; "That list would then become part of both the world, but also each specific instance of that world"). A built-in world made
  for one picture names its own `views` in its file, that picture then Graph and OntologyEditor (Rosa's Garage: Garage; A Brake Job: Workflow; Family
  Fair: Fair; The Valley Line: Railway; The Corner Kitchen: Kitchen; The Linden Family: FamilyTree; Town Hall: TownHall; The Platform: Board). **The
  tests' town names the tour's ten views** (`__meta__` in `testing/fixtures/full-town.json`: Street, Graph, OWL and SHACL, LinkML, Ontology, Concepts,
  Postgres, Rulebook, Excel, Docs), so a test that opens `?stop=owl` finds it; a test of the suggestion lays Bremen, whose file names none. A test that
  opens another picture installs it first (`{ op: 'view', id, on: true, at: 1 }`): an address naming a view the world does not show says so.
  `shows` only says which visualizers a type may start with.
- **The Graph view IS the world's graph** (owner, 2026-12-20): the catalog's `Graph` `hasPage` `/v2/graph.html?frame=graph`, the page beside every
  view, alone. **Whether the world's graph stands beside a view is its visualizer's say** (owner, 2026-12-20: "The visualizer should be able to choose
  if it needs the world graph on the right or not ... let's make it a control"): the catalog's value `showsGraphBeside` (none said: true; the Graph
  says false), read through `GET /api/views` as `graphBeside`; `stops.js` then gives the view the whole width (`body[data-alone]`: no graph frame
  loaded, no bar, no button to share the page). Never name a visualizer in `stops.js` for it.
  Her explainer's page (`/index.html?frame=editor`) still answers, and no view shows it any more. **Discuss is a view too** (`/v2/stop-discuss.html`,
  the conversation), beside the chat button, which stays.
- **A world has a picture of its own**: a town file's `picture` (a portrait description: `{ "emoji": "🎡" }`, any form `portraits.mjs` draws), held in
  `__meta__` `world-picture` (a row of `version-view-meta`, so it is saved with a version and goes out in the file again). Home's template cards show it
  at the top (`picture` of each template in `GET /api/home`); a world that states none shows its type's, the portrait of its `WorldType` individual in
  the catalog (`typePicture` in `catalog.mjs`; a type with none is an error, never a house in its place). The towns state none (🏘️).
- **`GET /api/views`** is the world's views and `available` (the catalog's others); **`{ op: 'view', id, on, at? }`** of `POST /api/town/edit` installs,
  moves or takes one away (a world keeps one). The header's line (`line` in `admin-shared.js`) is ONE row: a tab per view at `/v2/?stop=<view id>`
  (in a town `/towns/<town>/v<n>/<view id>`), a + after the last, and a small menu on the tab shown (move left, right, remove). Stop 1 has no inner
  tabs any more. An address of before (`?stop=owl`, `?stop=street&visualizer=Board`) is the view it named, and the address moves to the view's id.
- `node --test testing/app/world-views.test.mjs` (44131-44135): install, move, remove, Undo, Save and switch, the file, the + list, F5, and every
  visualizer of the catalog opening with no error on a Town, an Administration and a Process world.

## A visualizer hosted outside the platform (2026-12-20)

Owner, 2026-12-19: "It is ESSENTIAL that the iframe ... NOT LOSE A SINGLE STATE CONNECTION WITH THE REST OF THE PLATFORM". A visualizer of the catalog with
`hosting external` is shown once it states `hasPage`, a whole http(s) address of another site (`catalog.mjs` refuses anything else; with none it is the
"cannot show" pane). Its tab frames that page (sandboxed: it cannot navigate the platform's page) with `?platform=<the platform's address>`, and **the stop
page is its only connection** (`bridge` in `v2/stops.js`; the page's side is `/v2/bridge.js`, which it loads from the platform and which trusts only the
address it came from): it is handed the same answer as `GET /api/town` when it says hello and after every change the stop sees (a frame's `erb-changed`, the
header's look: the feed the stop already had), and its edits are ops of `POST /api/town/edit`, which the stop performs and confirms or refuses in the
platform's words. Only the origin the catalog names is answered, only from its own frame, and only that origin is written to. The example is
`testing/app/hosted-example/`, served from another site by `node --test testing/app/hosted-visualizer.test.mjs`; `page.frame(origin)` (`browser.mjs`)
reaches into such a frame.

## The Fair shows a purchase, and a card counts down (2026-12-22)

Owner, 2026-12-22: "the vending needs better animation ... the time it takes to go get the hotdog (for gran for example) should happen visually", and "THE MOST
IMPORTANT THING ... how long they still have... counting down". Each Fair stand has a vendor behind its counter (drawing only). Whoever NEWLY holds something from a
stand (a boughtFrom the previous look did not have) walks to the counter, waits while the vendor hands it over (about a second), and walks on; somebody newly drawn
comes in through the gate first; the first look of a page has nobody walk (`errands`, `noteBought` in `fair/fair.js`); an individual dragged out of "not drawn here"
onto a stand is stated to have bought from it. A card's "seconds left" (a derived value whose formula is the seconds from NOW() to an instant) counts down each second
between looks with the shared `street/scene/countdown.js` `passed` (read as a clock reads it, `clockText`), and looks again when it reaches zero (`graph.js`, `.count-down`). Tests: `fair-purchase-is-seen`,
`card-counts-down`. The Family Fair file starts nobody riding (Leo, Ivy, Max queue for the Comet, Theo has no ride), so nobody starts under "No start time"; a test of
riders with no start lays the old start with `testing/app/fair-as-once-stated.mjs`.

## Riders sit a ring apart; a rider kept off stands at once beside the ride (2026-12-22)

Film rehearsal: two riders of the Comet were drawn on one spot (rings overlapped, "2025"; on the car's way back, upside down, the rings covered the ride's name
plate), and Max, kept off for his height and dropped on the car, stood over the car while his sign was far below. Riders of one ride sit `SEAT_GAP` apart
(coaster, tent) with rings of `17 * size + RING_PAD`; a seated rider's ring never goes below the name plate (`PLATE_TOP`); a person the world turns away, who is
still on the ride's side of the fence, is placed under their sign at once (`want.turned`), and the line starts beyond the turned-away signs. Test:
`fair-riders-seat-apart`.

## The Fair's Dashboard opens the explainer (2026-12-25)

Found by the frame-by-frame review of the films: the Dashboard marked its worked-out values for the explainer (`data-er-dag` on the value itself) and its
page loaded no explainer, so nothing could be pressed. `app/public/fair/index.html` now loads the explainer of the world's tables, `board.js` puts the small
i (`whyIcon` of `street/scene/dropfact.js`, handed in by the page as `why`) after each value that has a place in the tables, and `fair.js` calls
`explainMarks` after each drawing of the Dashboard. A value and its i are one `.marked` span, so they stay on one line in a tile. The world's counts are
fixed at the top right of every picture; on the Dashboard, the one face that scrolls, they are `position: absolute` (`html.face-board`) and scroll away
with the page's head. Test: `fair-board-explainer`.

## A view looks when another page changed the world (2026-12-25)

Found by the frame-by-frame review of the films: in the garage a fact stated from another page showed up to 2.5 s late. Inside one page of the editor a
frame that changed the world tells the page around it (`erb-changed`) and `stops.js` has the other frames look at once (`erb-look`); every view already
heard that. Between two pages of one browser (two tabs, a view opened on a page of its own beside the editor) there was nothing but each view's timer.
`app/public/world-changes.js` is the one way now: a `BroadcastChannel` the pages of one browser share. The editor's page passes a frame's word on to the
other pages and has its frames look when another page speaks; a view opened alone speaks and listens itself (`worldChanged`, `onWorldChanged`, which every
picture, the Board, the Workflow and the two desks call in place of a `postMessage` of their own; the desks told nobody before). A view in a frame still
talks only to the page around it. It holds no connection open, so it costs none of the browser's six per site. A change made outside the browser (the
conversation, a call to the API, another person's engine) is still found by the view's own look: the server has no way to say so, and one that holds a
connection open per page would need the count of open pages kept under the browser's limit. Test: `world-changes-across-pages`.

## What a call says in the Kitchen, and "Not known" on the Manager's desk (2026-12-25)

Found by the frame-by-frame review of the films ("Who was really late": the words quote the driver and the van's sign shows no answer). Asking the manager
showed nothing, and after the manager's call the sign and the Manager's row read "Right around the corner, just a few minutes late", words of the page's
own, whatever the world said of the van. Now the phone that hangs from a van's sign says what the world holds of the call (`data-says`: `ask`, the button;
`asked`, "Manager asked"; `called`, "Driver called"; rows `kitchen-call-*`), a new call still rings on the sign for three seconds, and the sign's two lines
are always the delivery's facts (its due time, how late it is). What a driver answers is the due time somebody states after the call; the sign has it at
the next look. The Manager's row rings the same way and then says the delivery's facts beside its Called button. The driver's words as a fact of their own
would be a new kind of fact of the kitchen, which waits for the kitchen's namespace (PLAN.md).

The Manager's desk said "On track" of every dish the world did not call late or at risk. It says so now only where each delivery the dish depends on
has arrived or has a due time (`timed` in the Kitchen's `plan.js`), and "Not known" (`manager-not-known`) otherwise, a dish that depends on no
delivery among them: nothing says it is on track. The wording was not the owner's choice: "Not known" is what the app says elsewhere (the validator, the
Street's lot, the Pizzeria). Test: `kitchen-call-says-facts`.

## The terms a view can draw, in the gear and on a card (2026-12-31)

Owner, 2026-12-31: "A world template has specific predicates (objects, subject, predicates) we need to keep track of which ones are supported for each
visualizer. And then the UI (when adding or changing data on a card) needs to be able to click + and then see a list of all of the different kinds of facts
that specific visualizer can handle. Like, on the street, the jugglers, and schools, and empty buildings and big schools ... There should be a formal way to
add those. It could be in the ontology page maybe. Like an add more - and have it show those extra items to 'turn them on' and basically define them in the
ontology. We can already turn them on and off from there - we just also (per visualizer) need to be able to pick/choose which ones we got."

Which terms a visualizer draws was in the catalog already (`requiresTerm`, `supportsTerm`: 335 terms over the visualizers on this date). What was missing
was a term's definition anywhere a world of another type could reach: the Town's terms were laid under towns only, and a kitchen's were in the Corner
Kitchen's file. `app/lib/terms.mjs` reads both as the parts of a world file they are (the row-to-file mapping is `worldfile.mjs`'s own: `classOfRow`,
`propertyOfRow`, `axiomOfRow`, `definitionOfRow`), and `{ op: 'bring', terms }` lays them into the world through `grow.mjs`, so "a term is one term" holds
here too. Ten terms are said differently by two built-in worlds (`worksAt` with and without a domain, `secondsLate` by two formulas); the definition a
visualizer gets is the one of a world shown in it. One term nothing defines: `isForTable`, the table as a text, which a Corner Kitchen saved before this
date holds.

- The gear (`picks-box.js`, every gear): under the picks, "More this world's views can draw", a line for each view, a dashed pill with a plus for each
  term the world lacks or keeps out. The box asks `GET /api/world/terms` itself, once for each state of the world, and the page passes `redraw`.
- A card (`graph.js` `viewTerms`): a + on its State a fact line opens "what Street can draw", asked with the address of the page around the
  card. A term in the world is a quiet chip; one that is not is a press away, and the fold of other kinds of fact opens on its new line. It is a + on an
  existing line (not in the form, which has no button: `card-states-on-entry`), and its list is drawn only while open, because a fold of its own made a turn's card in the Fair film too tall for its frame
  (`fair-turn-card-compact`) and put "Empty building" in the words of every card (`empty-building`). The gear's offers are `.pm`, never `.pk`: they are
  no picks of the world (`big-school-setting` counts the picks).
- Not done: a term keeps the IRI of the namespace that defines it only in the catalog. Taken into a world of another type it is minted in that world's
  namespace, with no `VocabularyLinks` row back to the term it came from.

Test: `testing/app/terms-a-view-can-draw.test.mjs` (44904-44906).

Later the same day the owner asked "Why doesn't car ownership show up in the garage world?": the Garage's widgets named the customer and the vehicle and not
"owns", the line between them. Named now (`WaitingRoom`), with the Fair's "has attraction" and "has customer" (`Midway`), and the test holds every view to it: a kind
of link that a built-in world states between two classes its view draws is a term of that view.

## Filling a view from under it, a popup of ticks, and Discuss (2027-01-01)

Owner: "the UI is currently pretty clumsy for adding those predicates manually. We should be able to get a popup - and then tick off all/none/select ones etc",
"those should each have a name and a description - (and potentially dependencies) ... list those things (hopefully presented in a friendly way) underneath any
visualizers at the bottom", "The discuss tab needs to be able to see all of the predicates that the current visualizer supports", and the aim of it all: "I want to
be able to go to a visualizer, and then be able to easily populate that visualizer manually, or with the help of discuss."

- **`ViewTerms`** (a table of the rulebook) has a row for every term a view draws: its name and what it is in plain words. Which view draws it is the catalog's say, and what
  it needs is read from its definition (`terms.mjs`), so neither is written there. A term added to the catalog needs a row: `a-view-lists-what-it-draws` names it.
- **Under every view** (`view-terms.js`, one script line in the view's page; it finds its view by the page's address): things and facts with a + each, what the world works out
  folded at the foot. The + of a term the world lacks takes it in first. A thing is added in `add-thing.js`
  (the dialog of the graph's + and of a ring dropped on empty canvas, with that kind picked), a fact in `fact-pop.js`.
- **The popup** (`terms-pick.js`) took the place of the pills in the gear and of the list in a card. It is drawn in the outermost page of the site, because a gear lives in a
  frame too small for it. What a ticked term needs is ticked with it, and OK is one `bring`, so one Undo.
- **Discuss** is sent the view in front (`view`, from the page's address) and has `view_terms` and `bring_terms`. Ask Discuss under a view puts a sentence in its box
  (`erb-chat-open`, `erb-draft`) and sends nothing.
- "All" for every view is a test: it found a partial set that said a class was disjoint with one that was not coming (Orders).
- **What is said between two terms comes with the second of them** (2027-01-01). A session filming a world built by hand took in `hasHome`, `keepsHouseAt` and `livesAt`, and the School
  view kept everybody under "Not known": each term was cut out of its source alone, so "a home somebody has is a house they keep" was in neither cut. `between` (`terms.mjs`) now reads
  the definitions of the terms brought and of the terms the views draw that the world has already. An axiom comes when every term it names is in the world after the change and one
  of them is new to it or was asked for, so an axiom a person took back is not said again because something else is brought. Classes that share no member are read the same way.
  A kind of fact also needs the broader kind that a widget of its own draws, with the kinds between: `hasHome` alone brings `keepsHouseAt` and `livesAt`, and the popup ticks them
  with it. The same gap was in Workflow, Railway, Control Room, Family Tree, Family Map and Pizzeria. Test: `testing/app/bring-keeps-axioms.test.mjs` (45050-45055), which compares
  every view's terms with each world it was made for.

- **A drop on the Street takes in what it needs** (2027-01-01, from a film of a world built by hand, where a drop on the empty lot was refused with `Properties has no
  row "houseNumber"`). `dropEdits` (`street.js`) asks which of the terms the drop is said with are lacking (`toBring` in `world-tools.js`, which the + under a view
  uses too), sends one `bring` for them, and then the drop. The terms of a new home are those the catalog binds to the Dwelling widget's roles home, number,
  street and stated. A home made there wears the picture the Dwelling widget wears in the catalog, 🏠, as the homes of Bremen and Emoji Town do
  (`wearWidgetPicture`). Test: `street-lot-in-a-bare-world.test.mjs`.
- The popup of ticks is drawn in the stop's page, whose body carries `data-view`: it looks for a view's heading inside itself only. Test: `terms-pick-in-a-stop.test.mjs`.

## The room a picture has, and the bar under it (2027-01-01)

Owner, of a fair of one ride drawn 565 px wide in a pane of 1,190: "the bar at the bottom of that visualizer (and all of them that have the docs like that
underneath) need to be able to resize (and remember that size) so that it can fill the whole screen". `app/public/street/scene/room.js` is the one place that
sizes a view's picture; `view-terms.js` loads it, so each view with the list has it.

- What stands under a picture is one list docked at the foot of what can be seen of the page: the notes (`widgets/notes.js`), what the view can draw
  (`view-terms.js`) and whatever the page marks `data-under` (the Fair's "Has ridden", the Street's strip of trees). The family views' line on whoever is picked
  stays between the picture and the bar.
- The bar is dragged, or pressed to fold the list to a strip of 22 px and back (`localStorage` `worlds.under`, one height for every view). Until somebody has
  dragged it, the list has what the picture leaves, which at 1800 x 979 is the strip alone for the Railway and the Town Hall.
- The picture is as large as its viewBox's shape allows in the rest. A page never sets its svg's width, height or `max-height`; one that changes its
  viewBox is sized again by itself, and `fitRoom()` does it at once for a page about to measure. `erb-room` is heard on the window when the room changed.
- A picture that can take the shape of its room asks `shapeOfRoom(tallest)` and draws to it (the Railway, 150 ms after the bar or the window rests).
- A stop's frame runs past the window's foot until the stop is scrolled, so the foot is `visibleBox()`'s (`card.js`) and the bar is in sight either way.
- A page with no picture (the Manager's desk, the Pizzeria, the Workflow) scrolls behind the list, with room kept at its end. A view with nothing to list (the Handbook) has no bar.
- A fair of one or two rides is still a narrower drawing (the owner's ruling of 2026-12-29: `fair-narrower-for-few-features.test.mjs`), now drawn as large as the page has room for.

Test: `testing/app/picture-fills-its-pane.test.mjs`.

## Saying what somebody is (2027-01-01)

The owner, in Hello World, with Jo and "accountant" added: the ring between them opened an empty menu, State a fact had an empty list, and "is a" typed under Add a
property was refused ("There already is a property isA"). "Is a" is the property of kind `type`, and the pages offered only links and values. Now:

- `{ op: 'state', property: <the type property>, objectNamed }` (`explainer.classOfName`): a class by that name, or a new one. A thing of that name with
  nothing said of it leaves as a thing and is the class; one with facts of its own is refused by name. (Until this date a name that was no class was refused:
  "This should make it a class.")
- A card's State a fact lists "is a" first and has it picked only where the world has no other kind of fact; its box then offers the classes. A card with no class has a + after "is a".
  A name typed under Add a property that the world has already opens State a fact on it.
- `fact-pop.js` (the small popup beside a list of facts) has it last in its list.
- The graph's ring: onto something bare, "Jo is an accountant"; onto a class's circle it is stated at once; and where the world has no kind of link yet, a box for one in
  the reader's own words.
- The OWL file is headed with the world's name, and a picture's key (`world:<id>`) is no longer written as `rdfs:seeAlso` (`owl.mjs` `saidOfThisWorld`).

Test: `testing/app/say-what-somebody-is.test.mjs` (44920-44922).

## A library of pictures (2027-01-01)

Owner: "When you are picking a new thing to add to the world we only need a name and (ooptionally) a picture", and "a whole list of unique pictures, named,
and searchable with jobs, kinds of buildings, kinds of objects, etc." Of the first library, 204 emoji: "they are also all VERY similar to each other. It's
hard to represent linda and bob, and aaron since what we are really picking is what each of their emotional state is - and we are trying to represent their
identity", and "The other worlds are additional categories I think - so we need a good way to filter/sort".

- **`Pictures`** (a table of the rulebook) has 807 rows: a name, the group it is filed under, the words a search finds it by, and `Portrait`, the JSON of a
  portrait description as a world file says one. The groups: People 144, Jobs 80, Moods 21, Buildings 56, Places 29, Vehicles 32, Objects 92, Papers and
  money 55, Animals 47, Food 47, and Emoji 204 (the first library, each `Emoji<its old id>`, with its old group among its words). People, Jobs and Moods
  are faces of the drawer (`app/lib/portraits.mjs`, whose further parts are `app/lib/face-parts.mjs`: more hair, `wears`, `holds`, `mood`; the list is
  `worlds/README.md`, "Portraits"); the rest are `{ svg }`. A face that names none of the further parts is drawn as it always was: a world holds its
  pictures as drawn, and a drawing that changed would be another picture.
- **The library is the platform's, not the world's** (`Pictures` is one of `DATABASE_TABLES` in `app/lib/hub.mjs`: no engine computes it, no version
  carries it). It is read from the rulebook file of this build, so a world saved before the library grew offers today's.
- **`GET /api/pictures`**: `{ kinds, worlds, recent, pictures }`. After the library's groups there is one for each of the other built-in worlds, named for it
  (`worlds` says which these are), its pictures said as `<world>/<portrait>`. **`{ op: 'join', label, picture }`** and **`{ op: 'portrait', id, picture }`**
  wear one, whichever it is: it becomes a `Portraits` row of the world (`wearPicture` in `app/routes/views.mjs`, which brings another world's in through
  `bringPortrait`; two who wear the same picture share the row), so a world's file goes out with the pictures it uses.
- **Used last** (owner: "a recently used list as well (globally for the app itself)"): `recent` is the ids picked last in the whole app, newest first, at
  most 24. Each pick is a row of `PictureUses` (the picture, how many times, when last) in the app's own database, which a build's reset keeps
  (`app/lib/uses.mjs`). Undo does not take a use back. A copy of the site has a database that goes with it: the front hands it the list with each
  world it lays there, and takes what was picked in it whenever it takes what was saved (Save, another house opened, the copy closed), so a pick reaches
  other people then, and not at the moment it is made.
- **The chooser** (`app/public/picture-pick.js`, `PicturePick.html`) is a card's picture fold and the Add a thing dialog's. A search box, the groups as
  filters ("Recently used" when there are any, and "Other worlds", which opens a line of the worlds), every picture with its name under it, then the
  world's own portraits. A search looks across every group, at where a word begins ("man" is no woman); a group pressed after it narrows what was found.
  Every button is in the page and an image is put in when it comes into view. How it was left (the search, the group, how far down) is kept by whose
  chooser it is, so a card drawn again shows it as it was. The library is asked for when a fold is first opened, and a shut fold holds none of it.
- The rest of the graph as a world builder is designed in [the-graph-as-a-world-builder.md](the-graph-as-a-world-builder.md).

Tests: `testing/app/picture-library.test.mjs` (44950, 44952), `picture-chooser-on-a-card.test.mjs` (44951).

**"In this world" is the pictures worn in it** (owner, 2027-01-01, of Hello World: "it should only show the ACTUAL people in the world ... there are like 25
'in this world' but there is currently only 1 actual 'thing'"). The chooser is handed the world's answer (`view`) and lists the portraits an individual or a
class wears; the spare portraits a world began with are not offered there, and with nothing worn the list is not drawn. Tests: `add-a-thing`, `graph-join`.

## The view picker, and Hello World starts with the Graph (2027-01-01)

Owner: "The Hello world project needs to start with just Graph visualizer. And the plus should bring up a much clearer new UI/UX that makes picking other
visualizers really easy. each one should have a large picture - logo really (maybe icon?), for that visualizer - and here again, they should be groupable,
filtered, with a recently used section sorted by most recent use."

- **Hello World** (`worlds/from-scratch.world.json`) names one view, `["Graph"]`. Every other built-in world but The Platform keeps the HermiT validator
  second (the ruling of 2026-12-28), and what the catalog suggests for a world of type World that names no views is as it was.
- **The + opens `app/public/view-pick.js`**, a dialog (a sheet below 700 px) that `line` in `admin-shared.js` reads when it is first pressed: a search over names
  and descriptions, the groups as chips, "Recently used" first when there is any, each group's views the world does not show, then the ones it shows, marked.
  A press installs the view with the op there was (`{ op: 'view', id, on: true }`) and goes to it; on a view the world shows, it goes there. The search rule and
  the chips' look are the picture chooser's own (`PicturePick.textOf`, `finds`, the class `pp-kind`). A card says what its view reads and writes when that is
  something else than facts and facts.
- **Groups are the catalog's**: a class `ViewGroup` with four individuals (Pictures of a world, Graph and boards, The model as text and tables, Checks and
  words), and a link `inGroup` from each Visualizer. The picker shows the groups in the order of those individuals. Another group is another individual; a
  new visualizer says which it is in (`view-picker.test.mjs` fails when it does not). One an admin adds without a group is under "Other views".
- **A view's picture is the portrait its individual wears**: thirty drawings (`{ svg }`, 64 x 64, shapes alone) where there was an emoji each. They are also its
  picture on The Platform's own Board and cards. The picker asks `GET /api/views?pictures`, which says each view's `picture` too; without it the
  answer, which every page asks for, carries no drawing.
- **Used last** is the whole app's, by the code that keeps it for the pictures, now `app/lib/uses.mjs` (it was `picture-uses.mjs`): `createUses` over a table, and
  the views have a table of their own, `ViewUses`. A `Kind` column would have needed another key (Garage is both a picture and a view) in a table databases
  already hold rows of. A press in the picker says `POST /api/views/used { id }`; installing or moving a view any other way is no use. `GET /api/views` carries
  `recent`, at most six ids, newest first. A copy of the site is handed them and hands its own back, as with the pictures.

Test: `testing/app/view-picker.test.mjs` (45030-45032).
