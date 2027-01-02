# The Graph as a world builder (a design, 2027-01-01)

> A design. Built so far: the picture chooser on a card, and Add a thing from the +, from a drag and under a view (`add-thing.js`,
> `add-a-thing.test.mjs`; "Somebody from another world" left its foot: other worlds' pictures belong to the library). The mock that goes with it is [world-builder-mock.html](world-builder-mock.html): open it from
> the file system and click through it. Its data is in the page and it saves nothing.

Owner, 2027-01-01: "Let's make the + button work better in the visualizers tabs", "there should be a list of avatars - not
just 'things' from other words. When you are picking a new thing to add to the world we only need a name and (ooptionally)
a picture", "We want to be able to a simple complete thing - but as a tripple right out of the gate if we want", "clicking a
penscil on a line should open up the predicate editor", and the aim: "we should be able to design a new accounting world,
with customers, and payments, and invoices, and tax returns, and more - all through th graph interface. The graph interface
should provide the entire model."

> Pieces 4 and 6 are built as one panel (2027-01-01): `app/public/kind-editor.js`, `KindEditor.open`, `kind-of-fact-editor.test.mjs`. A pencil at the end of a line's
> words, a press on the words, the line's menu and the "+ kind of fact" of the graph's bar open it; a drop's menu opens it to make a new kind between the two. It differs
> from the sketch below in three ways: one Save sends everything, where the sketch saved each switch as it was pressed; it is drawn in the outermost page, and on the left when
> the right would cover its line; and which kinds are the platform's comes from `platformKinds` in `GET /api/world` (`ofTheType` in `app/lib/kinds.mjs`), because a kind made
> while the world runs is not marked `IsCarried`. A chain does not offer the kind itself as one of its links: the OWL rules cannot be built for that yet.

> Piece 5 and the Details of piece 3 are built (2027-01-01). The class editor is `app/public/class-editor.js`, `ClassEditor.open` (`class-editor.test.mjs`): the pencil on a class's
> circle, a double-click on it, and the pencil on a class's chip on a card open it. What works a class out is made and changed there for the shapes with one kind of link (has one, has
> one to a class, has at least so many), as a row of `ClassDefinitions` under the class's own id; its stated members are taken back in the same Save, and any other definition is read
> there. A class that is worked out has no circle in the graph, as before: its chip on a card is the way to it. On a card (`thing-details.test.mjs`) the picture opens the pictures and a
> press on the name shows that one in the graph; the pencils lie over the end of a chip or a line, so a card keeps its size; a shut Details asks for nothing. State a fact and Add a
> property are still there. The OWL view follows a class and a line, picked or pointed at (`erb-term`, from graph.js through stops.js to stop-owl.js;
> `owl-view-reveals-classes.test.mjs`), and an address with `?thing=` opens it there.

## What there is today, and what is in the way

- The + of the graph bar opens a grid of the portraits nobody wears, then "New" (a name box) and "Other worlds" (the people
  of every built-in world). A new thing gets a name and nothing else; its picture and what it is are two more trips to its card.
