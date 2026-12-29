# The Pizza worlds, the Pizzeria and the Class tree

> Written 2026-12-25, the day they were built. Owner, 2026-12-25: "do it up right ... this visualizer can be kind of a flagship visualizer. Really
> target it directly at people who have either taught, or learned through exploring this ontology. We can really push it. We don't need lots of
> different time based rules - there can be some (obviously) - like cook times - but we can have the viewer have detailed widgets for anything
> related to the ontology, and each time we add a new thing, the ontology will grow. It will hopefully be a VERY sophisticated ontology - with
> potentially multiple visualizers - and it should be able to start small, but knock the socks off of any existing pizza ontology type of framework."

## What was decided, and why

- **Its own type of world, `Pizza`, in its own namespace** (`ns/pizza#`, prefix `pizza`): a domain's terms live in a namespace of the domain
  (`CLAUDE.md`). The type is declared in the four places `docs/worlds.md` lists, and `testing/app/namespaces.test.mjs` holds them level.
- **An invented pizzeria, The Open Crust.** The names of pizzas and toppings are ordinary food words, the house pizzas are its own (the Firecracker,
  the Garden Party, the Cheeseboard, Harbour Lights, the Butcher's Block, the Postcard, the Plain Crust), and every picture is a drawing made for the
  world (`{ "svg": ... }` portraits: a slice of pepperoni, a ring of jalapeño, a leaf of basil). Nothing is copied from the pizza ontology people know
  from OWL courses: no class list, no comment, no prose. The world covers the same ideas, in this platform's own terms.
- **Toppings are individuals.** In the tutorial a topping is a class and a pizza is a class with restrictions. Here a world is individuals and facts:
  Mozzarella is one individual, stated to be a cheese topping, and every pizza that has it links to it (as the Kitchen's dishes share an ingredient).
  The topping classes are still a tree with disjoint siblings, and that is where the lessons are.
- **Two worlds.** The Open Crust (`worlds/open-crust.world.json`) has 12 individuals, the most the stored rulebook reasons step by step
  (`__meta__` `step-by-step-reasoning-up-to`), so it has candidate rows and rounds for every class a rule could put somebody in. That is where the
  ice cream trap lives: has topping's domain makes the sundae a Pizza, and Pizza shares no member with Ice cream. The whole menu
  (`open-crust-menu.world.json`, 34 individuals) is past that size and is reasoned from its tables. One ontology, two sizes: the classes, the kinds of
  fact, the axioms and the definitions are the same in both files.
- **The open-world lesson is the centre.** A pizza with no meat stated is not vegetarian. It is vegetarian once its toppings are closed (the
  platform's closure, `closed: [[pizza, "hasTopping"]]` in a world file, `{ op: 'close' }` as a change) and every topping is a vegetarian topping.
  `VegetarianTopping` is a union, `VegetarianPizza` is "has topping only vegetarian toppings", `NonVegetarianPizza` is the open world's complement
  of it (proven not vegetarian: one meat or fish topping is enough, crust open or not). The Plain Crust has no topping and a closed crust, and is
  vegetarian. The Garden Party has only vegetables and an open crust, and is neither.

## The Pizzeria (`app/public/pizzeria/`)

Laid out in HTML, phones first (one column at 360 px, two from 860 px), with an SVG for each pizza. `plan.js` is pure: the world's answer and the
catalog's bindings in, the plan out. It names no class and no kind of fact.

- **A pizza from above.** The base under it (thin, deep in its pan, or a dashed circle that says no base is stated), then what spreads (a value,
  `spreadsAs`, gives the colour; a member of the sauce class covers the base, anything else lies in melted patches), then the pieces of each other
  topping: the topping's own portrait, scattered by a seed of the pizza's and the topping's ids (`scatter` in `plan.js`), so a pizza looks the same
  every time it is drawn. A topping that is new lands on the pizza.
- **The crust is the closure.** Open, it is in pieces with gaps and a dashed edge. Closed, it is whole. The button under the pizza says which, and
  changes it. Beside it stands the one badge that waits for it: Vegetarian (only when the world says so), Not vegetarian (only when the world says
  so), or "Vegetarian? Not known", whose hover says why.
- **Badges.** Every class the world works out that a pizza is in, in the definitions' own order, each marked for the explainer
  (`data-er-dag`, the cell of the world's tables that says it). The catalog names five for a mark of their own; a class the world adds later gets a
  plain badge with no change to the page.
- **The topping tray** is the class tree under Pizza topping: a tub for each class, nested, each topping in the tub of its most specific class,
  solid when stated and dashed when concluded. A tub says which classes it shares no member with (the world's own checks). Each topping shows its
  spiciness, the flame when the world works out that it is spicy, the leaf when the world counts it as vegetarian, and how many pizzas it is a
  topping of. That count is read from the topping's own end (is a topping of), so it is the Inverse rule's conclusion, and goes with the rule.
- **The oven** runs on the world's clock: a pizza went in at a moment (one stated value), its base says how long it bakes, and when it is ready, the
  seconds left and whether it is baking or baked are the world's. The page counts down between looks with the shared `countdown.js`.
- **A pizza stands in an oven while the world says it is baking, and lies in an open box once the world says it is baked** (2026-12-27; owner: "have the
  pizza go into an oven when it is baking (i.e. oven border), and then in a box once it is baked"). `plan.js` reads `frame` from the PizzaOven widget's two
  classes (`baking`, `baked`), so no new catalog row and no term of the page's own; `frameOf` in `pizzeria.js` draws it behind the pizza (a brick arch with
  a steel-rimmed mouth and the fire round the pizza; a kraft box with its lid up behind). A count that has run down between two looks never draws the box:
  only the world saying baked does (`pizzeria-oven-and-box.test.mjs`). The oven strip's chips take the same colours.
- **The cold case** stands on the counter beside the pizzas. A topping dropped on the sundae is the same fact as on a pizza. The world then says the
  sundae is a Pizza and an Ice cream, and the page draws it as the pizza the world says it is, in red, with the sentence.
- **Gestures.** A drag says the fact in the world's words before the drop, and a drop is one change (`street/scene/dropfact.js`, shared with the
  Class tree). Every drag has a button that does the same from a list, for a phone.

## The Class tree (`app/public/class-tree/`)

Any world's classes as the tree the world states, for people who know Protégé's class hierarchy. It binds no term, so it shows a world of any type. A
class the world works out stands under the first class its definition names. A stated member is solid with a cross; a concluded one is dashed, with
the mark of the rule that put it there. "Stated only" takes what the world worked out off the tree. A class that can have no member is struck
through, in the world's words.

## Rocco's worlds, the rope crust, and a world that grows (2026-12-26)

Owner, 2026-12-25: a series about the Pizza ontology. A dad, Rocco Greco, makes pizza for friends and family and later opens his own shop, Rocco's Rope
Crust; the edge of the dough is twisted like a rope all the way round. "We should be able to start with the Pizza-Bites world that doesn't have everything,
build a bunch of pizzas and facts, and then upgrade them to the bigger world"; the small world is "a much more scaled down version, for like a family dinner
with each person ordering their own pizza ... more pedagogically consumable. But then the full pizza world can have the full ontology."

- **Two more worlds, beside the Open Crust pair, which is unchanged.** Rebranding the 34-individual menu would have broken "one ontology, two sizes" for
  The Open Crust and the tests that name its pizzas. `roccos-rope-crust.world.json` (35) is the menu's ontology with Rocco's own menu and the terms the
  series adds: `Guest`, `VegetarianGuest`, `isFor`, `promisedBy` and the values worked out from it, `Oven`, `bakes`, `holds`, `crustEdge`.
  `pizza-bites.world.json` (12) is a part of it: every term it has is the shop's term under the same id. The Pizza namespace is published from the shop
  (`tools/publish-namespace.py`), which is the one world with every term the catalog binds.
- **Pizza Bites is the first film's world**: Leo, Grandpa Sal and Priya from next door (Rocco is narrated, not an individual), a pizza each, promised for
  noon; thin bakes 6 minutes and deep pan 12; the clock runs from 11:30; Sal's went in at 11:28. Twelve individuals is the most a world reasons step by
  step, so there is no oven individual here: an oven that holds so many is the shop's (`DeckOven`, `FullOven`), and comes with growing.
- **The rope is data, and its ends are the closure.** A pizza states `crustEdge` `rope`; `RoccosPizza` is defined over it; the catalog's widget
  `RopeCrust` binds the class and the value. `plan.js` reads which fact makes a pizza one from the class's own definition (`ropeSays`), so the page holds
  no "rope" of its own, and the twist button states that fact or takes it back. Open, the rope has a gap with two loose ends; closed, a knot
  (`rope()` in `pizzeria.js`, `ropeStrands` in `plan.js`). Pressing the gap or the knot is `{ op: 'close' }`, the button's change.
- **Late is the world's, in two ways.** In the oven: `secondsLate` is ready-at less the promise, and `OnTimePizza` / `LatePizza` follow. On the counter:
  `mustGoInBy` is the promise less the base's bake time, `PastItsStart` reads the clock, and `TooLatePizza` is past its start and neither in the oven nor
  baked (closed world, like the Kitchen's late supplier). A base stated on a pizza that has one takes its place (`hasBase` has one current value).
- **A topping stated on a closed pizza leaves it closed.** The closure is over the toppings stated, so a new one contradicts nothing: the pizza is
  proven not vegetarian, and `WrongForItsGuest` when it is for a vegetarian guest.
- **Growing is the platform's** (`app/lib/grow.mjs`, `{ op: 'grow', into }`, the gear's top; `worlds/README.md`, "Growing a world"). It brings the
  bigger world's individuals and facts as well as its terms, because the richer world is not visible without them: a base to swap to, a topping's
  spiciness and price. The pizzas a person made come first on the counter.
- **A pizza in the oven that no oven is said to bake stands apart.** After growing, Sal's pizza is in the oven (it went in at 11:28) and the shop's
  deck oven bakes nothing: nothing says it bakes that pizza, so the world counts 0 of 4, and the world is right. The page puts such a pizza in a strip
  of its own, "In no oven the world names", and dropped on an oven it states the one missing fact (the oven bakes it). Growing adds no such fact itself:
  it would be a fact nobody stated.
- **The words under a picture hold no working and no "false"** (2026-12-26). The shared notes (`street/widgets/notes.js`) wrote every value, so the
  Pizzeria's read "has missed its last moment to go in false" and "seconds past its last moment to go in -1440". They now follow the card's two rulings
  (`notes/the-fair-turns-and-its-board.md`): a kind of fact marked a working is left out, and so is a yes/no the world works out as no. `secondsLate` is
  marked a working in both of Rocco's worlds for the same reason: the ticket reads it and says it in minutes.
- Tests: `pizza-bites.test.mjs` (the film's story on the world's answer and on the page), `pizza-bites-engines-and-hermit.test.mjs`,
  `grow-world.test.mjs`, `visualizer-notes.test.mjs` (the notes' rule).

## A pizza's stages, and the Orders board (2026-12-27; four stages since 2026-12-28)

Owner, 2026-12-27: "There just needs to be additional state so that it goes from preparing to in the oven to being baked ... That should be a state machine
for the whole process, with an admin dashboard that lets us see/manage all of those. So - we need to be able to manage the thing at any state." Owner,
2026-12-28: "the pizza now shows in an oven when it is baking, and in a box when it is baked. The 'take it out of the oven' step is not necessary anymore."
Asked whether the app itself should put a baked pizza straight into a box, so that "baked" means "in a box", he said yes.

- **The stages are classes the world works out, in all four Pizza worlds** (one ontology: Pizza Bites still grows into the shop). Somebody states up to
  two moments of a pizza (`wentInAt`, `deliveredAt`); each stage is a defined class over them and the world's clock, closed world:

  | Class | Label | A member is |
  |---|---|---|
  | `PreparingPizza` | Preparing | a pizza with no `wentInAt` said |
  | `PizzaInTheOven` | Baking | `BakingOrBaked` whose time is not up (`isBaking`) |
  | `BakedPizza` | In a box | `BakingOrBaked` whose time is up (`isBaked`): baked, out of the oven, in its box, with nothing touched |
  | `DeliveredPizza` | Delivered | `deliveredAt` said: the last stage |

  The helpers `NotDeliveredYet` ("no delivery said") and `BakingOrBaked` (went in, not delivered) are rows of `definitions` too, because a definition row
  says one thing of its property, and `isBaked` on its own reads a blank `readyAt` as 0 on two engines. The four stage classes are also `classes` of the
  world with `disjointWith` the later ones, so a pizza in two stages is a contradiction the world's checks name (`disjoint-classes`): a moment said out of
  order (delivered, never in the oven) does that. They have no `subClassOf` Pizza: their definitions read Pizza, and a subclass axiom back to it is a
  recursion the tables refuse.
- **"In a box" is the class `BakedPizza`**, the class the PizzaOven widget has always bound as `baked`: one class for "baked" and "in a box", as the owner
  ruled, so the Pizzeria's frame (oven while `baking`, box once `baked`) and the board's lane are the same fact of the world, and a world saved before the
  stages still draws its box from the same class.
- **The oven counts a pizza only while it bakes**: `piesBaking` ("pizzas baking in it now") is the pizzas it bakes that went in by now less those whose
  `readyAt` is by now, so a pizza leaves the oven by itself when its time is up and a full oven makes room on the clock. A pizza in the oven with no base
  (no `readyAt`) stays counted: when it is baked is an open question. `TooLatePizza` is `PastItsStart` and `PreparingPizza`.
- **How long a pizza has been in its stage is the world's**: `secondsSinceIn` (Baking), `secondsSinceReady` (In a box), `secondsSinceDelivered`, and
  `bakedNowIfInAt` (the moment it would have gone in to be baked now), all workings. `isBaking` is a working too.
- **A move is one change, any stage to any stage** (`app/public/pizzeria/stages.js` `moveOps`, shared by the Pizzeria and the board): to Preparing takes
  both moments back and the stated `bakes`; to Baking says "went in" at now unless the pizza is baking, and puts it into one of the world's ovens (`bakes`);
  to In a box says "went in" at `bakedNowIfInAt` unless the world already says its time is up (a pizza with no base has no bake time and cannot be moved
  there), and takes back a delivery; to Delivered does the same for "went in" and says the delivery at now. So a moved pizza's moments are a beginning of
  the two, and the world puts it in exactly one stage. Moments are stated to the whole second (`toTheSecond`), so the three engines compute the same
  seconds from them. A move to In a box states no oven: which oven baked it is not known, and the oven would not count it anyway.
- **The catalog's widget `OrderStages`** binds the four classes, the two helpers, the two moments and the workings. The Pizzeria implements it: an oven
  round a pizza the world says is baking (or in the oven with no bake time), an open box round one it says is baked, and a delivered pizza moved down out of
  the counter into a "Delivered" section (closed until opened). Under each picture the stage's words, a Delivered button on a pizza in its box, and a Stage
  menu to any stage. Nothing offers to take a pizza out of the oven. A world saved without `BakingOrBaked` defined (before the stages, or with the six of
  2026-12-27) is drawn as before the stages: oven while `PizzaInTheOven`, box while `BakedPizza`. The page's link to the board is whichever other
  visualizer of the catalog implements `OrderStages`, installed in the world's views when it is not there yet.
- **Orders** (`app/public/orders/`, catalog visualizer `Orders`, named in the views of Pizza Bites and Rocco's shop, the whole width: `showsGraphBeside`
  false): a lane per stage in the stages' order, named by the world's labels, each pizza a card with its portrait, name and time in its stage counted on
  between looks; a card dragged onto any lane is the move, said before the drop; each card's Move menu does the same on a phone; the Baking lane shows each
  oven's "n of m baking"; a pizza in no stage or two stands apart under the lanes, red with the world's check. It looks every second while the clock runs
  (2.5 s stopped) and at once when another page of the browser changes the world.
- **Rocco's shop opens with a pizza in every lane** at 10:30: the Lasso, the Garden Knot and the Bare Rope preparing; the Margherita baking (the oven
  counts 1 of 4); the Four Cheese Twist, the Mooring and Sunday Gravy in their boxes; the Tug of War delivered. Pizza Bites keeps its film's story
  (12 individuals: no room for more pizzas): Sal's pizza bakes from 11:28 and is in its box at 11:34, and Leo's is not started (its deep pan and its rope, no topping), so in the film its base is changed to the thin crust before anything is on it and only then is it built (owner, 2026-12-28: a crust is chosen before the pizza is built, never swapped under its toppings).
- **A saved world that states `cameOutAt` or `boxedAt`** (one saved on 2026-12-27) is not upgraded (`app/lib/upgrades.mjs` brings the platform's renames
  level, and these are the world's own terms and facts, which a saved version keeps): it keeps its six classes and is drawn as a world without the stages.
- **HermiT and a class that is both a class of the world and defined**: the file HermiT reads states every definition OWL 2 DL can (Vegetarian, Cheesy,
  Interesting, Rocco's), and the stages' definitions, which count over the facts in hand or read the clock, are left out of it by name: the comparison lists
  what the world holds of them (`notInFile`) and holds HermiT to the rest (`notes/the-validator.md`, "Defined classes and closures").
- History: from 2026-12-27 to 2026-12-28 there were six stages, with "Baked" (done, still in the oven, "Done: take it out"), "Out of the oven" and "In a
  box" read from two more moments, `cameOutAt` and `boxedAt`; the owner dropped the taking out the next day.
- Tests: `pizza-stages.test.mjs` (the classes across the clock, the oven's count, every move both ways, the clash, three engines),
  `pizza-orders-board.test.mjs` (four lanes, drags, the clock, the phone, the Pizzeria's frames and Delivered section), `pizzeria-oven-and-box.test.mjs`
  (an oven while baking, a box once baked, nothing to take out).

## What the page may not do

It never works out a class. Vegetarian, spicy, cheesy, a clash, a class nothing can be: each is read from `GET /api/world`. With the Domain and
range rule off nobody is a pizza, and the page draws none and lists them as not drawn (`pizzeria-visualizer.test.mjs`).

## Found on the way

- A world file wrote `single` for a value and not for a link, so a pizza came back from its own file able to have two bases. Fixed in `worldFile`
  (`world-files.test.mjs`).

## What is open

- `hasBase`, `hasSpiciness` and `hasCountryOfOrigin` keep one current value on the page and are not written as `owl:FunctionalProperty`. A teacher
  would expect them to be.
- The tutorial's "real Italian pizzas have only thin and crispy bases" is a rule about a class (a subclass axiom with "only"). The platform's
  definitions say what makes somebody a member; they cannot yet say what follows from being one.
- The OWL of a Pizza world still names the platform's first kinds (`pizza:Person`, `pizza:isParentOf`, `pizza:BigSchool`), which the world does not
  hold and no page lists: the export writes every row of the rulebook, as the Garages export does. It is `PLAN.md`'s to move with the namespaces.
- The stages (2026-12-27): the Open Crust pair has the stage classes and no pizza delivered, and does not name the Orders board in its views (the +
  offers it); Pizza Bites has three pizzas, so at most three lanes have a card. Winding the clock back before a moment does not move a pizza back a
  stage (a moment is evidence whatever the clock says, unlike "went in", whose bake time reads the clock). A delivered pizza is not judged late or on time
  by when it was delivered: OnTime and Late still read when it is ready.
- A third picture worth building: the menu as a printed card, each line a pizza with the classes it earns, for a projector.
