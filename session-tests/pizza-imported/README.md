### pizza-imported

The same published Pizza file as [`pizza/`](../pizza/), with nothing modelled by hand. The catalog's generic tools take
it in, and the script only runs them, reads what they wrote, and compares the result with HermiT. The question lists and
HermiT's answer key are the ones `pizza/run.py` uses: 23 named pizzas × 11 defined pizza classes, 48 toppings × 4
topping classes. HermiT answers yes to 105 of the 253 pizza questions and 58 of the 192 topping questions.

```bash
python3 pizza-imported/run.py     # about 70 seconds
```

**The round trip keeps the logic and changes 124 statements.** `ontology-to-rulebook` reads the file and
`rulebook-to-ontology` writes it back. Before that, rdflib turns the published RDF/XML into Turtle; that step is checked
to give the same graph, 2,332 triples.

The written-back file has 2,523 triples: 2,195 are shared, 137 are only in the published file and 328 only in the
written-back one. Counted as statements (a triple with its blank nodes written out as the tree they are), the
differences fall into four groups, and nothing else differs:

- **Language tags dropped (119).** Every `rdfs:label "…"@pt` and `rdfs:comment "…"@en` comes back with no language tag.
- **The ontology header (3 and 3).** Pizza's three `owl:versionInfo` values become the tool's own `owl:versionInfo`
  and `owl:versionIRI`, plus `rdfs:label "An ontology"`.
- **Provenance added by the tool (191).** These are `prov:wasDerivedFrom` links and the entities they name. For 63
  classes the link names a different class's `ERBFields` row: `AmericanHot` points to `Individuals.IsAmerican`. In all
  63, that row lists the class in its `DisjointClasses` column.
- **One list in a different order (2).** The members of `owl:AllDifferent` come back in alphabetical order. The axiom
  means the same thing either way.

HermiT classifies the two files the same: the same 99 named classes, the same 795 subsumptions between them (the 99
reflexive ones included), and the same unsatisfiable classes, `CheeseyVegetableTopping` and `IceCream`. On the written-back
file HermiT answers all 445 questions as it does on the published one.

**The generic reasoning concludes no pizza classification at all.** The test imports the file the way the project's
`worldtables` step imports a world: `rulebook-to-ontology -p direction=to-rulebook -p reasoning=true -p
self_links=false -p property_switches=true`. It then computes the result with `compile-rulebook`.

That reasoning works over individuals. Pizza has five, the countries, and no pizza or topping individual. So no row of
the rulebook is a pizza, and no question can be asked of it.

| | Pizza questions HermiT answers yes | Topping questions HermiT answers yes | Concluded but HermiT says no |
|---|---|---|---|
| As published (5 rows, the countries) | 0 of 105 concluded | 0 of 58 concluded | 0 |
| With one prototype individual per named class | 0 of 105 concluded | 13 of 58 concluded | 0 |

A rulebook concludes TRUE or nothing. Every question it does not conclude is "not known", never "no". So the 148 pizza
and 134 topping questions that HermiT answers no are matched only in the sense that the rulebook says nothing about them.

**Prototype individuals.** The second row of the table adds `prototype_C rdf:type C`, and nothing else, for each of the
99 named classes. That is the only change the script makes to the file. It is sound for these questions: C is a subclass
of D exactly when a fresh individual stated to be a C is entailed to be a D (or C has no members). The prototype rows have
no links, so no row reads another, and the answer key is still HermiT on the published file.

What the prototypes get right:

- **Topping questions:** 13, all through the asserted subclass tree. These are the 6 cheese toppings under
  `CheeseTopping` (CheeseyVegetableTopping among them) and the 5 meat toppings under `MeatTopping`, plus the 2 reflexive questions (each class is under itself).
- **Every ordered pair of the 99 named classes:** 327 of the 696 non-reflexive subsumptions HermiT finds, and none it
  does not.
- **Unsatisfiable classes:** the rulebook flags a contradiction for `CheeseyVegetableTopping` (a cheese topping and a
  vegetable topping, which are declared disjoint). It does not flag `IceCream`.

The generated TypeScript computes the prototype rulebook cell for cell the same as `compile-rulebook`: 92,157 of 92,157 cells.

**Why, construct by construct.** The importer holds three kinds of axiom in its tables or as rows a formula reads:
named subclass axioms, disjoint classes (796 axioms), and property axioms (inverse, domain, range, subproperty,
transitive). Anything with a class expression is kept, unchanged, as Turtle in `ERBOntologyAxioms`. The reasoning reads
some of that Turtle as definitions: an `owl:equivalentClass` of named classes plus at most one restriction (some value of
a named class, a value, or a minimum count). It reads nothing else from it.

