# Worlds and visualizers

[Back to the front page](../README.md)

## A world has a type

Every world is open in the same way: it has facts somebody stated, rules that conclude from them, views that show
them, and engines that compute them. What differs is its **type**, which says what kind of world it is and which
views it starts with. A type is declared in four places, and `testing/app/namespaces.test.mjs` keeps them level:

- `WORLD_TYPES` in `app/lib/worldfile.mjs`;
- the `__meta__` row `type-namespaces`;
- a `WorldType` individual of the platform's catalog;
- its namespace page, which `tools/publish-namespace.py` publishes under `effortlessapi.github.io/effortless-open-worlds/ns/`.

| Type | What it is | Prefix of its terms |
|---|---|---|
| **Town** | People, families, schools, buildings, a street. The first type, and what the project was first built around. | `towns:` |
| **Administration** | The platform itself as a world: which visualizers there are, which kinds of world each shows, the widgets and engines. An admin edits it like any other world, and the newest saved version is the catalog every page reads. | `admin:` |
| **Process** | No street and no people as such: steps, the skills they need, what leads to what. | `process:` |
| **Pizza** | Pizzas, their bases and their toppings, the topping classes as a tree, and the classes a pizza is worked out to be in. Made for people who know the pizza exercise from an OWL course. | `pizza:` |

## The worlds that come with it

Each is one file under [`worlds/`](../worlds/README.md) and one row of the rulebook's `WorldTemplates` table. A new
world is a file and a row, never code. Most are at most ten individuals, because each is meant to teach a single
idea; Four Generations is the one made to be large ([Worlds and versions](worlds-and-versions.md)).

| World | Type | What it shows |
|---|---|---|
| Bremen Musician Town | Town | The world a new person starts with: four friends in third grade, a family of three generations, a teacher and a bandstand. |
| St. Petersburg | Town | Tom Sawyer's village (public domain): a guardian who is not a parent, a judge, a boy with no school. |
| Plainville | Town | Ordinary people, drawn by chance each time. |
| ASCII Town, Emoji Town | Town | Every face and building drawn as typewriter characters, or as one emoji. Emoji Town's bakery is a kind of thing the platform does not model, so it is carried. |
| Transitive Town | Town | Five generations with only the parent links stated: every ancestor is concluded. |
| The Linden Family | Town | Four generations with a few links stated from either end: the family tree is concluded. |
| Four Generations | Town | 53 people and their school. Bring ancestor and grandparent in and 477 facts are concluded from 123 stated, on every engine. |
| Rosa's Garage | Town | Two bays, two cars, their owners: who waits by which bay is a chain of two links, concluded. |
| Family Fair | Town | Rides and stalls. Who is too short to ride alone (a child rides with a parent who goes through the height check with them), who is still riding, and when a ride ends are all concluded from formulas over the world's clock. |
| The Valley Line | Town | Six stations and five pieces of track, each stated once: where a train can get is a transitive reach over symmetric track, and which station is a junction or the end of a line is a defined class. |
| The Valley Line, day one | Town | The same railway on its opening morning, still to be built: two stations, one stretch, every rule off, and a train due out at 9:00 by the world's own clock. Grown one rule and one station at a time. |
| The Corner Kitchen | Town | Dishes, ingredients and suppliers: three chains, one over another. |
| Town Hall | Town | An election day: wards, a council, a tied race, polls that close at three, and a sidewalk rule that passes only if its champion is elected. |
| The Open Crust | Pizza | Two pizzas, four toppings, two bases and a sundae. Cheesy, meaty, spicy and interesting are worked out from what is on each pizza, and the margherita is not called vegetarian until somebody says those are all its toppings. |
| The Open Crust, the whole menu | Pizza | The same pizzeria with eight pizzas and eighteen toppings: 34 individuals, reasoned from the world's tables. |
| Pizza Bites | Pizza | Rocco's kitchen half an hour before lunch: three pizzas, each for somebody and promised for noon, four toppings, two bases. Vegetarian waits for a crust tied shut, and whether a pizza makes noon is worked out on the world's clock. 12 individuals. It grows into Rocco's Rope Crust. |
| Rocco's Rope Crust | Pizza | Rocco's shop: eight pizzas with his rope crust, eighteen toppings, a deck oven that holds four, and the whole Pizza ontology. 35 individuals. |
| A Brake Job | Process | Six steps of one repair and the skills each needs: "comes before" is concluded from "leads to". |
| The Ledger | World | A firm of accountants in January: four customers, seven invoices, eight payments, two tax returns. What an invoice still has owed on it, whether it is overdue by the world's clock, what each customer owes and who is in arrears are worked out by formulas and two defined classes. 23 individuals. |
| The Platform | Administration | The catalog of visualizers, widgets, stories and engines. |

