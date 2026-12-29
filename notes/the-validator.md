# The HermiT validator: the world walked in the first person, every line with who vouches for it

> A design, written 2026-12-24 before the code (owner, the same day: "hermit is currently REALLY underrepresented ... let's just make it
> its own visualizer - specifically - a hermit validator ... conceptually shaped - like the popup cards ... a graph walker ... a shifting
> 1st person experience ... it would be verifying N cells from a specific entity's perspective - and nothing else. And this is another
> place where switching the engine would be an appropriate top level control"). Later paragraphs say what was built and what changed.

## Where it stands (kept current; 2026-12-25)

Built, reviewed by use and committed: the server's answer (`app/lib/validator.mjs`, `app/routes/validator.mjs`, `owl_reasoner.py` `reading` and
`ask --about`, `owl.reading`), the page (`app/public/validator/`), the catalog rows, the words, the header's Ask HermiT as a window (`askReasoner`
in `admin-shared.js`), the docs, and the tests (`validator-answer`, `validator-page`, `hermit-anywhere`).

The review (the last two sections of this note) walked eleven worlds on the three engines and held every line to `GET /api/world` and to HermiT
asked apart. No line wore a mark it had not earned. What was wrong was round the lines: the seal, the sentences, the counts, and the engines'
comparison of a world whose clock runs. Each is put right with a test.

Since 2026-12-28 HermiT vouches for a defined class wherever OWL 2 DL can state its definition ("Defined classes and closures", below). Not done,
and why: a door dragged onto another to state a link (the ring and the State a fact popup state it).

## What it is

A visualizer of the catalog (`Validator`, page `/validator/`, every type of world, the world's graph not beside it: it is a walk of that
graph). It names no class and no property. It shows the world from ONE thing:

- **The middle**: the thing, large, with its portrait and name; what it is (each class: stated, concluded, defined); what is on record
  about it and what is worked out (its values); what is not known (the blanks); any contradiction it is part of; what the reasoner
  holds and this world does not; the world's competency questions about it.
- **The doors**: every thing it is linked to, once, as a portrait, with the lines between the two under it (both ways round). Doors that
  are linked by the same kinds of fact stand together under those kinds' words. A line stated is solid, a line concluded dashed, as
  everywhere in this app. A click on a door walks through it: that thing becomes the middle, with a visible shift, and the way back is
  the trail at the top (and the browser's Back). The whole cast is a strip along the bottom, for a jump to anybody.
- **Every line wears a mark for who vouches for it**, and the header counts them: "13 of 13 lines about Ella are vouched for", so many
  on record, so many HermiT agrees, so many by the engines alone (a count of none is not shown). A line's "why" is the explainer's own mark (`data-er-dag`), down to ground
  truth, in its window over the page.
- **It is an editor**: a stated line has a cross (taken back); a blank is a place to fill (the shared State a fact popup, `fact-pop.js`,
  opened with the thing and the kind); a value is typed where it stands; the thing's pencil opens the shared card
  (`street/scene/card.js`) for everything a card does (a kind of fact added, the portrait, the name, leaving); the world's bar (+ ⚙ ?) is
  in its corner as on every visualizer. Every change is an op of `POST /api/world/edit`, and is followed by the same check.
- **The engine is a control at the top**: the point of view is worked out again on the engine picked, with its milliseconds.
- **The header's Ask HermiT, on every page**, opens it as a window over the page, on whatever is picked there (the stop's page hears
  `erb-select`), or on the thing the server names when nothing is. The one line of text it printed is gone. The engines' Compare stays
  in More, and the validator has it too (the whole world's cells).

## Who vouches, and what the server answers

`GET /api/validator?thing=<id>&check=1` (`app/routes/validator.mjs`, `app/lib/validator.mjs`). The page decides nothing: it draws
the lines it is given, with the mark each line names.

- **The point of view is the world's own answer, read for one thing**: the same facts as `GET /api/world` (the tables' conclusions on
  the request's engine), through `WorldTools.facts` (the three lists every page shows: stated, follows, defined; `world-tools.js`
  answers Node too), so there is no third reading. A line is a class it is of, a link it is the subject or the object of, a value, a
  contradiction it is in. Each says the cell that holds it (`at`: table, key, field), which is also its explainer mark.