| Construct in Pizza | Axioms | What the tool does today | Questions HermiT answers yes that it leaves not known |
|---|---|---|---|
| `SubClassOf` ∃ restriction on a class (Margherita has some MozzarellaTopping; a topping has some Hot spiciness) | 147 | Kept as Turtle; no formula reads it. A definition that counts links has no link to count for a class's anonymous filler | 40 (CheeseyPizza 22, MeatyPizza 9, SpicyTopping 5, SpicyPizza 4) |
| `SubClassOf` hasValue (Napoletana's country is Italy) | 5 | Kept as Turtle; no formula reads it | 2 (RealItalianPizza) |
| Definition with a union (`VegetarianTopping`) | 1 | Kept as Turtle; no formula reads it | 37 |
| Definition with a minimum count (`InterestingPizza`, ≥ 3 toppings) | 1 | Read as a formula as published. With the prototypes it is a reasoning gap, because the individuals are no longer all declared distinct (`owl:AllDifferent` covers only the countries) | 20 |
| Definition with a complement (`NonVegetarianPizza`, `VegetarianPizza`) | 2 | Kept as Turtle; no formula reads it | 22 |
| Definition with a universal restriction (`VegetarianPizzaEquivalent1` and `2`, `ThinAndCrispyPizza`) | 3 | Kept as Turtle; no formula reads it | 22 |
| `SubClassOf` ∀ restriction: the closure axioms (∀ of a union: what a named pizza's toppings can only be), and RealItalianPizza's base | 22 + 1 | Kept as Turtle; no formula reads it | needed by the vegetarian classes as well as their definitions |
| Definition with a nested restriction (`SpicyPizzaEquivalent`: some topping that has some Hot spiciness) | 1 | Kept as Turtle; no formula reads it. The definition shape allows only a named filler | 4 |
| An unsatisfiable subject (`CheeseyVegetableTopping`) | | The contradiction is flagged; no class is concluded from it | 3 |
| Domain of `hasTopping` applied to a class's ∃ restriction (`IceCream`) | | Domain and range are read only for links between individuals | (IceCream is unsatisfiable to HermiT, not flagged here) |
| Enumeration (`Country` ≡ oneOf), covering union (`Spiciness`), functional and inverse-functional properties | 1, 1, 7 | Kept as Turtle, or held with no formula (`ERBReasoningGaps`) | none of the 445 |
| Definitions read as formulas: CheeseyPizza, MeatyPizza, SpicyPizza, RealItalianPizza, SpicyTopping (and InterestingPizza as published) | 5 (6 as published) | `Is<Class>ByDefinition` over link rows | these fire only on stated links, and Pizza states none |

Each question is counted once, under the first thing that stops it: the target's definition if it is not read, otherwise
what the subject's side would have to supply. Many questions need more than one construct; the vegetarian classes, for
example, also need the closure axioms. `results.json` lists every not-known question with its reason, and every axiom
with what the tool did with it.

**What the tool would need, briefly:**

1. An anonymous filler row for each ∃ or hasValue restriction on a class, so the definitions it already reads
   have a link to count. Before the prototypes are counted, this is the step that would reach most pizza questions.
2. The "member of a disjunct, so a member of the union" direction of a union definition (an `OR`).
3. Universal restrictions, closure axioms and complements, which need reasoning by cases, as `schema-alc/` does by hand.
4. A filler that is itself a class expression (`SpicyPizzaEquivalent`).
5. Language tags on literals, and the published header, kept through the round trip. And provenance that names the
   class's own row.

What this test does not show: the prototypes are a reduction the script adds, not something the tool does, and both
results are reported. RDF/XML was turned into Turtle by rdflib before the tool read it; whether the tool reads RDF/XML
directly was not tried. Only `compile-rulebook` and the generated TypeScript computed the rulebooks, not Postgres. The
construct attribution is the script's reading of the file, not a proof of what each question minimally needs.

**How it was run (2026-12-23).** No `python3` on the machine had `owlready2` and no `java` was on the PATH, so
`pizza/run.py` stopped before HermiT. Both tests were run with:

```bash
/usr/local/bin/python3 -m venv --system-site-packages <scratch>/venv && <scratch>/venv/bin/pip install owlready2
PATH="<scratch>/venv/bin:/opt/homebrew/opt/openjdk@21/bin:$PATH" python3 pizza-imported/run.py
```

`pizza/run.py` passed on the same setup that day: 253 of 253 and 192 of 192.

Tools: `ontology-to-rulebook` v2026.12.23.0012, `rulebook-to-ontology` v2026.12.23.0009, `compile-rulebook`
v2026.12.15.1409, `rulebook-to-typescript` v2026.12.20.0412, HermiT 1.3.8.1099 (from owlready2 0.51, on OpenJDK 21). The
generated rulebooks, the Turtle files and the downloaded `pizza.owl` are written to `generated/`, which is not committed.
