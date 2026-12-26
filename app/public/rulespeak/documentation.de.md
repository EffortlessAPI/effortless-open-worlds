# 📘 Effortless Open Worlds — Dokumentation

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Deklarative Geschäftsregeln, aus dem Regelbuch gerendert. Jede Aussage
> unten drückt eine Wahrheit der Geschäftsdomäne aus — sie ist weder eine
> Prozedur noch ein Imperativ. Die Formeln des Regelbuchs sind die einzige
> Quelle der Wahrheit; dieses Dokument ist ihre klarsprachliche Lesart.

## 1 Geschäftsvokabular

_Beispieldaten werden nicht angezeigt: the formula simulator failed to run: timed out. Es wird kein Wert angezeigt statt eines möglicherweise falschen._

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Ein definiertes Attribut. | _Display name of the graph._ |
| World ID | Ein definiertes Attribut. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | Ein definiertes Attribut. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | Ein definiertes Attribut. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | Ein definiertes Attribut. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | Ein definiertes Attribut. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Ein definiertes Attribut. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Ein definiertes Attribut. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Ein definiertes Attribut. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Ein definiertes Attribut. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Ein definiertes Attribut. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Ein definiertes Attribut. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | Ein definiertes Attribut. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Ein definiertes Attribut. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Ein definiertes Attribut. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | Ein definiertes Attribut. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | Ein definiertes Attribut. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | Ein definiertes Attribut. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | Ein definiertes Attribut. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | Ein definiertes Attribut. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | Ein definiertes Attribut. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | Ein definiertes Attribut. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | Ein definiertes Attribut. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | Ein definiertes Attribut. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | Ein definiertes Attribut. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | Ein definiertes Attribut. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | Ein definiertes Attribut. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | Ein definiertes Attribut. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | Ein definiertes Attribut. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Ein definiertes Attribut. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | Ein definiertes Attribut. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | Ein definiertes Attribut. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | Ein definiertes Attribut. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | Ein definiertes Attribut. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast)._ |
| Name | Entspricht Label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Die Gesamtsumme von In Effect Unit über die mit dem Graph verbundenen Statements. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Die Gesamtsumme von Conclusion Unit über die mit dem Graph verbundenen Statements. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Die Gesamtsumme von Violation Unit über die mit dem Graph verbundenen Disjoint Checks. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Wahr, wenn der Count of Violations 0 ist. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Die Gesamtsumme von Pending Unit über die mit dem Graph verbundenen Statements. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Wahr, wenn der Count of Pending Conclusions 0 ist. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Nach Priorität bestimmt: der No Conclusions Text, wenn der Count of Conclusions 0 ist; andernfalls eine leere Zeichenkette. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Die Gesamtsumme von Listed Off Unit über die mit dem Graph verbundenen Statements. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Wahr, wenn der Count of Facts to Add größer ist als 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Der kleinste Wert von Sort Order über die Statements des Graph, die Listed Off Unit sind. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Der größte Wert von Activation Seq über die mit dem Graph verbundenen Statements. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Berechnet als der Max Activation Seq plus 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Der größte Wert von Sort Order über die Statements des Graph, die Listed Unit sind. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Berechnet als der Max Listed Sort Order plus 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Der größte Wert von Sort Order über die mit dem Graph verbundenen Statements. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | Der größte Wert von House Number Value über die mit dem Graph verbundenen Statements. | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | Berechnet als der Max House Number, wenn der Max House Number größer ist als 100, andernfalls 100 plus 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | Berechnet als der Max Sort Order plus 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Ein definiertes Attribut. | _The rule's name on the page._ |
| Explanation | Ein definiertes Attribut. | _The rule's one-line explanation on the page._ |
| Is Enabled | Ein definiertes Attribut. | _The rule's checkbox._ |
| Sort Order | Ein definiertes Attribut. | _Position in the rule list._ |
| Is Addition | Ein definiertes Attribut. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | Ein definiertes Attribut. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | Ein definiertes Attribut. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | Ein definiertes Attribut. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | Ein definiertes Attribut. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | Entspricht Label. | _Order 1. The rule's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Ein definiertes Attribut. | _The rule switch this kind belongs to._ |
| Wording | Ein definiertes Attribut. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Ein definiertes Attribut. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Entspricht Wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Wahr, wenn der zugehörige Rule des Firing Kind ist enabled. | _Order 1. Whether the owning rule is switched on._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Ein definiertes Attribut. | _The name the page shows._ |
| Kind | Ein definiertes Attribut. | _'individual' or 'class'._ |
| Sort Order | Ein definiertes Attribut. | _Position in the cast._ |
| Portrait | Ein definiertes Attribut. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Ein definiertes Attribut. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | Ein definiertes Attribut. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | Ein definiertes Attribut. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | Ein definiertes Attribut. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | Ein definiertes Attribut. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | Ein definiertes Attribut. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | Der Display Name des zugehörigen Portrait des Thing. | _Order 1. The name the portrait goes by._ |
| Portrait Page | Aus dem zugehörigen Portrait übernommen. | _Order 1. Where the portrait comes from._ |
| Portrait Image | Aus dem zugehörigen Portrait übernommen. | _Order 1. The picture itself._ |
| Name | Entspricht Label. | _Order 1. The thing's name._ |
| Node Key | Entspricht Thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Die Gesamtsumme von Parent Unit über die mit dem Thing verbundenen Statements. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Die Gesamtsumme von Grandparent Unit über die mit dem Thing verbundenen Statements. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Die Gesamtsumme von Ancestor Unit über die mit dem Thing verbundenen Statements. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Die Gesamtsumme von Place Unit über die mit dem Thing verbundenen Statements. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Die Gesamtsumme von Holds Unit über die mit dem Thing verbundenen Statements. | _Order 17. Holding facts about this thing._ |
| Count As Object | Die Gesamtsumme von Holds Unit über die mit dem Thing verbundenen Statements. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Wahr, wenn mindestens eines des Folgenden gilt: der Count As Subject größer ist als 0 oder der Count As Object größer ist als 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Nach Priorität bestimmt: eine leere Zeichenkette, wenn der Kind leer ist; „class“, wenn der Kind „class“ ist; „place“, wenn die Count As Place größer ist als 0; andernfalls „person“. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Ein definiertes Attribut. | _The name the portrait goes by._ |
| Page | Ein definiertes Attribut. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Ein definiertes Attribut. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Ein definiertes Attribut. | _Position in the credits._ |
| Name | Entspricht Display Name. | _Order 1. The portrait's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Ein definiertes Attribut. | _The portrait this name selects._ |
| Name | Entspricht Portrait Alias ID. | _Order 1. The alias._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Ein definiertes Attribut. | _The property's wording on the page._ |
| Property Kind | Ein definiertes Attribut. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Ein definiertes Attribut. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Ein definiertes Attribut. | _Offered in the page's Add fact form._ |
| Has One Current Value | Ein definiertes Attribut. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Ein definiertes Attribut. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Ein definiertes Attribut. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Ein definiertes Attribut. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Ein definiertes Attribut. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Ein definiertes Attribut. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Ein definiertes Attribut. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Ein definiertes Attribut. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | Ein definiertes Attribut. | _The class the domain rule gives this property's subject._ |
| Range Class | Ein definiertes Attribut. | _The class the range rule gives this property's object._ |
| Sort Order | Ein definiertes Attribut. | _Position in the Add fact form's property list._ |
| Value Node Label | Ein definiertes Attribut. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Ein definiertes Attribut. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Ein definiertes Attribut. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Ein definiertes Attribut. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Ein definiertes Attribut. | _Position of this property in the current-record summary._ |
| Value Formula | Ein definiertes Attribut. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | Ein definiertes Attribut. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | Entspricht Label. | _Order 1. The property's wording._ |
| Count of Stated Facts | Die Gesamtsumme von On Record Unit über die mit dem Property verbundenen Statements. | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Ein definiertes Attribut. | _inverse, subproperty, chain or disjoint._ |
| Property | Ein definiertes Attribut. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Ein definiertes Attribut. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Ein definiertes Attribut. | _The chain's second link._ |
| Through | Ein definiertes Attribut. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | Ein definiertes Attribut. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | Ein definiertes Attribut. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | Entspricht Property Axiom ID. | _Order 1. The axiom's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | Ein definiertes Attribut. | _The class in words._ |
| Meaning | Ein definiertes Attribut. | _What makes somebody or something one, in a sentence._ |
| Intersection of | Ein definiertes Attribut. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | Ein definiertes Attribut. | _The property the restriction is about._ |
| On Inverse | Ein definiertes Attribut. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | Ein definiertes Attribut. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | Ein definiertes Attribut. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | Ein definiertes Attribut. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | Ein definiertes Attribut. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | Ein definiertes Attribut. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | Ein definiertes Attribut. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | Ein definiertes Attribut. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | Ein definiertes Attribut. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | Ein definiertes Attribut. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | Ein definiertes Attribut. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | Ein definiertes Attribut. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | Ein definiertes Attribut. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | Ein definiertes Attribut. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | Ein definiertes Attribut. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | Ein definiertes Attribut. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | Ein definiertes Attribut. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | Ein definiertes Attribut. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | Ein definiertes Attribut. | _The order the definitions are listed in._ |
| Name | Entspricht Class Definition ID. | _Order 1. The definition's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | Ein definiertes Attribut. | _How the panel words the group._ |
| Description | Ein definiertes Attribut. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Ein definiertes Attribut. | _Position of the group in the panel._ |
| Name | Entspricht Label. | _Order 1. The group, as the panel words it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | Ein definiertes Attribut. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | Ein definiertes Attribut. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | Ein definiertes Attribut. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | Ein definiertes Attribut. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | Entspricht Pick Link ID. | _Order 1. The connection's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Ein definiertes Attribut. | _The graph the fact belongs to._ |
| Subject | Ein definiertes Attribut. | _What the fact describes._ |
| Property | Ein definiertes Attribut. | _How the subject connects to the object._ |
| Object Thing | Ein definiertes Attribut. | _The related thing, for an object or type property._ |
| Object Value | Ein definiertes Attribut. | _The literal value, for a datatype property._ |
| Is Listed | Ein definiertes Attribut. | _Shown in the page's fact list._ |
| Is Built in | Ein definiertes Attribut. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Ein definiertes Attribut. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | Ein definiertes Attribut. | _The fact's checkbox._ |
| Activation Seq | Ein definiertes Attribut. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Ein definiertes Attribut. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Aus dem zugehörigen Subject übernommen. | _Order 1. The subject's name._ |
| Property Label | Aus dem zugehörigen Property übernommen. | _Order 1. The property's wording._ |
| Object Label | Aus dem zugehörigen Object Thing übernommen. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Aus dem zugehörigen Property übernommen. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Wahr, wenn der zugehörige Property des Statement hat eine One Current Value. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Wahr, wenn der zugehörige Property des Statement ist ein Out of Ontology. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Aus dem zugehörigen Property übernommen. | _Order 1. The property's domain class._ |
| Property Range Class | Aus dem zugehörigen Property übernommen. | _Order 1. The property's range class._ |
| Literal Quote | Aus dem zugehörigen Graph übernommen. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Aus dem zugehörigen Graph übernommen. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Aus dem zugehörigen Graph übernommen. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Aus dem zugehörigen Graph übernommen. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Aus dem zugehörigen Graph übernommen. | _Order 6. List position of the next fact to add._ |
| Is Literal | Wahr, wenn der Object Thing leer ist. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Nach Priorität bestimmt: die Object Value, wenn der Object Thing leer ist; andernfalls der Object Label. | _Order 2. The object's name or the value._ |
| Name | Berechnet als der Subject Label, gefolgt von ein Leerzeichen, gefolgt von der Property Label, gefolgt von ein Leerzeichen, gefolgt von der Object Text. | _Order 3. The fact in words._ |
| Words | Berechnet als der Subject Label, gefolgt von ein Leerzeichen, gefolgt von der Property Label, gefolgt von ein Leerzeichen, gefolgt von die Literal Quote, gefolgt von die Object Value, gefolgt von die Literal Quote, gefolgt von der Literal Type Marker, gefolgt von die Property Datatype, wenn der Object Thing leer ist, andernfalls der Object Label. ⚠︎ mechanisch <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Nach Priorität bestimmt: der Built in Source Text, wenn das Kennzeichen „Is Built in“ gesetzt ist; andernfalls der User Source Text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Der größte Wert von Activation Seq über die mit dem Statement verbundenen Statements. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Wahr, wenn alles Folgende gilt: der Activation Seq größer ist als 0 und mindestens eines des Folgenden gilt: das Kennzeichen „Property Has One Current Value“ nicht gesetzt ist oder der Activation Seq der Latest Sibling Activation Seq ist. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Property is Out of Ontology“ nicht gesetzt ist; und mindestens eines des Folgenden gilt: das Kennzeichen „Property Has One Current Value“ nicht gesetzt ist oder der Activation Seq der Latest Sibling Activation Seq ist. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is in Effect When Stated“ gesetzt ist. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is on Record“ gesetzt ist; andernfalls 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Listed“ gesetzt ist; andernfalls 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is in Effect“ gesetzt ist; andernfalls 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Is Listed“ gesetzt ist und das Kennzeichen „Is in Effect“ nicht gesetzt ist; andernfalls 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Wahr, wenn alles Folgende gilt: der Listed Off Unit 1 ist und der Sort Order der Next Fact Sort Order ist. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Die Gesamtsumme von Fired in Round1 Unit über die mit dem Statement verbundenen Firings. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is in Effect“ gesetzt ist oder der Count of Firings in Round1 größer ist als 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Die Gesamtsumme von Fired in Round2 Unit über die mit dem Statement verbundenen Firings. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is in Effect“ gesetzt ist oder der Count of Firings in Round2 größer ist als 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Die Gesamtsumme von Fired in Round3 Unit über die mit dem Statement verbundenen Firings. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is in Effect“ gesetzt ist oder der Count of Firings in Round3 größer ist als 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is in Effect“ nicht gesetzt ist. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Holds“ gesetzt ist; andernfalls 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Conclusion“ gesetzt ist; andernfalls 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Nach Priorität bestimmt: 0, wenn das Kennzeichen „Is in Effect“ gesetzt ist; 1, wenn das Kennzeichen „Holds After Round1“ gesetzt ist; 2, wenn das Kennzeichen „Holds After Round2“ gesetzt ist; 3, wenn das Kennzeichen „Holds“ gesetzt ist; andernfalls 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „isAncestorOf“ ist; andernfalls 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „isParentOf“ ist; andernfalls 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „isGrandparentOf“ ist; andernfalls 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „attends“ ist; andernfalls 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | Nach Priorität bestimmt: die Object Value als Zahl interpretiert, wenn alles Folgende gilt: der Property „houseNumber“ ist und der In Effect Unit 1 ist; andernfalls 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | Der kleinste Wert von Round One Order Key über die Firings des Statement, die Round One Single Fired Unit sind. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Nach Priorität bestimmt: der Sort Order, wenn das Kennzeichen „Is in Effect“ gesetzt ist; 100000 plus der First Round One Order Key, wenn der First Round One Order Key größer ist als 0; der Concluded Round mal 1000000 plus der Sort Order, wenn das Kennzeichen „Holds“ gesetzt ist; andernfalls 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Der kleinste Wert von Order Key über die Firings des Statement, die Fired Unit sind. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Entspricht Subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Nach Priorität bestimmt: „literal|“, gefolgt von die Object Value, gefolgt von „|“, gefolgt von die Property Datatype, wenn der Object Thing leer ist; andernfalls der Object Thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Aus dem zugehörigen Object Thing übernommen. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Nach Priorität bestimmt: „value“, wenn der Object Thing leer ist; andernfalls der Object Thing Node Kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Aus dem zugehörigen Property übernommen. | _Order 1. The small label under a value node._ |
| Count of Violations As First | Die Gesamtsumme von Violation Unit über die mit dem Statement verbundenen Disjoint Checks. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Die Gesamtsumme von Violation Unit über die mit dem Statement verbundenen Disjoint Checks. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Wahr, wenn mindestens eines des Folgenden gilt: der Count of Violations As First größer ist als 0 oder der Count of Violations As Second größer ist als 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Die Gesamtsumme von Pending Unit über die mit dem Statement verbundenen Firings. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Nach Priorität bestimmt: 1, wenn der Count of Pending Firings größer ist als 0; andernfalls 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Ein definiertes Attribut. | _How the rule applies._ |
| Rule | Ein definiertes Attribut. | _The rule switch._ |
| Target | Ein definiertes Attribut. | _The fact this application concludes._ |
| First | Ein definiertes Attribut. | _The premise._ |
| Second | Ein definiertes Attribut. | _The second premise, for the property chain._ |
| Rule Enabled | Wahr, wenn der zugehörige Rule des Firing ist enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Aus dem zugehörigen Kind übernommen. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Aus dem zugehörigen Kind übernommen. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Aus dem zugehörigen Target übernommen. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Aus dem zugehörigen Target übernommen. | _Order 2. The concluded fact's property._ |
| Target Object Text | Aus dem zugehörigen Target übernommen. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Wahr, wenn der zugehörige Target des Firing ist eine Conclusion. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Aus dem zugehörigen Target übernommen. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Aus dem zugehörigen Target übernommen. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Aus dem zugehörigen Target übernommen. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Aus dem zugehörigen First übernommen. | _Order 3. The premise as the card quotes it._ |
| Second Words | Aus dem zugehörigen Second übernommen. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Wahr, wenn der zugehörige First des Firing ist in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Aus dem zugehörigen First übernommen. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Aus dem zugehörigen First übernommen. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Aus dem zugehörigen First übernommen. | _Order 2. The premise property's range class._ |
| First Sort Order | Aus dem zugehörigen First übernommen. | _Order 1. The premise's list position._ |
| Second is in Effect | Wahr, wenn der zugehörige Second des Firing ist in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Wahr, wenn der zugehörige First des Firing ist Holds After Round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Wahr, wenn der zugehörige Second des Firing ist Holds After Round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Wahr, wenn der zugehörige First des Firing ist Holds After Round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Wahr, wenn der zugehörige Second des Firing ist Holds After Round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Wahr, wenn der zugehörige First des Firing ist Holds. | _Order 16. Whether the premise holds._ |
| Second Holds | Wahr, wenn der zugehörige Second des Firing ist Holds. | _Order 16. Whether the second premise holds._ |
| Target Holds | Wahr, wenn der zugehörige Target des Firing ist Holds. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Aus dem zugehörigen Target übernommen. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Wahr, wenn der zugehörige Target des Firing ist ein Out of Ontology. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Wahr, wenn alles Folgende gilt: das Kennzeichen „Rule Enabled“ gesetzt ist und das Kennzeichen „Target Property is Out of Ontology“ nicht gesetzt ist. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Aus dem zugehörigen First übernommen. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Aus dem zugehörigen Second übernommen. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First is in Effect“ gesetzt ist; und mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second is in Effect“ gesetzt ist; andernfalls 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First Holds After Round1“ gesetzt ist; und mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second Holds After Round1“ gesetzt ist; andernfalls 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First Holds After Round2“ gesetzt ist; und mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second Holds After Round2“ gesetzt ist; andernfalls 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: der Fired in Round1 Unit 1 ist und der Second leer ist; andernfalls 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Berechnet als der First Sort Order mal 10 plus der Kind Sort Order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First Holds“ gesetzt ist; mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second Holds“ gesetzt ist; und das Kennzeichen „Target Holds“ nicht gesetzt ist; andernfalls 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Entspricht Fired in Round3 Unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Nach Priorität bestimmt: 1, wenn der Fired in Round1 Unit 1 ist; 2, wenn der Fired in Round2 Unit 1 ist; 3, wenn der Fired in Round3 Unit 1 ist; andernfalls 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Berechnet als der Round mal 1000000000000000 plus die First Snap Position mal 100000000 plus der Kind Sort Order mal 10000000 plus 0, wenn der Second leer ist, andernfalls die Second Snap Position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Wahr, wenn alles Folgende gilt: der Fired Unit 1 ist; das Kennzeichen „Target is Conclusion“ gesetzt ist; und der Order Key der Target First Fired Order Key ist. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Nach Priorität bestimmt: „Worked out by the “, gefolgt von der Kind Wording, gefolgt von „ from ““, gefolgt von der First Words, gefolgt von „”“, gefolgt von „ and ““, gefolgt von der Second Words, gefolgt von „”“, wenn mindestens eines des Folgenden gilt: der Kind „chain“ ist oder der Kind „transitive“ ist, andernfalls „ and ““, gefolgt von der First Property, gefolgt von „ has domain “, gefolgt von der First Property Domain Class, gefolgt von „”“, wenn der Kind „domain“ ist, andernfalls „ and ““, gefolgt von der First Property, gefolgt von „ has range “, gefolgt von der First Property Range Class, gefolgt von „”“, wenn der Kind „range“ ist, andernfalls „ and ““, gefolgt von der First Property, gefolgt von „ is a subproperty of “, gefolgt von der Target Property, gefolgt von „”“, gefolgt von ein Punkt, wenn das Kennzeichen „Is Chosen“ gesetzt ist; andernfalls eine leere Zeichenkette. ⚠︎ mechanisch <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Entspricht Firing ID. | _Order 1. The application's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Ein definiertes Attribut. | _The graph._ |
| Rule | Ein definiertes Attribut. | _The rule switch._ |
| First | Ein definiertes Attribut. | _The first link._ |
| Second | Ein definiertes Attribut. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Wahr, wenn der zugehörige Rule des Disjoint Check ist enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Wahr, wenn der zugehörige First des Disjoint Check ist Holds. | _Order 16. Whether the first link holds._ |
| Second Holds | Wahr, wenn der zugehörige Second des Disjoint Check ist Holds. | _Order 16. Whether the second link holds._ |
| Subject Label | Aus dem zugehörigen First übernommen. | _Order 2. The person recorded with both links._ |
| Object Label | Aus dem zugehörigen First übernommen. | _Order 2. The other person._ |
| Second Object Label | Aus dem zugehörigen Second übernommen. | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | Aus dem zugehörigen First übernommen. | _The kind of fact the first fact is._ |
| Second Property | Aus dem zugehörigen Second übernommen. | _The kind of fact the second fact is._ |
| Is About Classes | Wahr, wenn alles Folgende gilt: der First Property einen Wert hat und der First Property der Second Property ist. | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Rule Enabled“ gesetzt ist; das Kennzeichen „First Holds“ gesetzt ist; und das Kennzeichen „Second Holds“ gesetzt ist; andernfalls 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Nach Priorität bestimmt: „Contradiction found. “, gefolgt von der Subject Label, gefolgt von „ is recorded as both “, gefolgt von der Object Label, gefolgt von „ and “, gefolgt von der Second Object Label, gefolgt von „, which are disjoint. Check those facts and the selected disjoint rule.“, wenn das Kennzeichen „Is About Classes“ gesetzt ist, andernfalls „Contradiction found. “, gefolgt von der Subject Label, gefolgt von „ is recorded as both parent and spouse of “, gefolgt von der Object Label, gefolgt von „. Check those facts and the selected disjoint rule.“, wenn der Violation Unit 1 ist; andernfalls eine leere Zeichenkette. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Entspricht Disjoint Check ID. | _Order 1. The check's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Ein definiertes Attribut. | _The vocabulary's name._ |
| Namespace | Ein definiertes Attribut. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Ein definiertes Attribut. | _Where the vocabulary is described._ |
| Sort Order | Ein definiertes Attribut. | _Position in the list._ |
| Name | Entspricht Label. | _Order 1. The vocabulary's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Ein definiertes Attribut. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Ein definiertes Attribut. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Ein definiertes Attribut. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Ein definiertes Attribut. | _The outside vocabulary._ |
| Local Name | Ein definiertes Attribut. | _The outside term's name within its vocabulary._ |
| Sort Order | Ein definiertes Attribut. | _Position in the list._ |
| Namespace | Aus dem zugehörigen Vocabulary übernommen. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Aus dem zugehörigen Thing übernommen. | _Order 1. The thing's name._ |
| Property Label | Aus dem zugehörigen Property übernommen. | _Order 1. The property's wording._ |
| Curie | Berechnet als der Vocabulary, gefolgt von „:“, gefolgt von die Local Name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Nach Priorität bestimmt: der Property Label, wenn der Thing leer ist; andernfalls der Thing Label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Berechnet als der Term Label, gefolgt von ein Leerzeichen, gefolgt von die Relation, gefolgt von ein Leerzeichen, gefolgt von die Curie. | _Order 3. The link in words._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Ein definiertes Attribut. | _The question in words._ |
| Subject | Ein definiertes Attribut. | _What the question asks about._ |
| Property | Ein definiertes Attribut. | _The link or kind asked about (isA for "is a")._ |
| Object | Ein definiertes Attribut. | _The thing or class asked about._ |
| Expected | Ein definiertes Attribut. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Ein definiertes Attribut. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Ein definiertes Attribut. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Ein definiertes Attribut. | _Position in the list._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Ein definiertes Attribut. | _The graph._ |
| Label | Ein definiertes Attribut. | _The button's text._ |
| Note | Ein definiertes Attribut. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Ein definiertes Attribut. | _Position among the buttons._ |
| Button Group | Ein definiertes Attribut. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Ein definiertes Attribut. | _Drawn as the filled button._ |
| Fact Baseline | Ein definiertes Attribut. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Ein definiertes Attribut. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Ein definiertes Attribut. | _Clears the selected node or line._ |
| Clears Form Message | Ein definiertes Attribut. | _Clears the Add fact form's message._ |
| Everyone Leaves | Ein definiertes Attribut. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | Ein definiertes Attribut. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | Entspricht Label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Wahr, wenn der zugehörige Graph des Scenario hat einen Facts to Add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Wahr, wenn mindestens eines des Folgenden gilt: die Fact Baseline nicht „next“ ist oder das Kennzeichen „Graph Has Facts to Add“ gesetzt ist. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Ein definiertes Attribut. | _The button._ |
| Subject | Ein definiertes Attribut. | _The subject whose facts change._ |
| Property | Ein definiertes Attribut. | _The property whose facts change._ |
| Object Key | Ein definiertes Attribut. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Ein definiertes Attribut. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Ein definiertes Attribut. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Ein definiertes Attribut. | _Order of the change within the button._ |
| Name | Entspricht Scenario Fact Change ID. | _Order 1. The change's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Ein definiertes Attribut. | _The button._ |
| Rule | Ein definiertes Attribut. | _The rule switch._ |
| Is Enabled | Ein definiertes Attribut. | _The state the button puts the switch in._ |
| Name | Entspricht Scenario Rule Setting ID. | _Order 1. The setting's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Ein definiertes Attribut. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Ein definiertes Attribut. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Ein definiertes Attribut. | _The key of the pick, by its kind._ |
| Is on | Ein definiertes Attribut. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Entspricht Scenario Pick ID. | _Order 1. The row's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | Ein definiertes Attribut. | _The scenario._ |
| Thing | Ein definiertes Attribut. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Entspricht Scenario Departure ID. | _Order 1. The row's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Ein definiertes Attribut. | _The layout: 'default' or 'subject-details'._ |
| Node Key | Ein definiertes Attribut. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Ein definiertes Attribut. | _Horizontal position._ |
| Y | Ein definiertes Attribut. | _Vertical position._ |
| Name | Entspricht Node Layout ID. | _Order 1. The position's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Ein definiertes Attribut. | _Order in which slots are used._ |
| X | Ein definiertes Attribut. | _Horizontal position._ |
| Y | Ein definiertes Attribut. | _Vertical position._ |
| Name | Entspricht Layout Slot ID. | _Order 1. The slot's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Ein definiertes Attribut. | _The string._ |
| Name | Entspricht Page Text ID. | _Order 1. The string's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | Ein definiertes Attribut. | _The string._ |
| Name | Entspricht World Text ID. | _Order 1. The string's key._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Ein definiertes Attribut. | _The engine's name in the switcher._ |
| Substrate | Ein definiertes Attribut. | _The conformance harness's name for this substrate._ |
| Is Default | Ein definiertes Attribut. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Ein definiertes Attribut. | _What computes the page on this engine._ |
| Sort Order | Ein definiertes Attribut. | _Position in the switcher._ |
| Name | Entspricht Label. | _Order 1. The engine's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Ein definiertes Attribut. | _The tool's name._ |
| Adds | Ein definiertes Attribut. | _What it adds, for this form of the rulebook._ |
| Href | Ein definiertes Attribut. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Ein definiertes Attribut. | _The link's text._ |
| Sort Order | Ein definiertes Attribut. | _Position in the panel._ |
| Form | Ein definiertes Attribut. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Entspricht Label. | _Order 1. The tool's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | Ein definiertes Attribut. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Ein definiertes Attribut. | _The stop's name._ |
| Chip Label | Ein definiertes Attribut. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Ein definiertes Attribut. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Ein definiertes Attribut. | _What a reader can add at this stop._ |
| Editor Path | Ein definiertes Attribut. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | Ein definiertes Attribut. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Ein definiertes Attribut. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Ein definiertes Attribut. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | Entspricht Label. | _Order 1. The stop's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | Ein definiertes Attribut. | _The group's heading in the street's settings._ |
| Description | Ein definiertes Attribut. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Ein definiertes Attribut. | _Order of the groups in the street's settings._ |
| Name | Entspricht Label. | _Order 1. The group's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | Ein definiertes Attribut. | _How the page words the drawing._ |
| Description | Ein definiertes Attribut. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | Ein definiertes Attribut. | _The group of the street's settings it is listed under._ |
| Switch Field | Ein definiertes Attribut. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | Ein definiertes Attribut. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | Ein definiertes Attribut. | _Position in the street's settings._ |
| Name | Entspricht Label. | _Order 1. The drawing, as the page words it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | Ein definiertes Attribut. | _The world's name, as home offers it._ |
| Description | Ein definiertes Attribut. | _What the world is, in a sentence a person reads before picking it._ |
| File | Ein definiertes Attribut. | _The world file, relative to the project's worlds folder._ |
| Is Default | Ein definiertes Attribut. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | Ein definiertes Attribut. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | Ein definiertes Attribut. | _Position among the worlds offered._ |
| World Type | Ein definiertes Attribut. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | Entspricht Label. | _Order 1. The world's name._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Ein definiertes Attribut. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Ein definiertes Attribut. | _The name the version was saved under; blank when it was given none._ |
| Hash | Ein definiertes Attribut. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Ein definiertes Attribut. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | Ein definiertes Attribut. | _The version the rows were changed from when this one was saved._ |
| Engine | Ein definiertes Attribut. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | Ein definiertes Attribut. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | Ein definiertes Attribut. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | Ein definiertes Attribut. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Ein definiertes Attribut. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Berechnet als „v“, gefolgt von der Number. | _Order 1. The version as the Versions page names it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Ein definiertes Attribut. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Ein definiertes Attribut. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Ein definiertes Attribut. | _The order of this row inside its change._ |
| Table Name | Ein definiertes Attribut. | _The table whose row was changed._ |
| Row Key | Ein definiertes Attribut. | _The key of the row that was changed._ |
| Before JSON | Ein definiertes Attribut. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Ein definiertes Attribut. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Ein definiertes Attribut. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Ein definiertes Attribut. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Ein definiertes Attribut. | _When the change was made._ |
| Name | Berechnet als die Table Name, gefolgt von ein Leerzeichen, gefolgt von der Row Key. | _Order 1. The row as the list of edits names it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Ein definiertes Attribut. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Ein definiertes Attribut. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Ein definiertes Attribut. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Ein definiertes Attribut. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Ein definiertes Attribut. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Ein definiertes Attribut. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Ein definiertes Attribut. | _Display order in lists and reports._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Ein definiertes Attribut. | _The table this field belongs to._ |
| Field Name | Ein definiertes Attribut. | _The field name as it appears in the rulebook schema._ |
| Field Type | Ein definiertes Attribut. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Ein definiertes Attribut. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Ein definiertes Attribut. | _True for the field that identifies a row of its table._ |
| Description | Ein definiertes Attribut. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Ein definiertes Attribut. | _Human-readable name shown in the editor._ |
| Description | Ein definiertes Attribut. | _What this role is for and who typically holds it._ |
| Default CRUD | Ein definiertes Attribut. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Ein definiertes Attribut. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Ein definiertes Attribut. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Ein definiertes Attribut. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Ein definiertes Attribut. | _Display order._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Ein definiertes Attribut. | _The email address the user signs in with. Unique._ |
| Display Name | Ein definiertes Attribut. | _Name shown in the application._ |
| ERB Role | Ein definiertes Attribut. | _The role this user holds._ |
| External User ID | Ein definiertes Attribut. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Ein definiertes Attribut. | _False disables the account without deleting its history._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Ein definiertes Attribut. | _The role this override belongs to._ |
| ERB Table | Ein definiertes Attribut. | _The table being overridden._ |
| CRUD | Ein definiertes Attribut. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Ein definiertes Attribut. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Ein definiertes Attribut. | _The role this override belongs to._ |
| ERB Field | Ein definiertes Attribut. | _The field being overridden._ |
| CRUD | Ein definiertes Attribut. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Ein definiertes Attribut. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Ein definiertes Attribut. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Ein definiertes Attribut. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Ein definiertes Attribut. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Ein definiertes Attribut. | _What this variable represents and where its value ultimately comes from._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Ein definiertes Attribut. | _Package name shown in the report._ |
| Description | Ein definiertes Attribut. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Ein definiertes Attribut. | _The build phase this package is mainly delivered in._ |
| Sort Order | Ein definiertes Attribut. | _Display order._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Ein definiertes Attribut. | _Epic name shown in the report._ |
| Description | Ein definiertes Attribut. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Ein definiertes Attribut. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Ein definiertes Attribut. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Ein definiertes Attribut. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Ein definiertes Attribut. | _The package this epic is sold as part of._ |
| Sort Order | Ein definiertes Attribut. | _Display order within the package._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Ein definiertes Attribut. | _Feature name._ |
| ERB Epic | Ein definiertes Attribut. | _The epic this feature belongs to._ |
| ERB Package | Ein definiertes Attribut. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Ein definiertes Attribut. | _Display order within the epic._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Ein definiertes Attribut. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Ein definiertes Attribut. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Ein definiertes Attribut. | _Display order from easiest to hardest._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Ein definiertes Attribut. | _Discipline name._ |
| Share Percent | Ein definiertes Attribut. | _Percentage of every price attributed to this discipline._ |
| Description | Ein definiertes Attribut. | _What this discipline covers._ |
| Client Visible | Ein definiertes Attribut. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Ein definiertes Attribut. | _Display order._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Ein definiertes Attribut. | _Ordinal of this phase in the plan._ |
| Title | Ein definiertes Attribut. | _Phase name shown in the report._ |
| Description | Ein definiertes Attribut. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Ein definiertes Attribut. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Ein definiertes Attribut. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Ein definiertes Attribut. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Ein definiertes Attribut. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Ein definiertes Attribut. | _Planned duration in months._ |
| Phase Kind | Ein definiertes Attribut. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Ein definiertes Attribut. | _True for the single phase this document is asking for._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Ein definiertes Attribut. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Ein definiertes Attribut. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Ein definiertes Attribut. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Ein definiertes Attribut. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Ein definiertes Attribut. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Ein definiertes Attribut. | _The phase this story is delivered in._ |
| ERB Epic | Ein definiertes Attribut. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Ein definiertes Attribut. | _The feature this story implements._ |
| ERB Effort Class | Ein definiertes Attribut. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Ein definiertes Attribut. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Ein definiertes Attribut. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Ein definiertes Attribut. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Ein definiertes Attribut. | _The note shown when the story needs new modelling._ |
| Roadblock | Ein definiertes Attribut. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Ein definiertes Attribut. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Ein definiertes Attribut. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Ein definiertes Attribut. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Ein definiertes Attribut. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Ein definiertes Attribut. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Ein definiertes Attribut. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Ein definiertes Attribut. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Ein definiertes Attribut. | _The story this criterion belongs to._ |
| Criterion | Ein definiertes Attribut. | _The testable statement._ |
| Sort Order | Ein definiertes Attribut. | _The order criteria are read in._ |
| Depends on Criterion | Ein definiertes Attribut. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Ein definiertes Attribut. | _True once the client has accepted this criterion as met._ |
| Accepted At | Ein definiertes Attribut. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Ein definiertes Attribut. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Ein definiertes Attribut. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Ein definiertes Attribut. | _Heading override; blank keeps the shipped heading._ |
| Body | Ein definiertes Attribut. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Ein definiertes Attribut. | _replace, append or prepend; default append._ |
| Sort Order | Ein definiertes Attribut. | _Order within a section key._ |
| Client Visible | Ein definiertes Attribut. | _False hides this row from the client-facing document._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Ein definiertes Attribut. | _When this status was recorded._ |
| ERB Build Phase | Ein definiertes Attribut. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Ein definiertes Attribut. | _How many stories were in scope._ |
| Criteria Total | Ein definiertes Attribut. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Ein definiertes Attribut. | _Of those, how many were accepted._ |
| Units Total | Ein definiertes Attribut. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Ein definiertes Attribut. | _Units of work accepted._ |
| Accepted Percent | Ein definiertes Attribut. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Ein definiertes Attribut. | _What changed, for example criterion acc-01-a accepted._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Ein definiertes Attribut. | _The story that has the prerequisite._ |
| Depends on Story | Ein definiertes Attribut. | _The story it needs first._ |
| Note | Ein definiertes Attribut. | _Why the dependency exists, when it is not obvious._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Ein definiertes Attribut. | _The line as the customer reads it._ |
| Description | Ein definiertes Attribut. | _What it covers._ |
| Kind | Ein definiertes Attribut. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Ein definiertes Attribut. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Ein definiertes Attribut. | _The amount of a fixed line._ |
| Percent | Ein definiertes Attribut. | _The percent of a percent line, 0 to 100._ |
| Hours | Ein definiertes Attribut. | _The hours of an hourly line._ |
| Hourly Rate | Ein definiertes Attribut. | _The rate of an hourly line._ |
| Recurrence | Ein definiertes Attribut. | _one-time, monthly or yearly._ |
| Yearly Amount | Ein definiertes Attribut. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Ein definiertes Attribut. | _True lets the customer leave the line out._ |
| Is Included by Default | Ein definiertes Attribut. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Ein definiertes Attribut. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Ein definiertes Attribut. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Ein definiertes Attribut. | _Display order._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Ein definiertes Attribut. | _The tier as the customer reads it._ |
| Minimum Amount | Ein definiertes Attribut. | _The discountable total at which the tier starts._ |
| Percent | Ein definiertes Attribut. | _The discount, 0 to 100._ |
| Sort Order | Ein definiertes Attribut. | _Display order._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Ein definiertes Attribut. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Ein definiertes Attribut. | _How the app shows this person._ |
| App Role | Ein definiertes Attribut. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Ein definiertes Attribut. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Entspricht Display Name. | _Order 1. Display label for this person._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Ein definiertes Attribut. | _How the app shows the role._ |
| Description | Ein definiertes Attribut. | _What someone holding it does._ |
| Name | Entspricht Title. | _Order 1. Display label for this role._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Ein definiertes Attribut. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Ein definiertes Attribut. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Ein definiertes Attribut. | _The SQL._ |
| SQL Target | Ein definiertes Attribut. | _Empty or Postgres._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Entspricht Label. | _Order 1. The world as it is named._ |
| Label | Ein definiertes Attribut. | _The world's name, as its owner sees it at home._ |
| App User | Ein definiertes Attribut. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Ein definiertes Attribut. | _When the world was made._ |
| Started From | Ein definiertes Attribut. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 Faktentypen