- **A blank** is a kind of fact the world keeps and a reader may state, whose domain is one of the thing's classes (near) or is not
  said (far, folded), and of which nothing is said of this thing; and a worked-out value that came out blank.
- **Who vouches** (`vouch.by`, and beside it everything that was asked: `hermit`, `engines`):
  - `stated`: on record. Ground truth needs nobody else.
  - `hermit`: HermiT entails it from the world's OWL (the axioms of the rules that are on).
  - `engines`: what OWL cannot say (a value worked out by a formula, a class whose definition OWL 2 DL cannot state), and everything
    when HermiT could not be asked: every engine of the platform gives the same cell (`tablesEngine.compare`, the harness's own rule).
    `vouch.why` says which (`formula`, `definition` with the tool's reason in `vouch.notInOwl`, `no-answer`), and the mark's words are
    `validator-mark-engines-<why>`.
  - `hermit-only`: the reasoner holds it and this world does not: a link from the thing to itself, or a fact that may follow from one.
    It is not counted among the thing's lines: it is this world's decision (no rule concludes a self link), said in the world's words.
  - `difference`: the world holds it and HermiT does not, HermiT holds it with no self link to explain it, or two engines give
    different cells. Red, with the values.
  - `nobody`: neither could be asked (HermiT not there, and fewer than two engines): said, never passed.
- **The seal is the server's word** (`audit.state`), and the page only draws it:
  - `good` (green): every line is vouched for, and HermiT answered about the world as it stands.
  - `partial` (amber): every line is vouched for, and HermiT was not heard on the world as it stands. Either it gave no answer at all (not reached,
    or it refused both askings: the headline then says "by the engines alone"), or it refused the file as outside OWL 2 DL and answered only without
    the axioms that forbid. What those axioms forbid, nobody outside looked at, so green would say more than was checked.
  - `clash` (red, "!"): the thing is part of a contradiction. The headline is the contradiction, with no count. The page shows this red before the
    check is back, since the contradiction is a line of the world's own answer.
  - `bad` (red): a difference, or a line nobody else could be asked about.
  - `empty` (grey): nothing is said about the thing, so nothing was checked.
- **HermiT gives no list for an inconsistent ontology, and refuses one outside OWL 2 DL.** In both cases it is asked a second time
  with the axioms that only forbid left out (the Disjoint rule's: `owl_reasoner.reading`, `aside`). An ontology that contradicts itself
  is consistent without them, and the Valley Line's day one (a disjoint pair on a transitive property, which OWL 2 DL does not allow)
  is inside the profile without them: HermiT then vouches for every conclusion, and the page says it was asked without those axioms.
  The contradiction itself is vouched for by HermiT's first answer (inconsistent) or, where it refused, by the engines' cell. When
  the second asking is refused too, the engines vouch for all of it and HermiT's reason is shown.
- **The competency questions** about the thing (its `CompetencyQuestions` rows as subject or object) are asked only when it has any
  (`GET /api/validator/questions?thing=`; `owl_reasoner.ask --about`): the world's answer, HermiT's three-valued one, the closed
  world's, and what was expected.
- The answer names the rows it is for (`rowsAt`, `boot`, `hash`, `version`), as `/api/world` does.

## How one thing's check is computed, and why

**HermiT is asked about the whole ontology once for a state of the rows, and the answer is read for one thing.** A check of the thing
alone would mean handing HermiT part of the ontology, and which facts bear on a thing is itself a conclusion (a chain reaches it from
three links away, a transitive property from any distance): the app would be deciding what follows, which it never does. So what is
verified is exactly the thing's N cells, and what is asked is the world.

Kept, with the engines' own contract (an answer stands while the rows stand, `ws.version`; `tables-engine.mjs` keeps its answers the
same way): ONE reading of HermiT and ONE comparison of the engines. A write to any row lets both go. Nothing is kept across a restart,
and nothing is written anywhere. **While the world's clock runs the comparison is not kept**: its values are worked out anew at every
look, so the engines are held against each other again at each check, all at one instant (`tablesEngine.compare` names the instant and
`engines.compare({ at })` sets it right before each engine is asked). HermiT reads no clock, so its reading stands while the rows stand.

What it costs is under "Measured" below: about a second for a check asked afresh, a few milliseconds for a walk to the next thing
(both answers are kept). The point of view itself is `/api/world`'s cost on the engine picked, and is drawn first, its marks filled
in when the check comes back.

### Measured (this machine, 2026-12-24, the quick suite running beside it)

HermiT and the engines' comparison are asked side by side, so a check takes the longer of the two. `fresh=1` asks both again though
the rows stand, which is what was timed; "the next thing" is a walk, answered from what is kept.

| World | Things | A check asked afresh, on TypeScript / Postgres / the OWL rules | Of which HermiT | Of which the engines' comparison | The next thing |
|---|---|---|---|---|---|
| The Linden Family | 14 | 1.1 s / 0.9 s / 0.9 s | 0.9 to 1.1 s | 0.1 to 0.3 s | 5 to 7 ms |
| The Corner Kitchen | 12 | 0.8 s / 0.8 s / 0.8 s | 0.8 s | 0.1 to 0.3 s | 14 to 18 ms |
| The Valley Line (its clock runs) | 10 | 1.0 s / 0.8 s / 0.7 s | 0.7 to 1.0 s | 0.1 to 0.6 s | 19 ms / 67 ms / 0.3 s |
| The Valley Line, day one, every rule on | 4 | 1.2 s / 1.3 s / 1.4 s | 1.2 to 1.4 s (asked twice) | 0.1 to 0.2 s | 5 to 7 ms |
| Bremen Musician Town | 10 | 0.8 s / 0.7 s / 0.7 s | 0.7 s | 0.1 to 0.4 s | 16 ms / 40 ms / 0.3 s |
| Town Hall | 11 | 0.8 s / 0.8 s / 0.9 s | 0.8 s | 0.1 to 0.3 s | 12 to 16 ms |
| Four Generations | 54 | 0.7 s / 0.7 s / 0.7 s | 0.7 s | 0.2 to 0.5 s | 16 ms / 87 ms / 0.2 s |

The point of view alone (no check) answered in 4 to 30 ms on every engine once the engine had the world (0.3 s on the OWL rules
where the clock runs). After a change each engine works the world out again first: a check then took 1 to 3 s in the tests. The
very first check of a world on a machine also waits for each engine to make its part for the world's fields (5 to 15 s, once: the
catalog writes it under `.run/tables-engine/`). The competency questions cost one more asking of HermiT, and one for each question
it does not already entail (Clara's two: 1.4 s).

### Measured again in a browser (this machine, 2026-12-25): what a person waits

From the address to a settled seal, a walk through to the next thing's settled seal (0.43 s of it is the picture travelling), and Check again, in
headless Chrome at 1920 by 1080, on TypeScript / Postgres / the OWL rules.

| World | Things | Open, to a settled seal | A walk | Check again | Of which HermiT |
|---|---|---|---|---|---|
| The Linden Family | 14 | 1.1 s / 0.8 s / 0.7 s | 0.1 s | 0.7 to 0.9 s | 0.7 to 0.9 s |
| The Corner Kitchen | 12 | 0.5 s / 0.5 s / 0.5 s | 0.5 s | 0.75 s | 0.7 s |
| The Family Fair (its clock runs) | 15 | 1.1 s / 1.5 s / 1.6 s | 0.3 to 0.7 s | 0.9 s | 0.8 to 0.9 s |
| Four Generations | 54 | 0.6 s / 1.0 s / 0.8 s | 0.2 to 0.5 s | 0.65 to 0.75 s | 0.65 s |
| The Administration world | 104 | 0.8 s / 1.3 s / 1.6 s | 1.0 to 1.15 s | 0.95 s | 0.9 s |

- **The first check of a world after the app starts** waits for each engine to make its part for that world's fields: 2 to 7 s for most, 11 s for the
  Administration world and 19 s for the Family Fair. It happens once for a run of the app. After three seconds the page says what it is doing.
- **After a change** the line is on the page when the edit answers (what is on record with its mark, a contradiction with its red), and the seal
  follows when HermiT has answered: 0.7 to 1.0 s, about 1.3 s for a world with a contradiction (HermiT is asked twice). HermiT is a new process at
  each asking; that start is most of the second.
- **A walk in the Administration world** is two askings of the world's whole answer (the point of view, then the check), each 0.3 to 0.5 s there.

## Why the check reads the tables (found on the way)

`POST /api/owl/check` holds HermiT against the STORED rulebook's own engine while a world is small enough to reason step by step (12
individuals), and that engine concludes nothing for a kind of fact a world brings (it has no candidate rows). On the Corner Kitchen it
said "HermiT and this page differ on 18 facts", and on the Valley Line "47 more that may follow" from self links, all of them facts the
world's tables do conclude and every page shows. The validator compares HermiT with what the pages show, the tables, for a world of
any size (`owl.reading`): the Kitchen agrees, and the Valley Line differs by its six self links and the two facts that follow from
them. Since 2026-12-25 the old route reads the tables too for a world that brings a kind of link of its own (`bringsKinds` in
`app/lib/owl.mjs`); a world of the platform's own kinds is still held to its rounds (`owl-reasoner.test.mjs`). No page asks it any more.

## Words, the catalog, and what the app does not decide

- Words are rows: `validator-*` of `WorldTexts` (the page), and `PageTexts` for the header. The check's "Her page's reasoner never
  concludes one" is reworded as this world's own decision.
- The catalog (`worlds/administration.world.json`): `Validator` is a Visualizer, shows Town, Administration and Process, reads facts,
  writes facts, `showsGraphBeside` false, and implements `PointOfView`, `Doors`, `Vouchers`, `Blanks`, `Questions` and `Cast`
  (widgets that bind no term: it draws any world). A part the catalog does not state is not drawn.
- Nothing here decides a fact. The comparison of HermiT's facts with the world's is membership in two lists, as `owl_reasoner.compare`
  always was; which axioms only forbid is the reasoner module's (the platform's Python in `app/platform/`).