A world of somebody else's (a film's, a show's) is a file outside this repository. It can be dropped on the home
page like any other file. `node --test testing/app/no-borrowed-names.test.mjs` reads every tracked file to keep
such names out.

## A visualizer is a row of the catalog

The visualizers (twenty-six today) are individuals of class Visualizer in the Administration world. Each one states:

- its page and where it is hosted (in the platform, or on another site);
- what it reads (the facts, the tables, a form, a file);
- what it writes (the facts, a form, an import, or nothing);
- which types of world it shows.

A world names its own row of views (the `__meta__` row `world-views`, which is saved with each version and travels
in the world's file). The **+** after the last tab offers every view the world does not show yet. Any view can be
added to any world. A view that cannot draw something lists it beside the picture as carried.

**Pictures made for a kind of world:** Street, Board (any world, as lanes by class), Garage, Workflow, Fair,
Railway, Control room (a railway's trains as a departure board), Handbook (a world's definitions in sentences, with whom each holds of now), Kitchen, Family tree, Family map, Town hall, Pizzeria, Orders, and one example hosted on another site.

The Workflow draws a step as done, ready or waiting because the world says so: Ready and Waiting are classes the world's own
rules conclude (a step is ready when it is not done and no step before it is not done), on every engine, and the picture only
shows the class a step is in. A world that defines neither shows no such state.

**Standard views, on every world:** Graph, OWL and SHACL, LinkML, the Ontology editor, the Concept editor, the
Postgres tables, the rulebook editor, Excel, Docs, Discuss and the HermiT validator.

**The HermiT validator** is the one view that walks a world in the first person: one thing in the middle, the things
it is linked to round it as doors, and on every line a mark for who vouches for it (stated; HermiT agrees; by
the engines alone). It names no class and no property, so it shows any world of any type, and it is what the header's
Ask HermiT opens on every page ([The tour](tour.md#the-hermit-validator)). Its parts (the point of view, the doors,
the vouchers, the blanks, the questions, the cast) are widgets of the catalog like any picture's.

Every picture reads one call, `GET /api/world`, which returns what holds, stated or concluded, and by which kind of
rule. A picture changes the world with `POST /api/world/edit`, as an operation such as "state this fact". The terms
a picture draws are bound in the catalog and never typed into its drawing code. A picture works nothing out about
the facts: the Garage's customer waits by a bay because a rule concludes it, not because the page decided it.

**A visualizer hosted elsewhere** runs in a sandboxed frame. Its only connection to the platform is the view's
page (`bridge.js`): it is handed the same answer as `GET /api/world` after every change, and its edits are the
same operations, which the platform applies or refuses. `testing/app/hosted-visualizer.test.mjs` serves one from
another site.

## The Pizza worlds

The Open Crust is for people who have taught or taken the pizza exercise of an OWL course. It is an invented pizzeria: its own menu,
its own drawings, the same ideas. Each idea is a row of the world, and the **Pizzeria** draws what the world concludes from the rows.

| The idea | Here |
|---|---|
| A class tree with disjoint siblings | Pizza topping, with sauce, cheese, vegetable (pepper under it), meat, fish, herb and fruit toppings. Siblings share no member. The tray is that tree. |
| Inverse, sub-property, transitive | `hasTopping` and `hasBase` are kinds of `hasIngredient`, which is transitive. Each has its inverse. "Everything in it" under a pizza is concluded. |
| Domain and range | Nobody states that anything is a pizza. `hasTopping` is said of a Pizza, and its other end is a Pizza topping. |
| A value partition | Spiciness is Mild, Medium or Hot, and a topping has one. |
| Some values from | A cheesy pizza has some cheese topping. A spicy pizza has some spicy topping, and a topping is spicy when its spiciness is Hot. |
| A number restriction | An interesting pizza has at least three toppings. |
| Has value | A real Italian pizza comes from Italy. |
| A union | A vegetarian topping is a sauce, a cheese, a vegetable, a herb or a fruit topping. |
| Only, and the closure axiom | A vegetarian pizza has only vegetarian toppings. The world says so of a pizza only once its crust is closed: the toppings stated are then all it has. |
| A complement | A pizza that is not vegetarian is one the world can prove is not: it has a meat or a fish topping. A pizza with an open crust and no meat is neither. |
| An unsatisfiable class | A cheesy vegetable topping would be a cheese topping and a vegetable topping at once. The world says nothing can be one. |
| The domain trap | Drop a topping on the sundae. `hasTopping` makes it a Pizza, Pizza shares no member with Ice cream, and the world says it contradicts itself. |

Three things are not in the exercise. A pizza's price is worked out from its base and its toppings. The oven runs on the world's
clock: a pizza goes in at a moment, its base says how long it bakes, and the world works out when it is ready. And every class a pizza
is in opens the explainer, which shows the rule and the values behind it down to what was stated.

The small world has 12 individuals, which is the most the stored rulebook reasons step by step. The whole menu has 34 and is reasoned
from its tables. They are one ontology in two sizes. **Class tree** shows either of them, or any other world, as its classes: who was
stated to be in each, and who the rules put there.

### Rocco's two worlds, and a world that grows

Pizza Bites and Rocco's Rope Crust are one ontology at two sizes, made for a series about Rocco Greco, who makes pizza for his family and then opens a
shop. Every pizza he makes has the edge of its crust twisted like a rope. That is a fact of the world (`crustEdge` is `rope`), and "Rocco's" is a class
the world works out from it. The Pizzeria draws the rope on a pizza the world puts in that class. The rope's two ends are the closure: loose, with a gap
between them, while the crust is open; tied in a knot once it is closed. Pressing the gap closes the crust.

Pizza Bites adds a guest for each pizza and a time it is promised for. A pizza in the oven is on time or late by when it is ready. A pizza still on the
counter cannot make its time once the last moment it could go in has passed, and the world says so when its clock gets there, with nothing touched. A
pizza for a vegetarian guest that is proven not vegetarian is wrong for its guest.

A pizza goes through four stages: preparing, baking, in a box, and delivered. Each stage is a class the world works out from the two moments somebody
stated (it went into the oven at, was delivered at) and from its clock, and the four classes share no member. A pizza is in its box once its time in the
oven is up: the world puts it there by its clock, and the oven counts it only while it bakes. A moment stated out of order, delivered and never in the
oven, puts a pizza in two stages, and the world says that cannot be. The Pizzeria stands a pizza in its oven while it is baking, in an open box once it is
baked, and moves a delivered pizza down into a section of its own. The **Orders** board shows the same stages as lanes, a card for each pizza with how long
it has been in its stage. A card dragged onto any lane, forward or back, is one change: the moments up to that stage are said and the later ones taken back.

A person can build on Pizza Bites and then grow it into the shop from the gear: every class, kind of fact, axiom, definition and individual the shop has
and the kitchen lacks comes in as one change, and everything the kitchen had stays as it was. `worlds/README.md`, "Growing a world", says what has to
agree for a world to grow, and it works for any two worlds of one type.

## Values worked out by a formula, and the world's clock

A property can be **derived**. It has a formula in the ontology's own names (`{{heightCm}}`,
`SUM({{isRiding.rideSeconds}})`, `NOW()`). The platform writes that formula into the tables, so every engine
computes it. Nobody can state a derived value, and a formula the platform cannot compute is refused by name.

`NOW()` is the **world's own clock**, never the wall clock. The clock is four settings of the world:

- the instant it shows;
- when that instant was set;
- whether it is running;
- how fast it runs.

Each engine is pinned to the same instant for each look. `testing/app/world-clock.test.mjs` holds the three
engines to one clock, stopped, wound and sped up.

## Discuss

Discuss is a conversation that changes the world: say what should change in plain words, and a language model
does it. Each of its tools is an operation the pages already use, so whatever it does is undone and saved like
any other change. It needs `ANTHROPIC_API_KEY` in the app's environment.