- ein **Firing Kind** verweist auf genau ein **Rule**
- ein **Thing** kann auf ein **Portrait** verweisen
- eine **Portrait Aliase** verweist auf genau ein **Portrait**
- ein **Property** kann auf ein **Thing** verweisen
- ein **Property Axiom** verweist auf genau ein **Firing Kind**
- ein **Property Axiom** verweist auf genau ein **Property**
- eine **Class Definition** kann auf ein **Property** verweisen
- ein **Statement** verweist auf genau ein **Graph**
- ein **Statement** verweist auf genau ein **Thing**
- ein **Statement** verweist auf genau ein **Property**
- ein **Firing** verweist auf genau ein **Firing Kind**
- ein **Firing** verweist auf genau ein **Rule**
- ein **Firing** verweist auf genau ein **Statement**
- ein **Disjoint Check** verweist auf genau ein **Graph**
- ein **Disjoint Check** verweist auf genau ein **Rule**
- ein **Disjoint Check** verweist auf genau ein **Statement**
- ein **Vocabulary Link** kann auf ein **Thing** verweisen
- ein **Vocabulary Link** kann auf ein **Property** verweisen
- ein **Vocabulary Link** verweist auf genau ein **Vocabulary**
- eine **Competency Question** verweist auf genau ein **Thing**
- eine **Competency Question** verweist auf genau ein **Property**
- ein **Scenario** verweist auf genau ein **Graph**
- eine **Scenario Fact Change** verweist auf genau ein **Scenario**
- eine **Scenario Fact Change** verweist auf genau ein **Thing**
- eine **Scenario Fact Change** verweist auf genau ein **Property**
- ein **Scenario Rule Setting** verweist auf genau ein **Scenario**
- ein **Scenario Rule Setting** verweist auf genau ein **Rule**
- ein **Scenario Pick** verweist auf genau ein **Scenario**
- eine **Scenario Departure** verweist auf genau ein **Scenario**
- eine **Street Feature** kann auf ein **Street Feature Group** verweisen
- eine **Rulebook Version** kann auf ein **Engine** verweisen
- eine **Rulebook Version** kann auf ein **World** verweisen
- eine **ERB Table** kann auf ein **ERB Table** verweisen
- ein **ERB Field** kann auf ein **ERB Table** verweisen
- ein **ERB User** kann auf ein **ERB Role** verweisen
- eine **ERB Role Table Permission** kann auf ein **ERB Role** verweisen
- eine **ERB Role Table Permission** kann auf ein **ERB Table** verweisen
- eine **ERB Role Field Permission** kann auf ein **ERB Role** verweisen
- eine **ERB Role Field Permission** kann auf ein **ERB Field** verweisen
- eine **ERB Package** kann auf ein **ERB Build Phase** verweisen
- ein **ERB Epic** kann auf ein **ERB Package** verweisen
- eine **ERB Feature** kann auf ein **ERB Epic** verweisen
- eine **ERB Feature** kann auf ein **ERB Package** verweisen
- ein **ERB User Story** kann auf ein **ERB Build Phase** verweisen
- ein **ERB User Story** kann auf ein **ERB Epic** verweisen
- ein **ERB User Story** kann auf ein **ERB Feature** verweisen
- ein **ERB User Story** kann auf ein **ERB Effort Class** verweisen
- ein **ERB User Story** kann auf ein **ERB User Story** verweisen
- eine **ERB Acceptance Criterion** kann auf ein **ERB User Story** verweisen
- eine **ERB Acceptance Criterion** kann auf ein **ERB Acceptance Criterion** verweisen
- ein **ERB Status Snapshot** kann auf ein **ERB Build Phase** verweisen
- ein **ERB Story Dependency** kann auf ein **ERB User Story** verweisen
- ein **App User** kann auf ein **App Role** verweisen
- ein **World** verweist auf genau ein **App User**

