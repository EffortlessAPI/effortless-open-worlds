# The street: a fixed app over a changing model

[Back to the front page](../README.md)

The street is the first stop. It is an ordinary web page that shows the world living its day: people come out of
their houses, children go to school, friends meet at the park, everybody goes home at night.

It is here to make one point. **The street's code never changes when the ontology does.** It holds no rule and
states no fact. It reads what the model says and draws the answer.

![The street on the left, the world's graph on the right](../assets/the-street-and-the-graph.png)

## It asks; the model answers

A school on the street is drawn big, with a neon BIG sign and a bus, when the world's tables say it is a Big
school (a class the rulebook defines). That is the whole of the street's part. What makes a school big is the model's: a setting (a big school has
at least this many students) and a count of who attends. Move a child to another school by dragging them there,
and it is the model that works out again which schools are big. The street redraws.

The same holds for everything else it draws:

| The street draws | When the model says |
|---|---|
| Friends at the park every afternoon | Two people are friends |
| A juggler in a clown hat beside the park | Somebody `isJuggler` |
| Two siblings fighting at bedtime | They are siblings and live in one house |
| A ring of colour round a picture | Somebody has a favorite color |
| A number plate on a house, and who lives in it | A House states its number and street, and the world says who lives at it |
| A graduation cap on a picture | Somebody is a Student, stated or concluded |
| Children going to school and back | Somebody attends a school |
| A bigger school with the BIG sign | A school is big |
| The school bus, and a bus badge on its riders | A school is big |
| The EMPTY sign and a bare playground | A school that nobody attends |

These ten are rows of the rulebook's `StreetFeatures` table. A new drawing is a row there, a switch field, and
its way of being drawn. The page is never taught what a sibling or a juggler *is*.

## Three places a fact can be filtered

A fact reaches the street only if it passes all three, and it is never lost at any of them.

1. **The world file says it.** A world file holds everything true of the world, including kinds of fact the platform
   has never modelled ("Ms. Carter teaches Donny"). See [Worlds and versions](worlds-and-versions.md).
2. **This version of the world uses that kind of fact.** In the World panel (the version in the header), each kind
   of link, each rule and each defined class is a tick. A kind that is not ticked keeps its facts, and none of them
   is in effect: no rule reads them and nothing is concluded from them. A kind the platform has no rule for at all
   is *carried*: it arrives unticked, and ticking it makes it a plain link on the graph.
3. **The street has a drawing for it, and the drawing is switched on.** The street's gear lists the ten features
   above, each with a switch. Off, the street leaves it out of the day. The fact stays in the model, on the graph
   and in every other stop.

A thing of a class the street has no drawing for (a bandstand, a courthouse) is listed at the side as "In the world,
not drawn", as what it is. It is never drawn as a person or a house. Somebody nothing at all is known about is
listed as unknown and given no house.

Somebody is drawn as a person once the world concludes they are one. Whoever is a parent or a spouse is a Person:
that is the domain of `is parent of` and of `is spouse of`, read by the Domain and range rule.

The switches at 2 and 3 are fields of the world, not of the browser: they are saved with a version, undone by Undo,
and exported with the world.

## Who lives where

Where people live is the world's, like everything else the street draws. A home is a thing of the world: a House,
with its number and street stated of it (`has house number`, `is on street`). Whoever `lives at` a home lives there,
and the world concludes that link, on every engine:

1. A home somebody states is theirs (`has home`). That beats everything below, whoever they are: two friends who
   state one home live in it together.
2. Somebody who states no home lives at the home their spouse states ("lives at their spouse's home"), and that
   home and their own stated one are where they keep house. A child who states no home and is nobody's parent
   lives at each home a parent keeps house at ("lives at a parent's home"), so a grandparent does not live with
   their grown-up children. These are the rulebook's own rules: two chains that hold only from somebody of the
   class "Has no home stated" (or "Child at home"), both worked out over the facts in hand.
3. Nothing else. Somebody the world says lives nowhere stands on the empty lot after the houses, under "Where they
   live is not known".

The street draws every home the world has, in the world's order, with the number and street it states on the
plate. Somebody who lives at two homes (a child whose parents live apart) is drawn at the first of them and the
hover says they live at both. Point at a plate and it says, for each person, what the world says: their home as
stated, or as the world works it out and by which rules. The street numbers no house: a new home made on the street
takes the number the world works out (`NextHouseNumber`: the next after the highest, 101 when there is none).

## What you can do on it

A world can be built on the street from nothing, without leaving it:

- **The plus** lists whoever could still join the world; a click adds one. Somebody nothing is known about yet waits
  in the list of unknowns at the side. At its foot, everyone leaves the world (asked twice; Undo brings them back).
- **Drop one person on another** and the street asks what the first is to the second, offering the kinds of link
  the world keeps. **Drag anybody onto a school or another building** and they attend it. **Drag somebody onto
  another house** and the street asks what is true there: that it is their home, or that they are the spouse of
  somebody who lives there. **Drag somebody out of a house they share with their spouse** and it offers the facts that
  put them there (their home, the marriage), to take back; anybody else dropped on bare ground is set aside. **Drag somebody onto the empty lot** and they have a new home there.
- **The gear** has two parts. The first switches what the street draws, and sets how many students make a school
  big. The second is what the world keeps: each kind of fact, each rule and each class the world works out, grouped as
  the world groups them. Ticking a kind of fact brings the rule it cannot do without (a child link brings Inverse),
  and a rule that something ticked needs is held and says by what.
- **Three counts beside the world's name** open what is stated, what follows and what is defined. Point at a line and
  the street draws that link between the two it is about; click it and it stays drawn. A line that follows names the
  rule that concluded it; a stated line has an x that takes the statement back.
- **Open a card** with the pencil on a person or a building, and edit them there.
- **Point at a mark** (a cap, a bus badge, the BIG sign, a house number, the park) and it says why it is there.
- **The clock** shows the time and changes the speed of the day.
- **The note** beside the clock switches the music: a tune for each part of the day (sunrise, the walk to school,
  the school day, the walk home, the evening, the night), played by the browser itself. It is off until pressed.
- **The version in the header** opens the World panel, and **the graph beside the street** shows the same world as a
  graph: hover a name or a link there and the street draws those links too.

Every one of these is a change of the world itself, said as the fact it is: an unsaved change like any other, saved
with a version and taken back by Undo.

[`testing/app/street-homes-are-the-worlds.test.mjs`](../testing/app/street-homes-are-the-worlds.test.mjs) holds
who lives where on the three engines; [`testing/app/street.test.mjs`](../testing/app/street.test.mjs) holds the day
itself in a real browser; [`street-settings.test.mjs`](../testing/app/street-settings.test.mjs) holds the gear, and
[`street-builds-a-world.test.mjs`](../testing/app/street-builds-a-world.test.mjs) a world built on the street from
nothing.
