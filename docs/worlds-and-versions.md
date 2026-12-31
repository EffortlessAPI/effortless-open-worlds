# Worlds and versions

[Back to the front page](../README.md)

## A world is a file

A world is one JSON file, `<id>.world.json`: who and what is in it, the facts in the order they were said, which
rules are on, its settings, and its portraits as descriptions (an emoji, a few typewriter characters, the parts of
a face). It holds no rule of its own. [worlds/README.md](../worlds/README.md) is the format.

These worlds come with the platform, listed by the rulebook's `WorldTemplates` table, beside the worlds of other kinds
(a garage, a fair, a railway, a process) that [Worlds and visualizers](worlds.md) lists:

| Town | What it is |
|---|---|
| **Bremen Musician Town** | The world a new person starts with: four friends in third grade, nicknamed for the donkey, the dog, the cat and the rooster of the old tale, with their families, a teacher and a bandstand. |
| **St. Petersburg** | Tom Sawyer's village: an aunt who is a guardian and not a parent, a judge and his daughter, a boy with no school. |
| **Plainville** | Ordinary people, drawn by chance each time it is started. |
| **ASCII Town** | Every face and building is a few lines of typewriter characters. |
| **Emoji Town** | Every face and building is one emoji. |
| **Transitive Town** | Five generations of one family with only the parent links stated: every ancestor is concluded, and goes when a link in the middle is pulled out. |

On the home page, "Design a new world" offers them. Any other world file can be dropped anywhere on that page, and
every saved version downloads as a world file again.

**An address can ask for one too.** `/new-world/family-fair?Max.heightCm=104&CometBoard.minHeight=120` starts a new
world from a built-in one with those facts said differently, after the visitor signs in. The site at
ontologies.effortlessapi.com hands a visitor's own changes over this way: a fair with the Comet, Bobby and Nora in it,
under the rule the visitor chose. An address can say who and what the world keeps (`only=Comet&only=Nora`) and how it works
a value out (`formula.fitsTheRide=...`), and what one of them is called (`name.TheFairground=...`, the name on the fair's
gate). The people and rides left out wait in the +, and one click brings each back as
who they are in the built-in world, a ride with its height sign. What an address can say is written at the
top of [`app/lib/asked-world.mjs`](../app/lib/asked-world.mjs); anything it cannot say is refused by name.

**A world may say more than the platform knows.** Bremen's file says Ms. Carter is a Teacher and `teaches` Donny,
that Donny and Dax are classmates (`isClassmateOf`), and that the four play at the bandstand (`playsAt`). The platform has no rule about teachers or bandstands. Those kinds are
*carried*: kept as rows like any others, listed in the World panel under "Carried with this world", switched off
until somebody ticks them, and written out again unchanged. So nothing a world says is lost for want of a model,
and nothing is shown as something it is not. [The street](street.md) describes the three layers.

**Small worlds are read row by row; large ones are computed from tables.** In a world of up to 12 individuals every
pair is a candidate row for every kind of link the platform has a rule for, and every way a rule could conclude it is
a row too: the reasoning is there to read, one row at a time, on every engine. That form grows steeply with the size
of the world, so most built-in worlds are at most ten people and places, each made to teach one idea. A larger world
keeps only what was stated; the platform writes it as tables (a table for each kind of fact, a formula for each rule)
and every engine computes those. **Four Generations** is the built-in world of that kind: 54 individuals, 123 stated
facts, and 477 conclusions once grandparent and ancestor are brought in. A carried kind costs only its own facts.

## Every Save is a version

Version 1 of a world is where it started. Every Save is the next version, with a name. The home page shows a world
as a street of houses, one house per saved version, newest first: who was in the world, what it says (which rules are on, by
name), and what changed since the version it was saved from, fact by fact and rule by rule.

A version is the whole world at that moment: its people, its facts, which kinds of fact and which rules it uses,
its settings, what the street draws. Nothing that belongs to the world is kept in the browser.

- **Undo and Redo** go change by change, back to the last saved version.
- **Opening a house** opens that version in the editor: the world's views, on exactly those rows.
- **The engine** (Postgres, TypeScript or the OWL rules) is remembered per version.

## One version's facts on another version's rules

Facts and rules are separate parts of a version, so they can be recombined.

On the home page, drag one house onto another. A list opens of what the dropped house brings: its people and
places and each kind of its facts are ticked, and its settings are not. Confirm, and the world opens as the house
you dropped *onto*, with the dropped house's facts laid over it. It is unsaved until you name it, and then it is
the next house on that street.

So the same facts can be read under different rules. A school with three students is a big school under a
version whose setting says "three or more", and an ordinary school under one that says five. Nothing about the
students changed.

## Two versions compared

When two versions give different answers, the first question is whether they differ in what was said or in the rules. Drag one
house onto another and choose **Compare them** (or click the "Since v2:" line under a house, or **Compare** on the versions page).
The page that opens says, in the world's own words:

- **What is on record in one and not in the other**: each stated fact, who is there, a value said differently.
- **Which rules and settings differ**: a rule switched, a kind of fact in or out of the ontology, a class definition, a setting.
- **The conclusions that differ, each under its cause.** The platform computes four worlds: each version's facts under each
  version's rules. A conclusion that goes where the facts go, whatever the rules, is there *because of the facts*; one that goes
  where the rules go is there *because of the rules*; one that only a version's own facts under its own rules give *takes both*.
- **What decides it**, first: of the things the world itself works out (who is elected, whether the invoice is ready), which
  differ, and which single difference decides each.

Two counts of one election: the clerk's count has one ballot more and the Property chain rule on; the campaign's copy has
neither. Who leads and who is elected differ because of the ballot; who represents whom differs because of the rule; and the
clerk's ballots under the campaign's rules still elect the same candidate. Each of the four worlds opens from the page (a mix is
unsaved, like any mix), so every line can be checked. The four are computed by the engine picked on the page, and the three
engines give the same comparison ([notes/comparing-versions.md](../notes/comparing-versions.md) is the design).

## A world designer for each person

The first published version had no sign-in, and so one world. Everybody who opened it was looking at the same rows,
and when one person changed a fact, the world changed under everybody else. That was confusing, and it is why
versions and sign-in came next.

- **On the published site**, a person signs in with an emailed code. Their worlds are theirs. A member's world runs
  in a designer of its own, started when they arrive and stopped after thirty minutes with nothing done in it;
  what was saved is kept first.
- **On your own machine** (`./start.sh`), sign-in is "pick who you are", and every world runs inside the site
  itself. No container is started. `./start.sh --front` starts a member's designer as a container on this machine
  instead, which is what the published site does.

[notes/service-plan.md](../notes/service-plan.md) is the design it was built to.