## 3 Operative Regeln

_Operative Regeln besagen, was das Geschäft **verpflichtet**, **verbietet** oder
empfiehlt (**sollte**). Strukturelle Regeln stammen aus Pflichtfeldern und Fremdschlüsseln;
semantische Regeln stammen aus der Constraints-Tabelle, jede gestützt auf einen booleschen Wert,
den das Regelbuch bereits berechnet (querverwiesen als DR-N in den definitorischen Regeln unten)._

### Strukturelle Einschränkungen (aus dem Schema)

- Ein Graph **muss** ein Label; eine Literal Quote; ein Literal Type Marker; ein Built in Source Text; ein User Source Text; ein No Conclusions Text; ein Rounds; eine Big School Min Size; und ein Street Speed haben und erfassen, ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; und ob es ist closed.
- Eine Rule **muss** ein Label; eine Explanation; und ein Sort Order haben und erfassen, ob es ist enabled und ob es ist eine Addition.
- Ein Firing Kind **muss** auf genau einen Rule verweisen.
- Ein Firing Kind **muss** ein Wording und ein Sort Order haben.
- Ein Thing **muss** ein Label; ein Kind; und ein Sort Order haben.
- Ein Portrait **muss** eine Display Name; eine Page; eine Image; und ein Sort Order haben.
- Eine Portrait Aliase **muss** auf genau einen Portrait verweisen.
- Ein Property **muss** ein Label; ein Property Kind; und ein Sort Order haben und erfassen, ob es ist eine User Addable; ob es hat eine One Current Value; ob es ist ein Symmetric; und ob es ist eine Transitive.
- Ein Property Axiom **muss** auf genau einen Firing Kind als seinen Kind verweisen.
- Ein Property Axiom **muss** auf genau einen Property verweisen.
- Ein Property Axiom **muss** auf genau einen Property als seinen First verweisen.
- Eine Class Definition **muss** ein Label haben.
- Ein Pick Group **muss** ein Label; eine Description; und ein Sort Order haben.
- Ein Pick Link **muss** ein From Pick; eine Relation; und ein To Pick haben und erfassen, ob es ist required.
- Ein Statement **muss** auf genau einen Graph verweisen.
- Ein Statement **muss** auf genau einen Thing als seinen Subject verweisen.
- Ein Statement **muss** auf genau einen Property verweisen.
- Ein Statement **muss** ein Activation Seq und ein Sort Order haben und erfassen, ob es ist listed; ob es ist ein Built in; ob es ist ein Detail; und ob es ist stated.
- Ein Firing **muss** auf genau einen Firing Kind als seinen Kind verweisen.
- Ein Firing **muss** auf genau einen Rule verweisen.
- Ein Firing **muss** auf genau einen Statement als seinen Target verweisen.
- Ein Firing **muss** auf genau einen Statement als seinen First verweisen.
- Ein Disjoint Check **muss** auf genau einen Graph verweisen.
- Ein Disjoint Check **muss** auf genau einen Rule verweisen.
- Ein Disjoint Check **muss** auf genau einen Statement als seinen First verweisen.
- Ein Disjoint Check **muss** auf genau einen Statement als seinen Second verweisen.
- Ein Vocabulary **muss** ein Label; eine Namespace; und ein Sort Order haben.
- Ein Vocabulary Link **muss** auf genau einen Vocabulary verweisen.
- Ein Vocabulary Link **muss** eine Relation; eine Local Name; und ein Sort Order haben.
- Eine Competency Question **muss** auf genau einen Thing als seinen Subject verweisen.
- Eine Competency Question **muss** auf genau einen Property verweisen.
- Eine Competency Question **muss** auf genau einen Thing als seinen Object verweisen.
- Eine Competency Question **muss** eine Question; ein Expected; ein Rules on; eine Source; und ein Sort Order haben.
- Ein Scenario **muss** auf genau einen Graph verweisen.
- Ein Scenario **muss** ein Label; ein Sort Order; ein Button Group; und eine Fact Baseline haben und erfassen, ob es ist ein Primary; ob es ist Clears Selection; ob es ist Clears Form Message; und ob es ist Everyone Leaves.
- Eine Scenario Fact Change **muss** auf genau einen Scenario verweisen.
- Eine Scenario Fact Change **muss** auf genau einen Thing als seinen Subject verweisen.
- Eine Scenario Fact Change **muss** auf genau einen Property verweisen.
- Eine Scenario Fact Change **muss** eine Action und ein Sort Order haben und erfassen, ob es ist Adds to List.
- Ein Scenario Rule Setting **muss** auf genau einen Scenario verweisen.
- Ein Scenario Rule Setting **muss** auf genau einen Rule verweisen.
- Ein Scenario Rule Setting **muss** erfassen, ob es ist enabled.
- Ein Scenario Pick **muss** auf genau einen Scenario verweisen.
- Ein Scenario Pick **muss** ein Pick Kind und ein Pick haben und erfassen, ob es ist on.
- Eine Scenario Departure **muss** auf genau einen Scenario verweisen.
- Eine Scenario Departure **muss** ein Thing haben.
- Ein Node Layout **muss** ein Layout; ein Node Key; ein X; und ein Y haben.
- Ein Layout Slot **muss** ein Sort Order; ein X; und ein Y haben.
- Ein Page Text **muss** ein Text haben.
- Ein World Text **muss** ein Text haben.
- Eine Engine **muss** ein Label; eine Substrate; eine Description; und ein Sort Order haben und erfassen, ob es ist ein Default.
- Ein Rulebook Tool **muss** ein Label; ein Adds; ein Sort Order; und ein Form haben.
- Ein Stop **muss** ein Number; ein Label; ein Chip Label; ein Shows; ein Adds; ein Editor Path; und ein Form haben.
- Ein Street Feature Group **muss** ein Label; eine Description; und ein Sort Order haben.
- Eine Street Feature **muss** ein Label; eine Description; ein Switch Field; und ein Sort Order haben.
- Eine World Template **muss** ein Label; eine Description; eine File; ein Sort Order; und eine World Type haben und erfassen, ob es ist ein Default und ob es ist ein Random.
- Ein App User **muss** ein Email Address haben und erfassen, ob es ist active.
- Eine ERB Customization **muss** eine Name haben.
- Ein World **muss** auf genau einen App User verweisen.
- Ein World **muss** ein Label und ein Created At haben.