- A card has a picture fold (the world's own portraits and an address box), a State a fact form (a list and a box), and an
  Add a property fold with five radio buttons and a formula row. Three folds, each with a form of its own.
- A line in the graph has a menu that can move it or take it away. Nothing opens the kind of fact itself: its words, its
  domain and range, symmetric, inverse, chain. Those are picks in the gear, switched on and off, never edited.
- A class's circle has no pencil.

## The pieces

Five pieces, each one component with several callers. Every Save is one `POST /api/world/edit`, so one Undo.

### 1. Add a thing (one dialog, three callers)

Opened by the + of the graph bar, by a ring dragged onto empty canvas, and by the + under a view (`view-terms.js`).

```
+-- Add a thing ------------------------------------------ x --+
| Bob  [works at v]  ( new thing )              [<-> flip]     |   <- only when it came from a drag
|                                                              |
| [ (picture) ]  Name  [ Bingham Financial_____________ ]      |
|                is a  (Accountant) (Person) [+ Building ]     |
|                                                              |
| Picture  [ search: bank____ ]                                |
| (All) (People) (Jobs) (Buildings) (Objects) (Documents) ...  |
| [bank] [office] [factory] [shop] [school] [hospital] ...     |
| In this world (4)   ·   From an address   ·   No picture     |
|                                                              |
| Somebody from another world...          [Cancel] [ Add ]     |
+--------------------------------------------------------------+
```

- **Name** is the one thing required. Enter in the name box saves: a name and nothing else is a whole thing.
- **is a**: the world's classes as chips (press to pick, several allowed), and a box at the end that takes a new word. A
  word the world has no class by is made a class on Save (`state` with `objectNamed`, as the card does since today).
- **Picture**: the picture chooser (piece 2), inline. Picking "Bank" while the name box is empty does not fill the name.
- **The sentence line** shows only after a drag. It reads as the fact will: the thing dragged from, the kind of fact, the
  new thing. The kind of fact is a list of the world's links that fit, and its last entry is a box for new words ("works
  at"). **Flip** turns the sentence round, so a drag out of Bingham Financial can say "Linda works at Bingham Financial":
  the new thing becomes the subject. A drag from an object end is the common case once a world has a few kinds of fact,
  so the flip is one press and the dialog remembers the last direction used for that kind of fact.
- "Somebody from another world" is a quiet link at the foot. It opens today's list of the built-in worlds' people inside
  the same dialog. The + no longer leads with it.

### 2. The picture chooser (one component, two callers)

`picture-pick.js`, used inline by Add a thing and as a popover by the picture on a card (and on the class editor).

- A search box over name and keywords ("bank", "money", "nurse"), kind filters as chips, a grid of pictures each with
  its name under it. The library is the `Pictures` table (about 150: people, jobs, buildings, objects, vehicles, animals,
  food, documents, places).
- Under the grid: **In this world** (the world's own portraits, worn or not), **From an address** (today's box),
  **No picture**.
- A library picture picked becomes a row of the world's Portraits when the change is saved, so the world file carries it.

### 3. The card of a thing

```
+------------------------------------------------- x -+
| [pic]  Bob_____________        is a (Accountant) [+] |
|                                                      |
| works at      (Bingham Financial x)  [+]        [✎]  |
| is friend of  (Linda x) (Ann, concluded)  [+]   [✎]  |
| salary        [ 52000 ]                         [✎]  |
| amount owed   1,250  worked out  (i)            [✎]  |
|                                                      |
| [+ fact]   [+ value]                  Remove Bob     |
| > Details                                            |
|     Bob  is a        Accountant                      |
|     Bob  works at    Bingham Financial               |
|     :Bob a :Accountant ; :worksAt :BinghamFinancial .|
+------------------------------------------------------+
```

- The picture is a button: it opens the chooser. The picture fold is gone.
- Every line ends with a pencil that opens the editor of that kind of fact (piece 4), or of that value (piece 6). The
  + on a line states one more (`fact-pop.js`, as now).
- **+ fact** opens `fact-pop.js` with the subject said; its list of kinds ends with "a new kind of fact", which opens
  piece 4 empty. **+ value** opens piece 6. The State a fact form and the Add a property fold are gone.
- **Details** is folded. It has the triples of this thing as three columns of text (stated ones plain, concluded ones
  marked), and under them the Turtle of the same thing, read-only. Each triple's row has the same pencil.
- An editable Turtle box is not in version one, and I would not build it later either. A page would have to parse Turtle
  and decide what changed, which is a rule in the app; the platform's way in for Turtle is a file taken in
  (`ontology-to-rulebook`), which refuses by name what it cannot hold. What is worth having later is "copy" on the Turtle.

### 4. The predicate editor

Opened by the pencil on a line of the graph, by a press on a line's label, and by a card line's pencil. A panel on the
right of the graph (the room the gear's box takes today), so the picture stays in sight and redraws as switches change.

```
+-- works at ---------------------------------------- x --+
| Words           [ works at_______ ]                      |
| Read the other  [ employs________ ]   Bingham Financial  |
| way round                             employs Bob        |
| From            (Person v)     To    (Building v)        |
| ( ) many   (o) one at a time                             |
|                                                          |
| [ ] Both ways     if Bob works at X, X works at Bob      |
| [ ] Carries on    A to B and B to C gives A to C         |
| [x] Inverse of    [ employs v ]                          |
| [ ] A kind of     [ is part of v ]                       |
| [ ] Never with    [ is customer of v ]                   |
| [ ] Follows from  [ first v ] then [ second v ]          |
|                                                          |
| 2 stated · used by Bob, Linda           Remove this kind |
+----------------------------------------------------------+
```

- Each switch's example line is written with this world's own names: the first stated fact of the kind, or the two ends
  of the line that was pressed.
- **Both ways** is symmetric, **Carries on** transitive, **A kind of** subproperty, **Never with** disjoint, **Follows
  from** a chain. Each saves when it is switched; the graph draws what follows dashed at the next answer.
- A switch whose rule is off in the world turns the rule on in the same change (the needs are the ones
  `WorldTools.picks` already reads from rows).
- Irreflexive and asymmetric are left out: `Properties` has no column for them and no rule reads one.
- "Turning this on concludes 3 more facts" is left out. The server computes the world only as part of a write, so a
  count before the switch would cost a write and an undo. After the switch the new dashed lines are the answer.

### 5. The class editor

Opened by a pencil on a class's circle (drawn by the shared `pencil.js`) and by a press on an is-a chip's pencil.

```
+-- Building ---------------------------------------- x --+
| [pic]  Name [ Building____ ]                             |
| A kind of    (Place v)                                   |
| Never also   (Person x) [+]                              |
| Members (2)  (Bingham Financial) (Town Bank)   [+]       |
| Worked out   [ ] this class is worked out from facts     |
|                  has at least [2] [Person] that [works at] it
+----------------------------------------------------------+
```

- **Worked out** opens the definition shapes the platform has (`ClassDefinitions`): all of several classes, any of
  several, has some / only / at least n / at most n of a link, a value compared, and not in a class. One shape a
  definition in version one; the Ontology view stays the place for a definition with several parts.
- One of the platform's own classes shows its fields read-only, with the platform's refusal as the reason.

### 6. The value and formula editor

```
+-- A value --------------------------------------------- x --+
| Name   [ amount owed____ ]      of  (Customer v)             |
| (Text) (Number) (Yes/no) (Moment) (Worked out)               |
| = SUM({{hasInvoice.total}}) - SUM({{hasPayment.amount}})     |
|   {{ hasInvoice  hasPayment  total  amount ...               |
| gives (Number v)                                             |
| The world refused it: Unknown name {{hasInvoce.total}}       |
+--------------------------------------------------------------+
```

- Typing `{{` lists the world's links and values by their ids; after a link and a dot, the values of the class the link
  leads to. SUM, MIN, MAX, COUNT and NOW() are buttons that insert themselves.
- Save is the write. A formula the platform cannot compute is refused in the platform's own words under the box, and
  what was typed stays.

## The owner's scenario, gesture by gesture, with what is sent today

`isA` stands for the world's property of kind `type`. Every list is one change.

1. **Add Bob, an accountant, with a picture.** + , name, pick a picture, type "Accountant" after is a, Add.
   `[{ op: 'join', label: 'Bob', portrait }, { op: 'state', subjectNamed: 'Bob', property: isA, objectNamed: 'Accountant' }]`.
   The class is made by the `state` (`explainer.classOfName`). The class's circle has a pencil (piece 5).
2. **Edit the class.** Pencil on Accountant. Rename: `{ op: 'class', class, newLabel }`. A kind of:
   `{ op: 'class', class, subClassOf }`.
3. **Edit a predicate.** Pencil on a line, or a press on its label: piece 4.
4. **Drag out from Bob to empty canvas**: Add a thing with the sentence line. Building picture, "Bingham Financial",
   new words "works at", is a "Building".
   `[{ op: 'join', label, portrait }, { op: 'state', subjectNamed: 'Bingham Financial', property: isA, objectNamed: 'Building' },`
   `{ op: 'add', table: 'Properties', values: { PropertyId: 'worksAt', Label: 'works at', PropertyKind: 'object', ... } },`
   `{ op: 'state', subject: Bob, property: 'worksAt', objectNamed: 'Bingham Financial' }]` (the third is what `newLink` sends today).
5. **Drag out from Bingham Financial, add Linda, flipped.** Kind of fact "works at", Flip.
   `[{ op: 'join', label: 'Linda', portrait }, { op: 'state', subjectNamed: 'Linda', property: 'worksAt', object: BinghamFinancial }]`.
6. **The predicate's OWL.** In piece 4: symmetric and transitive are `{ op: 'change', table: 'Properties', key, values:
   { IsSymmetric | IsTransitive } }`; words, the other way round, from, to and one-or-many are the same op with `Label`,
   `InverseWording`, `DomainClass`, `RangeClass`, `HasOneCurrentValue`; inverse, a kind of, never with and follows from
   are `{ op: 'add', table: 'PropertyAxioms', values: { PropertyAxiomId, Kind: 'inverse' | 'subproperty' | 'disjoint' |
   'chain', Property, First, Second? } }` and `{ op: 'remove', table: 'PropertyAxioms', key }`; a rule that is off,
   `{ op: 'rule', rule, on: true }`.
7. **An accounting world.** Customer, Invoice, Payment and Tax return are classes made as things are added; "has
   invoice", "has payment" and "files" are links invented on a drag; "total" and "amount" are number values (today
   `POST /api/concepts/edit` `addColumn`); "amount owed" is
   `{ op: 'derive', label: 'amount owed', formula: 'SUM({{hasInvoice.total}}) - SUM({{hasPayment.amount}})', datatype: 'number', of: 'Customer' }`.

Other gestures: a picture changed on a card is `{ op: 'portrait', id, portrait }` or `{ op: 'picture', id, image }`; a
name, `{ op: 'rename', id, label }`; a fact taken back, `{ op: 'unstate', ... }`; a thing removed, `{ op: 'leave', id }`;
a kind of fact removed, `{ op: 'remove', table: 'Properties', key }` (its stated facts go with it); a definition,
`{ op: 'add', table: 'ClassDefinitions', values }`; classes never together, `{ op: 'change', table: 'Things', key,
values: { DisjointWith } }`.

## Missing on the server

Checked against `app/routes/world.mjs` and `app/routes/admin.mjs` on this date.

- **A kind of fact has no op of its own.** Making one (`newLink`) and changing one go through the rails, where the page
  names the table `Properties` and its columns, and a value goes through a second route (`/api/concepts/edit`
  `addColumn`, which also names a table). Needed: `{ op: 'kind', id?, label, inverseLabel?, from?, to?, single?,
  symmetric?, transitive?, datatype? }`, which makes the kind or changes the one there is, with classes said by name
  (a name the world has no class by is made one, as `state` does).
- **An axiom has no op of its own.** The rails need the page to compose `PropertyAxiomId` (only `Statements` has its key
  made for it). Needed: `{ op: 'axiom', kind, property, first, second?, on }`.
- **A library picture cannot be worn in one step.** `join` takes `portrait` (a row of the world) or `portraitFrom`
  (another world). Needed: `join` and `portrait` taking a `Pictures` id, bringing the row in (the main session's slice).
- **A class has no picture op.** `portrait` and `picture` take an individual (`individual(op.id)`).
- **Classes never together** is a rails write of `Things.DisjointWith` by column name; it belongs in `{ op: 'class' }`.
- **A worked-out value cannot be changed.** `derive` refuses an id the world has; changing a formula is a rails write of
  `Properties.ValueFormula`. Needed: `derive` on an existing id replaces its formula.
- **The Turtle of one thing.** `owl.mjs` writes the whole world. Needed: the same writer asked for one thing
  (`GET /api/world/owl?of=<id>`), so the page shows the platform's text and writes none.
- **What a switch would conclude** cannot be asked without a write. Left out of the design.

## What goes away

- The + box's grid of unworn portraits, its "New" name box and its "Other worlds" button: one dialog instead. Other
  worlds' people are one link at its foot.
- On a card: the picture fold, the State a fact form (list and box), the Add a property fold with its five radios and
  its formula row, and "another kind of fact" as a separate fold (the + fact popup lists every kind).
- In the line menu: "Add property" and the box for a link in the reader's own words. The menu keeps move and take
  away, and gains the pencil.
- The gear keeps its picks. Its chips gain the same pencil, so a kind of fact is edited in one place wherever it is met.

## Build order

Each slice is one browser test and can go out alone.

1. **The picture chooser on a card** (`picture-pick.js` over the library route): search, filter, pick, the world's own,
   an address, none. Test: a card's picture changed to a library picture, the world file carries it.
2. **Add a thing from the +**: name, picture, is a (old and new class) in one change, one Undo. Test: Bob.
3. **Add a thing from a drag**, with the sentence line, new words and Flip. Test: Bingham Financial, then Linda flipped.
4. **The `kind` and `axiom` ops**, then **the predicate editor** over them, opened from a line's pencil, a label and a
   card line. Test: symmetric, inverse, transitive and a chain each switched, the dashed lines appear, on each engine.
5. **The class pencil and editor**: rename, a kind of, never also, members; the class picture op. Test: Building a kind of Place.
6. **The card overhaul**: pencils on lines, + fact, + value, the folds removed. The tests that name today's folds
   (`card-states-on-entry`, `say-what-somebody-is`, `portraits`) change with it.
7. **The value and formula editor**, with `derive` replacing a formula. Test: amount owed, then its formula changed.
8. **Details**: triples and the Turtle of one thing.
9. **A definition in the class editor.**
10. **The accounting world as a test and a built-in world**: built through the page's gestures from an empty world.

## Open questions for the owner

1. **Pictures as emoji.** The library's pictures are emoji, so 150 of them are there at once and each looks the same as
   the emoji worlds'. Drawn pictures in the platform's own hand would take a drawing pass for each. Recommendation:
   emoji now, and a row's picture can be replaced by a drawing later without changing its id.
2. **Where the editors open.** Recommendation: a panel at the right of the graph for the predicate, class and value
   editors (the gear's room), and a centred dialog for Add a thing. The card stays the small popup beside its thing.
3. **Other worlds' people.** Recommendation: keep them, as the link at the foot of Add a thing, out of the first view.
4. **An editable Turtle box.** Recommendation: no; read-only text with Copy, and a file taken in for Turtle written elsewhere.
5. **Irreflexive and asymmetric.** The platform has no column or rule for them. Recommendation: leave them out until a
   world needs one, then add the column and its rule to the rulebook first.
