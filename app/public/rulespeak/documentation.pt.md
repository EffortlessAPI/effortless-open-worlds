# 📘 Effortless Open Worlds — Documentação

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Regras de negócio declarativas geradas a partir do livro de regras. Cada
> enunciado expressa uma verdade do domínio de negócio — não é um procedimento
> nem um imperativo. As fórmulas do livro de regras são a única fonte da verdade;
> este documento é a sua leitura em linguagem clara.

## 1 Vocabulário de negócio

_Os dados de exemplo não são mostrados: the formula simulator failed to run: timed out. Nenhum valor é exibido em vez de um possivelmente incorreto._

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Um atributo definido. | _Display name of the graph._ |
| World ID | Um atributo definido. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | Um atributo definido. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | Um atributo definido. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | Um atributo definido. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | Um atributo definido. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Um atributo definido. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Um atributo definido. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Um atributo definido. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Um atributo definido. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Um atributo definido. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Um atributo definido. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | Um atributo definido. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Um atributo definido. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Um atributo definido. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | Um atributo definido. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | Um atributo definido. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | Um atributo definido. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | Um atributo definido. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | Um atributo definido. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | Um atributo definido. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | Um atributo definido. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | Um atributo definido. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | Um atributo definido. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | Um atributo definido. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | Um atributo definido. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | Um atributo definido. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | Um atributo definido. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | Um atributo definido. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Um atributo definido. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | Um atributo definido. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | Um atributo definido. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | Um atributo definido. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | Um atributo definido. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast)._ |
| Name | Igual a label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | O total de in effect unit entre os statements relacionados a o graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | O total de conclusion unit entre os statements relacionados a o graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | O total de violation unit entre os disjoint checks relacionados a o graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Verdadeiro quando o count of violations é 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | O total de pending unit entre os statements relacionados a o graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Verdadeiro quando o count of pending conclusions é 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Determinado por prioridade: o no conclusions text se o count of conclusions é 0; em todos os outros casos, uma cadeia vazia. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | O total de listed off unit entre os statements relacionados a o graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Verdadeiro quando o count of facts to add é maior que 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | O menor valor de sort order entre os statements do graph que são listed off unit. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | O maior valor de activation seq entre os statements relacionados a o graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Calculado como o max activation seq mais 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | O maior valor de sort order entre os statements do graph que são listed unit. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Calculado como o max listed sort order mais 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | O maior valor de sort order entre os statements relacionados a o graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | O maior valor de house number value entre os statements relacionados a o graph. | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | Calculado como o max house number se o max house number é maior que 100, em todos os outros casos 100 mais 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | Calculado como o max sort order mais 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Um atributo definido. | _The rule's name on the page._ |
| Explanation | Um atributo definido. | _The rule's one-line explanation on the page._ |
| Is Enabled | Um atributo definido. | _The rule's checkbox._ |
| Sort Order | Um atributo definido. | _Position in the rule list._ |
| Is Addition | Um atributo definido. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | Um atributo definido. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | Um atributo definido. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | Um atributo definido. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | Um atributo definido. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | Igual a label. | _Order 1. The rule's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Um atributo definido. | _The rule switch this kind belongs to._ |
| Wording | Um atributo definido. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Um atributo definido. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Igual a wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Verdadeiro quando o rule vinculado é enabled. | _Order 1. Whether the owning rule is switched on._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Um atributo definido. | _The name the page shows._ |
| Kind | Um atributo definido. | _'individual' or 'class'._ |
| Sort Order | Um atributo definido. | _Position in the cast._ |
| Portrait | Um atributo definido. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Um atributo definido. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | Um atributo definido. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | Um atributo definido. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | Um atributo definido. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | Um atributo definido. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | Um atributo definido. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | O display name do portrait vinculado do thing. | _Order 1. The name the portrait goes by._ |
| Portrait Page | Obtido do portrait vinculado. | _Order 1. Where the portrait comes from._ |
| Portrait Image | Obtido do portrait vinculado. | _Order 1. The picture itself._ |
| Name | Igual a label. | _Order 1. The thing's name._ |
| Node Key | Igual a thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | O total de parent unit entre os statements relacionados a o thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | O total de grandparent unit entre os statements relacionados a o thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | O total de ancestor unit entre os statements relacionados a o thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | O total de place unit entre os statements relacionados a o thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | O total de holds unit entre os statements relacionados a o thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | O total de holds unit entre os statements relacionados a o thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o count as subject é maior que 0 ou o count as object é maior que 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Determinado por prioridade: uma cadeia vazia se o kind está vazio; “class” se o kind é “class”; “place” se o count as place é maior que 0; em todos os outros casos, “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Um atributo definido. | _The name the portrait goes by._ |
| Page | Um atributo definido. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Um atributo definido. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Um atributo definido. | _Position in the credits._ |
| Name | Igual a display name. | _Order 1. The portrait's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Um atributo definido. | _The portrait this name selects._ |
| Name | Igual a portrait alias ID. | _Order 1. The alias._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Um atributo definido. | _The property's wording on the page._ |
| Property Kind | Um atributo definido. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Um atributo definido. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Um atributo definido. | _Offered in the page's Add fact form._ |
| Has One Current Value | Um atributo definido. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Um atributo definido. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Um atributo definido. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Um atributo definido. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Um atributo definido. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Um atributo definido. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Um atributo definido. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Um atributo definido. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | Um atributo definido. | _The class the domain rule gives this property's subject._ |
| Range Class | Um atributo definido. | _The class the range rule gives this property's object._ |
| Sort Order | Um atributo definido. | _Position in the Add fact form's property list._ |
| Value Node Label | Um atributo definido. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Um atributo definido. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Um atributo definido. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Um atributo definido. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Um atributo definido. | _Position of this property in the current-record summary._ |
| Value Formula | Um atributo definido. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | Um atributo definido. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | Igual a label. | _Order 1. The property's wording._ |
| Count of Stated Facts | O total de on record unit entre os statements relacionados a o property. | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Um atributo definido. | _inverse, subproperty, chain or disjoint._ |
| Property | Um atributo definido. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Um atributo definido. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Um atributo definido. | _The chain's second link._ |
| Through | Um atributo definido. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | Um atributo definido. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | Um atributo definido. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | Igual a property axiom ID. | _Order 1. The axiom's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | Um atributo definido. | _The class in words._ |
| Meaning | Um atributo definido. | _What makes somebody or something one, in a sentence._ |
| Intersection of | Um atributo definido. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | Um atributo definido. | _The property the restriction is about._ |
| On Inverse | Um atributo definido. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | Um atributo definido. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | Um atributo definido. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | Um atributo definido. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | Um atributo definido. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | Um atributo definido. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | Um atributo definido. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | Um atributo definido. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | Um atributo definido. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | Um atributo definido. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | Um atributo definido. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | Um atributo definido. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | Um atributo definido. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | Um atributo definido. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | Um atributo definido. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | Um atributo definido. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | Um atributo definido. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | Um atributo definido. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | Um atributo definido. | _The order the definitions are listed in._ |
| Name | Igual a class definition ID. | _Order 1. The definition's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | Um atributo definido. | _How the panel words the group._ |
| Description | Um atributo definido. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Um atributo definido. | _Position of the group in the panel._ |
| Name | Igual a label. | _Order 1. The group, as the panel words it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | Um atributo definido. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | Um atributo definido. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | Um atributo definido. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | Um atributo definido. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | Igual a pick link ID. | _Order 1. The connection's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Um atributo definido. | _The graph the fact belongs to._ |
| Subject | Um atributo definido. | _What the fact describes._ |
| Property | Um atributo definido. | _How the subject connects to the object._ |
| Object Thing | Um atributo definido. | _The related thing, for an object or type property._ |
| Object Value | Um atributo definido. | _The literal value, for a datatype property._ |
| Is Listed | Um atributo definido. | _Shown in the page's fact list._ |
| Is Built in | Um atributo definido. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Um atributo definido. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | Um atributo definido. | _The fact's checkbox._ |
| Activation Seq | Um atributo definido. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Um atributo definido. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Obtido do subject vinculado. | _Order 1. The subject's name._ |
| Property Label | Obtido do property vinculado. | _Order 1. The property's wording._ |
| Object Label | Obtido do object thing vinculado. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Obtido do property vinculado. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Verdadeiro quando o property vinculado tem um one current value. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Verdadeiro quando o property vinculado é out of ontology. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Obtido do property vinculado. | _Order 1. The property's domain class._ |
| Property Range Class | Obtido do property vinculado. | _Order 1. The property's range class._ |
| Literal Quote | Obtido do graph vinculado. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Obtido do graph vinculado. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Obtido do graph vinculado. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Obtido do graph vinculado. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Obtido do graph vinculado. | _Order 6. List position of the next fact to add._ |
| Is Literal | Verdadeiro quando o object thing está vazio. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Determinado por prioridade: o object value se o object thing está vazio; em todos os outros casos, o object label. | _Order 2. The object's name or the value._ |
| Name | Calculado como o subject label, seguido de um espaço, seguido de o property label, seguido de um espaço, seguido de o object text. | _Order 3. The fact in words._ |
| Words | Calculado como o subject label, seguido de um espaço, seguido de o property label, seguido de um espaço, seguido de o literal quote, seguido de o object value, seguido de o literal quote, seguido de o literal type marker, seguido de o property datatype se o object thing está vazio, em todos os outros casos o object label. ⚠︎ mecânica <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Determinado por prioridade: o built in source text se o indicador “built in” está ativado; em todos os outros casos, o user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Calculado como o subject, seguido de “|”, seguido de o property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | O maior valor de activation seq entre os statements relacionados a o statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Verdadeiro quando tudo o que segue é verdadeiro: o activation seq é maior que 0 e pelo menos uma das seguintes é verdadeira: o indicador “property has one current value” não está ativado ou o activation seq é o latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “property is out of ontology” não está ativado; e pelo menos uma das seguintes é verdadeira: o indicador “property has one current value” não está ativado ou o activation seq é o latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “in effect when stated” está ativado. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | Determinado por prioridade: 1 se o indicador “on record” está ativado; em todos os outros casos, 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | Determinado por prioridade: 1 se o indicador “listed” está ativado; em todos os outros casos, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Determinado por prioridade: 1 se o indicador “in effect” está ativado; em todos os outros casos, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “listed” está ativado e o indicador “in effect” não está ativado; em todos os outros casos, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Verdadeiro quando tudo o que segue é verdadeiro: o listed off unit é 1 e o sort order é o next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | O total de fired in round1 unit entre os firings relacionados a o statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “in effect” está ativado ou o count of firings in round1 é maior que 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | O total de fired in round2 unit entre os firings relacionados a o statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “in effect” está ativado ou o count of firings in round2 é maior que 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | O total de fired in round3 unit entre os firings relacionados a o statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “in effect” está ativado ou o count of firings in round3 é maior que 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “in effect” não está ativado. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Determinado por prioridade: 1 se o indicador “holds” está ativado; em todos os outros casos, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Determinado por prioridade: 1 se o indicador “conclusion” está ativado; em todos os outros casos, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Determinado por prioridade: 0 se o indicador “in effect” está ativado; 1 se o indicador “holds after round1” está ativado; 2 se o indicador “holds after round2” está ativado; 3 se o indicador “holds” está ativado; em todos os outros casos, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “isAncestorOf”; em todos os outros casos, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “isParentOf”; em todos os outros casos, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “isGrandparentOf”; em todos os outros casos, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “attends”; em todos os outros casos, 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | Determinado por prioridade: o object value interpretado como número se tudo o que segue é verdadeiro: o property é “houseNumber” e o in effect unit é 1; em todos os outros casos, 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | O menor valor de round one order key entre os firings do statement que são round one single fired unit. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Determinado por prioridade: o sort order se o indicador “in effect” está ativado; 100000 mais o first round one order key se o first round one order key é maior que 0; o concluded round vezes 1000000 mais o sort order se o indicador “holds” está ativado; em todos os outros casos, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | O menor valor de order key entre os firings do statement que são fired unit. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Igual a subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Determinado por prioridade: “literal|”, seguido de o object value, seguido de “|”, seguido de o property datatype se o object thing está vazio; em todos os outros casos, o object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Obtido do object thing vinculado. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Determinado por prioridade: “value” se o object thing está vazio; em todos os outros casos, o object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Obtido do property vinculado. | _Order 1. The small label under a value node._ |
| Count of Violations As First | O total de violation unit entre os disjoint checks relacionados a o statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | O total de violation unit entre os disjoint checks relacionados a o statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o count of violations as first é maior que 0 ou o count of violations as second é maior que 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | O total de pending unit entre os firings relacionados a o statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Determinado por prioridade: 1 se o count of pending firings é maior que 0; em todos os outros casos, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Um atributo definido. | _How the rule applies._ |
| Rule | Um atributo definido. | _The rule switch._ |
| Target | Um atributo definido. | _The fact this application concludes._ |
| First | Um atributo definido. | _The premise._ |
| Second | Um atributo definido. | _The second premise, for the property chain._ |
| Rule Enabled | Verdadeiro quando o rule vinculado é enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Obtido do kind vinculado. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Obtido do kind vinculado. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Obtido do target vinculado. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Obtido do target vinculado. | _Order 2. The concluded fact's property._ |
| Target Object Text | Obtido do target vinculado. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Verdadeiro quando o target vinculado é um conclusion. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Obtido do target vinculado. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Obtido do target vinculado. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Obtido do target vinculado. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Obtido do first vinculado. | _Order 3. The premise as the card quotes it._ |
| Second Words | Obtido do second vinculado. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Verdadeiro quando o first vinculado é in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Obtido do first vinculado. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Obtido do first vinculado. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Obtido do first vinculado. | _Order 2. The premise property's range class._ |
| First Sort Order | Obtido do first vinculado. | _Order 1. The premise's list position._ |
| Second is in Effect | Verdadeiro quando o second vinculado é in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Verdadeiro quando o first vinculado é holds after round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Verdadeiro quando o second vinculado é holds after round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Verdadeiro quando o first vinculado é holds after round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Verdadeiro quando o second vinculado é holds after round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Verdadeiro quando o first vinculado é holds. | _Order 16. Whether the premise holds._ |
| Second Holds | Verdadeiro quando o second vinculado é holds. | _Order 16. Whether the second premise holds._ |
| Target Holds | Verdadeiro quando o target vinculado é holds. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Obtido do target vinculado. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Verdadeiro quando o target vinculado é out of ontology. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “rule enabled” está ativado e o indicador “target property is out of ontology” não está ativado. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Obtido do first vinculado. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Obtido do second vinculado. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first is in effect” está ativado; e pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second is in effect” está ativado; em todos os outros casos, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first holds after round1” está ativado; e pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second holds after round1” está ativado; em todos os outros casos, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first holds after round2” está ativado; e pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second holds after round2” está ativado; em todos os outros casos, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o fired in round1 unit é 1 e o second está vazio; em todos os outros casos, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Calculado como o first sort order vezes 10 mais o kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first holds” está ativado; pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second holds” está ativado; e o indicador “target holds” não está ativado; em todos os outros casos, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Igual a fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Determinado por prioridade: 1 se o fired in round1 unit é 1; 2 se o fired in round2 unit é 1; 3 se o fired in round3 unit é 1; em todos os outros casos, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Calculado como o round vezes 1000000000000000 mais o first snap position vezes 100000000 mais o kind sort order vezes 10000000 mais 0 se o second está vazio, em todos os outros casos o second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Verdadeiro quando tudo o que segue é verdadeiro: o fired unit é 1; o indicador “target is conclusion” está ativado; e o order key é o target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Determinado por prioridade: “Worked out by the ”, seguido de o kind wording, seguido de “ from “”, seguido de o first words, seguido de “””, seguido de “ and “”, seguido de o second words, seguido de “”” se pelo menos uma das seguintes é verdadeira: o kind é “chain” ou o kind é “transitive”, em todos os outros casos “ and “”, seguido de o first property, seguido de “ has domain ”, seguido de o first property domain class, seguido de “”” se o kind é “domain”, em todos os outros casos “ and “”, seguido de o first property, seguido de “ has range ”, seguido de o first property range class, seguido de “”” se o kind é “range”, em todos os outros casos “ and “”, seguido de o first property, seguido de “ is a subproperty of ”, seguido de o target property, seguido de “””, seguido de um ponto se o indicador “chosen” está ativado; em todos os outros casos, uma cadeia vazia. ⚠︎ mecânica <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Igual a firing ID. | _Order 1. The application's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Um atributo definido. | _The graph._ |
| Rule | Um atributo definido. | _The rule switch._ |
| First | Um atributo definido. | _The first link._ |
| Second | Um atributo definido. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Verdadeiro quando o rule vinculado é enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Verdadeiro quando o first vinculado é holds. | _Order 16. Whether the first link holds._ |
| Second Holds | Verdadeiro quando o second vinculado é holds. | _Order 16. Whether the second link holds._ |
| Subject Label | Obtido do first vinculado. | _Order 2. The person recorded with both links._ |
| Object Label | Obtido do first vinculado. | _Order 2. The other person._ |
| Second Object Label | Obtido do second vinculado. | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | Obtido do first vinculado. | _The kind of fact the first fact is._ |
| Second Property | Obtido do second vinculado. | _The kind of fact the second fact is._ |
| Is About Classes | Verdadeiro quando tudo o que segue é verdadeiro: o first property tem valor e o first property é o second property. | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “rule enabled” está ativado; o indicador “first holds” está ativado; e o indicador “second holds” está ativado; em todos os outros casos, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Determinado por prioridade: “Contradiction found. ”, seguido de o subject label, seguido de “ is recorded as both ”, seguido de o object label, seguido de “ and ”, seguido de o second object label, seguido de “, which are disjoint. Check those facts and the selected disjoint rule.” se o indicador “about classes” está ativado, em todos os outros casos “Contradiction found. ”, seguido de o subject label, seguido de “ is recorded as both parent and spouse of ”, seguido de o object label, seguido de “. Check those facts and the selected disjoint rule.” se o violation unit é 1; em todos os outros casos, uma cadeia vazia. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Igual a disjoint check ID. | _Order 1. The check's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Um atributo definido. | _The vocabulary's name._ |
| Namespace | Um atributo definido. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Um atributo definido. | _Where the vocabulary is described._ |
| Sort Order | Um atributo definido. | _Position in the list._ |
| Name | Igual a label. | _Order 1. The vocabulary's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Um atributo definido. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Um atributo definido. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Um atributo definido. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Um atributo definido. | _The outside vocabulary._ |
| Local Name | Um atributo definido. | _The outside term's name within its vocabulary._ |
| Sort Order | Um atributo definido. | _Position in the list._ |
| Namespace | Obtido do vocabulary vinculado. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Obtido do thing vinculado. | _Order 1. The thing's name._ |
| Property Label | Obtido do property vinculado. | _Order 1. The property's wording._ |
| Curie | Calculado como o vocabulary, seguido de “:”, seguido de o local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Determinado por prioridade: o property label se o thing está vazio; em todos os outros casos, o thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Calculado como o term label, seguido de um espaço, seguido de o relation, seguido de um espaço, seguido de a curie. | _Order 3. The link in words._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Um atributo definido. | _The question in words._ |
| Subject | Um atributo definido. | _What the question asks about._ |
| Property | Um atributo definido. | _The link or kind asked about (isA for "is a")._ |
| Object | Um atributo definido. | _The thing or class asked about._ |
| Expected | Um atributo definido. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Um atributo definido. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Um atributo definido. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Um atributo definido. | _Position in the list._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Um atributo definido. | _The graph._ |
| Label | Um atributo definido. | _The button's text._ |
| Note | Um atributo definido. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Um atributo definido. | _Position among the buttons._ |
| Button Group | Um atributo definido. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Um atributo definido. | _Drawn as the filled button._ |
| Fact Baseline | Um atributo definido. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Um atributo definido. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Um atributo definido. | _Clears the selected node or line._ |
| Clears Form Message | Um atributo definido. | _Clears the Add fact form's message._ |
| Everyone Leaves | Um atributo definido. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | Um atributo definido. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | Igual a label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Verdadeiro quando o graph vinculado tem um facts to add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o fact baseline não é “next” ou o indicador “graph has facts to add” está ativado. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Um atributo definido. | _The button._ |
| Subject | Um atributo definido. | _The subject whose facts change._ |
| Property | Um atributo definido. | _The property whose facts change._ |
| Object Key | Um atributo definido. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Um atributo definido. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Um atributo definido. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Um atributo definido. | _Order of the change within the button._ |
| Name | Igual a scenario fact change ID. | _Order 1. The change's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Um atributo definido. | _The button._ |
| Rule | Um atributo definido. | _The rule switch._ |
| Is Enabled | Um atributo definido. | _The state the button puts the switch in._ |
| Name | Igual a scenario rule setting ID. | _Order 1. The setting's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Um atributo definido. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Um atributo definido. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Um atributo definido. | _The key of the pick, by its kind._ |
| Is on | Um atributo definido. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Igual a scenario pick ID. | _Order 1. The row's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | Um atributo definido. | _The scenario._ |
| Thing | Um atributo definido. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Igual a scenario departure ID. | _Order 1. The row's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Um atributo definido. | _The layout: 'default' or 'subject-details'._ |
| Node Key | Um atributo definido. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Um atributo definido. | _Horizontal position._ |
| Y | Um atributo definido. | _Vertical position._ |
| Name | Igual a node layout ID. | _Order 1. The position's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Um atributo definido. | _Order in which slots are used._ |
| X | Um atributo definido. | _Horizontal position._ |
| Y | Um atributo definido. | _Vertical position._ |
| Name | Igual a layout slot ID. | _Order 1. The slot's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Um atributo definido. | _The string._ |
| Name | Igual a page text ID. | _Order 1. The string's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | Um atributo definido. | _The string._ |
| Name | Igual a world text ID. | _Order 1. The string's key._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Um atributo definido. | _The engine's name in the switcher._ |
| Substrate | Um atributo definido. | _The conformance harness's name for this substrate._ |
| Is Default | Um atributo definido. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Um atributo definido. | _What computes the page on this engine._ |
| Sort Order | Um atributo definido. | _Position in the switcher._ |
| Name | Igual a label. | _Order 1. The engine's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Um atributo definido. | _The tool's name._ |
| Adds | Um atributo definido. | _What it adds, for this form of the rulebook._ |
| Href | Um atributo definido. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Um atributo definido. | _The link's text._ |
| Sort Order | Um atributo definido. | _Position in the panel._ |
| Form | Um atributo definido. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Igual a label. | _Order 1. The tool's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | Um atributo definido. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Um atributo definido. | _The stop's name._ |
| Chip Label | Um atributo definido. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Um atributo definido. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Um atributo definido. | _What a reader can add at this stop._ |
| Editor Path | Um atributo definido. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | Um atributo definido. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Um atributo definido. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Um atributo definido. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | Igual a label. | _Order 1. The stop's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | Um atributo definido. | _The group's heading in the street's settings._ |
| Description | Um atributo definido. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Um atributo definido. | _Order of the groups in the street's settings._ |
| Name | Igual a label. | _Order 1. The group's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | Um atributo definido. | _How the page words the drawing._ |
| Description | Um atributo definido. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | Um atributo definido. | _The group of the street's settings it is listed under._ |
| Switch Field | Um atributo definido. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | Um atributo definido. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | Um atributo definido. | _Position in the street's settings._ |
| Name | Igual a label. | _Order 1. The drawing, as the page words it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | Um atributo definido. | _The world's name, as home offers it._ |
| Description | Um atributo definido. | _What the world is, in a sentence a person reads before picking it._ |
| File | Um atributo definido. | _The world file, relative to the project's worlds folder._ |
| Is Default | Um atributo definido. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | Um atributo definido. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | Um atributo definido. | _Position among the worlds offered._ |
| World Type | Um atributo definido. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | Igual a label. | _Order 1. The world's name._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Um atributo definido. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Um atributo definido. | _The name the version was saved under; blank when it was given none._ |
| Hash | Um atributo definido. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Um atributo definido. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | Um atributo definido. | _The version the rows were changed from when this one was saved._ |
| Engine | Um atributo definido. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | Um atributo definido. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | Um atributo definido. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | Um atributo definido. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Um atributo definido. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Calculado como “v”, seguido de o number. | _Order 1. The version as the Versions page names it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Um atributo definido. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Um atributo definido. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Um atributo definido. | _The order of this row inside its change._ |
| Table Name | Um atributo definido. | _The table whose row was changed._ |
| Row Key | Um atributo definido. | _The key of the row that was changed._ |
| Before JSON | Um atributo definido. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Um atributo definido. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Um atributo definido. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Um atributo definido. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Um atributo definido. | _When the change was made._ |
| Name | Calculado como o table name, seguido de um espaço, seguido de o row key. | _Order 1. The row as the list of edits names it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Um atributo definido. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Um atributo definido. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Um atributo definido. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Um atributo definido. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Um atributo definido. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Um atributo definido. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Um atributo definido. | _Display order in lists and reports._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Um atributo definido. | _The table this field belongs to._ |
| Field Name | Um atributo definido. | _The field name as it appears in the rulebook schema._ |
| Field Type | Um atributo definido. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Um atributo definido. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Um atributo definido. | _True for the field that identifies a row of its table._ |
| Description | Um atributo definido. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Um atributo definido. | _Human-readable name shown in the editor._ |
| Description | Um atributo definido. | _What this role is for and who typically holds it._ |
| Default CRUD | Um atributo definido. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Um atributo definido. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Um atributo definido. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Um atributo definido. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Um atributo definido. | _Display order._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Um atributo definido. | _The email address the user signs in with. Unique._ |
| Display Name | Um atributo definido. | _Name shown in the application._ |
| ERB Role | Um atributo definido. | _The role this user holds._ |
| External User ID | Um atributo definido. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Um atributo definido. | _False disables the account without deleting its history._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Um atributo definido. | _The role this override belongs to._ |
| ERB Table | Um atributo definido. | _The table being overridden._ |
| CRUD | Um atributo definido. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Um atributo definido. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Um atributo definido. | _The role this override belongs to._ |
| ERB Field | Um atributo definido. | _The field being overridden._ |
| CRUD | Um atributo definido. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Um atributo definido. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Um atributo definido. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Um atributo definido. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Um atributo definido. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Um atributo definido. | _What this variable represents and where its value ultimately comes from._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Um atributo definido. | _Package name shown in the report._ |
| Description | Um atributo definido. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Um atributo definido. | _The build phase this package is mainly delivered in._ |
| Sort Order | Um atributo definido. | _Display order._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Um atributo definido. | _Epic name shown in the report._ |
| Description | Um atributo definido. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Um atributo definido. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Um atributo definido. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Um atributo definido. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Um atributo definido. | _The package this epic is sold as part of._ |
| Sort Order | Um atributo definido. | _Display order within the package._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Um atributo definido. | _Feature name._ |
| ERB Epic | Um atributo definido. | _The epic this feature belongs to._ |
| ERB Package | Um atributo definido. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Um atributo definido. | _Display order within the epic._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Um atributo definido. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Um atributo definido. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Um atributo definido. | _Display order from easiest to hardest._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Um atributo definido. | _Discipline name._ |
| Share Percent | Um atributo definido. | _Percentage of every price attributed to this discipline._ |
| Description | Um atributo definido. | _What this discipline covers._ |
| Client Visible | Um atributo definido. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Um atributo definido. | _Display order._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Um atributo definido. | _Ordinal of this phase in the plan._ |
| Title | Um atributo definido. | _Phase name shown in the report._ |
| Description | Um atributo definido. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Um atributo definido. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Um atributo definido. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Um atributo definido. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Um atributo definido. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Um atributo definido. | _Planned duration in months._ |
| Phase Kind | Um atributo definido. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Um atributo definido. | _True for the single phase this document is asking for._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Um atributo definido. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Um atributo definido. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Um atributo definido. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Um atributo definido. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Um atributo definido. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Um atributo definido. | _The phase this story is delivered in._ |
| ERB Epic | Um atributo definido. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Um atributo definido. | _The feature this story implements._ |
| ERB Effort Class | Um atributo definido. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Um atributo definido. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Um atributo definido. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Um atributo definido. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Um atributo definido. | _The note shown when the story needs new modelling._ |
| Roadblock | Um atributo definido. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Um atributo definido. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Um atributo definido. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Um atributo definido. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Um atributo definido. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Um atributo definido. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Um atributo definido. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Um atributo definido. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Um atributo definido. | _The story this criterion belongs to._ |
| Criterion | Um atributo definido. | _The testable statement._ |
| Sort Order | Um atributo definido. | _The order criteria are read in._ |
| Depends on Criterion | Um atributo definido. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Um atributo definido. | _True once the client has accepted this criterion as met._ |
| Accepted At | Um atributo definido. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Um atributo definido. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Um atributo definido. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Um atributo definido. | _Heading override; blank keeps the shipped heading._ |
| Body | Um atributo definido. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Um atributo definido. | _replace, append or prepend; default append._ |
| Sort Order | Um atributo definido. | _Order within a section key._ |
| Client Visible | Um atributo definido. | _False hides this row from the client-facing document._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Um atributo definido. | _When this status was recorded._ |
| ERB Build Phase | Um atributo definido. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Um atributo definido. | _How many stories were in scope._ |
| Criteria Total | Um atributo definido. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Um atributo definido. | _Of those, how many were accepted._ |
| Units Total | Um atributo definido. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Um atributo definido. | _Units of work accepted._ |
| Accepted Percent | Um atributo definido. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Um atributo definido. | _What changed, for example criterion acc-01-a accepted._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Um atributo definido. | _The story that has the prerequisite._ |
| Depends on Story | Um atributo definido. | _The story it needs first._ |
| Note | Um atributo definido. | _Why the dependency exists, when it is not obvious._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Um atributo definido. | _The line as the customer reads it._ |
| Description | Um atributo definido. | _What it covers._ |
| Kind | Um atributo definido. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Um atributo definido. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Um atributo definido. | _The amount of a fixed line._ |
| Percent | Um atributo definido. | _The percent of a percent line, 0 to 100._ |
| Hours | Um atributo definido. | _The hours of an hourly line._ |
| Hourly Rate | Um atributo definido. | _The rate of an hourly line._ |
| Recurrence | Um atributo definido. | _one-time, monthly or yearly._ |
| Yearly Amount | Um atributo definido. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Um atributo definido. | _True lets the customer leave the line out._ |
| Is Included by Default | Um atributo definido. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Um atributo definido. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Um atributo definido. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Um atributo definido. | _Display order._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Um atributo definido. | _The tier as the customer reads it._ |
| Minimum Amount | Um atributo definido. | _The discountable total at which the tier starts._ |
| Percent | Um atributo definido. | _The discount, 0 to 100._ |
| Sort Order | Um atributo definido. | _Display order._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Um atributo definido. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Um atributo definido. | _How the app shows this person._ |
| App Role | Um atributo definido. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Um atributo definido. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Igual a display name. | _Order 1. Display label for this person._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Um atributo definido. | _How the app shows the role._ |
| Description | Um atributo definido. | _What someone holding it does._ |
| Name | Igual a title. | _Order 1. Display label for this role._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Um atributo definido. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Um atributo definido. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Um atributo definido. | _The SQL._ |
| SQL Target | Um atributo definido. | _Empty or Postgres._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Igual a label. | _Order 1. The world as it is named._ |
| Label | Um atributo definido. | _The world's name, as its owner sees it at home._ |
| App User | Um atributo definido. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Um atributo definido. | _When the world was made._ |
| Started From | Um atributo definido. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 Tipos de fatos