## 4 Definitorische Regeln

_Alle Aussagen drücken Wahrheiten der Geschäftsdomäne aus; sie sind weder Prozeduren
noch Imperative. Statt „genau dann, wenn“ wird „nur dann, wenn“ verwendet, damit eine
einseitige Notwendigkeit nicht mit einer Äquivalenz verwechselt wird. Ein
**⚠︎ mechanisch**-Hinweis markiert eine Regel, deren deterministische Formulierung treu,
aber hölzern ist — ein Signal für eine optionale Umformulierung, kein Fehler._

| ID | Deklarative Regel |
|----|------------------|
| **DR-1 Name** | Ein Graph: Name entspricht Label. |
| **DR-2 Count of Stated Facts** | Ein Graph: Count of Stated Facts ist die Gesamtsumme von In Effect Unit über die mit dem Graph verbundenen Statements. |
| **DR-3 Count of Conclusions** | Ein Graph: Count of Conclusions ist die Gesamtsumme von Conclusion Unit über die mit dem Graph verbundenen Statements. |
| **DR-4 Count of Violations** | Ein Graph: Count of Violations ist die Gesamtsumme von Violation Unit über die mit dem Graph verbundenen Disjoint Checks. |
| **DR-5 Is Consistent** | Ein Graph gilt als ein Consistent, wenn der Count of Violations 0 ist. |
| **DR-6 Count of Pending Conclusions** | Ein Graph: Count of Pending Conclusions ist die Gesamtsumme von Pending Unit über die mit dem Graph verbundenen Statements. |
| **DR-7 Is Complete** | Ein Graph gilt als eine Complete, wenn der Count of Pending Conclusions 0 ist. |
| **DR-8 Conclusions Message** | Das Feld „Conclusions Message“ des Graph wird nach folgender Priorität bestimmt:<br>1. der No Conclusions Text, wenn der Count of Conclusions 0 ist;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-9 Count of Facts to Add** | Ein Graph: Count of Facts to Add ist die Gesamtsumme von Listed Off Unit über die mit dem Graph verbundenen Statements. |
| **DR-10 Has Facts to Add** | Ein Graph gilt als über einen Facts to Add verfügend, wenn der Count of Facts to Add größer ist als 0. |
| **DR-11 Next Fact Sort Order** | Ein Graph: Next Fact Sort Order ist der kleinste Wert von Sort Order über die Statements des Graph, die Listed Off Unit sind. |
| **DR-12 Max Activation Seq** | Ein Graph: Max Activation Seq ist der größte Wert von Activation Seq über die mit dem Graph verbundenen Statements. |
| **DR-13 Next Activation Seq** | Ein Graph: Next Activation Seq wird berechnet als der Max Activation Seq plus 1. |
| **DR-14 Max Listed Sort Order** | Ein Graph: Max Listed Sort Order ist der größte Wert von Sort Order über die Statements des Graph, die Listed Unit sind. |
| **DR-15 Next Listed Sort Order** | Ein Graph: Next Listed Sort Order wird berechnet als der Max Listed Sort Order plus 1. |
| **DR-16 Max Sort Order** | Ein Graph: Max Sort Order ist der größte Wert von Sort Order über die mit dem Graph verbundenen Statements. |
| **DR-17 Max House Number** | Ein Graph: Max House Number ist der größte Wert von House Number Value über die mit dem Graph verbundenen Statements. |
| **DR-18 Next House Number** | Ein Graph: Next House Number wird berechnet als der Max House Number, wenn der Max House Number größer ist als 100, andernfalls 100 plus 1. |
| **DR-19 Next Candidate Sort Order** | Ein Graph: Next Candidate Sort Order wird berechnet als der Max Sort Order plus 1. |
| **DR-20 Name** | Eine Rule: Name entspricht Label. |
| **DR-21 Name** | Ein Firing Kind: Name entspricht Wording. |
| **DR-22 Rule Enabled** | Ein Firing Kind: Rule Enabled ist wahr, wenn der zugehörige Rule des Firing Kind ist enabled. |
| **DR-23 Portrait Name** | Ein Thing: Portrait Name ist der Display Name des zugehörigen Portrait des Thing. |
| **DR-24 Portrait Page** | Ein Thing: Portrait Page — aus dem zugehörigen Portrait übernommen. |
| **DR-25 Portrait Image** | Ein Thing: Portrait Image — aus dem zugehörigen Portrait übernommen. |
| **DR-26 Name** | Ein Thing: Name entspricht Label. |
| **DR-27 Node Key** | Ein Thing: Node Key entspricht Thing ID. |
| **DR-28 Count of Children** | Ein Thing: Count of Children ist die Gesamtsumme von Parent Unit über die mit dem Thing verbundenen Statements. |
| **DR-29 Count of Grandchildren** | Ein Thing: Count of Grandchildren ist die Gesamtsumme von Grandparent Unit über die mit dem Thing verbundenen Statements. |
| **DR-30 Count of Descendants** | Ein Thing: Count of Descendants ist die Gesamtsumme von Ancestor Unit über die mit dem Thing verbundenen Statements. |
| **DR-31 Count As Place** | Ein Thing: Count As Place ist die Gesamtsumme von Place Unit über die mit dem Thing verbundenen Statements. |
| **DR-32 Count As Subject** | Ein Thing: Count As Subject ist die Gesamtsumme von Holds Unit über die mit dem Thing verbundenen Statements. |
| **DR-33 Count As Object** | Ein Thing: Count As Object ist die Gesamtsumme von Holds Unit über die mit dem Thing verbundenen Statements. |
| **DR-34 Is in Graph** | Ein Thing gilt als in graph, wenn mindestens eines des Folgenden gilt: der Count As Subject größer ist als 0 oder der Count As Object größer ist als 0. |
| **DR-35 Node Kind** | Das Feld „Node Kind“ des Thing wird nach folgender Priorität bestimmt:<br>1. eine leere Zeichenkette, wenn der Kind leer ist;<br>2. „class“, wenn der Kind „class“ ist;<br>3. „place“, wenn die Count As Place größer ist als 0;<br>4. andernfalls „person“. |
| **DR-36 Name** | Ein Portrait: Name entspricht Display Name. |
| **DR-37 Name** | Eine Portrait Aliase: Name entspricht Portrait Alias ID. |
| **DR-38 Name** | Ein Property: Name entspricht Label. |
| **DR-39 Count of Stated Facts** | Ein Property: Count of Stated Facts ist die Gesamtsumme von On Record Unit über die mit dem Property verbundenen Statements. |
| **DR-40 Name** | Ein Property Axiom: Name entspricht Property Axiom ID. |
| **DR-41 Name** | Eine Class Definition: Name entspricht Class Definition ID. |
| **DR-42 Name** | Ein Pick Group: Name entspricht Label. |
| **DR-43 Name** | Ein Pick Link: Name entspricht Pick Link ID. |
| **DR-44 Subject Label** | Ein Statement: Subject Label — aus dem zugehörigen Subject übernommen. |
| **DR-45 Property Label** | Ein Statement: Property Label — aus dem zugehörigen Property übernommen. |
| **DR-46 Object Label** | Ein Statement: Object Label — aus dem zugehörigen Object Thing übernommen. |
| **DR-47 Property Datatype** | Ein Statement: Property Datatype — aus dem zugehörigen Property übernommen. |
| **DR-48 Property Has One Current Value** | Ein Statement: Property Has One Current Value ist wahr, wenn der zugehörige Property des Statement hat eine One Current Value. |
| **DR-49 Property is Out of Ontology** | Ein Statement: Property is Out of Ontology ist wahr, wenn der zugehörige Property des Statement ist ein Out of Ontology. |
| **DR-50 Property Domain Class** | Ein Statement: Property Domain Class — aus dem zugehörigen Property übernommen. |
| **DR-51 Property Range Class** | Ein Statement: Property Range Class — aus dem zugehörigen Property übernommen. |
| **DR-52 Literal Quote** | Ein Statement: Literal Quote — aus dem zugehörigen Graph übernommen. |
| **DR-53 Literal Type Marker** | Ein Statement: Literal Type Marker — aus dem zugehörigen Graph übernommen. |
| **DR-54 Built in Source Text** | Ein Statement: Built in Source Text — aus dem zugehörigen Graph übernommen. |
| **DR-55 User Source Text** | Ein Statement: User Source Text — aus dem zugehörigen Graph übernommen. |
| **DR-56 Next Fact Sort Order** | Ein Statement: Next Fact Sort Order — aus dem zugehörigen Graph übernommen. |
| **DR-57 Is Literal** | Ein Statement gilt als ein Literal, wenn der Object Thing leer ist. |
| **DR-58 Object Text** | Das Feld „Object Text“ des Statement wird nach folgender Priorität bestimmt:<br>1. die Object Value, wenn der Object Thing leer ist;<br>2. andernfalls der Object Label. |
| **DR-59 Name** | Ein Statement: Name wird berechnet als der Subject Label, gefolgt von ein Leerzeichen, gefolgt von der Property Label, gefolgt von ein Leerzeichen, gefolgt von der Object Text. |
| **DR-60 Words** | Ein Statement: Words wird berechnet als der Subject Label, gefolgt von ein Leerzeichen, gefolgt von der Property Label, gefolgt von ein Leerzeichen, gefolgt von die Literal Quote, gefolgt von die Object Value, gefolgt von die Literal Quote, gefolgt von der Literal Type Marker, gefolgt von die Property Datatype, wenn der Object Thing leer ist, andernfalls der Object Label. ⚠︎ mechanisch <!-- rulespeak:reword --> |
| **DR-61 Source** | Das Feld „Source“ des Statement wird nach folgender Priorität bestimmt:<br>1. der Built in Source Text, wenn das Kennzeichen „Is Built in“ gesetzt ist;<br>2. andernfalls der User Source Text. |
| **DR-62 Subject Property Key** | Ein Statement: Subject Property Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Property. |
| **DR-63 Latest Sibling Activation Seq** | Ein Statement: Latest Sibling Activation Seq ist der größte Wert von Activation Seq über die mit dem Statement verbundenen Statements. |
| **DR-64 Is in Effect When Stated** | Ein Statement gilt als in effect when stated, wenn alles Folgende gilt: der Activation Seq größer ist als 0 und mindestens eines des Folgenden gilt: das Kennzeichen „Property Has One Current Value“ nicht gesetzt ist oder der Activation Seq der Latest Sibling Activation Seq ist. |
| **DR-65 Is in Effect** | Ein Statement gilt als in effect, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Property is Out of Ontology“ nicht gesetzt ist; und mindestens eines des Folgenden gilt: das Kennzeichen „Property Has One Current Value“ nicht gesetzt ist oder der Activation Seq der Latest Sibling Activation Seq ist. |
| **DR-66 Is on Record** | Ein Statement gilt als on record, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is in Effect When Stated“ gesetzt ist. |
| **DR-67 On Record Unit** | Das Feld „On Record Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is on Record“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-68 Listed Unit** | Das Feld „Listed Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Listed“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-69 In Effect Unit** | Das Feld „In Effect Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is in Effect“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-70 Listed Off Unit** | Das Feld „Listed Off Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Is Listed“ gesetzt ist und das Kennzeichen „Is in Effect“ nicht gesetzt ist;<br>2. andernfalls 0. |
| **DR-71 Is Next to Add** | Ein Statement gilt als ein Next to Add, wenn alles Folgende gilt: der Listed Off Unit 1 ist und der Sort Order der Next Fact Sort Order ist. |
| **DR-72 Count of Firings in Round1** | Ein Statement: Count of Firings in Round1 ist die Gesamtsumme von Fired in Round1 Unit über die mit dem Statement verbundenen Firings. |
| **DR-73 Holds After Round1** | Ein Statement gilt als After Round1 haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is in Effect“ gesetzt ist oder der Count of Firings in Round1 größer ist als 0. |
| **DR-74 Count of Firings in Round2** | Ein Statement: Count of Firings in Round2 ist die Gesamtsumme von Fired in Round2 Unit über die mit dem Statement verbundenen Firings. |
| **DR-75 Holds After Round2** | Ein Statement gilt als After Round2 haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is in Effect“ gesetzt ist oder der Count of Firings in Round2 größer ist als 0. |
| **DR-76 Count of Firings in Round3** | Ein Statement: Count of Firings in Round3 ist die Gesamtsumme von Fired in Round3 Unit über die mit dem Statement verbundenen Firings. |
| **DR-77 Holds** | Ein Statement gilt als haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is in Effect“ gesetzt ist oder der Count of Firings in Round3 größer ist als 0. |
| **DR-78 Is Conclusion** | Ein Statement gilt als eine Conclusion, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is in Effect“ nicht gesetzt ist. |
| **DR-79 Holds Unit** | Das Feld „Holds Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Holds“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-80 Conclusion Unit** | Das Feld „Conclusion Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Conclusion“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-81 Concluded Round** | Das Feld „Concluded Round“ des Statement wird nach folgender Priorität bestimmt:<br>1. 0, wenn das Kennzeichen „Is in Effect“ gesetzt ist;<br>2. 1, wenn das Kennzeichen „Holds After Round1“ gesetzt ist;<br>3. 2, wenn das Kennzeichen „Holds After Round2“ gesetzt ist;<br>4. 3, wenn das Kennzeichen „Holds“ gesetzt ist;<br>5. andernfalls 0. |
| **DR-82 Ancestor Unit** | Das Feld „Ancestor Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „isAncestorOf“ ist;<br>2. andernfalls 0. |
| **DR-83 Parent Unit** | Das Feld „Parent Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „isParentOf“ ist;<br>2. andernfalls 0. |
| **DR-84 Grandparent Unit** | Das Feld „Grandparent Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „isGrandparentOf“ ist;<br>2. andernfalls 0. |
| **DR-85 Place Unit** | Das Feld „Place Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Property „attends“ ist;<br>2. andernfalls 0. |
| **DR-86 House Number Value** | Das Feld „House Number Value“ des Statement wird nach folgender Priorität bestimmt:<br>1. die Object Value als Zahl interpretiert, wenn alles Folgende gilt: der Property „houseNumber“ ist und der In Effect Unit 1 ist;<br>2. andernfalls 0. |
| **DR-87 First Round One Order Key** | Ein Statement: First Round One Order Key ist der kleinste Wert von Round One Order Key über die Firings des Statement, die Round One Single Fired Unit sind. |
| **DR-88 Snap Position** | Das Feld „Snap Position“ des Statement wird nach folgender Priorität bestimmt:<br>1. der Sort Order, wenn das Kennzeichen „Is in Effect“ gesetzt ist;<br>2. 100000 plus der First Round One Order Key, wenn der First Round One Order Key größer ist als 0;<br>3. der Concluded Round mal 1000000 plus der Sort Order, wenn das Kennzeichen „Holds“ gesetzt ist;<br>4. andernfalls 0. |
| **DR-89 First Fired Order Key** | Ein Statement: First Fired Order Key ist der kleinste Wert von Order Key über die Firings des Statement, die Fired Unit sind. |
| **DR-90 Subject Node Key** | Ein Statement: Subject Node Key entspricht Subject. |
| **DR-91 Object Node Key** | Das Feld „Object Node Key“ des Statement wird nach folgender Priorität bestimmt:<br>1. „literal|“, gefolgt von die Object Value, gefolgt von „|“, gefolgt von die Property Datatype, wenn der Object Thing leer ist;<br>2. andernfalls der Object Thing. |
| **DR-92 Object Thing Node Kind** | Ein Statement: Object Thing Node Kind — aus dem zugehörigen Object Thing übernommen. |
| **DR-93 Object Node Kind** | Das Feld „Object Node Kind“ des Statement wird nach folgender Priorität bestimmt:<br>1. „value“, wenn der Object Thing leer ist;<br>2. andernfalls der Object Thing Node Kind. |
| **DR-94 Object Value Node Label** | Ein Statement: Object Value Node Label — aus dem zugehörigen Property übernommen. |
| **DR-95 Count of Violations As First** | Ein Statement: Count of Violations As First ist die Gesamtsumme von Violation Unit über die mit dem Statement verbundenen Disjoint Checks. |
| **DR-96 Count of Violations As Second** | Ein Statement: Count of Violations As Second ist die Gesamtsumme von Violation Unit über die mit dem Statement verbundenen Disjoint Checks. |
| **DR-97 Is in Contradiction** | Ein Statement gilt als in contradiction, wenn mindestens eines des Folgenden gilt: der Count of Violations As First größer ist als 0 oder der Count of Violations As Second größer ist als 0. |
| **DR-98 Count of Pending Firings** | Ein Statement: Count of Pending Firings ist die Gesamtsumme von Pending Unit über die mit dem Statement verbundenen Firings. |
| **DR-99 Pending Unit** | Das Feld „Pending Unit“ des Statement wird nach folgender Priorität bestimmt:<br>1. 1, wenn der Count of Pending Firings größer ist als 0;<br>2. andernfalls 0. |
| **DR-100 Rule Enabled** | Ein Firing: Rule Enabled ist wahr, wenn der zugehörige Rule des Firing ist enabled. |
| **DR-101 Kind Wording** | Ein Firing: Kind Wording — aus dem zugehörigen Kind übernommen. |
| **DR-102 Kind Sort Order** | Ein Firing: Kind Sort Order — aus dem zugehörigen Kind übernommen. |
| **DR-103 Target Subject Label** | Ein Firing: Target Subject Label — aus dem zugehörigen Target übernommen. |
| **DR-104 Target Property Label** | Ein Firing: Target Property Label — aus dem zugehörigen Target übernommen. |
| **DR-105 Target Object Text** | Ein Firing: Target Object Text — aus dem zugehörigen Target übernommen. |
| **DR-106 Target is Conclusion** | Ein Firing: Target is Conclusion ist wahr, wenn der zugehörige Target des Firing ist eine Conclusion. |
| **DR-107 Target Subject Node Key** | Ein Firing: Target Subject Node Key — aus dem zugehörigen Target übernommen. |
| **DR-108 Target Object Node Key** | Ein Firing: Target Object Node Key — aus dem zugehörigen Target übernommen. |
| **DR-109 Target First Fired Order Key** | Ein Firing: Target First Fired Order Key — aus dem zugehörigen Target übernommen. |
| **DR-110 First Words** | Ein Firing: First Words — aus dem zugehörigen First übernommen. |
| **DR-111 Second Words** | Ein Firing: Second Words — aus dem zugehörigen Second übernommen. |
| **DR-112 First is in Effect** | Ein Firing: First is in Effect ist wahr, wenn der zugehörige First des Firing ist in effect. |
| **DR-113 First Property** | Ein Firing: First Property — aus dem zugehörigen First übernommen. |
| **DR-114 First Property Domain Class** | Ein Firing: First Property Domain Class — aus dem zugehörigen First übernommen. |
| **DR-115 First Property Range Class** | Ein Firing: First Property Range Class — aus dem zugehörigen First übernommen. |
| **DR-116 First Sort Order** | Ein Firing: First Sort Order — aus dem zugehörigen First übernommen. |
| **DR-117 Second is in Effect** | Ein Firing: Second is in Effect ist wahr, wenn der zugehörige Second des Firing ist in effect. |
| **DR-118 First Holds After Round1** | Ein Firing: First Holds After Round1 ist wahr, wenn der zugehörige First des Firing ist Holds After Round1. |
| **DR-119 Second Holds After Round1** | Ein Firing: Second Holds After Round1 ist wahr, wenn der zugehörige Second des Firing ist Holds After Round1. |
| **DR-120 First Holds After Round2** | Ein Firing: First Holds After Round2 ist wahr, wenn der zugehörige First des Firing ist Holds After Round2. |
| **DR-121 Second Holds After Round2** | Ein Firing: Second Holds After Round2 ist wahr, wenn der zugehörige Second des Firing ist Holds After Round2. |
| **DR-122 First Holds** | Ein Firing: First Holds ist wahr, wenn der zugehörige First des Firing ist Holds. |
| **DR-123 Second Holds** | Ein Firing: Second Holds ist wahr, wenn der zugehörige Second des Firing ist Holds. |
| **DR-124 Target Holds** | Ein Firing: Target Holds ist wahr, wenn der zugehörige Target des Firing ist Holds. |
| **DR-125 Target Property** | Ein Firing: Target Property — aus dem zugehörigen Target übernommen. |
| **DR-126 Target Property is Out of Ontology** | Ein Firing: Target Property is Out of Ontology ist wahr, wenn der zugehörige Target des Firing ist ein Out of Ontology. |
| **DR-127 Applies** | Ein Firing gilt als erfüllend, wenn alles Folgende gilt: das Kennzeichen „Rule Enabled“ gesetzt ist und das Kennzeichen „Target Property is Out of Ontology“ nicht gesetzt ist. |
| **DR-128 First Snap Position** | Ein Firing: First Snap Position — aus dem zugehörigen First übernommen. |
| **DR-129 Second Snap Position** | Ein Firing: Second Snap Position — aus dem zugehörigen Second übernommen. |
| **DR-130 Fired in Round1 Unit** | Das Feld „Fired in Round1 Unit“ des Firing wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First is in Effect“ gesetzt ist; und mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second is in Effect“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-131 Fired in Round2 Unit** | Das Feld „Fired in Round2 Unit“ des Firing wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First Holds After Round1“ gesetzt ist; und mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second Holds After Round1“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-132 Fired in Round3 Unit** | Das Feld „Fired in Round3 Unit“ des Firing wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First Holds After Round2“ gesetzt ist; und mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second Holds After Round2“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-133 Round One Single Fired Unit** | Das Feld „Round One Single Fired Unit“ des Firing wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: der Fired in Round1 Unit 1 ist und der Second leer ist;<br>2. andernfalls 0. |
| **DR-134 Round One Order Key** | Ein Firing: Round One Order Key wird berechnet als der First Sort Order mal 10 plus der Kind Sort Order. |
| **DR-135 Pending Unit** | Das Feld „Pending Unit“ des Firing wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Applies“ gesetzt ist; das Kennzeichen „First Holds“ gesetzt ist; mindestens eines des Folgenden gilt: der Second leer ist oder das Kennzeichen „Second Holds“ gesetzt ist; und das Kennzeichen „Target Holds“ nicht gesetzt ist;<br>2. andernfalls 0. |
| **DR-136 Fired Unit** | Ein Firing: Fired Unit entspricht Fired in Round3 Unit. |
| **DR-137 Round** | Das Feld „Round“ des Firing wird nach folgender Priorität bestimmt:<br>1. 1, wenn der Fired in Round1 Unit 1 ist;<br>2. 2, wenn der Fired in Round2 Unit 1 ist;<br>3. 3, wenn der Fired in Round3 Unit 1 ist;<br>4. andernfalls 0. |
| **DR-138 Order Key** | Ein Firing: Order Key wird berechnet als der Round mal 1000000000000000 plus die First Snap Position mal 100000000 plus der Kind Sort Order mal 10000000 plus 0, wenn der Second leer ist, andernfalls die Second Snap Position. |
| **DR-139 Is Chosen** | Ein Firing gilt als ein Chosen, wenn alles Folgende gilt: der Fired Unit 1 ist; das Kennzeichen „Target is Conclusion“ gesetzt ist; und der Order Key der Target First Fired Order Key ist. |
| **DR-140 Card Text** | Das Feld „Card Text“ des Firing wird nach folgender Priorität bestimmt:<br>1. „Worked out by the “, gefolgt von der Kind Wording, gefolgt von „ from ““, gefolgt von der First Words, gefolgt von „”“, gefolgt von „ and ““, gefolgt von der Second Words, gefolgt von „”“, wenn mindestens eines des Folgenden gilt: der Kind „chain“ ist oder der Kind „transitive“ ist, andernfalls „ and ““, gefolgt von der First Property, gefolgt von „ has domain “, gefolgt von der First Property Domain Class, gefolgt von „”“, wenn der Kind „domain“ ist, andernfalls „ and ““, gefolgt von der First Property, gefolgt von „ has range “, gefolgt von der First Property Range Class, gefolgt von „”“, wenn der Kind „range“ ist, andernfalls „ and ““, gefolgt von der First Property, gefolgt von „ is a subproperty of “, gefolgt von der Target Property, gefolgt von „”“, gefolgt von ein Punkt, wenn das Kennzeichen „Is Chosen“ gesetzt ist;<br>2. andernfalls eine leere Zeichenkette. ⚠︎ mechanisch <!-- rulespeak:reword --> |
| **DR-141 Name** | Ein Firing: Name entspricht Firing ID. |
| **DR-142 Rule Enabled** | Ein Disjoint Check: Rule Enabled ist wahr, wenn der zugehörige Rule des Disjoint Check ist enabled. |
| **DR-143 First Holds** | Ein Disjoint Check: First Holds ist wahr, wenn der zugehörige First des Disjoint Check ist Holds. |
| **DR-144 Second Holds** | Ein Disjoint Check: Second Holds ist wahr, wenn der zugehörige Second des Disjoint Check ist Holds. |
| **DR-145 Subject Label** | Ein Disjoint Check: Subject Label — aus dem zugehörigen First übernommen. |
| **DR-146 Object Label** | Ein Disjoint Check: Object Label — aus dem zugehörigen First übernommen. |
| **DR-147 Second Object Label** | Ein Disjoint Check: Second Object Label — aus dem zugehörigen Second übernommen. |
| **DR-148 First Property** | Ein Disjoint Check: First Property — aus dem zugehörigen First übernommen. |
| **DR-149 Second Property** | Ein Disjoint Check: Second Property — aus dem zugehörigen Second übernommen. |
| **DR-150 Is About Classes** | Ein Disjoint Check gilt als ein About Classes, wenn alles Folgende gilt: der First Property einen Wert hat und der First Property der Second Property ist. |
| **DR-151 Violation Unit** | Das Feld „Violation Unit“ des Disjoint Check wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Rule Enabled“ gesetzt ist; das Kennzeichen „First Holds“ gesetzt ist; und das Kennzeichen „Second Holds“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-152 Alarm Text** | Das Feld „Alarm Text“ des Disjoint Check wird nach folgender Priorität bestimmt:<br>1. „Contradiction found. “, gefolgt von der Subject Label, gefolgt von „ is recorded as both “, gefolgt von der Object Label, gefolgt von „ and “, gefolgt von der Second Object Label, gefolgt von „, which are disjoint. Check those facts and the selected disjoint rule.“, wenn das Kennzeichen „Is About Classes“ gesetzt ist, andernfalls „Contradiction found. “, gefolgt von der Subject Label, gefolgt von „ is recorded as both parent and spouse of “, gefolgt von der Object Label, gefolgt von „. Check those facts and the selected disjoint rule.“, wenn der Violation Unit 1 ist;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-153 Name** | Ein Disjoint Check: Name entspricht Disjoint Check ID. |
| **DR-154 Name** | Ein Vocabulary: Name entspricht Label. |
| **DR-155 Namespace** | Ein Vocabulary Link: Namespace — aus dem zugehörigen Vocabulary übernommen. |
| **DR-156 Thing Label** | Ein Vocabulary Link: Thing Label — aus dem zugehörigen Thing übernommen. |
| **DR-157 Property Label** | Ein Vocabulary Link: Property Label — aus dem zugehörigen Property übernommen. |
| **DR-158 Curie** | Ein Vocabulary Link: Curie wird berechnet als der Vocabulary, gefolgt von „:“, gefolgt von die Local Name. |
| **DR-159 Term Label** | Das Feld „Term Label“ des Vocabulary Link wird nach folgender Priorität bestimmt:<br>1. der Property Label, wenn der Thing leer ist;<br>2. andernfalls der Thing Label. |
| **DR-160 Name** | Ein Vocabulary Link: Name wird berechnet als der Term Label, gefolgt von ein Leerzeichen, gefolgt von die Relation, gefolgt von ein Leerzeichen, gefolgt von die Curie. |
| **DR-161 Name** | Ein Scenario: Name entspricht Label. |
| **DR-162 Graph Has Facts to Add** | Ein Scenario: Graph Has Facts to Add ist wahr, wenn der zugehörige Graph des Scenario hat einen Facts to Add. |
| **DR-163 Is Available** | Ein Scenario gilt als eine Available, wenn mindestens eines des Folgenden gilt: die Fact Baseline nicht „next“ ist oder das Kennzeichen „Graph Has Facts to Add“ gesetzt ist. |
| **DR-164 Name** | Eine Scenario Fact Change: Name entspricht Scenario Fact Change ID. |
| **DR-165 Name** | Ein Scenario Rule Setting: Name entspricht Scenario Rule Setting ID. |
| **DR-166 Name** | Ein Scenario Pick: Name entspricht Scenario Pick ID. |
| **DR-167 Name** | Eine Scenario Departure: Name entspricht Scenario Departure ID. |
| **DR-168 Name** | Ein Node Layout: Name entspricht Node Layout ID. |
| **DR-169 Name** | Ein Layout Slot: Name entspricht Layout Slot ID. |
| **DR-170 Name** | Ein Page Text: Name entspricht Page Text ID. |
| **DR-171 Name** | Ein World Text: Name entspricht World Text ID. |
| **DR-172 Name** | Eine Engine: Name entspricht Label. |
| **DR-173 Name** | Ein Rulebook Tool: Name entspricht Label. |
| **DR-174 Name** | Ein Stop: Name entspricht Label. |
| **DR-175 Name** | Ein Street Feature Group: Name entspricht Label. |
| **DR-176 Name** | Eine Street Feature: Name entspricht Label. |
| **DR-177 Name** | Eine World Template: Name entspricht Label. |
| **DR-178 Name** | Eine Rulebook Version: Name wird berechnet als „v“, gefolgt von der Number. |
| **DR-179 Name** | Ein Rulebook Edit: Name wird berechnet als die Table Name, gefolgt von ein Leerzeichen, gefolgt von der Row Key. |
| **DR-180 Name** | Ein App User: Name entspricht Display Name. |
| **DR-181 Name** | Eine App Role: Name entspricht Title. |
| **DR-182 Name** | Ein World: Name entspricht Label. |

