# Comparing two versions: why their answers differ

> A design, written before the code (2026-12-24, owner's yes the same day). What is built and what is still open is said at the
> end, and `PLAN.md` holds only what is open. Where this note and `CLAUDE.md` differ, `CLAUDE.md` is how it is now.

## What it is for

Owner's list for the platform: "time traveling rules: being able to mix and match data with any version of the rules"; "being able to
take facts from 6 months ago and compare the results with the rules from then, and the rules from now"; "being able to diff different
rules on the same facts to see which conclusions follow, and which were actual facts that were different between the two scenarios."

A version already keeps its facts and its rules apart, a house dropped on a house already opens one house's facts under the other's
rules. What was missing is the comparison itself: two counts of one election disagree, and the question before any other is whether
they differ in the ballots or in the rules.

## The answer, in the order a person meets it

Two versions, A and B (two houses at home; two versions of the world that is open). One answer, `compare` in `app/lib/compare.mjs`:

1. **The headline**: of the things the world itself works out and its visualizer draws, which differ, and which difference decides
   each. "What the world works out" is a row, never a list in code: a class a `ClassDefinitions` row of either version defines
   (Elected, Leading, Ready, Waiting), narrowed to the terms a widget of one of the world's views binds (the catalog's
   `requiresTerm` / `supportsTerm`) when any of those differ.
2. **On record in one and not in the other** (the facts side): who and what is in the world, each stated fact, a value that was
   said differently, a class the world brought.
3. **Rules and settings that differ** (the rules side): a rule's switch, a kind of fact in or out of the ontology, a kind of fact
   or an axiom only one has, a class definition, a defined class's switch and the setting it reads, the world's clock.
4. **The conclusions that differ, each under its cause.**
5. **The four worlds**, each openable: A's facts under A's rules, A's under B's, B's under A's, B's under B's.

## Which side a difference is on is what a mix already says

