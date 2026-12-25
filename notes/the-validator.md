# The HermiT validator: the world walked in the first person, every line with who vouches for it

> A design, written 2026-12-24 before the code (owner, the same day: "hermit is currently REALLY underrepresented ... let's just make it
> its own visualizer - specifically - a hermit validator ... conceptually shaped - like the popup cards ... a graph walker ... a shifting
> 1st person experience ... it would be verifying N cells from a specific entity's perspective - and nothing else. And this is another
> place where switching the engine would be an appropriate top level control"). Later paragraphs say what was built and what changed.

## Where it stands (kept current; 2026-12-24)

Built and committed: the server's answer (`app/lib/validator.mjs`, `app/routes/validator.mjs`, `owl_reasoner.py` `reading` and `ask --about`,
`owl.reading`), the page (`app/public/validator/`), the catalog rows, the words, the header's Ask HermiT as a window (`askReasoner` in
`admin-shared.js`), the docs, and the three tests (`validator-answer`, `validator-page`, `hermit-anywhere`).

Green and recorded: `validator-answer` (7 tests, 55 s), `validator-page` (2, 24 s), `hermit-anywhere`. The pictures at 1920 by 1080 were
looked at (Ella; Ella with the wrong marriage; Mara and Hill Farm of the Kitchen; Odile; Ashford; Millbrook on day one with the rules on;
Clara; the window over the Kitchen; Marlow Primary's 27 doors; a phone) and what read badly was put right (below, "What the pictures
showed"). The quick suite (`node testing/run-all.mjs --under 30`, 216 files) found what this had turned red, and each was put right: the
catalog's own world counted its individuals and concluded the validator's widgets to be used by no story; the published Administration
namespace was behind; `docs/model.md` counted the text rows; three words were read by nothing; `visualizers.test.mjs` listed the views.
`world-views.test.mjs` opens the validator on a Town, an Administration world and a Process with no error.

Not done, and known: HermiT could vouch for a class whose definition OWL can say (Big school) and today the engines do; a door is not
dragged onto another to state a link (the State a fact popup does it); `POST /api/owl/check` still answers as before for a small world.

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
- **Every line wears a mark for who vouches for it**, and the header counts them: "13 of 13 from Ella's point of view", so many on
  record, so many HermiT agrees, so many the engines agree. A line's "why" is the explainer's own mark (`data-er-dag`), down to ground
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
  - `engines`: what OWL cannot say (a value worked out by a formula, a class defined by a row of `ClassDefinitions`), and everything
    when HermiT could not be asked: every engine of the platform gives the same cell (`tablesEngine.compare`, the harness's own rule).
  - `hermit-only`: the reasoner holds it and this world does not: a link from the thing to itself, or a fact that may follow from one.
    It is not counted among the thing's lines: it is this world's decision (no rule concludes a self link), said in the world's words.
  - `difference`: the world holds it and HermiT does not, HermiT holds it with no self link to explain it, or two engines give
    different cells. Red, with the values.
  - `nobody`: neither could be asked (HermiT not there, and fewer than two engines): said, never passed.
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
same way): ONE reading of HermiT and ONE comparison of the engines (which is also for the instant the world's clock was pinned to).
A write to any row lets both go. Nothing is kept across a restart, and nothing is written anywhere.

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

## Why the check reads the tables (found on the way)

`POST /api/owl/check` holds HermiT against the STORED rulebook's own engine while a world is small enough to reason step by step (12
individuals), and that engine concludes nothing for a kind of fact a world brings (it has no candidate rows). On the Corner Kitchen it
says "HermiT and this page differ on 18 facts", and on the Valley Line "47 more that may follow" from self links, all of them facts the
world's tables do conclude and every page shows. The validator compares HermiT with what the pages show, the tables, for a world of
any size (`owl.reading`): the Kitchen agrees, and the Valley Line differs by its six self links and the two facts that follow from
them. The old route is left as it is for the test that holds the rounds (`owl-reasoner.test.mjs`); no page asks it any more.

## Words, the catalog, and what the app does not decide

- Words are rows: `validator-*` of `WorldTexts` (the page), and `PageTexts` for the header. The check's "Her page's reasoner never
  concludes one" is reworded as this world's own decision.
- The catalog (`worlds/administration.world.json`): `Validator` is a Visualizer, shows Town, Administration and Process, reads facts,
  writes facts, `showsGraphBeside` false, and implements `PointOfView`, `Doors`, `Vouchers`, `Blanks`, `Questions` and `Cast`
  (widgets that bind no term: it draws any world). A part the catalog does not state is not drawn.
- Nothing here decides a fact. The comparison of HermiT's facts with the world's is membership in two lists, as `owl_reasoner.compare`
  always was; which axioms only forbid is the reasoner module's (the platform's Python in `app/platform/`).

## Tests

`testing/app/validator-answer.test.mjs` (the server's answer on each engine: all agreed; a contradiction; outside OWL 2 DL; self
links; a formula value and a closed-world class the engines vouch for; a blank; the questions), `validator-page.test.mjs` (a real
browser: the walk and the trail, the marks, the header's count, an edit followed by its check, the engine control) and
`validator-ask-hermit.test.mjs` (the header's button opens it over another view, on the thing picked there).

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