## 5 Rückverfolgbarkeit zum Schema

_Die Ausdrucksspalte ist die Definition der Regel in Dokumentation-Notation —
dieselbe Logik, die das Regelbuch speichert, geschrieben für Fachleser._

| Schema-Element | Art | Ausdruck |
|----------------|------|------------|
| **Graphs.Name** | Formel | `Label` |
| **Graphs.CountOfStatedFacts** | Rollup | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | Rollup | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | Rollup | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | Formel | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | Rollup | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | Formel | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | Formel | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | Rollup | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | Formel | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | Rollup | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | Rollup | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | Formel | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | Rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | Formel | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | Rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | Rollup | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | Formel | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | Formel | `MaxSortOrder + 1` |
| **Rules.Name** | Formel | `Label` |
| **FiringKinds.Name** | Formel | `Wording` |
| **FiringKinds.RuleEnabled** | Nachschlagewert | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | Nachschlagewert | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | Nachschlagewert | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | Nachschlagewert | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | Formel | `Label` |
| **Things.NodeKey** | Formel | `ThingId` |
| **Things.CountOfChildren** | Rollup | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | Rollup | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | Rollup | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | Rollup | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | Rollup | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | Rollup | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | Formel | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | Formel | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | Formel | `DisplayName` |
| **PortraitAliases.Name** | Formel | `PortraitAliasId` |
| **Properties.Name** | Formel | `Label` |
| **Properties.CountOfStatedFacts** | Rollup | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | Formel | `PropertyAxiomId` |
| **ClassDefinitions.Name** | Formel | `ClassDefinitionId` |
| **PickGroups.Name** | Formel | `Label` |
| **PickLinks.Name** | Formel | `PickLinkId` |
| **Statements.SubjectLabel** | Nachschlagewert | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | Nachschlagewert | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | Nachschlagewert | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | Nachschlagewert | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | Nachschlagewert | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | Nachschlagewert | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | Nachschlagewert | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | Nachschlagewert | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | Nachschlagewert | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | Nachschlagewert | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | Nachschlagewert | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | Nachschlagewert | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | Nachschlagewert | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | Formel | `ObjectThing = ""` |
| **Statements.ObjectText** | Formel | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | Formel | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | Formel | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | Formel | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | Formel | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | Rollup | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | Formel | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | Formel | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | Formel | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | Formel | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | Formel | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | Formel | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | Formel | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | Formel | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | Rollup | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | Formel | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | Rollup | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | Formel | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | Rollup | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | Formel | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | Formel | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | Formel | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | Formel | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | Formel | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | Formel | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | Formel | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | Formel | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | Formel | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | Formel | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | Rollup | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | Formel | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | Rollup | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | Formel | `Subject` |
| **Statements.ObjectNodeKey** | Formel | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | Nachschlagewert | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | Formel | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | Nachschlagewert | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | Rollup | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | Rollup | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | Formel | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | Rollup | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | Formel | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | Nachschlagewert | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | Nachschlagewert | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | Nachschlagewert | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | Nachschlagewert | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | Nachschlagewert | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | Nachschlagewert | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | Nachschlagewert | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | Nachschlagewert | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | Nachschlagewert | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | Nachschlagewert | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | Nachschlagewert | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | Nachschlagewert | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | Nachschlagewert | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | Nachschlagewert | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | Nachschlagewert | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | Nachschlagewert | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | Nachschlagewert | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | Nachschlagewert | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | Nachschlagewert | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | Nachschlagewert | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | Nachschlagewert | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | Nachschlagewert | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | Nachschlagewert | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | Nachschlagewert | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | Nachschlagewert | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | Nachschlagewert | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | Nachschlagewert | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | Formel | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | Nachschlagewert | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | Nachschlagewert | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | Formel | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | Formel | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | Formel | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | Formel | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | Formel | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | Formel | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | Formel | `FiredInRound3Unit` |
| **Firings.Round** | Formel | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | Formel | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | Formel | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | Formel | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | Formel | `FiringId` |
| **DisjointChecks.RuleEnabled** | Nachschlagewert | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | Nachschlagewert | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | Nachschlagewert | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | Nachschlagewert | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | Nachschlagewert | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | Nachschlagewert | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | Nachschlagewert | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | Nachschlagewert | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | Formel | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | Formel | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | Formel | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | Formel | `DisjointCheckId` |
| **Vocabularies.Name** | Formel | `Label` |
| **VocabularyLinks.Namespace** | Nachschlagewert | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | Nachschlagewert | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | Nachschlagewert | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | Formel | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | Formel | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | Formel | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | Formel | `Label` |
| **Scenarios.GraphHasFactsToAdd** | Nachschlagewert | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | Formel | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | Formel | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | Formel | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | Formel | `ScenarioPickId` |
| **ScenarioDepartures.Name** | Formel | `ScenarioDepartureId` |
| **NodeLayouts.Name** | Formel | `NodeLayoutId` |
| **LayoutSlots.Name** | Formel | `LayoutSlotId` |
| **PageTexts.Name** | Formel | `PageTextId` |
| **WorldTexts.Name** | Formel | `WorldTextId` |
| **Engines.Name** | Formel | `Label` |
| **RulebookTools.Name** | Formel | `Label` |
| **Stops.Name** | Formel | `Label` |
| **StreetFeatureGroups.Name** | Formel | `Label` |
| **StreetFeatures.Name** | Formel | `Label` |
| **WorldTemplates.Name** | Formel | `Label` |
| **RulebookVersions.Name** | Formel | `Concat("v", Number)` |
| **RulebookEdits.Name** | Formel | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | Formel | `DisplayName` |
| **AppRoles.Name** | Formel | `Title` |
| **Worlds.Name** | Formel | `Label` |

---

> **RuleSpeak®** — die von **Ronald G. Ross** geschaffene deklarative Geschäftsregel-Notation nach den Konventionen von **SBVR** — kommt bald. Bis dahin zeigt diese Seite die reguläre Dokumentation. [www.RonRoss.info](https://www.RonRoss.info)
