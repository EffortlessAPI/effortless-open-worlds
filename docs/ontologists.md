# For ontologists

This is a small ontology (fourteen individuals, seven classes, 24 properties) held as data in one rulebook. Every
conclusion is computed by formulas over those rows, and the ontology itself is also written as OWL 2 by a tool, so
that a reasoner you already trust can be asked the same questions. It is offered for review: this section says how it
maps to OWL and RDF, how it reasons, how that was checked against HermiT, and where it stops.

## The ontology as OWL: a file you can open

[`ontology/effortless-rulebook.ttl`](../ontology/effortless-rulebook.ttl) is the ontology in Turtle: a TBox and an ABox, written
from the rulebook's rows by [`ontology_owl.py`](../app/platform/orchestration/ontology_owl.py) (the build step
`ontologytoowl`, [`tools/ontology-to-owl.py`](../tools/ontology-to-owl.py)). The same file answers at the ontology's namespace,
<https://effortlessapi.github.io/effortless-open-worlds/ns/towns>, and the running app writes it from the rows as
they are at that moment (More, **Download the ontology as OWL**). It is OWL 2 DL and opens in Protégé.

| In the file | Is, in [`effortless-rulebook.json`](../effortless-rulebook/effortless-rulebook.json) |
|---|---|
| `owl:NamedIndividual` | A row of `Things` with `Kind` `individual` (Martin, Donny, Bremen Elementary) |
| `owl:Class` | A row of `Things` with `Kind` `class` (Person, School, Student). Membership is a statement whose property is `isA`, written `rdf:type` |
| `owl:ObjectProperty`, `owl:DatatypeProperty` | A row of `Properties` (`PropertyKind`; a datatype property's `rdfs:range` is its `Datatype`, `xsd:integer` or `xsd:string`) |
| A triple | A row of `Statements` that is in effect: `Subject`, `Property`, and `ObjectThing` or `ObjectValue` |
| `owl:inverseOf` | A `PropertyAxioms` row of kind `inverse`, one each way (`isParentOf` and `isChildOf`) |
| `owl:SymmetricProperty` | `Properties.IsSymmetric` (`isSpouseOf`, `isFriendOf`) |
| `owl:TransitiveProperty` | `Properties.IsTransitive` (`isAncestorOf`) |
| `rdfs:subPropertyOf` | A `PropertyAxioms` row of kind `subproperty` (`isParentOf` is a subproperty of `isAncestorOf`) |
| `owl:propertyChainAxiom` | A `PropertyAxioms` row of kind `chain`: `isGrandparentOf` is `isParentOf` then `isParentOf` |
| `rdfs:domain`, `rdfs:range` | `Properties.DomainClass` and `RangeClass` (`attends` goes from Student to School) |
| `owl:propertyDisjointWith` | A `PropertyAxioms` row of kind `disjoint` (`isParentOf` and `isSpouseOf`) |
| A term's IRI | This ontology's namespace plus the row's id |
| A link to another vocabulary | A row of `VocabularyLinks` (`isSpouseOf rdfs:subPropertyOf schema:spouse`) |

**Every term is in this ontology's own namespace.** Her page offers a small Turtle model of its own (Person, School,
`hasRole`, `hasGradeLevel`, `attends`). Until 2026-12-17 those five terms were written here under her addresses; they
are in this namespace now, like every other term, and nothing here is coined in hers.