## Tests

`testing/app/validator-answer.test.mjs` (the server's answer on each engine: all agreed; a contradiction; outside OWL 2 DL; self links and
their count in the whole world; a formula value and a closed-world class the engines vouch for; a blank; a concluded line put on record; the
questions; a world whose clock runs; each state of the seal; the whole-world claim; a ROBOT run that fails), `validator-page.test.mjs` (a real
browser: the walk and the trail, the marks, the header's count, an edit followed by its check, the ring, the engine control, the clock, a
phone's width, Go to somebody, a class picked, the questions of Bremen) and `hermit-anywhere.test.mjs` (the header's button opens it over
another view, on the thing picked there).

## What the pictures showed, and what changed (2026-12-24)

- Check again stood under the world's bar (+ ⚙ ?) in the top right corner: the top bar keeps that corner free.
- A contradiction had a green seal over it: the verdict is red with "!" while the thing is in one, and the header counts it first.
- The lines from the middle ran under the doors of a second column: there is one line to each ROW of doors, to the door nearest the middle.
- A stated yes was a text box reading "true": a value says its shape (yes or no, a number, an instant, text) and a yes is a ticked box.
- Past the window's foot the last part lay under the cast: only the stage grows, the page scrolls, and the cast stays at the foot.
- On a phone the top bar was squeezed under the verdict, and an engine's milliseconds wrapped under its name.
- A school with 27 pupils stood all on the left: a group that is most of the doors is shared between the two sides.
- As a tab of a world the cast was under the window's foot (the stop's frame reaches below it): it stays at the foot of what is seen.
- The catalog's own world concluded that the validator's six widgets were "widgets no story uses": the story Points of view uses them.