- um **firing kind** referencia exatamente um **rule**
- um **thing** pode referenciar um **portrait**
- um **portrait aliase** referencia exatamente um **portrait**
- um **property** pode referenciar um **thing**
- um **property axiom** referencia exatamente um **firing kind**
- um **property axiom** referencia exatamente um **property**
- um **class definition** pode referenciar um **property**
- um **statement** referencia exatamente um **graph**
- um **statement** referencia exatamente um **thing**
- um **statement** referencia exatamente um **property**
- um **firing** referencia exatamente um **firing kind**
- um **firing** referencia exatamente um **rule**
- um **firing** referencia exatamente um **statement**
- um **disjoint check** referencia exatamente um **graph**
- um **disjoint check** referencia exatamente um **rule**
- um **disjoint check** referencia exatamente um **statement**
- um **vocabulary link** pode referenciar um **thing**
- um **vocabulary link** pode referenciar um **property**
- um **vocabulary link** referencia exatamente um **vocabulary**
- um **competency question** referencia exatamente um **thing**
- um **competency question** referencia exatamente um **property**
- um **scenario** referencia exatamente um **graph**
- um **scenario fact change** referencia exatamente um **scenario**
- um **scenario fact change** referencia exatamente um **thing**
- um **scenario fact change** referencia exatamente um **property**
- um **scenario rule setting** referencia exatamente um **scenario**
- um **scenario rule setting** referencia exatamente um **rule**
- um **scenario pick** referencia exatamente um **scenario**
- um **scenario departure** referencia exatamente um **scenario**
- um **street feature** pode referenciar um **street feature group**
- um **rulebook version** pode referenciar um **engine**
- um **rulebook version** pode referenciar um **world**
- um **ERB table** pode referenciar um **ERB table**
- um **ERB field** pode referenciar um **ERB table**
- um **ERB user** pode referenciar um **ERB role**
- um **ERB role table permission** pode referenciar um **ERB role**
- um **ERB role table permission** pode referenciar um **ERB table**
- um **ERB role field permission** pode referenciar um **ERB role**
- um **ERB role field permission** pode referenciar um **ERB field**
- um **ERB package** pode referenciar um **ERB build phase**
- um **ERB epic** pode referenciar um **ERB package**
- um **ERB feature** pode referenciar um **ERB epic**
- um **ERB feature** pode referenciar um **ERB package**
- um **ERB user story** pode referenciar um **ERB build phase**
- um **ERB user story** pode referenciar um **ERB epic**
- um **ERB user story** pode referenciar um **ERB feature**
- um **ERB user story** pode referenciar um **ERB effort class**
- um **ERB user story** pode referenciar um **ERB user story**
- um **ERB acceptance criterion** pode referenciar um **ERB user story**
- um **ERB acceptance criterion** pode referenciar um **ERB acceptance criterion**
- um **ERB status snapshot** pode referenciar um **ERB build phase**
- um **ERB story dependency** pode referenciar um **ERB user story**
- um **app user** pode referenciar um **app role**
- um **world** referencia exatamente um **app user**

