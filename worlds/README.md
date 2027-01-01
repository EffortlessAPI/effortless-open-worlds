# World files

A world is one JSON file, `<id>.world.json`. It says who and what is in the world and what is true of them. It holds no
rules of its own: the rules are the platform's, and a world says only which of them are switched on.

The files in this folder are the worlds the platform ships with (the rulebook's `WorldTemplates` rows name them). Any
other world file can be dropped onto the home page to start a world from it.

## The three layers

1. **The world file** says everything that is true of the world.
2. **The rulebook** understands some kinds of fact (a parent, a school, a grade) and applies its rules to them. A kind
   of fact it does not understand is **carried**: kept with the world, shown switched off, exported again unchanged.
3. **The street** draws some of what the rulebook understands. A thing of a kind it cannot draw is listed as being in
   world, never drawn as something it is not.

So a world may say more than the platform knows. That is not an error, and a good world does it on purpose (a teacher,
a courthouse, who teaches whom).

## The format

```json
{
  "format": "effortless-world/1",
  "type": "Town",
  "id": "bremen-musician-town",
  "name": "Bremen Musician Town",
  "description": "One or two sentences a person reads before picking this world.",
  "source": "Where the story is from and why it is free to use (e.g. Brothers Grimm, 1819, public domain).",

  "classes":    [{ "id": "Teacher", "label": "Teacher", "subClassOf": "Person" }, { "id": "Library", "label": "Library", "subClassOf": "Building", "disjointWith": ["Person"] }],
  "properties": [{ "id": "teaches", "label": "teaches", "kind": "link" }],

  "individuals": [
    { "id": "Donny", "label": "Donny", "name": "Donny Miller", "portrait": { "face": { "age": "child" } } }
  ],
  "portraits": [{ "id": "Extra", "name": "Somebody who can move in", "portrait": { "emoji": "🙂" } }],

  "facts": [
    ["Martin", "isParentOf", "Donny"],
    ["Donny", "attends", "BremenElementary"],
    ["Donny", "hasGradeLevel", 3],
    ["MsCarter", "isA", "Teacher"],
    ["MsCarter", "teaches", "Donny"]
  ],

  "rules":    { "inverse": true, "symmetric": true, "chain": true, "domain": true, "disjoint": true, "subproperty": true, "transitive": true, "subclass": true },
  "uses":     { "isSiblingOf": true, "hasAddress": true },
  "settings": { "BigSchoolMinSize": 3 }
}
```

- **`type`**: the type of the open world the file holds, `"Town"`, `"Administration"`, `"Process"`, `"Garages"`, `"Pizza"`, `"Railways"` or `"World"`; a file that says
  none is a Town. `"World"` is a world of no domain, as one started from scratch is (Hello World, which is empty, and The Ledger; 2027-01-01): every term is its own, in the `world` namespace (`ns/world#`), and it opens in the Graph. A Garages world (Rosa's Garage, Ann's Brakes; 2026-12-25) has every term in the `garages` namespace (`ns/garages#`). A Pizza world (The Open Crust and its whole menu; 2026-12-25) has every term in the `pizza` namespace (`ns/pizza#`) and opens in the Pizzeria: pizzas, bases, toppings in a tree of classes, and the classes a pizza is worked out to be in (`notes/the-pizzeria.md`). A Railways world (The Railroad Open World; 2027-01-01) has every term in the `railways` namespace (`ns/railways#`) and opens in the Railway: engines and what they weigh, bridges and what they take, and which trains may go. A world is a world of people and places. A Process world has no street, houses or people as such: steps,
  the skills they need and what leads to what (`brake-job.world.json`); it opens in the Workflow. An Administration world holds the platform's own catalog (which
  visualizers show which kinds of world, which widgets each implements, which stories plug words into which widgets,
  which engines compute them: `administration.world.json`) as facts like any other, reasoned over by the same rules and
  shown by the same pages. The type is the file's and the rulebook's `WorldTemplates.WorldType`; it is read and written in
  `app/lib/worldfile.mjs` only. The catalog states each type a `WorldType` individual, which visualizers show it (`shows`)
  and the one it opens in (`opensIn`: stop 1's first tab; `visualizersFor` in `app/lib/catalog.mjs`).
  **Every term of a world has an address in the namespace of its type**: the rulebook's `__meta__` row `type-namespaces`
  says `Town` is `.../ns/towns#` (`towns:`), `Administration` is `.../ns/administration#` (`admin:`) and `Process` is
  `.../ns/process#` (`process:`); laying a world
  (`layNamespace` in `app/lib/layworld.mjs`) sets the OWL export's namespace from it, and `tools/publish-namespace.py`
  publishes each type's page and Turtle under `docs/ns/` of the platform repository.
- **`id`**: lower case words joined by hyphens. **`individuals[].id`**, class ids and property ids: letters and digits
  only, starting with a letter (`BremenElementary`, `MsCarter`). Ids are what facts name; labels are what people read.
- **`individuals`**: every person, school and other thing, in the order they are shown. `label` is the short name
  under a picture; `name` is the full name.
- **`facts`**: `[subject, property, object]`, in the order they were said. The object is an individual's id for a
  link, a class's id for `isA`, and a number, `true`/`false` or text for a value.
- **`closed`** (optional): `[individual, property]`, each a closure: the links of that kind stated of the individual are
  all it has. **`definitions`** (optional): the classes the world works out. Both are under "Classes the world works out" below.
- **`classes`** and **`properties`**: ONLY the ones the platform does not have (see below). They are the carried
  kinds. A property is `"kind": "link"` (between two individuals; `"symmetric": true` says it holds both ways, which
  is kept as a statement about the kind: no rule concludes anything for a kind the platform does not model) or
  `"kind": "value"` with `"datatype": "string" | "integer" | "number" | "boolean" | "datetime"` (a datetime is an
  ISO-8601 instant, `"2026-12-20T14:00:00Z"`). A value may be **worked out by a formula** instead of stated (below).
  A class may have a `portrait`, as an individual may (and a `name`, when the picture's name is not the class's).
- **`rules`**: which of the platform's rules are on. Leave one out and it is off.
- **`uses`**: which of the platform's kinds are part of this world (`app/lib/world-kinds.mjs`, the one place that decides). A world that
  brings no kinds of its own (no `properties`) has the platform's: every one is in unless it says `false`. A world that brings its own
  holds only its own: a platform kind (is parent of, attends, has role; the classes `Person`, `Building`, `School`, `Student`) is part of it
  when the file states a fact of it (a class: somebody is stated to be of it), or says `true`, or a kind that is in needs it (its domain and
  range, the other end of its inverse, the parts of its chain, what an axiom ties it to, what a formula or one of the world's own
  definitions reads, a class's broader classes). **Any other platform kind is not part of the world: leave it out of `uses`**, say nothing
  of it; it is not in the gear, the graph, the Board or the file the world goes out as. (A garage, a kitchen, a railway has no
  `"isParentOf": false` lines.) A kind that is part of the world and that you want off says `false`. A kind the world brought (`properties`) is out
  unless the world says `true`, so it arrives switched off. A kind that is out keeps its facts; none of them is in effect, and one tick in the
  world's panel brings it in. Nobody is of a class that is out, stated or concluded, and nothing follows from being one; the facts that say
  somebody is one are kept. A kind of fact that is in needs the classes it is said of (its domain and range): the gear brings them in with it.
- **`groups`** (optional): the world's own headings for its gear (the ⚙ box), each `{ "label": "Pictures", "picks": ["isInverseOf", "rule:inverse"] }`:
  kinds of fact (a property's id) and rules (`rule:<RuleId>`) in the order they are listed. A pick is in one group only, and a label is the world's
  own, never one of the platform's (`Family`, `School`...). A platform group is listed in a world's gear only while a kind of fact in it is in the
  world, so a garage has no Family or School heading; a pick in no group of the world's is listed under its platform group, else under Other.
- **`settings`**: fields of the world's one world row, by name. `BigSchoolMinSize` (a school with at least this many
  students is big), `StreetSpeed` (1, 2, 4 or 10), the street's switches (`StreetJugglerIsOn`, ...) and **the world's
  own clock**: `ClockInstant` (the time it showed when it was last set), `ClockSetAt` (the time outside when it was
  set), `ClockIsRunning` and `ClockSpeed` (world seconds per second outside). A world without them has the build's.
- **`portraits`**: optional. More faces than there are people: each can be added to the world later with one click.
- **`growsInto`**: optional. The built-in worlds this one can grow into, each by its id (`["roccos-rope-crust"]`): a bigger world of the same terms.
  See "Growing a world" below.
- **`views`**: optional. The views the world is shown in, in order: ids of visualizers of the platform's catalog (`["Workflow",
  "Board", "Docs"]`), each a tab of the line of views. Left out, the world is shown in the ones the catalog suggests for its type
  (every visualizer that `shows` it, the one it `opensIn` first). A view the catalog does not have is kept and says so.

### A value worked out by a formula, and the world's clock

A value property may say `"formula"`: the world works the value out for every individual, and nobody states it (a fact
of it is refused). The formula is the rulebook's formula language (`IF`, `AND`, arithmetic, `ROUND`,
`DATEADD(x, n, "seconds")`, `DATETIME_DIFF(end, start, "seconds")`, `CONCAT`...) over the ontology's own names:

| Name | Is |
| --- | --- |
| `{{heightCm}}` | the individual's own value of a value property (a value worked out by a formula too) |
| `{{isRiding.rideSeconds}}` | the number at the other end of one of its links (a link read its own way; an inverse by its own id): blank when no link of the kind, or several, reach one |
| `SUM({{link.value}})`, `MIN(...)`, `MAX(...)` | over every link of the kind that holds (SUM of none is 0; MIN and MAX of none are blank) |
| `COUNT({{link}})` | how many links of the kind hold |
| `SUM({{link.value}}, {{link.when}} <= {{mine}})`, `COUNT({{link}}, {{link.when}} > NOW())` | only the links whose far end meets each condition: a value there (of the same link) compared (`<`, `<=`, `>`, `>=`, `=`) with the individual's own value, the world's now or a number; times with times, numbers with numbers, and a blank meets none |
| `NOW()` | the world's now, from its own clock: never the time outside it (`TODAY()` is refused: write `NOW()`) |

A value is blank while any value it reads is blank (an unknown start has no end), except a SUM or a COUNT, which read
the facts in hand (so a ride's own number read along one link is `SUM({{isTurnOn.rideSeconds}})`: 0 where the ride says
none). A value with a `"domain"` is worked out for the members of that class only, and never makes anything one. A
defined class can read it (`"OnProperty": "stage", "HasValue": "riding"`), so whoever has it is concluded, and follows
the clock: the Family Fair's turn works out when it reaches the front of its line, when its height check, its ride and
its way out end, the stage it is in now and the seconds left in it, and concludes a class for each stage. A ride's limits are its
height boards, each in force from a moment (and until the next went up), and a turn's limits are the board in force at
its own check: `SUM({{hasRideBoard.minHeight}}, {{hasRideBoard.inForceFrom}} <= {{checkDoneAt}}) - SUM({{hasRideBoard.minHeight}},
{{hasRideBoard.inForceFrom}} <= {{checkDoneAt}}, {{hasRideBoard.inForceUntil}} <= {{checkDoneAt}})` (the boards begun by then, less those of them over by then), so a board put up later never changes a turn already checked. Stop the clock
and every turn stands in its stage, speed it up and they move faster, wind it back and a rider is on the ride again.

### Classes the world works out (`definitions`), and closing what is said (`closed`)

A world may define classes: nobody is stated to be one, and who is one follows from the other facts. Each is a row of
`definitions`, with the columns of the rulebook's `ClassDefinitions` table:

```json
"definitions": [
  { "ClassDefinitionId": "VegetarianTopping", "Label": "Vegetarian topping", "UnionOf": "CheeseTopping, VegetableTopping" },
  { "ClassDefinitionId": "VegetarianPizza", "Label": "Vegetarian pizza", "IntersectionOf": "Pizza",
    "OnProperty": "hasTopping", "AllValuesFrom": "VegetarianTopping" },
  { "ClassDefinitionId": "NonVegetarianPizza", "Label": "Non-vegetarian pizza", "IntersectionOf": "Pizza", "NotIn": "VegetarianPizza" },
  { "ClassDefinitionId": "SpicyTopping", "Label": "Spicy topping", "OnProperty": "hasSpiciness", "HasValue": "Hot" },
  { "ClassDefinitionId": "SpicyPizza", "Label": "Spicy pizza", "IntersectionOf": "Pizza", "OnProperty": "hasTopping", "SomeValuesFrom": "SpicyTopping" }
],
"closed": [["Margherita", "hasTopping"], ["American", "hasTopping"]]
```

| Column | A member is |
| --- | --- |
| `IntersectionOf` | of every one of these classes (a list separated by commas) |
| `UnionOf` | of at least one of these classes (`owl:unionOf`) |
| `OnProperty` with `HasValue` | something that has the property to that individual, or with that value |
| `OnProperty` with `SomeValuesFrom` | something that has the property to at least one member of the class (which may be a defined class: that is how a restriction is nested, as two rows) |
| `OnProperty` with `AllValuesFrom` | something whose every link of the property is to a member of the class (`owl:allValuesFrom`), **and whose links of the property are closed** (below) |
| `OnProperty` with `MinCount` (or `MinCountFrom`, a setting) and `OnClass` | something that has the property to at least so many members of the class |
| `OnInverse: true` | the same, with the property read from its other end (who attends it); never with `AllValuesFrom` |
| `NotIn` | PROVEN not to be of these classes (`owl:complementOf`): see below |
| `NotIn` with `IsClosedWorld: true` | not concluded to be of them, over the facts in hand (never OWL) |
| `MaxCount` with `IsClosedWorld: true` | something with at most so many, counted over the facts in hand (never OWL) |
| `CompareValue`, `CompareOp`, `CompareToValue` | something whose own value compares so with the value at the other end of the property (never OWL) |

A row has one thing to say of its property; a second is a second row and an `IntersectionOf`. `Label`, `Meaning` (a sentence), `SortOrder`,
`Badge`, `PickGroup` and `SwitchField` say how a page shows the class.

**A closure: `"closed": [[individual, property], ...]`.** In an open world the facts stated may not be all there are. The
Margherita is stated to have mozzarella and tomato, and it may have a topping nobody mentioned, so the world does not
call it a vegetarian pizza. A closure says, of one individual and one kind of link, that the links stated are all it has:
`["Margherita", "hasTopping"]` reads "these are all of the Margherita's toppings". From then on a definition's
`AllValuesFrom` can be concluded of it: with every topping a vegetarian topping, it is a vegetarian pizza. An
individual with no link of the kind at all, closed, has "only" members of any class (as in OWL). The closure is said of
the property by its own id, and it is the facts **stated** that are all there are: a link of that kind that a rule
concludes and nobody stated is a contradiction (a check of kind `closure`), as a reasoner says of the same OWL.

**What `NotIn` proves in an open world.** Without `IsClosedWorld`, a member is one the world can PROVE is not of the
class. Not being known to be one proves nothing. The world proves it when the individual is of a class that is disjoint
with it (`disjointWith`, the Disjoint rule on), or with a class it is a kind of; or when the class is defined and its
definition fails for certain: the individual is proven not of a class of its `IntersectionOf`, proven of none of its
`UnionOf`, has a link to something proven not of the class its `AllValuesFrom` names, or (for `SomeValuesFrom`) its
links are closed and every one is to something proven not of the class. So a non-vegetarian pizza is a pizza with a
topping that is a meat, where meat is `disjointWith` cheese and vegetable; an open pizza with only cheese on it is
neither a vegetarian pizza nor a non-vegetarian one. A `NotIn` of a class that nothing could ever prove that of is
refused when the world is laid, in words.

**What a page is told** (`GET /api/world`): `closed` lists the closures stated, `{ individual, property }`; `provenNot`
lists who is proven not of a class, `{ class, individual, at }`, for the classes some `NotIn` reads (so a page can tell
"proven not" from "not known"); `unsatisfiable` lists the classes nothing can be, `{ class, because }` (below). A
closure is stated or taken back with one change: `POST /api/world/edit` with
`{ "ops": [{ "op": "close", "subject": "Margherita", "property": "hasTopping", "on": true }] }` (`"on": false` takes it back).

**A class nothing can be.** A class that is a kind of two classes that are `disjointWith` each other can have no member
(the OWL Pizza tutorial's cheesey vegetable topping). A class has one `subClassOf`, so the second is said as a
definition: `{ "ClassDefinitionId": "CheeseyVegetableTopping", "IntersectionOf": "CheeseTopping, VegetableTopping" }`.
The world lists it in `unsatisfiable` and stays consistent; something stated to be both is the contradiction the two
disjoint classes report.

In OWL (the world's Turtle file) a union is `owl:unionOf`, "only" `owl:allValuesFrom`, an open world's `NotIn`
`owl:complementOf`, and a closure types the individual `hasTopping only {Mozzarella, Tomato}` (`owl:allValuesFrom` of an
`owl:oneOf` of the values stated; `owl:Nothing` when none is), with the individuals declared distinct. HermiT, asked
about that file, concludes what the world's tables conclude (`testing/tables/class-expressions.test.mjs`, on
`testing/fixtures/pizza-lesson.world.json`).

### Terms a view can draw, and taking one into a world

A visualizer says which terms it draws in the platform's catalog (`worlds/administration.world.json`): each widget it implements states the terms it
cannot draw without (`requiresTerm`) and the ones it can use (`supportsTerm`). The Street's are the person, the house, the school, the student, who
attends, the big school, the empty building, the juggler and the rest.

What a term is, is said where the platform ships it: in the taxonomy of a type (`worlds/types/`) or in a built-in world's own file. `app/lib/terms.mjs`
finds it there, looking first in the built-in worlds shown in that visualizer, then in the taxonomies, then in the other built-in worlds, and cuts it out
with what it needs: a kind of fact's domain and range, the other end of its inverse, a chain's parts, what a formula reads, a class's broader classes,
what a definition reads.

- `GET /api/world/terms` lists, for each view of the world, its terms and how each stands: `in`, `off` (the world has it, switched out), `absent` (the
  world has no such term and a definition is shipped) or `undefined` (nothing shipped defines it). `brings` is what comes with it.
- `{ "op": "bring", "terms": ["Juggles"] }` takes terms in, a change of its own. What the world has already is switched on. What it lacks is added as
  the world's own terms, the way a world grows (below): a term the world says differently refuses the whole change, by name. The rules the terms read
  are switched on. Undo takes it back.

So a world of any type can have a juggler on its street: one started from scratch, which stands on no taxonomy, gets the class Juggler, the kind of fact
"is juggler" and the class Person, and they go out in its file as its own. The gear lists what the world's views can draw and the world lacks, under each
view's name; a card lists what the view it stands beside can draw.

### Growing a world (`growsInto`)

A small world can be a part of a bigger one: the same terms, fewer of them. Pizza Bites has four classes of topping, two bases and no spiciness; Rocco's
Rope Crust has the whole ontology. A person builds on the small world, and then grows it: one change, `{ "op": "grow", "into": "roccos-rope-crust" }` of
`POST /api/world/edit`, offered at the top of the gear with what it would bring (`GET /api/world/grows`). Undo takes it back and Save keeps it.

- **Kept as it was**: every individual, every fact in the order it was said and who said it, every closure, the world's name, clock, views and settings.
- **Brought in**: every class, kind of fact, axiom and definition the bigger world has and this one lacks; its individuals, with what it states of them;
  a rule it has on. Where both worlds hold one individual (a topping), the bigger world's facts about it come too, except a value or a link with one
  current value that this world states already.
- **A term is one term.** A class, a kind of fact, an axiom or a definition that both worlds have under one id says the same in both: the same broader
  class, the same kind, datatype, domain, range and formula, the same definition. If one differs, nothing is grown, and each difference is named
  ("the range of hasTopping is Food here and PizzaTopping in Rocco's Rope Crust"). Two things are no difference, because the bigger world only says more
  there: the classes a class shares no member with (a small world cannot name a class it lacks), and a union, which in the small world is the bigger
  world's union over the classes the small world has. A world grows into a world of its own type.

So a world written to grow uses the bigger world's ids and says each term the way the bigger world does. `app/lib/grow.mjs` is the whole of it, over the
two worlds as files; it knows no type of world and no term. `testing/app/grow-world.test.mjs` holds it.

### A chain through a class

A chain axiom may say the class it goes through: `{ "kind": "chain", "property": "isRiding", "first": "hasTurn",
"second": "isTurnOn", "through": "RidingTurn" }`. It holds only where the individual between its two links is a member
of that class: Max is riding the Comet while his turn on it is on the ride, and not while it is in the line or after it
was turned away. The class may be one the world defines (a stage, over the clock). In OWL it is the middle link of the
chain, the class's own property of being itself (`owl:hasSelf`; OWL 2 DL, outside OWL 2 RL). A world in which such a
chain has something to go through is reasoned from its tables, whatever its size: the step-by-step form cannot read a
class that reads the clock.

The platform writes each as formulas of the world's tables (rulebook-to-ontology's `reasoning.py`), so every engine
computes it; the world's now is the tables' `Reasoning.WorldNow` (the clock's instant, and while it runs, the seconds
since it was set times its speed), and each engine's own `NOW()` in it is pinned by the app to the instant of the look.
In OWL a formula is carried as `erb:valueFormula`, never an axiom, and a class defined on one is no OWL (a reasoner
computes no value).

### What the platform understands

Classes: `Person`, `Student` (a kind of Person), `Building`, `School` (a kind of Building). Nobody has to be stated a
Student or a School: whoever `attends` something is concluded a Student, and what is attended a School (the Domain
and range rule); a Student is concluded a Person and a School a Building (the Subclass rule).

**A person, a school, a building, or not known yet.** The street draws three things, and each only once the world can
conclude it (stated, or concluded by a rule that is on): a `Person` lives in a house, a `School` is a school, and any
other `Building` stands beside the schools as a building, named for what it is. Whatever is none of the three waits in
the list of unknowns beside the street, whatever else is said of it, until one of them can be concluded: the street
never guesses. So a class a world brings says what it is a kind of (`subClassOf`): a class of people is a kind of
`Person` (`Teacher`, `Judge`), a class of places a kind of `Building` (`Library`, `Bandstand`, `Courthouse`), and
then `["MsCarter", "isA", "Teacher"]` is enough for her to be a person and `["TownBandstand", "isA", "Bandstand"]`
for the bandstand to be a building, with the Subclass rule on. Most people need nothing stated at all: a property
that is said of a Person (`hasAddress`, `hasFavoriteColor`, `isJuggler`, `isSiblingOf`) or of a Student concludes it
with the Domain and range rule on. A building nobody attends is an Empty building (a school is a building).

**Classes that share no member (`disjointWith`).** A class may list the classes (the platform's or the world's) that
nothing is a member of together with it (`owl:disjointWith`, a column `DisjointWith` of `Things`). With the Disjoint rule
on, anything that is, stated or concluded, a member of two of them is a contradiction: counted, listed with the
others, and drawn where the world shows contradictions. Stating that a person is friend of a ward concludes the ward
is a Person (`isFriendOf` has the domain and range Person), and a Ward is disjoint with Person, so the world says so.
Say it from either end; a pair said from both is one check.

| Property | Object | What it does |
| --- | --- | --- |
| `isParentOf`, `isChildOf` | individual | Inverse of each other. A child lives with their parents. |
| `isSpouseOf` | individual | Symmetric. Spouses live together. Disjoint with parent. |
| `isFriendOf` | individual | Symmetric. Friends play at the park each afternoon. |
| `isSiblingOf` | individual | Symmetric. Siblings in one house fight at night. |
| `attends` | individual | The subject is concluded a Student, the object a School. One school each. |
| `hasGradeLevel` | whole number | One current value. Its subject is concluded a Student. |
| `hasRole` | text | One current value. Its subject is concluded a Student, so give roles to pupils. |
| `hasAge` | whole number | |
| `hasFavoriteColor` | text (a CSS color) | One current value. Colours the edge of a picture. |
| `hasAddress` | text (`101 Main St`) | One current value. People who say one address live in one house. |
| `isJuggler` | `true` | One current value. A juggler juggles beside the park. |
| `isA` | class | States a class. |
| `isGrandparentOf`, `isAncestorOf` | individual | Never stated: concluded by the Property chain and Transitive rules. |

Rules: `inverse`, `symmetric`, `chain` (a parent of a parent is a grandparent), `domain` (domain and range),
`disjoint`, `subproperty` (a parent is an ancestor), `transitive` (an ancestor of an ancestor), `subclass`.

### Portraits

One of:

- `{ "emoji": "🐱" }` one emoji.
- `{ "ascii": ["(\\_/)", "(o.o)"] }` up to 5 lines of up to 9 characters, drawn in a fixed-width font. Optional `"color"` (the ink) and `"background"`: `#rgb`, `#rrggbb` or a colour name, so that characters are told apart by colour (the default is terminal green on dark).
- `{ "face": { ... } }` a drawn face. Every part is optional:
  `age` `"child" | "adult" | "elder"`, `skin` and `hairColor` and `shirt` and `background` (CSS colors),
  `hair` `"short" | "long" | "bun" | "curly" | "braids" | "spiky" | "bald" | "cap"` or one of `"bob" | "fringe" | "ponytail" | "pigtails" | "wavy" |
  "afro" | "locs" | "swept" | "sidepart" | "quiff" | "flattop" | "buzz" | "receding" | "mohawk"`,
  `glasses` `true`, `beard` `true` or `"stubble" | "full" | "long"`, `ears` `"donkey" | "dog" | "cat" | "rooster"` (a costume hood),
  `moustache` `true`, `freckles` `true`, `lashes` `true`, `lips` (a colour), `earrings` (`true` for gold, or a colour).
  - `wears`: what is on the head, the face or the shoulders: a name, or a list of names, each of which may be `[name, colour]`:
    `"wears": ["suit", ["tie", "#b6423b"]]`. Hats: `hardhat`, `firehelmet`, `chefhat`, `nursecap`, `policecap`, `pilotcap`, `drivercap`, `gradcap`,
    `strawhat`, `sunhat`, `widehat`, `bucket`, `beanie`, `beret`, `flatcap`, `pillbox`, `tophat`, `crown`, `partyhat`, `surgeoncap`, `cyclehelmet`,
    `bandana`, `wig`, `turban`, `headscarf`, `spacehelmet`. Also on the head: `headset`, `headphones`, `headband`, `headlamp`, `visor`. On the face:
    `sunglasses`, `goggles`, `mask`, `weldmask`, `clownnose`, `facepaint`. On the shoulders: `labcoat`, `suit`, `collar`, `tie`, `bowtie`, `scrubs`,
    `stethoscope`, `apron`, `overalls`, `vest`, `stripes`, `neckerchief`, `scarf`, `clerical`, `robe`, `hoodie`, `chefjacket`, `chain`, `medal`,
    `pearls`, `badge`, `lanyard`, `whistle`, `tapemeasure`.
  - `holds`: one thing, in a hand at the front: `calculator`, `book`, `books`, `ledger`, `paper`, `plans`, `wrench`, `hammer`, `brush`, `roller`, `palette`,
    `scissors`, `flowers`, `plant`, `parcel`, `letter`, `tray`, `cup`, `microphone`, `magnifier`, `scales`, `key`, `laptop`, `spray`, `fish`, `loaf`,
    `pills`, `tooth`, `kitten`, `bolt`, `tap`, `coins`, `pricetag`, `bell`, `camera`, `guitar`, `apple`, `syringe`, `flask`, `suitcase`, `cleaver`,
    `wheel`, `ball`, `basket`, `wand`, `balls`, `phone`.
  - `mood`: the eyes, brows and mouth of a feeling, in place of the plain ones: `happy`, `laughing`, `angry`, `shouting`, `worried`, `scared`, `surprised`,
    `sad`, `crying`, `tired`, `sleeping`, `sick`, `confused`, `thinking`, `loving`, `winking`, `bored`, `shy`, `calm`.

  (The drawings of these are `app/lib/face-parts.mjs`. A name that is not one of them is refused, with the ones there are.)
- `{ "building": "school" | "hall" | "plain", "color": "#b5651d" }` for a place.
- `{ "svg": "<svg viewBox=\"0 0 64 64\">...</svg>" }` your own drawing.
- `{ "url": "https://..." }` a picture somewhere else. Never in a world of this folder.

## Using a world

- **Start one**: on the home page, "Design a new world from a template" offers the worlds of this folder. Any other
  world file is dropped anywhere on that page, or picked there.
- **Take one out**: each house on the home page downloads as a world file. It says what the house says, with whatever
  the world carried.
- **Make one the build's own**: `node tools/lay-world.mjs [<id> | <file>]` makes a world version 1 of the rulebook
  files (with no argument, the default world), then build.
- **Add a built-in world**: its file here and a row of the rulebook's `WorldTemplates`. `testing/app/world-files.test.mjs`
  holds every built-in world to this page.
- **See it another way**: stop 1 has a tab for each visualizer the platform's catalog lists (`administration.world.json`): the
  Street, the Board, the Garage, the Workflow, the Fair, the Railway and the Kitchen. Every world opens in every one of them; what a visualizer cannot draw is listed
  beside it as carried. Rosa's Garage (`rosas-garage.world.json`) is made for the Garage, A Brake Job (`brake-job.world.json`) for the
  Workflow, Family Fair (`family-fair.world.json`) for the Fair, The Valley Line (`valley-line.world.json`) for the Railway and The Corner
  Kitchen (`corner-kitchen.world.json`) for the Kitchen, and The Open Crust (`open-crust.world.json`), Pizza Bites (`pizza-bites.world.json`) and Rocco's Rope Crust (`roccos-rope-crust.world.json`) for the Pizzeria; The Railroad Open World (`railroad-open-world.world.json`) is for the Railway too; The Ledger (`the-ledger.world.json`) opens in the Graph: open any of them on the Street too, and see the same facts carried there.

## What makes a good world

A world is a teaching tool: each rule should have something to show, and nothing should be there by accident.

- **Small.** (A world of type Town; an Administration world may be larger, because past 12 individuals a world is
  reasoned by its tables, which scale.) At most 10 individuals in all, people and places together (the one built-in
  exception, by name, is the Linden Family: its four homes for the Family Map make 14, measured in
  `testing/app/family-map-visualizer.test.mjs`). Every pair of individuals is a row for each
  kind of link the platform has, and every three of them a row for each two-step rule, so a world half as big again
  is several times the work (at 15 the build's own tools give up). A kind of link the world brings costs only its
  facts, so carry as many as the story wants.
- **A family of three generations**: a grandparent, a parent, a child (grandparent and ancestor are concluded).
- **A married couple**, **two friends**, **two siblings in one house**.
- **A school** that is big (at least `BigSchoolMinSize` students, so it gets the bus). A second one that nobody
  attends (state it `isA School`: the empty building) only where ten individuals leave room for it.
- **A few values**: grades, a role, a favorite color or two, a juggler, addresses for at least two houses.
- **Something carried**: one class the platform does not have, with an individual of it, and one kind of link it does
  not have, with two or three facts.
- **Nothing that is somebody else's**: no names, places or pictures from a work still under copyright or trademark.