## Reviewed by use (2026-12-24 and 25): how it was held to the truth

One app per world on a port of the review's own, driven in headless Chrome at 1920 by 1080 and a phone's width. For every individual of the
Linden Family (also with Desmond stated as his daughter's spouse), the Corner Kitchen, the Town Hall, the Family Fair, Bremen Musician Town, the
Valley Line and its day one (also with every rule on), A Brake Job, ASCII Town, the Administration world (104 individuals) and Four Generations
(54), on TypeScript, Postgres and the OWL rules:

- the lines of `GET /api/validator?thing=&check=1` against `GET /api/world` on the same engine (every link, class, value and check of the
  thing, and nothing else);
- each "on record" against the world's own `stated`; each "HermiT agrees" against HermiT asked apart about the file the app exports
  (`/api/owl/ontology.ttl?switched=1`, reasoned by the same runner in a process of the review's own); each "by the engines alone" against the
  three engines' own `/api/world` answers; each cell a line names against the tables' own fields (a computed field, in a row that is there);
- the headline and the chips against the lines' marks; what HermiT alone holds about the thing against HermiT asked apart.

About 800 points of view. None wore a mark it had not earned.

## What the review found, and what changed

Each has a test that failed before (the outputs are in the commit messages of 2026-12-25).

- **A world whose clock runs: the engines "differed" when they did not.** The comparison asked each engine at whatever instant the latest look
  had pinned (`sheet.now`), and every page looks every few seconds. A look between two engines moved the instant, and cells that read the clock
  came back different: the Family Fair's first check said 19 of 4,308 cells differ. A kept comparison would have left those red on a line until
  a row changed. One instant is named for the whole comparison now.
- **A green seal over a world HermiT had said nothing about.** A ROBOT run that failed after the profile check passed (its container did not
  start, it ran out of memory) was reported as a refusal of the file, said as a note among good news, and the verdict was green. It is HermiT not
  reached (`owl_reasoner.reason`), and the seal is amber.
- **A green seal and "0 of 0"** on a thing of which nothing is said (the Fair's Gran).
- **A green seal over a refusal** (the Valley Line's day one with every rule on, before any contradiction): amber now, for the reason above.
- **"(and the same 1968 for the whole world)"** was said whenever the thing's own cells agreed. It is said only when the whole world agreed; a
  cell that differs elsewhere is said with how many, and an engine left out of the comparison is named.
- **The sentence after a contradiction** counted the contradiction among the conclusions HermiT reaches when asked again (8 for 7).
- **`POST /api/owl/check`** said "HermiT and this page differ on 18 facts" on the Corner Kitchen: it held HermiT against the stored rulebook's
  engine, which has no candidate rows for a kind of link a world brings (`Properties.IsCarried`). Such a world is read from its tables.
- **Words.** The headline says what it counts ("N of N lines about X are vouched for"; "from X's point of view" gave "Dot's Dogs's"). A count of
  one is said as one. "OWL" is "OWL 2 DL". A chip that counts nothing is not shown ("0 the engines agree" read as a failing score) and the
  engines' chip is "by the engines alone", since the engines also agree on the lines HermiT vouches for. The engines' sentence counts lines and
  says why it may be fewer than the headline's (a typed value is nobody's to work out: "4 of 4" beside "the same 3 cells" had no word on why).
  What HermiT alone concludes says "not counted", says "concludes" as its chip does, counts one as one, and says how many there are in the whole
  world. "The one place it parts from OWL" is gone: on day one it stood under a refusal that is a second place. A refusal names the kind of fact
  by its label ("can reach"), and the contradiction's card names the axiom that found it.
- **The headline over a contradiction** was a count that went up when the mistake was made (9 of 9, then 12 of 12, beside a red seal). It is
  "Desmond is part of a contradiction". A contradiction that is somebody else's is a note under a green seal (it was a red bullet).
- **What a person sees while a check is out.** A line on record wears its mark at once; the red of a contradiction is there on the press that
  made it; what is still out says "N being checked" (it was a bare number, and "0 on record" for a moment).
- **Gestures.** A concluded line has a ring where a stated line has its cross: pressed, the line is on record (when its kind is one a reader
  may state). Go to somebody takes a part of a name and says when nobody is called that. A class or a kind of fact picked on the page around
  opens on the world's first thing and says why (it was one line of error on an empty page). The mark of what HermiT alone concludes is a loop
  (it was a plus, the sign that states a fact). A door's arrows are larger. The world's clock is at the validator's top (as a window, the
  header's clock is covered). The line of timings says which engine the check ran on.
- **Worked-out values.** A yes or no worked out as no is folded, as on a card, and is still checked and counted.
- **The questions** stand right under the thing (they were below the fold). Each has four answers (the closed world after the rules was a hover
  title). "Not known" beside "does not hold" has a line on why that pair is expected: the world never says no, and HermiT says "does not hold"
  when stating the fact would contradict what is on record (in Bremen, Martin is Donny's parent, and parent and spouse are disjoint). A question
  the world has moved past says what was expected "when it was written". A question that waits says what for, in plain words.

Looked at and left: the Town Hall lists "candidates with the most votes 0" for a person, because its worked-out values name no class they are
about (the Family Fair's do, and a person there has none of a ride's). That is the world file's to say (`domain` on each formula); the cards
show the same. Maple Court of the Linden Family is an "Empty building" with two people living in it: the class counts who attends.

## Defined classes and closures (2026-12-28)

Found while filming Pizza Bites: Priya's pizza (tomato, mozzarella, mushroom) is Vegetarian once Rocco closes its toppings, and the validator marked
Vegetarian, Rocco's, Cheesy and Interesting "by the engines alone" before and after the closure, saying "OWL 2 DL cannot state it". It can: the file
HermiT read carried no definition and no closure, although the OWL view's own text had both.

- **The file HermiT reads states every definition OWL 2 DL can, and the closures** (`owl_reasoner.py` `_hermit_file`: the tool's own `to_owl`
  with `switched` and `definitions`, so there is no second writer of OWL). A closure is the individual typed `p only {the values in effect}`, with
  the individuals declared distinct. So after the closure HermiT concludes `PriyasPizza a VegetarianPizza`, and before it does not. Rocco's (a value
  stated), Cheesy and Meaty (some topping of a class), Interesting (at least three toppings: a cardinality, with the individuals distinct), Vegetarian
  topping (a union), Not vegetarian (a complement, which the Disjoint axioms prove) and Wrong for its guest are HermiT's.
- **What OWL 2 DL cannot state stays the engines'**, and the line says why, in the tool's words with the world's labels (`definitions.leftOut`):
  a count over the facts in hand (Preparing, Not out yet, Empty building), a closed-world complement, a value a formula works out (Baking, Baked,
  On time, Late, Past its start), a comparison of two values, and whatever reads one of those (Cannot make its time, In the oven).
- **Definitions and switches.** A definition is no rule with a switch: it reads facts and memberships, which the switched rules conclude on both sides
  alike (with Domain and range off nobody is a pizza, here and for HermiT). A definition that reads a kind or a class switched out of the ontology is
  left out of the file by name (the file has no such term), and so is a closure of a kind switched out. The second asking, without the axioms that only
  forbid, also leaves out a definition that says what a member is not (a complement): only those axioms can prove one.
- **The comparison stays honest.** A membership HermiT concludes of a written definition is held like any fact: HermiT alone holding it is a difference.
  One the world holds of a definition the file leaves out is not held to HermiT, and the check lists it (`notInFile`), never drops it. The check of the
  whole world (`POST /api/owl/check`, `settle`) asks with the definitions when the world is read from its tables, whose memberships of defined classes
  it is handed; a world held to its rounds is asked without them (the stored rulebook's engine concludes no membership of a defined class).
- `/api/owl/ontology.ttl?switched=1` is the file HermiT reads (`owl_reasoner.py file`), and the validator's reading is made over the same rows
  (less what the world's type does not hold).
- Tests: `testing/app/validator-defined-classes.test.mjs` (Pizza Bites before and after the closure, on the three engines, and the check of the whole
  world); `scripts/tests/test_owl_reasoner.py` `Definitions` in effortless-rulebooks.

## Not done

- **A door dragged onto another.** The ring, the blanks and the State a fact popup state a link; a drag between two doors would state a fact
  that is not about the thing in the middle.
- **The validator's parts are not tested by leaving one out.** The page asks the catalog once, at its start, which parts it implements
  (`draws`), and the catalog a world's app reads is a file (`worlds/administration.world.json`): a test would have to stand in for that answer
  before the page's script runs. `visualizers-draw-what-the-catalog-implements.test.mjs` holds the same rule for the pictures that have a plan.