## 3 Regras operativas

_As regras operativas enunciam o que o negócio **obriga**, **proíbe** ou
aconselha (**deveria**). As regras estruturais vêm de campos obrigatórios e chaves
estrangeiras; as semânticas vêm da tabela Constraints, cada uma baseada num booleano
que o livro de regras já calcula (referenciado como DR-N nas regras definidoras)._

### Restrições estruturais (do esquema)

- Um graph **deve** ter um label; um literal quote; um literal type marker; um built in source text; um user source text; um no conclusions text; um rounds; um big school min size; e um street speed, e registrar se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; e se é closed.
- Um rule **deve** ter um label; um explanation; e um sort order, e registrar se é enabled e se é um addition.
- Um firing kind **deve** referenciar exatamente um rule.
- Um firing kind **deve** ter um wording e um sort order.
- Um thing **deve** ter um label; um kind; e um sort order.
- Um portrait **deve** ter um display name; um page; um image; e um sort order.
- Um portrait aliase **deve** referenciar exatamente um portrait.
- Um property **deve** ter um label; um property kind; e um sort order, e registrar se é user addable; se tem um one current value; se é symmetric; e se é transitive.
- Um property axiom **deve** referenciar exatamente um firing kind como seu kind.
- Um property axiom **deve** referenciar exatamente um property.
- Um property axiom **deve** referenciar exatamente um property como seu first.
- Um class definition **deve** ter um label.
- Um pick group **deve** ter um label; um description; e um sort order.
- Um pick link **deve** ter um from pick; um relation; e um to pick, e registrar se é required.
- Um statement **deve** referenciar exatamente um graph.
- Um statement **deve** referenciar exatamente um thing como seu subject.
- Um statement **deve** referenciar exatamente um property.
- Um statement **deve** ter um activation seq e um sort order, e registrar se é listed; se é um built in; se é um detail; e se é stated.
- Um firing **deve** referenciar exatamente um firing kind como seu kind.
- Um firing **deve** referenciar exatamente um rule.
- Um firing **deve** referenciar exatamente um statement como seu target.
- Um firing **deve** referenciar exatamente um statement como seu first.
- Um disjoint check **deve** referenciar exatamente um graph.
- Um disjoint check **deve** referenciar exatamente um rule.
- Um disjoint check **deve** referenciar exatamente um statement como seu first.
- Um disjoint check **deve** referenciar exatamente um statement como seu second.
- Um vocabulary **deve** ter um label; um namespace; e um sort order.
- Um vocabulary link **deve** referenciar exatamente um vocabulary.
- Um vocabulary link **deve** ter um relation; um local name; e um sort order.
- Um competency question **deve** referenciar exatamente um thing como seu subject.
- Um competency question **deve** referenciar exatamente um property.
- Um competency question **deve** referenciar exatamente um thing como seu object.
- Um competency question **deve** ter um question; um expected; um rules on; um source; e um sort order.
- Um scenario **deve** referenciar exatamente um graph.
- Um scenario **deve** ter um label; um sort order; um button group; e um fact baseline, e registrar se é primary; se é clears selection; se é clears form message; e se é everyone leaves.
- Um scenario fact change **deve** referenciar exatamente um scenario.
- Um scenario fact change **deve** referenciar exatamente um thing como seu subject.
- Um scenario fact change **deve** referenciar exatamente um property.
- Um scenario fact change **deve** ter um action e um sort order, e registrar se é adds to list.
- Um scenario rule setting **deve** referenciar exatamente um scenario.
- Um scenario rule setting **deve** referenciar exatamente um rule.
- Um scenario rule setting **deve** registrar se é enabled.
- Um scenario pick **deve** referenciar exatamente um scenario.
- Um scenario pick **deve** ter um pick kind e um pick, e registrar se é on.
- Um scenario departure **deve** referenciar exatamente um scenario.
- Um scenario departure **deve** ter um thing.
- Um node layout **deve** ter um layout; um node key; um x; e um y.
- Um layout slot **deve** ter um sort order; um x; e um y.
- Um page text **deve** ter um text.
- Um world text **deve** ter um text.
- Um engine **deve** ter um label; um substrate; um description; e um sort order, e registrar se é um default.
- Um rulebook tool **deve** ter um label; um adds; um sort order; e um form.
- Um stop **deve** ter um number; um label; um chip label; um shows; um adds; um editor path; e um form.
- Um street feature group **deve** ter um label; um description; e um sort order.
- Um street feature **deve** ter um label; um description; um switch field; e um sort order.
- Um world template **deve** ter um label; um description; um file; um sort order; e um world type, e registrar se é um default e se é um random.
- Um app user **deve** ter um email address, e registrar se é active.
- Um ERB customization **deve** ter um name.
- Um world **deve** referenciar exatamente um app user.
- Um world **deve** ter um label e um created at.