A mix at home is the house dropped ON, whole, with the dropped house's fact tables laid over it (`factsTaken`, `POST
/api/houses/open {into, from}`). So "X's facts under Y's rules" is Y's rows with X's rows of the tables `__meta__`
`version-fact-tables` names, and every other table is Y's. That is the partition, and the comparison invents no other: a difference
is on the facts side when its row is in a fact table, and on the rules side otherwise. Two consequences, said on the page where they
show: a class (a `Things` row) travels with the facts, and a class definition and the world's clock travel with the rules.

A pairing is laid by the functions that open it (`layWorldInto`, then the fact tables as `layRows` lays them), on a workspace of the
comparison's own, never on the live rows. What is compared is therefore what opens: a test holds each of the four to the world its
Open button gives.

## The cause of a conclusion is read off the four worlds

A conclusion is a link, a class membership, a value a formula computes, or a contradiction, as the world's tables hold it
(`tablesEngine.facts`: the contract every page reads through). It differs when A (A's facts, A's rules) and B (B's, B's) do not hold
the same. Write AB for A's facts under B's rules and BA for B's facts under A's:

| AB is | BA is | the conclusion differs because of |
|---|---|---|
| as A | as B | **the facts**: it goes where the facts go, whatever the rules |
| as B | as A | **the rules**: it goes where the rules go, whatever the facts |
| as the side that lacks it, both | | **both**: it takes that version's facts and its rules together |
| as the side that holds it, both | | **either**: its facts alone or its rules alone would do |

For a value that is not yes or no the same table holds with "holds the same value"; anything else (a third value in a cross world)
is "both". A fact that is itself on record in one version and not in the other is the facts side's line, not a conclusion: it is
listed once, there, with whether the other version concludes it anyway. A stated fact that both have on record and only one counts
(its kind of fact is out of the other's ontology) IS a conclusion that differs, under the rules.

A pairing that cannot be laid (A's facts state a kind of fact B's rules do not have) is said as that, by name; the conclusions that
differ are then listed without a cause.

**Which difference decides a headline line.** Its cause names a side. With one difference on that side, that is the one. With
several (up to eight), each is tried alone: the version that holds the line, with that one row as the other version has it. A
difference that changes the line alone decides it; when none does alone, they are said to decide it together. Each trial is one
more world computed, so it is done for the headline only.

## How it is computed, and what is kept

- **By the engines, as every other answer is.** Each pairing is written as tables by the platform and computed by the engine the
  request names (`X-ERB-Backend`, `?backend=`; else the running engine). The comparison has a tables engine of its own
  (`createTablesEngine` over its own workspace), so the live world's answer is never disturbed; on Postgres its tables are a schema
  of their own (`world_tables_compare`), loaded like the live one's. Which stated facts are in effect is read from the default
  engine's `evaluateRows`, as what a version says of itself is.
- **The facts side and the rules side need no tables**: they are the two versions' stored rows, with the labels the default engine
  computes (`Statements.SubjectLabel`, `PropertyLabel`, `ObjectText`). So a house's card can say what changed since the version it
  was saved from without computing a world.
- **Nothing is kept without a name for what it says.** A pairing's answer is kept by the hash of the rows it was laid as
  (`contentHash`), the rulebook file's hash and the engine: two comparisons that share a pairing (v1 with v2, then v2 with v3)
  compute it once, and equal facts or equal rules make two of the four pairings one. A world whose clock runs is computed at one
  instant for all four and never kept.
- **One comparison at a time** (a queue): the pairings share one workspace.

## Where it is reached from

- **At home**, where the versions of a person's worlds are: a house dropped on a house offers **Compare** beside **Open the mix**
  (the same gesture, the other question), and the line under a house that says what changed since the version it was saved from is
  a link to the comparison with that version. Its address is `/compare/<world>/v<a>/<world>/v<b>` (F5 comes back to it); A is the
  house that was dropped, B the one it was dropped on, and the page swaps them.
- **On the versions page** of an open world (the tests' one world, and a world that runs in the site itself): Compare on each row,
  with the version the rows are at; the unsaved row compares with the version it would be saved over ("what would this Save
  change"). A copy of the site has no versions page (its houses are the front's), so there it is home's.
- One page (`app/public/compare.html`), one answer; two routes because there are two places versions are kept:
  `GET /api/houses/compare?a=&b=` (a person's houses, by key or `<world>/v<n>`) and `GET /api/versions/compare?a=&b=` (the open
  world's own, by number, or `now` for the unsaved rows).
- Opening one of the four: at home `POST /api/houses/open` (the house itself, or `{into: <rules>, from: <facts>}`: the mix as it
  is today); in an open world `POST /api/versions/open {facts, rules}` (Switch, then the other's fact tables, unsaved).

## What a version says of itself

Until this date a version was described in the first town's words: the versions page's Data column listed "schools" (a place
somebody attends) and said "Nobody attends a school" of an election or a brake job; a house said "7 of 8 rules on", not which; and
"since v2" counted facts. `PLAN.md` listed `computeSays` and `changedSince` as server code that decides something about facts.

- **What a version says** is its own rows, as the default engine computes them: who and what is in it, the kinds of fact it states with how many of each, which rules
  are on and which off (by name), the kinds of fact in its ontology, each defined class that is switched on with the setting it
  reads (a row names both: `ClassDefinitions.SwitchField`, `MinCountFrom`). Nothing names a school, a place or a setting.
- **What changed since the version it was saved from** is the comparison's first two parts between the two: each fact stated or
  taken back in the world's own words ("Ben votes for June"), who came and went, each rule switched, each kind of fact brought in
  or left out, each setting changed.

## Tests

`testing/app/compare-versions.test.mjs` (the answer, on TypeScript, Postgres and the OWL rules: one fact only; one rule only; a fact and a
rule, a conclusion under each; one that takes both; each of the four opened is the world compared; the three engines line for line the
same), `compare-houses.test.mjs` (at home: the Town Hall and A Brake Job, the drop's Compare, a house's "Since" line, the address, a
reload, the swap, a mix opened from the page), `compare-page.test.mjs` (the page in a real browser from the versions page, at 1920 by
1080 and at a phone's width, another engine, the unsaved changes), `version-says-its-own-words.test.mjs` (what a version says, written
first: red before the change).

## Where it stands (2026-12-24)

Built to this note and pushed: the answer and its two routes; `POST /api/versions/open`; what a version says of itself and what changed
since its base (`saysOf`, `sinceOf` in `app/routes/versions.mjs`; `computeSays` and `changedSince` are gone); the page
(`app/public/compare.html`, `compare.js`, `compare.css`); Compare in the list a house dropped on a house opens, the "Since v2:" line of
a house as the way to the comparison with that version, Compare on each row of the versions page and on its unsaved row.

The counts and "on record" are the rulebook's own fields since 2026-12-25: `Statements.IsOnRecord` (stated, and the current one of
its group), `OnRecordUnit` and `Properties.CountOfStatedFacts`, computed by every engine. `readingOf` reads the one field and `saysOf`
each kind's own count; the server counts nothing (it counted the stated rows of each kind, and put `IsStated` and
`IsInEffectWhenStated` together itself, for one day).

How the page says things, decided while looking at it at 1920 by 1080:

- A class the world works out is said as the name and the class ("June: Elected", "Invoice: Ready"), never "is a Ready": such a class is
  named after what it finds, usually an adjective. A class somebody states or a rule concludes keeps "is a" with its article.
- Headline lines that have one cause and are decided by the same differences are said together: the cause and what decides it once,
  the lines under it. Six lines of one election were six repetitions of "Decided by Tomas votes for June".
- The four worlds stand under the two sides, beside the conclusions, so the whole of a small comparison is one screen.
- The lines of one headline group stand as the page's columns do (2026-12-25): what holds in the first version on the left, what holds in the
  second on the right. They were in the order of the classes' definitions, so a film read "Invoice: Waiting, in v3 only" left of "Invoice:
  Ready, in v2 only" under columns v2 then v3. `compare-decides-in-the-pages-order`.
- On the versions page every cell of what a version says is two lines, a longer one cut short and whole on hover: the rows stay as tall
  as each other (owner, 2026-12-11), which a list of kinds that wrapped did not.

Still open, and said in `PLAN.md`:

- **"N more follow" on a house's card is its own version's count** (2026-12-25; a critic of the films: June's and Today's cards of A
  Brake Job both read "10 more follow" where the comparison says 25 and 33). It was the stored rulebook's count (`Graphs.CountOfConclusions`),
  which concludes nothing for a kind of fact a world brings. The true figure is the tables' own and costs a world computed, so home asks it
  house by house after it is drawn (`GET /api/houses/follows`, `follows` of `lib/compare.mjs`: the version's facts under its own rules, in the
  comparison's own line), and both the server and the page keep it by the hash of the version's rows, which names what the version says: there is
  nothing to refresh. Until its answer is there a card says nothing of what follows. A built-in world's card (nobody's house) says nothing of it
  (PLAN.md). Test: `house-says-what-follows`.
- A house of a template (a built-in world nobody saved) cannot be compared: only a person's own houses are dragged.
- On a published front the comparison is computed by the front itself (its engines, its database's schema `world_tables_compare`),
  not by a person's copy. Not yet seen on a stage.