**Links to wider vocabularies are rows**, each read against the outside term's own definition: Person is a subclass
of `schema:Person` and `foaf:Person`, School of `schema:School`; `isParentOf` is a subproperty of `schema:children`,
`isChildOf` of `schema:parent`, `isSpouseOf` of `schema:spouse` and `rel:spouseOf`, `isFriendOf` of `foaf:knows` and
`rel:friendOf`. RELATIONSHIP's family terms (`parentOf`, `childOf`, `grandparentOf`,
`ancestorOf`) are left out on purpose: the vocabulary words them from opposite sides (`ancestorOf`: "A person who is a
descendant of this person"; `parentOf`: "A person who has given birth to or nurtured and raised this person"), so
whichever way one is read, another of them points the other way, and a link to a term whose own source cannot settle
its direction is not safe. Its `spouseOf` and `friendOf` are symmetric, so direction does not matter for them. No rule here
concludes a fact in an outside vocabulary; a reasoner reading the file does (`Martin schema:spouse Clara`).

**And it reads OWL.** More, **Import OWL** (the tool `oss-owl-to-ontology-rulebook`) takes a Turtle file in: its
classes, properties, axioms, individuals and facts become the ontology's rows, as unsaved changes to review. Whatever
the model cannot hold refuses the whole file, one line per axiom (a restriction, a class expression, `owl:sameAs`, a
chain of three), so an import never says more than it did. A file this project wrote comes back as no change.

## How it reasons

**In your terms this is materialisation.** It is forward chaining of the property rules OWL 2 RL writes as
Datalog, over a finite set of candidate facts written out in advance, for a fixed number of rounds, with a check
that the rounds reached the fixpoint. None of that reasoning is new, and a triple store with an RL rule set does
the same and scales far better. What this project shows is narrower: the rules, the candidates, the conclusions and
the explanation of each conclusion are rows and formulas of one rulebook, compiled to several engines that agree,
held to an independent reasoner, and editable from a page, a spreadsheet or an OWL file.

No reasoner decides what follows. Every fact a rule could conclude about the individuals in `Things` is already a row
of `Statements` (a *candidate*), and every way a rule could conclude it is a row of `Firings`: one row per rule
application, with its one or two premises. [`app/lib/candidates.mjs`](../app/lib/candidates.mjs) is the one place those
rows come from. Whether a candidate holds is a formula over them.

**Every rule is applied to everything known, in rounds**, the way her page's own reasoner loops until nothing is new.
A rulebook's fields form a DAG, so the loop is unrolled: `HoldsAfterRound1` is the stated facts plus whatever one rule
application concludes from them, `HoldsAfterRound2` reads round 1, and so on to round 3. There is no order among the
kinds of rule: an inverse of a symmetric property, a chain over a chained property and a subproperty of a subproperty
all work, because each round applies all of them.

**Then the rulebook proves it missed nothing.** `Firings.PendingUnit` is 1 for a rule application whose premises hold
and whose conclusion does not, and `Graphs.IsComplete` is true when there is none. At that point the facts that hold
are closed under every rule that is switched on: they are the least fixpoint, which for these axioms is the set of
class and property assertions about named individuals that OWL entails, except where set out below (first: no
conclusion links a thing to itself). When three rounds are not enough the page says how many
facts are still to come; it never shows a list as finished that is not. (`python3 tools/set-rounds.py 8` writes more
rounds. A two-premise rule doubles its reach each round, so a transitive property reaches 4 links by round 3. Three
since 2026-12-08: her five rules never conclude anything after the second.)

The formulas are compiled three ways, and the app can switch between them: Postgres views, a generated TypeScript
library, and generated OWL with SHACL rules. **That third engine is not the file above.** It encodes the rulebook's
own tables as classes (`Things`, `Statements`, `Firings`...) and its formulas as SHACL-AF SPARQL rules: an execution
substrate for the rulebook, where `isParentOf` is a row. The file above is the ontology itself, where `isParentOf` is
an `owl:ObjectProperty`. Compare checks every computed value on all three engines for the current facts,
for the stored rulebook; the world's tables are compared the same way (`POST /api/tables/conformance`).

Every conclusion explains itself: hover a dotted value and the explainer shows the rule, then the values it came
from, down to the facts somebody stated.

## Checked against HermiT

Three engines agreeing shows that three compilers are faithful to one set of formulas. It does not show the formulas
are right. For that, the exported OWL (with the axioms of the rules that are switched on) goes to HermiT, which knows
nothing of this project, and what it entails is held against what the rulebook concluded, fact for fact.

- **In the app**: **Ask HermiT**, on the header of every page, opens the HermiT validator
  ([The tour](tour.md#the-hermit-validator)): the world as it stands from one thing's point of view, each of that
  thing's conclusions marked as entailed by HermiT, or, where the file HermiT reads does not state it (a value a
  formula works out, a class a definition works out), as the same cell on every engine.
  It holds HermiT against what the pages show, the world's tables, which also conclude for the kinds of fact a
  world brings.
- **In the tests**: [`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) walks random worlds: facts
  stated and switched, every rule on and off, and axioms the seed does not have (a property made symmetric or
  transitive, an inverse, a subproperty, a chain), added the way the ontology form adds a row. Every state it reaches is
  small: her page's opening world and the people and facts the walk adds to it, at most twelve individuals.
  <!--results:begin hermit-walk-->
On 2026-12-25 (commit 7647ec0, seed 20261201; 3 walks of up to 30 steps on TypeScript, 1 walk of up to 30 steps on Postgres, 1 walk of up to 12 steps on the OWL engine; ROBOT 1.9.11) it compared 127 states (87 on TypeScript, 29 on Postgres, 11 on the OWL engine), 1,794 facts in all.
In 112 HermiT and the rulebook held exactly the same facts at the first asking. In 2 HermiT also concluded links from a
thing to itself; Ask HermiT stated them on a copy and asked again, and in 1 of those the two then held exactly the same facts
(0 facts HermiT had drawn from a self link held here too once the link was stated). In 2 states the rulebook said its
rounds did not reach everything, and every fact HermiT held beyond it was one the rulebook named as still to come. 5 states were contradictions
both found, and in 7 HermiT refused the file as outside OWL 2 DL. In 0 did the two differ.
<!--results:end hermit-walk-->
  That is what the walk shows: no difference beyond the
  ones listed under "Where it differs from OWL", in the states it reaches. It does not show there is none in a state
  it never reaches, or in a large world.
  Three cases a random walk may never reach are made on purpose: a contradiction (both find it, and only when the
  rule that makes it is on), a symmetric and transitive property, and a wiring outside OWL 2 DL.

HermiT runs through ROBOT in Docker ([`owl_reasoner.py`](../app/platform/orchestration/owl_reasoner.py)); it is
the answer key and never an engine: nothing it says goes into the rulebook.

**Competency questions.** HermiT agreeing with the rulebook shows the rules are compiled faithfully, not that they
mean what the world means. So the rulebook also carries the questions an ontologist would ask (its `CompetencyQuestions`
table), written from what Talisman's explainer teaches, not from the axioms: is Donny a child of Martin, is Dax Donny's
friend, is Bremen Elementary a school, is Martin Donny's spouse (no: he is his parent, and her disjoint rule
says no one is both), is Clara Donny's parent (not known: nothing says so either way). Each says the answer it expects
(holds, does not hold, not known) and the rules it is asked with. `POST /api/owl/ask` (and `python3
orchestration/owl_reasoner.py ask <ontology.json>`) answers each three ways:

- **HermiT**: entailed is holds; the fact added makes the ontology inconsistent is does not hold; neither is not known.
- **The engine**: the rulebook is open world, so it answers holds or not known, never "does not hold". A question that
  does not hold is graded as "the engine does not hold it".
- **SHACL's closed world**, over the facts as stated and after OWL 2 RL's rules: present or absent. This is reported,
  not graded: the closed world has no "not known", and Bremen Elementary is absent as a school until the range
  rule has run, which is the point of asking it.

[`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) asks them of the tests' own world, which has eight. With her five rules on, all eight agree on each engine.

## Where it differs from OWL

Every way this rulebook's conclusions are known to differ from what OWL entails of the same file, each with what the
rulebook does, what OWL does, and what shows it. This is the list of the differences found, not a proof that there are
no others: the random walk below finds no other in the states it reaches, and it reaches only small ones.

- **No rule concludes that a thing is linked to itself.** Her page's reasoner refuses such a conclusion, and this
  rebuild keeps her rule. OWL does not: make `isFriendOf` transitive as well as symmetric and HermiT concludes that
  Donny is a friend of Donny, and may conclude further facts from that link. Ask HermiT (`POST /api/owl/check`) never
  assumes which facts follow from one: it states HermiT's self links on a scratch copy of the world's rows (the
  person's world is not touched), has the same engine compute that copy (a stated self link is read by the rules here
  too), asks HermiT again, and compares exactly. The answer is the same facts, the same facts once HermiT's self links
  are stated (it lists them, and the facts that then hold here too), or a difference with every fact listed each way.
  Until 2026-12-25 any one self link made it file every other fact only HermiT held as "may follow from a self link",
  so it could say the two agree over a real difference; [`owl-self-links.test.mjs`](../testing/app/owl-self-links.test.mjs)
  holds it to the strict answer on TypeScript, Postgres and the OWL rules, with a real case (the next item) and an
  engine made faulty on purpose. A world reasoned from its tables (past twelve individuals, or one bringing kinds of
  fact of its own) cannot yet be computed on a scratch copy, so there Ask HermiT says the second asking could not be
  made, never that the two agree. The validator's answer for one thing ([The tour](tour.md#the-hermit-validator)) does
  not ask a second time yet: it still lists what HermiT holds beyond the self links as what HermiT also concludes.
- **A class used as an individual.** The page refuses a link to a class ("Person is a class, not somebody or
  something in the world"), but an OWL file taken in may state one (`Dax isFriendOf Person`, a pun in OWL), and the
  import keeps it. No rule here concludes anything of it, because a class has no candidate facts; HermiT does (with
  friendship symmetric, `Person isFriendOf Dax`). Ask HermiT reports each such fact as a difference, self links or
  none ([`owl-self-links.test.mjs`](../testing/app/owl-self-links.test.mjs)).
- **A contradiction.** For OWL an inconsistent ontology entails everything, so there is no list of facts to compare.
  The rulebook marks the contradiction (`Graphs.IsConsistent`, an alarm on the page) and goes on concluding. The two
  are compared only on whether each finds it: they do, and only when the rule that makes it is on
  ([`owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs), the contradiction case and 6 states of the walk).
- **HermiT refuses what OWL 2 DL forbids, and the rulebook does not.** A disjoint pair on a property that is
  transitive or chained, or chains that feed each other in a circle, are outside OWL 2 DL and HermiT will not reason
  over them. The rulebook has no such restriction and concludes anyway. The validator says so in HermiT's words,
  and asks a second time without the axioms that only forbid (the Disjoint rule's): where a disjoint pair is all that
  put the file outside the profile, HermiT then answers, and what it cannot be asked about is vouched for by the
  engines agreeing.
  One built-in world is that case on purpose: in **The Valley Line, day one**, "is cut off from" is disjoint with "can
  reach", and "can reach" is transitive, so the world's ontology is outside OWL 2 DL ("Use of non-simple property in
  an axiom", in HermiT's words). Its links and classes are still held to an OWL 2 RL reasoner, which has no such
  limit; only the question HermiT is asked (who is of each defined class) has no answer for that world.
  [`world-tables.test.mjs`](../testing/tables/world-tables.test.mjs) names it, so a second such world is added on
  purpose, never met by chance. The Valley Line itself, without that disjoint pair, is inside OWL 2 DL.
- **The rounds are finite.** OWL's entailments are complete; the rulebook reasons in a fixed number of rounds (three).
  When those are not enough it says so (`Graphs.IsComplete`, `Statements.PendingUnit`), and every fact HermiT holds
  beyond it must be one the rulebook names as still to come (`owl-reasoner.test.mjs`; `scripts/tests/test_owl_reasoner.py`
  in the platform repository).
- **Classes defined by what is absent, or by comparing values.** A class the rulebook defines by a closed-world count
  ("an empty building: nobody attends it"), a comparison, a complement or a derived value is concluded by every
  engine and is never written as OWL, which cannot conclude absence and has no comparison across a link. Ask HermiT
  leaves defined classes out of what it compares; [`world-tables.test.mjs`](../testing/tables/world-tables.test.mjs)
  holds the definitions OWL can say to HermiT and the others to what they say ([Formats](formats.md)).
- **"Only" and "not" in an open world.** A class defined with `owl:allValuesFrom` ("a vegetarian pizza has only vegetarian
  toppings") is concluded of an individual only where its links are closed: somebody stated that the links stated are all
  it has. In the file the individual is typed `hasTopping only {the values stated}`, so HermiT concludes the same, and a
  link a rule concludes of a closed individual that nobody stated is a contradiction on both sides. A class defined with
  `owl:complementOf` has as members the individuals proven not to be of the other class (through disjoint classes, or a
  definition that fails for certain), and the world tells "proven not" apart from "not known". A class that is a kind of
  two disjoint classes is listed as one nothing can be, as HermiT lists it. The world's tables are held to HermiT on each
  ([`class-expressions.test.mjs`](../testing/tables/class-expressions.test.mjs)); what a world file says is in
  [`worlds/README.md`](../worlds/README.md).
- **Different names, different things.** Every individual is a row with its own `ThingId`, and the rules treat two
  rows as two things; OWL assumes nothing of the kind unless told. The file Ask HermiT reads has no axiom that counts
  or limits values, so no entailment depends on it there; the file the defined classes are checked with declares the
  individuals distinct, because a least number counts them.
- **One current value is the page's policy, not an axiom.** `Properties.HasOneCurrentValue` (grade level, role) keeps
  the value switched on most recently in effect and the earlier ones as a record. It is not `owl:FunctionalProperty`:
  the file states the one value in effect and no constraint, as her own Turtle file says of itself.
- **Facts in other vocabularies and values are not compared.** HermiT also concludes facts in the terms the
  `VocabularyLinks` rows point to (`Martin schema:spouse Clara`); no rule here concludes any. Ask HermiT counts them
  (`outsideVocabularyFacts`) and leaves them out of the comparison. Only links and class memberships are compared: a
  value is stated, or worked out by a formula that OWL carries (`erb:valueFormula`) and does not compute.
- **"Does not hold" is not an answer here.** HermiT can entail that a fact does not hold (Martin is not Donny's spouse,
  because no one is both parent and spouse); the rulebook is open world and says "not known". The competency
  questions grade that as agreement on purpose (above).
- **Only named individuals.** No rule creates an individual: there are no existentials here, so every conclusion is
  about something already in `Things`. (The same repository reasons over existentials and case analysis at the schema
  level, against HermiT, in [`session-tests/`](../session-tests/README.md); those are other rulebooks, not this page's.)

## Open world

As her page says, removing a statement does not make its opposite true. A fact about the world is TRUE (stated, or
concluded by a rule that is switched on) or not known (blank), never FALSE. Rules fire only on facts known to hold, and
no rule concludes anything from a fact being absent. Domain and range infer, RDFS style; they do not validate. Stating
that Dax attends something never checks that it is a school: with the Domain and range rule on, it concludes that it
is one (and the concept form lists it in School with `IsAsserted` false). Every individual is a row with its own
`ThingId` and nothing merges two of them (there is no `owl:sameAs`).
[`testing/app/open-world.test.mjs`](../testing/app/open-world.test.mjs) holds this on every engine.

## What this rebuild added to her ontology

Her page has five rules and ten properties, and says of itself that it does not perform full OWL reasoning. Three
things were added, each marked as an addition wherever it shows, and each a rule with a switch of its own (the seed has every rule on, as [How the model works](model.md) says; a world may switch any off):

- **Subproperty** (`rdfs:subPropertyOf`), **Transitive** (`owl:TransitiveProperty`) and **Subclass**
  (`rdfs:subClassOf`: a class's broader class is `Things.SubClassOf`, and a member of the class is concluded to be a
  member of the broader one), as three more rule switches. The Graph stop lists them under her five, tagged as ours; with
  them off the page reasons as hers does, but for the one swap below. Student is a kind of Person, so with Subclass
  on, whoever the Domain and range rule makes a Student is a Person too.
- **Student, where her Domain and range rule says Person.** Her rule concludes that whoever attends a school, or has a
  grade level or a role, is a Person; here it concludes Student, a class of this rebuild's own beside Person and School,
  and Person is only ever stated (owner, 2026-12-04: it tells the story better). The Graph stop's footer says so.
- **`isAncestorOf`**, transitive, with `isParentOf` a subproperty of it: a parent is an ancestor, and an ancestor of an
  ancestor is an ancestor, however many parents away. Her grandparent chain is untouched.
- **The links to outside vocabularies** above.

## The same facts in two more shapes

- **The concept form (the Concepts stop)** holds the same individuals and vocabulary as ordinary tables: one table per class, a
  table per property with many values (`Subject` with `Object` or `Value`), and a column per property with one current
  value. What the shape cannot say (labels, symmetric, transitive, the inverse, subproperty, chain and disjoint
  axioms) is rows of `ERBTables` and `ERBFields`. The mapping is
  [`ontology_form.py`](../app/platform/orchestration/ontology_form.py), the catalog tool `rulebook-to-ontology`'s own
  Python. It works for any rulebook, both ways.
- **The world as tables (the Postgres, Rulebook and Excel stops, [`world-tables/`](../world-tables/effortless-rulebook.rulebook.json))**
  is written by the platform from the stored rulebook, never by hand: a table for each property, where a fact is one
  row read from either end ("is parent of" and "is child of" are one row of the parent links, not two statements and
  an inverse rule), a formula for each axiom, the transitive rule as a closure at any depth, and a table of the
  individuals with a field for each class. Which table and field hold each kind of fact is rows of the tables
  themselves (`ERBFactSources`).
  [`testing/tables/world-tables.test.mjs`](../testing/tables/world-tables.test.mjs) holds the tables to the stored
  rulebook's own engine, to an OWL 2 RL reasoner, and, for the classes the rulebook defines, to HermiT.

## What it does not do

- **Property axioms only.** There are no class expressions (intersection, union, complement), no restrictions (some or
  all values, cardinality), and no functional,
  reflexive, irreflexive or asymmetric properties. A new kind of axiom is new fields and formulas in the rulebook,
  then a rebuild; the import refuses each of these by name until then.
- **A chain has exactly two links.**
- **The reach of the rounds is finite**, and said: see "Then the rulebook proves it missed nothing".
- **Every candidate is a row, and code writes the rows.** A formula can say whether a row holds, never that a row
  exists. So [`app/lib/candidates.mjs`](../app/lib/candidates.mjs) writes a candidate fact for each property and pair of
  individuals, and a rule application for each way an axiom could conclude one: the grounding is a hundred lines of
  code, the inference is formulas. It reads only the things, properties and axioms and decides nothing about which
  facts hold, and a test holds the committed rows to it.
- **It does not scale, and is not meant to.** Fourteen individuals are 1336 candidate facts and 3872 rule applications; a
  fifteenth adds 248 and 1020. Four of the fourteen are the seed's homes: a candidate a stated fact rules out (a house as
  somebody's parent: a House is no Person) is not kept, so a home costs far less than another person would. The count grows with the cube of the cast for each chain and each transitive property.
  The rulebook file is about <!--r:rulebook-mb-->9<!--/r--> MB because the build bakes every computed value of every candidate into it (the answer key
  the conformance harness grades against); its stored rows are a quarter of that. This is a teaching ontology.
- **One world in memory per running designer.** On the published site each person who signs in has a designer of
  their own; on one machine every world opened runs in the site itself ([Worlds and versions](worlds-and-versions.md)).

## What we would like your view on

- Whether keeping her reasoner's rule (no conclusion links a thing to itself) is the right call for a rebuild of her
  page, or whether such links should be concluded, as OWL does, and only left out of her panels.
- Whether "TRUE or not known" captures the open world her page teaches, and where you would expect FALSE.
- What a property's table gives up compared with a property, for instance when a link and its inverse are one row
  read from either end.
- Which OWL 2 constructs to add next as rule kinds (functional and inverse-functional properties, `rdfs:subClassOf`,
  `owl:sameAs`), and whether a candidate row per conclusion still works for them.
- Whether the links to schema.org, FOAF and RELATIONSHIP are the ones you would have drawn.

Start with the OWL file and the rulebook's `Statements`, `Firings` and `PropertyAxioms` tables (or the plain language
version in [`app/public/rulespeak/`](../app/public/rulespeak/)), then the reasoner test.