## 4 Regras definidoras

_Todos os enunciados expressam verdades do domínio de negócio; não são procedimentos
nem imperativos. Evita-se «se e somente se» em favor de «somente se», para que uma
necessidade unidirecional não seja confundida com uma equivalência. Uma marca
**⚠︎ mecânica** sinaliza uma regra cuja redação determinista é fiel mas
dura — um sinal para uma reescrita opcional, não um defeito._

| ID | Regra declarativa |
|----|------------------|
| **DR-1 Name** | Um graph: name é igual a label. |
| **DR-2 Count of Stated Facts** | Um graph: count of stated facts é o total de in effect unit entre os statements relacionados a o graph. |
| **DR-3 Count of Conclusions** | Um graph: count of conclusions é o total de conclusion unit entre os statements relacionados a o graph. |
| **DR-4 Count of Violations** | Um graph: count of violations é o total de violation unit entre os disjoint checks relacionados a o graph. |
| **DR-5 Is Consistent** | Um graph é considerado consistent se o count of violations é 0. |
| **DR-6 Count of Pending Conclusions** | Um graph: count of pending conclusions é o total de pending unit entre os statements relacionados a o graph. |
| **DR-7 Is Complete** | Um graph é considerado um complete se o count of pending conclusions é 0. |
| **DR-8 Conclusions Message** | O campo “conclusions message” do graph é determinado pela seguinte prioridade:<br>1. o no conclusions text, se o count of conclusions é 0;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-9 Count of Facts to Add** | Um graph: count of facts to add é o total de listed off unit entre os statements relacionados a o graph. |
| **DR-10 Has Facts to Add** | Um graph é considerado como tendo um facts to add se o count of facts to add é maior que 0. |
| **DR-11 Next Fact Sort Order** | Um graph: next fact sort order é o menor valor de sort order entre os statements do graph que são listed off unit. |
| **DR-12 Max Activation Seq** | Um graph: max activation seq é o maior valor de activation seq entre os statements relacionados a o graph. |
| **DR-13 Next Activation Seq** | Um graph: next activation seq é calculado como o max activation seq mais 1. |
| **DR-14 Max Listed Sort Order** | Um graph: max listed sort order é o maior valor de sort order entre os statements do graph que são listed unit. |
| **DR-15 Next Listed Sort Order** | Um graph: next listed sort order é calculado como o max listed sort order mais 1. |
| **DR-16 Max Sort Order** | Um graph: max sort order é o maior valor de sort order entre os statements relacionados a o graph. |
| **DR-17 Max House Number** | Um graph: max house number é o maior valor de house number value entre os statements relacionados a o graph. |
| **DR-18 Next House Number** | Um graph: next house number é calculado como o max house number se o max house number é maior que 100, em todos os outros casos 100 mais 1. |
| **DR-19 Next Candidate Sort Order** | Um graph: next candidate sort order é calculado como o max sort order mais 1. |
| **DR-20 Name** | Um rule: name é igual a label. |
| **DR-21 Name** | Um firing kind: name é igual a wording. |
| **DR-22 Rule Enabled** | Um firing kind: rule enabled é verdadeiro quando o rule vinculado é enabled. |
| **DR-23 Portrait Name** | Um thing: portrait name é o display name do portrait vinculado. |
| **DR-24 Portrait Page** | Um thing: portrait page — obtido do portrait vinculado. |
| **DR-25 Portrait Image** | Um thing: portrait image — obtido do portrait vinculado. |
| **DR-26 Name** | Um thing: name é igual a label. |
| **DR-27 Node Key** | Um thing: node key é igual a thing ID. |
| **DR-28 Count of Children** | Um thing: count of children é o total de parent unit entre os statements relacionados a o thing. |
| **DR-29 Count of Grandchildren** | Um thing: count of grandchildren é o total de grandparent unit entre os statements relacionados a o thing. |
| **DR-30 Count of Descendants** | Um thing: count of descendants é o total de ancestor unit entre os statements relacionados a o thing. |
| **DR-31 Count As Place** | Um thing: count as place é o total de place unit entre os statements relacionados a o thing. |
| **DR-32 Count As Subject** | Um thing: count as subject é o total de holds unit entre os statements relacionados a o thing. |
| **DR-33 Count As Object** | Um thing: count as object é o total de holds unit entre os statements relacionados a o thing. |
| **DR-34 Is in Graph** | Um thing é considerado in graph se pelo menos uma das seguintes é verdadeira: o count as subject é maior que 0 ou o count as object é maior que 0. |
| **DR-35 Node Kind** | O campo “node kind” do thing é determinado pela seguinte prioridade:<br>1. uma cadeia vazia, se o kind está vazio;<br>2. “class”, se o kind é “class”;<br>3. “place”, se o count as place é maior que 0;<br>4. em todos os outros casos, “person”. |
| **DR-36 Name** | Um portrait: name é igual a display name. |
| **DR-37 Name** | Um portrait aliase: name é igual a portrait alias ID. |
| **DR-38 Name** | Um property: name é igual a label. |
| **DR-39 Count of Stated Facts** | Um property: count of stated facts é o total de on record unit entre os statements relacionados a o property. |
| **DR-40 Name** | Um property axiom: name é igual a property axiom ID. |
| **DR-41 Name** | Um class definition: name é igual a class definition ID. |
| **DR-42 Name** | Um pick group: name é igual a label. |
| **DR-43 Name** | Um pick link: name é igual a pick link ID. |
| **DR-44 Subject Label** | Um statement: subject label — obtido do subject vinculado. |
| **DR-45 Property Label** | Um statement: property label — obtido do property vinculado. |
| **DR-46 Object Label** | Um statement: object label — obtido do object thing vinculado. |
| **DR-47 Property Datatype** | Um statement: property datatype — obtido do property vinculado. |
| **DR-48 Property Has One Current Value** | Um statement: property has one current value é verdadeiro quando o property vinculado tem um one current value. |
| **DR-49 Property is Out of Ontology** | Um statement: property is out of ontology é verdadeiro quando o property vinculado é out of ontology. |
| **DR-50 Property Domain Class** | Um statement: property domain class — obtido do property vinculado. |
| **DR-51 Property Range Class** | Um statement: property range class — obtido do property vinculado. |
| **DR-52 Literal Quote** | Um statement: literal quote — obtido do graph vinculado. |
| **DR-53 Literal Type Marker** | Um statement: literal type marker — obtido do graph vinculado. |
| **DR-54 Built in Source Text** | Um statement: built in source text — obtido do graph vinculado. |
| **DR-55 User Source Text** | Um statement: user source text — obtido do graph vinculado. |
| **DR-56 Next Fact Sort Order** | Um statement: next fact sort order — obtido do graph vinculado. |
| **DR-57 Is Literal** | Um statement é considerado literal se o object thing está vazio. |
| **DR-58 Object Text** | O campo “object text” do statement é determinado pela seguinte prioridade:<br>1. o object value, se o object thing está vazio;<br>2. em todos os outros casos, o object label. |
| **DR-59 Name** | Um statement: name é calculado como o subject label, seguido de um espaço, seguido de o property label, seguido de um espaço, seguido de o object text. |
| **DR-60 Words** | Um statement: words é calculado como o subject label, seguido de um espaço, seguido de o property label, seguido de um espaço, seguido de o literal quote, seguido de o object value, seguido de o literal quote, seguido de o literal type marker, seguido de o property datatype se o object thing está vazio, em todos os outros casos o object label. ⚠︎ mecânica <!-- rulespeak:reword --> |
| **DR-61 Source** | O campo “source” do statement é determinado pela seguinte prioridade:<br>1. o built in source text, se o indicador “built in” está ativado;<br>2. em todos os outros casos, o user source text. |
| **DR-62 Subject Property Key** | Um statement: subject property key é calculado como o subject, seguido de “|”, seguido de o property. |
| **DR-63 Latest Sibling Activation Seq** | Um statement: latest sibling activation seq é o maior valor de activation seq entre os statements relacionados a o statement. |
| **DR-64 Is in Effect When Stated** | Um statement é considerado in effect when stated se tudo o que segue é verdadeiro: o activation seq é maior que 0 e pelo menos uma das seguintes é verdadeira: o indicador “property has one current value” não está ativado ou o activation seq é o latest sibling activation seq. |
| **DR-65 Is in Effect** | Um statement é considerado in effect se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “property is out of ontology” não está ativado; e pelo menos uma das seguintes é verdadeira: o indicador “property has one current value” não está ativado ou o activation seq é o latest sibling activation seq. |
| **DR-66 Is on Record** | Um statement é considerado on record se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “in effect when stated” está ativado. |
| **DR-67 On Record Unit** | O campo “on record unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se o indicador “on record” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-68 Listed Unit** | O campo “listed unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se o indicador “listed” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-69 In Effect Unit** | O campo “in effect unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se o indicador “in effect” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-70 Listed Off Unit** | O campo “listed off unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “listed” está ativado e o indicador “in effect” não está ativado;<br>2. em todos os outros casos, 0. |
| **DR-71 Is Next to Add** | Um statement é considerado um next to add se tudo o que segue é verdadeiro: o listed off unit é 1 e o sort order é o next fact sort order. |
| **DR-72 Count of Firings in Round1** | Um statement: count of firings in round1 é o total de fired in round1 unit entre os firings relacionados a o statement. |
| **DR-73 Holds After Round1** | Um statement é considerado como satisfazendo: after round1 se pelo menos uma das seguintes é verdadeira: o indicador “in effect” está ativado ou o count of firings in round1 é maior que 0. |
| **DR-74 Count of Firings in Round2** | Um statement: count of firings in round2 é o total de fired in round2 unit entre os firings relacionados a o statement. |
| **DR-75 Holds After Round2** | Um statement é considerado como satisfazendo: after round2 se pelo menos uma das seguintes é verdadeira: o indicador “in effect” está ativado ou o count of firings in round2 é maior que 0. |
| **DR-76 Count of Firings in Round3** | Um statement: count of firings in round3 é o total de fired in round3 unit entre os firings relacionados a o statement. |
| **DR-77 Holds** | Um statement é considerado como satisfazendo: se pelo menos uma das seguintes é verdadeira: o indicador “in effect” está ativado ou o count of firings in round3 é maior que 0. |
| **DR-78 Is Conclusion** | Um statement é considerado um conclusion se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “in effect” não está ativado. |
| **DR-79 Holds Unit** | O campo “holds unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se o indicador “holds” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-80 Conclusion Unit** | O campo “conclusion unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se o indicador “conclusion” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-81 Concluded Round** | O campo “concluded round” do statement é determinado pela seguinte prioridade:<br>1. 0, se o indicador “in effect” está ativado;<br>2. 1, se o indicador “holds after round1” está ativado;<br>3. 2, se o indicador “holds after round2” está ativado;<br>4. 3, se o indicador “holds” está ativado;<br>5. em todos os outros casos, 0. |
| **DR-82 Ancestor Unit** | O campo “ancestor unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “isAncestorOf”;<br>2. em todos os outros casos, 0. |
| **DR-83 Parent Unit** | O campo “parent unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “isParentOf”;<br>2. em todos os outros casos, 0. |
| **DR-84 Grandparent Unit** | O campo “grandparent unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “isGrandparentOf”;<br>2. em todos os outros casos, 0. |
| **DR-85 Place Unit** | O campo “place unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o property é “attends”;<br>2. em todos os outros casos, 0. |
| **DR-86 House Number Value** | O campo “house number value” do statement é determinado pela seguinte prioridade:<br>1. o object value interpretado como número, se tudo o que segue é verdadeiro: o property é “houseNumber” e o in effect unit é 1;<br>2. em todos os outros casos, 0. |
| **DR-87 First Round One Order Key** | Um statement: first round one order key é o menor valor de round one order key entre os firings do statement que são round one single fired unit. |
| **DR-88 Snap Position** | O campo “snap position” do statement é determinado pela seguinte prioridade:<br>1. o sort order, se o indicador “in effect” está ativado;<br>2. 100000 mais o first round one order key, se o first round one order key é maior que 0;<br>3. o concluded round vezes 1000000 mais o sort order, se o indicador “holds” está ativado;<br>4. em todos os outros casos, 0. |
| **DR-89 First Fired Order Key** | Um statement: first fired order key é o menor valor de order key entre os firings do statement que são fired unit. |
| **DR-90 Subject Node Key** | Um statement: subject node key é igual a subject. |
| **DR-91 Object Node Key** | O campo “object node key” do statement é determinado pela seguinte prioridade:<br>1. “literal|”, seguido de o object value, seguido de “|”, seguido de o property datatype, se o object thing está vazio;<br>2. em todos os outros casos, o object thing. |
| **DR-92 Object Thing Node Kind** | Um statement: object thing node kind — obtido do object thing vinculado. |
| **DR-93 Object Node Kind** | O campo “object node kind” do statement é determinado pela seguinte prioridade:<br>1. “value”, se o object thing está vazio;<br>2. em todos os outros casos, o object thing node kind. |
| **DR-94 Object Value Node Label** | Um statement: object value node label — obtido do property vinculado. |
| **DR-95 Count of Violations As First** | Um statement: count of violations as first é o total de violation unit entre os disjoint checks relacionados a o statement. |
| **DR-96 Count of Violations As Second** | Um statement: count of violations as second é o total de violation unit entre os disjoint checks relacionados a o statement. |
| **DR-97 Is in Contradiction** | Um statement é considerado in contradiction se pelo menos uma das seguintes é verdadeira: o count of violations as first é maior que 0 ou o count of violations as second é maior que 0. |
| **DR-98 Count of Pending Firings** | Um statement: count of pending firings é o total de pending unit entre os firings relacionados a o statement. |
| **DR-99 Pending Unit** | O campo “pending unit” do statement é determinado pela seguinte prioridade:<br>1. 1, se o count of pending firings é maior que 0;<br>2. em todos os outros casos, 0. |
| **DR-100 Rule Enabled** | Um firing: rule enabled é verdadeiro quando o rule vinculado é enabled. |
| **DR-101 Kind Wording** | Um firing: kind wording — obtido do kind vinculado. |
| **DR-102 Kind Sort Order** | Um firing: kind sort order — obtido do kind vinculado. |
| **DR-103 Target Subject Label** | Um firing: target subject label — obtido do target vinculado. |
| **DR-104 Target Property Label** | Um firing: target property label — obtido do target vinculado. |
| **DR-105 Target Object Text** | Um firing: target object text — obtido do target vinculado. |
| **DR-106 Target is Conclusion** | Um firing: target is conclusion é verdadeiro quando o target vinculado é um conclusion. |
| **DR-107 Target Subject Node Key** | Um firing: target subject node key — obtido do target vinculado. |
| **DR-108 Target Object Node Key** | Um firing: target object node key — obtido do target vinculado. |
| **DR-109 Target First Fired Order Key** | Um firing: target first fired order key — obtido do target vinculado. |
| **DR-110 First Words** | Um firing: first words — obtido do first vinculado. |
| **DR-111 Second Words** | Um firing: second words — obtido do second vinculado. |
| **DR-112 First is in Effect** | Um firing: first is in effect é verdadeiro quando o first vinculado é in effect. |
| **DR-113 First Property** | Um firing: first property — obtido do first vinculado. |
| **DR-114 First Property Domain Class** | Um firing: first property domain class — obtido do first vinculado. |
| **DR-115 First Property Range Class** | Um firing: first property range class — obtido do first vinculado. |
| **DR-116 First Sort Order** | Um firing: first sort order — obtido do first vinculado. |
| **DR-117 Second is in Effect** | Um firing: second is in effect é verdadeiro quando o second vinculado é in effect. |
| **DR-118 First Holds After Round1** | Um firing: first holds after round1 é verdadeiro quando o first vinculado é holds after round1. |
| **DR-119 Second Holds After Round1** | Um firing: second holds after round1 é verdadeiro quando o second vinculado é holds after round1. |
| **DR-120 First Holds After Round2** | Um firing: first holds after round2 é verdadeiro quando o first vinculado é holds after round2. |
| **DR-121 Second Holds After Round2** | Um firing: second holds after round2 é verdadeiro quando o second vinculado é holds after round2. |
| **DR-122 First Holds** | Um firing: first holds é verdadeiro quando o first vinculado é holds. |
| **DR-123 Second Holds** | Um firing: second holds é verdadeiro quando o second vinculado é holds. |
| **DR-124 Target Holds** | Um firing: target holds é verdadeiro quando o target vinculado é holds. |
| **DR-125 Target Property** | Um firing: target property — obtido do target vinculado. |
| **DR-126 Target Property is Out of Ontology** | Um firing: target property is out of ontology é verdadeiro quando o target vinculado é out of ontology. |
| **DR-127 Applies** | Um firing é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “rule enabled” está ativado e o indicador “target property is out of ontology” não está ativado. |
| **DR-128 First Snap Position** | Um firing: first snap position — obtido do first vinculado. |
| **DR-129 Second Snap Position** | Um firing: second snap position — obtido do second vinculado. |
| **DR-130 Fired in Round1 Unit** | O campo “fired in round1 unit” do firing é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first is in effect” está ativado; e pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second is in effect” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-131 Fired in Round2 Unit** | O campo “fired in round2 unit” do firing é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first holds after round1” está ativado; e pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second holds after round1” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-132 Fired in Round3 Unit** | O campo “fired in round3 unit” do firing é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first holds after round2” está ativado; e pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second holds after round2” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-133 Round One Single Fired Unit** | O campo “round one single fired unit” do firing é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o fired in round1 unit é 1 e o second está vazio;<br>2. em todos os outros casos, 0. |
| **DR-134 Round One Order Key** | Um firing: round one order key é calculado como o first sort order vezes 10 mais o kind sort order. |
| **DR-135 Pending Unit** | O campo “pending unit” do firing é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “applies” está ativado; o indicador “first holds” está ativado; pelo menos uma das seguintes é verdadeira: o second está vazio ou o indicador “second holds” está ativado; e o indicador “target holds” não está ativado;<br>2. em todos os outros casos, 0. |
| **DR-136 Fired Unit** | Um firing: fired unit é igual a fired in round3 unit. |
| **DR-137 Round** | O campo “round” do firing é determinado pela seguinte prioridade:<br>1. 1, se o fired in round1 unit é 1;<br>2. 2, se o fired in round2 unit é 1;<br>3. 3, se o fired in round3 unit é 1;<br>4. em todos os outros casos, 0. |
| **DR-138 Order Key** | Um firing: order key é calculado como o round vezes 1000000000000000 mais o first snap position vezes 100000000 mais o kind sort order vezes 10000000 mais 0 se o second está vazio, em todos os outros casos o second snap position. |
| **DR-139 Is Chosen** | Um firing é considerado um chosen se tudo o que segue é verdadeiro: o fired unit é 1; o indicador “target is conclusion” está ativado; e o order key é o target first fired order key. |
| **DR-140 Card Text** | O campo “card text” do firing é determinado pela seguinte prioridade:<br>1. “Worked out by the ”, seguido de o kind wording, seguido de “ from “”, seguido de o first words, seguido de “””, seguido de “ and “”, seguido de o second words, seguido de “”” se pelo menos uma das seguintes é verdadeira: o kind é “chain” ou o kind é “transitive”, em todos os outros casos “ and “”, seguido de o first property, seguido de “ has domain ”, seguido de o first property domain class, seguido de “”” se o kind é “domain”, em todos os outros casos “ and “”, seguido de o first property, seguido de “ has range ”, seguido de o first property range class, seguido de “”” se o kind é “range”, em todos os outros casos “ and “”, seguido de o first property, seguido de “ is a subproperty of ”, seguido de o target property, seguido de “””, seguido de um ponto, se o indicador “chosen” está ativado;<br>2. em todos os outros casos, uma cadeia vazia. ⚠︎ mecânica <!-- rulespeak:reword --> |
| **DR-141 Name** | Um firing: name é igual a firing ID. |
| **DR-142 Rule Enabled** | Um disjoint check: rule enabled é verdadeiro quando o rule vinculado é enabled. |
| **DR-143 First Holds** | Um disjoint check: first holds é verdadeiro quando o first vinculado é holds. |
| **DR-144 Second Holds** | Um disjoint check: second holds é verdadeiro quando o second vinculado é holds. |
| **DR-145 Subject Label** | Um disjoint check: subject label — obtido do first vinculado. |
| **DR-146 Object Label** | Um disjoint check: object label — obtido do first vinculado. |
| **DR-147 Second Object Label** | Um disjoint check: second object label — obtido do second vinculado. |
| **DR-148 First Property** | Um disjoint check: first property — obtido do first vinculado. |
| **DR-149 Second Property** | Um disjoint check: second property — obtido do second vinculado. |
| **DR-150 Is About Classes** | Um disjoint check é considerado um about classes se tudo o que segue é verdadeiro: o first property tem valor e o first property é o second property. |
| **DR-151 Violation Unit** | O campo “violation unit” do disjoint check é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “rule enabled” está ativado; o indicador “first holds” está ativado; e o indicador “second holds” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-152 Alarm Text** | O campo “alarm text” do disjoint check é determinado pela seguinte prioridade:<br>1. “Contradiction found. ”, seguido de o subject label, seguido de “ is recorded as both ”, seguido de o object label, seguido de “ and ”, seguido de o second object label, seguido de “, which are disjoint. Check those facts and the selected disjoint rule.” se o indicador “about classes” está ativado, em todos os outros casos “Contradiction found. ”, seguido de o subject label, seguido de “ is recorded as both parent and spouse of ”, seguido de o object label, seguido de “. Check those facts and the selected disjoint rule.”, se o violation unit é 1;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-153 Name** | Um disjoint check: name é igual a disjoint check ID. |
| **DR-154 Name** | Um vocabulary: name é igual a label. |
| **DR-155 Namespace** | Um vocabulary link: namespace — obtido do vocabulary vinculado. |
| **DR-156 Thing Label** | Um vocabulary link: thing label — obtido do thing vinculado. |
| **DR-157 Property Label** | Um vocabulary link: property label — obtido do property vinculado. |
| **DR-158 Curie** | Um vocabulary link: curie é calculado como o vocabulary, seguido de “:”, seguido de o local name. |
| **DR-159 Term Label** | O campo “term label” do vocabulary link é determinado pela seguinte prioridade:<br>1. o property label, se o thing está vazio;<br>2. em todos os outros casos, o thing label. |
| **DR-160 Name** | Um vocabulary link: name é calculado como o term label, seguido de um espaço, seguido de o relation, seguido de um espaço, seguido de a curie. |
| **DR-161 Name** | Um scenario: name é igual a label. |
| **DR-162 Graph Has Facts to Add** | Um scenario: graph has facts to add é verdadeiro quando o graph vinculado tem um facts to add. |
| **DR-163 Is Available** | Um scenario é considerado available se pelo menos uma das seguintes é verdadeira: o fact baseline não é “next” ou o indicador “graph has facts to add” está ativado. |
| **DR-164 Name** | Um scenario fact change: name é igual a scenario fact change ID. |
| **DR-165 Name** | Um scenario rule setting: name é igual a scenario rule setting ID. |
| **DR-166 Name** | Um scenario pick: name é igual a scenario pick ID. |
| **DR-167 Name** | Um scenario departure: name é igual a scenario departure ID. |
| **DR-168 Name** | Um node layout: name é igual a node layout ID. |
| **DR-169 Name** | Um layout slot: name é igual a layout slot ID. |
| **DR-170 Name** | Um page text: name é igual a page text ID. |
| **DR-171 Name** | Um world text: name é igual a world text ID. |
| **DR-172 Name** | Um engine: name é igual a label. |
| **DR-173 Name** | Um rulebook tool: name é igual a label. |
| **DR-174 Name** | Um stop: name é igual a label. |
| **DR-175 Name** | Um street feature group: name é igual a label. |
| **DR-176 Name** | Um street feature: name é igual a label. |
| **DR-177 Name** | Um world template: name é igual a label. |
| **DR-178 Name** | Um rulebook version: name é calculado como “v”, seguido de o number. |
| **DR-179 Name** | Um rulebook edit: name é calculado como o table name, seguido de um espaço, seguido de o row key. |
| **DR-180 Name** | Um app user: name é igual a display name. |
| **DR-181 Name** | Um app role: name é igual a title. |
| **DR-182 Name** | Um world: name é igual a label. |

