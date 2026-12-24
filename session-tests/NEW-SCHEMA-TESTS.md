# Text for the session-tests README: four more schema-level tests (2026-12-23)

For merging into `session-tests/README.md` (a row each in "Results", a paragraph each in "How each test works", and the lines under "Limits" that say what is still not covered) and the "Limits" row of `FINDINGS.md` ("Not tested at schema level: inverse properties, number restrictions, property chains and datatypes"). Nothing outside `session-tests/` was edited.

## Rows for "Results (2026-12-23)"

| Test | Questions | Agree with HermiT | Rulebook | TypeScript, cell by cell |
|---|---|---|---|---|
| [`schema-inverse/`](schema-inverse/) | 25 (5 classes, every ordered pair) | 25 of 25 | 22,618 rows, 140,296 formula cells | 140,296 of 140,296 |
| [`schema-number/`](schema-number/) | 36 (6 classes, every ordered pair) | 36 of 36 | 36,472 rows, 197,949 formula cells | 197,949 of 197,949 |
| [`schema-chain/`](schema-chain/) | 100 (10 classes, every ordered pair) | 100 of 100 | 25,276 rows, 107,661 formula cells | 107,661 of 107,661 |
| [`schema-datatype/`](schema-datatype/) | 81 (9 classes, every ordered pair) | 81 of 81 | 66,176 rows, 335,156 formula cells | 335,156 of 335,156 |

Soundness and completeness, counted apart (a "yes" is "C is a subclass of D"; the identical pairs, which are always yes, are included in the first count and left out of the second):

| Test | HermiT yes | Rulebook yes that HermiT does not say (soundness) | HermiT yes that the rulebook does not say (completeness) | Yes between different classes |
|---|---|---|---|---|
| `schema-inverse` | 10 | 0 of 10 | 0 of 10 | 5 of 5 |
| `schema-number` | 12 | 0 of 12 | 0 of 12 | 6 of 6 |
| `schema-chain` | 28 | 0 of 28 | 0 of 28 | 18 of 18 |
| `schema-datatype` | 28 | 0 of 28 | 0 of 28 | 19 of 19 |

Unsatisfiable classes match in all four: `TeenParent`; `Broken`; `LooseWheel`; `TeenVoter` and `CappedTopper`.
Each run takes about one and a half to two and a half minutes (the compile step is most of it). Tools as in the table above, run 2026-12-23:
`compile-rulebook` v2026.12.15.1409, `rulebook-to-typescript` v2026.12.20.0412, HermiT 1.3.8.1099.

## Paragraphs for "How each test works"

All four follow the five steps above, with the schema in `axioms.json` and the OWL given to HermiT (`ontology.ofn`) written from it by the same script, never by hand. Each also asks HermiT, on its own and not in the rulebook, what the new construct was worth: the same axioms with it left out (`ontology-without-*.ofn`). The `results.json` of each says which answers disappear.

### schema-inverse

Disjunction, negation, "some" and "only" restrictions on a property and on its inverse (`hasChild InverseOf hasParent`), by one row per combination of classes, as `schema-alc` (32 rows for 5 classes). The inverse is a row of its own (`InverseAxioms`). A link by `hasChild` from one combination to another is also a link by `hasParent` the other way, so it has to satisfy the "only" axioms of both properties: for each pair of combinations and "only" axiom there is a row for each direction, and a formula says whether it applies, by looking for the pair of properties among the inverse rows. Reasoning then goes round by round as in `schema-alc`.

`Parent SubClassOf Adult` is not stated anywhere. Every `Parent` has some `Child`; every `Child` has parents only among the `Adult`s, which constrains the parent of the child, through the inverse. So `TeenParent` (a `Minor`, which is disjoint from `Adult`, and a `Parent`) is unsatisfiable. Without the inverse declaration HermiT entails neither (`Parent SubClassOf Adult`, `TeenParent` unsatisfiable): they are the three subsumptions listed in `results.json`.

### schema-number

Qualified "min", "max" and "exactly" restrictions on one property (`hasMember`), a clause and one "only" axiom. A type is a combination of classes as above. What a combination needs from its successors is a choice of how many to have in each "cell" (a combination of the two classes the counting axioms mention: 4 cells), 0, 1 or 2 each: 81 rows ("vectors"). Formulas count the successors a vector puts in each axiom's filler and compare the count with n; which cells have a surviving successor type is recomputed in each round; and a combination survives when some vector breaks no axiom that applies to it and asks only for cells with a successor. Vectors are checked once for each combination of the axioms' subject classes ("profile"), not once for each type.