## 5 Rastreabilidade ao esquema

_A coluna de expressão é a definição da regra em notação Documentação —
a mesma lógica que o livro de regras armazena, escrita para um leitor de negócio._

| Elemento do esquema | Tipo | Expressão |
|----------------|------|------------|
| **Graphs.Name** | fórmula | `Label` |
| **Graphs.CountOfStatedFacts** | agregado | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | agregado | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | agregado | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | fórmula | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | agregado | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | fórmula | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | fórmula | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | agregado | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | fórmula | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | agregado | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | agregado | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | fórmula | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | agregado | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | fórmula | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | agregado | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | agregado | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | fórmula | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | fórmula | `MaxSortOrder + 1` |
| **Rules.Name** | fórmula | `Label` |
| **FiringKinds.Name** | fórmula | `Wording` |
| **FiringKinds.RuleEnabled** | consulta | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | consulta | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | consulta | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | consulta | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | fórmula | `Label` |
| **Things.NodeKey** | fórmula | `ThingId` |
| **Things.CountOfChildren** | agregado | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | agregado | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | agregado | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | agregado | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | agregado | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | agregado | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | fórmula | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | fórmula | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | fórmula | `DisplayName` |
| **PortraitAliases.Name** | fórmula | `PortraitAliasId` |
| **Properties.Name** | fórmula | `Label` |
| **Properties.CountOfStatedFacts** | agregado | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | fórmula | `PropertyAxiomId` |
| **ClassDefinitions.Name** | fórmula | `ClassDefinitionId` |
| **PickGroups.Name** | fórmula | `Label` |
| **PickLinks.Name** | fórmula | `PickLinkId` |
| **Statements.SubjectLabel** | consulta | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | consulta | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | consulta | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | consulta | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | consulta | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | consulta | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | consulta | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | consulta | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | consulta | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | consulta | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | consulta | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | consulta | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | consulta | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | fórmula | `ObjectThing = ""` |
| **Statements.ObjectText** | fórmula | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | fórmula | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | fórmula | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | fórmula | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | fórmula | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | agregado | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | fórmula | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | fórmula | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | fórmula | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | fórmula | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | fórmula | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | fórmula | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | fórmula | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | fórmula | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | agregado | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | fórmula | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | agregado | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | fórmula | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | agregado | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | fórmula | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | fórmula | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | fórmula | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | fórmula | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | fórmula | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | fórmula | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | fórmula | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | fórmula | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | fórmula | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | fórmula | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | agregado | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | fórmula | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | agregado | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | fórmula | `Subject` |
| **Statements.ObjectNodeKey** | fórmula | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | consulta | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | fórmula | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | consulta | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | agregado | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | agregado | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | fórmula | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | agregado | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | fórmula | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | consulta | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | consulta | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | consulta | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | consulta | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | consulta | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | consulta | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | consulta | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | consulta | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | consulta | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | consulta | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | consulta | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | consulta | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | consulta | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | consulta | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | consulta | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | consulta | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | consulta | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | consulta | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | consulta | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | consulta | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | consulta | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | consulta | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | consulta | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | consulta | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | consulta | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | consulta | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | consulta | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | fórmula | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | consulta | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | consulta | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | fórmula | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | fórmula | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | fórmula | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | fórmula | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | fórmula | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | fórmula | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | fórmula | `FiredInRound3Unit` |
| **Firings.Round** | fórmula | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | fórmula | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | fórmula | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | fórmula | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | fórmula | `FiringId` |
| **DisjointChecks.RuleEnabled** | consulta | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | consulta | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | consulta | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | consulta | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | consulta | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | consulta | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | consulta | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | consulta | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | fórmula | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | fórmula | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | fórmula | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | fórmula | `DisjointCheckId` |
| **Vocabularies.Name** | fórmula | `Label` |
| **VocabularyLinks.Namespace** | consulta | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | consulta | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | consulta | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | fórmula | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | fórmula | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | fórmula | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | fórmula | `Label` |
| **Scenarios.GraphHasFactsToAdd** | consulta | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | fórmula | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | fórmula | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | fórmula | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | fórmula | `ScenarioPickId` |
| **ScenarioDepartures.Name** | fórmula | `ScenarioDepartureId` |
| **NodeLayouts.Name** | fórmula | `NodeLayoutId` |
| **LayoutSlots.Name** | fórmula | `LayoutSlotId` |
| **PageTexts.Name** | fórmula | `PageTextId` |
| **WorldTexts.Name** | fórmula | `WorldTextId` |
| **Engines.Name** | fórmula | `Label` |
| **RulebookTools.Name** | fórmula | `Label` |
| **Stops.Name** | fórmula | `Label` |
| **StreetFeatureGroups.Name** | fórmula | `Label` |
| **StreetFeatures.Name** | fórmula | `Label` |
| **WorldTemplates.Name** | fórmula | `Label` |
| **RulebookVersions.Name** | fórmula | `Concat("v", Number)` |
| **RulebookEdits.Name** | fórmula | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | fórmula | `DisplayName` |
| **AppRoles.Name** | fórmula | `Title` |
| **Worlds.Name** | fórmula | `Label` |

---

> **RuleSpeak®** — a notação declarativa de regras de negócio criada por **Ronald G. Ross**, seguindo as convenções do **SBVR** — chegará em breve. Até lá, esta página mostra a documentação comum. [www.RonRoss.info](https://www.RonRoss.info)