`Broken` (at least 2 `Dev`, at most 1 `Dev`) is unsatisfiable. `Squad SubClassOf Strained` is not stated: a `Squad` has exactly two members, at least two of them `Dev` and at least one `Tester`, so the `Tester` has to be one of the two `Dev`; `Dev and Tester` is `Overworked`, and anything with an `Overworked` member is `Strained`. Without the counting axioms HermiT entails none of the six subsumptions.

### schema-chain

Subclass, conjunction, disjointness and "some" on either side (`schema-el`), with a sub-property (`mountedOn SubPropertyOf partOf`), a chain (`partOf o locatedIn SubPropertyOf locatedIn`) and a transitive property (`partOf`, written in the rulebook as the chain `partOf o partOf SubPropertyOf partOf`). Two more kinds of rule row are applied round by round: a link by a sub-property is a link by the property above it; a link by the first property of a chain from C to D and a link by the second from D to E is a link by the third from C to E. 8 rounds; nothing new from round 6.

`Spoke SubClassOf CarPart` needs the transitivity (a spoke is part of a wheel, a wheel of a car); `Axle SubClassOf CarPart` needs the sub-property as well; `Wheel SubClassOf Garaged` needs the chain (a wheel is part of a car that is located in a garage); `Spoke SubClassOf Garaged` needs both. `LooseWheel` (a `Wheel` that is `Outdoor`, disjoint from `Garaged`) is unsatisfiable only through the chain. Without the role axioms HermiT drops 13 subsumptions, `LooseWheel`'s unsatisfiability among them.

### schema-datatype

Integer ranges on data properties: "`age` some integer in [18, unbounded)", "`grade` only integer in [0, 60]", with `age` functional and `grade` not. One row per combination of 9 classes (512). For each combination and data property, formulas collect the ranges that apply and intersect them with `MAXIFS` and `MINIFS`: for a functional property every range (some and only) has to share one value; for another property each "some" range has to meet the intersection of the "only" ranges. A combination whose ranges are empty is struck out.

`Voter SubClassOf Adult` is not stated (age at least 21 against "age at least 18 is an `Adult`"). `TeenVoter` (age 13 to 17 and at least 21) is unsatisfiable only because `age` is functional; `CappedTopper` (some grade 90 to 100, only grades up to 60) is unsatisfiable with or without that. HermiT without the functional declaration finds only `CappedTopper`.

## Lines for "Limits"

- **Number of classes.** The first three of these reason by cases over combinations of classes, so they stay at 5, 6 and 9 classes (32, 64 and 512 rows of combinations). `schema-chain` has no such enumeration (10 classes). The first runs of `schema-inverse` with 6 classes (64 combinations, 87,766 rows) took 22 minutes to compile; 5 classes took about 1.5 minutes.
- **`schema-inverse`** covers inverse pairs between two properties, with "some" and "only" on either; a property that is its own inverse (symmetric) is written for in the script and not run. It has no number restrictions, no sub-properties and no "inverse of a property in a chain".
- **`schema-number`** covers one property, "min", "max" and "exactly" with n up to 2 (the vector rows count up to the largest "min"), and fillers that are a class, its complement or everything. Not covered: several properties with counts, counts above 2, more than two counted classes (the cells double with each), a count together with an inverse or a chain, and functional properties written as "max 1".
- **`schema-chain`** is the EL fragment with role inclusions (the one for which the completion rules are known to be complete), with no negation. A chain with a "only" restriction (which needs the restriction pushed down the chain) is not covered, nor are chains of more than two properties, a property that is both transitive and the target of a chain with another property, symmetric or reflexive properties, or domain and range axioms.
- **`schema-datatype`** covers integer ranges only (unbounded is written as plus or minus a billion in the rulebook; the script refuses an axiom with a bound near it), one functional and one non-functional property, no object properties and no individuals. Strings, decimals, dates, enumerated values, a data property with a link to another class, and "has value" are not covered.
- **Not shown by an ablation of the rulebook itself.** Each construct's worth is shown by HermiT on the OWL without it; the rulebooks were not rebuilt without the rows for it, so there is no run showing the rulebook's answers change when its inverse, chain, counting or functional rows are removed.
- **The methods are complete for these fragments by argument, not by proof here.** For inverse (a type that is not dead has a compatible surviving type for each "some", in the greatest fixed point), for counting (a choice of successors by cell is exactly what a node needs; successors are independent), for chains (the completion rules of EL with role inclusions) and for datatype (ranges of one integer property are independent of everything else). The runs agree with HermiT on every question; a different schema might expose a gap in the argument.
- **Not covered by any of the four:** nominals, number restrictions together with inverse properties or chains, role disjointness, reflexivity, `owl:sameAs`, keys, datatypes other than integer.
