# 📘 Effortless Open Worlds — Документация

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Декларативные бизнес-правила, построенные из книги правил. Каждое утверждение
> выражает истину предметной области — это не процедура и не императив.
> Формулы книги правил — единственный источник истины; этот документ — их
> прочтение на простом языке.

## 1 Бизнес-словарь

_Примеры данных не показаны: the formula simulator failed to run: timed out. Значение не отображается вместо возможно неверного._

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Определённый атрибут. | _Display name of the graph._ |
| World ID | Определённый атрибут. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | Определённый атрибут. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | Определённый атрибут. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | Определённый атрибут. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | Определённый атрибут. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Определённый атрибут. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Определённый атрибут. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Определённый атрибут. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Определённый атрибут. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Определённый атрибут. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Определённый атрибут. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | Определённый атрибут. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Определённый атрибут. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Определённый атрибут. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | Определённый атрибут. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | Определённый атрибут. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | Определённый атрибут. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | Определённый атрибут. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | Определённый атрибут. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | Определённый атрибут. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | Определённый атрибут. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | Определённый атрибут. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | Определённый атрибут. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | Определённый атрибут. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | Определённый атрибут. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | Определённый атрибут. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | Определённый атрибут. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | Определённый атрибут. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Определённый атрибут. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | Определённый атрибут. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | Определённый атрибут. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | Определённый атрибут. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | Определённый атрибут. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast)._ |
| Name | Совпадает с label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Сумма «in effect unit» по записям «statements», связанным с graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Сумма «conclusion unit» по записям «statements», связанным с graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Сумма «violation unit» по записям «disjoint checks», связанным с graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Истинно, когда count of violations равно 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Сумма «pending unit» по записям «statements», связанным с graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Истинно, когда count of pending conclusions равно 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Определяется по приоритету: no conclusions text, если count of conclusions равно 0; во всех остальных случаях — пустая строка. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Сумма «listed off unit» по записям «statements», связанным с graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Истинно, когда count of facts to add больше 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Наименьшее значение «sort order» по записям «statements» (graph), которые являются «listed off unit». | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Наибольшее значение «activation seq» по записям «statements», связанным с graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Вычисляется как max activation seq плюс 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Наибольшее значение «sort order» по записям «statements» (graph), которые являются «listed unit». | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Вычисляется как max listed sort order плюс 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Наибольшее значение «sort order» по записям «statements», связанным с graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | Наибольшее значение «house number value» по записям «statements», связанным с graph. | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | Вычисляется как max house number, если max house number больше 100, во всех остальных случаях — 100 плюс 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | Вычисляется как max sort order плюс 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Определённый атрибут. | _The rule's name on the page._ |
| Explanation | Определённый атрибут. | _The rule's one-line explanation on the page._ |
| Is Enabled | Определённый атрибут. | _The rule's checkbox._ |
| Sort Order | Определённый атрибут. | _Position in the rule list._ |
| Is Addition | Определённый атрибут. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | Определённый атрибут. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | Определённый атрибут. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | Определённый атрибут. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | Определённый атрибут. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | Совпадает с label. | _Order 1. The rule's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Определённый атрибут. | _The rule switch this kind belongs to._ |
| Wording | Определённый атрибут. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Определённый атрибут. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Совпадает с wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Истинно, когда связанный «rule» является «enabled». | _Order 1. Whether the owning rule is switched on._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Определённый атрибут. | _The name the page shows._ |
| Kind | Определённый атрибут. | _'individual' or 'class'._ |
| Sort Order | Определённый атрибут. | _Position in the cast._ |
| Portrait | Определённый атрибут. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Определённый атрибут. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | Определённый атрибут. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | Определённый атрибут. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | Определённый атрибут. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | Определённый атрибут. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | Определённый атрибут. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | «display name» связанного «portrait». | _Order 1. The name the portrait goes by._ |
| Portrait Page | Берётся из связанного «portrait». | _Order 1. Where the portrait comes from._ |
| Portrait Image | Берётся из связанного «portrait». | _Order 1. The picture itself._ |
| Name | Совпадает с label. | _Order 1. The thing's name._ |
| Node Key | Совпадает с thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Сумма «parent unit» по записям «statements», связанным с thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Сумма «grandparent unit» по записям «statements», связанным с thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Сумма «ancestor unit» по записям «statements», связанным с thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Сумма «place unit» по записям «statements», связанным с thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Сумма «holds unit» по записям «statements», связанным с thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | Сумма «holds unit» по записям «statements», связанным с thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Истинно, когда выполняется хотя бы одно из следующего: count as subject больше 0 или count as object больше 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Определяется по приоритету: пустая строка, если kind пусто; «class», если kind равно «class»; «place», если count as place больше 0; во всех остальных случаях — «person». | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Определённый атрибут. | _The name the portrait goes by._ |
| Page | Определённый атрибут. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Определённый атрибут. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Определённый атрибут. | _Position in the credits._ |
| Name | Совпадает с display name. | _Order 1. The portrait's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Определённый атрибут. | _The portrait this name selects._ |
| Name | Совпадает с portrait alias ID. | _Order 1. The alias._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Определённый атрибут. | _The property's wording on the page._ |
| Property Kind | Определённый атрибут. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Определённый атрибут. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Определённый атрибут. | _Offered in the page's Add fact form._ |
| Has One Current Value | Определённый атрибут. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Определённый атрибут. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Определённый атрибут. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Определённый атрибут. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Определённый атрибут. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Определённый атрибут. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Определённый атрибут. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Определённый атрибут. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | Определённый атрибут. | _The class the domain rule gives this property's subject._ |
| Range Class | Определённый атрибут. | _The class the range rule gives this property's object._ |
| Sort Order | Определённый атрибут. | _Position in the Add fact form's property list._ |
| Value Node Label | Определённый атрибут. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Определённый атрибут. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Определённый атрибут. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Определённый атрибут. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Определённый атрибут. | _Position of this property in the current-record summary._ |
| Value Formula | Определённый атрибут. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | Определённый атрибут. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | Совпадает с label. | _Order 1. The property's wording._ |
| Count of Stated Facts | Сумма «on record unit» по записям «statements», связанным с property. | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Определённый атрибут. | _inverse, subproperty, chain or disjoint._ |
| Property | Определённый атрибут. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Определённый атрибут. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Определённый атрибут. | _The chain's second link._ |
| Through | Определённый атрибут. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | Определённый атрибут. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | Определённый атрибут. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | Совпадает с property axiom ID. | _Order 1. The axiom's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | Определённый атрибут. | _The class in words._ |
| Meaning | Определённый атрибут. | _What makes somebody or something one, in a sentence._ |
| Intersection of | Определённый атрибут. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | Определённый атрибут. | _The property the restriction is about._ |
| On Inverse | Определённый атрибут. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | Определённый атрибут. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | Определённый атрибут. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | Определённый атрибут. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | Определённый атрибут. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | Определённый атрибут. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | Определённый атрибут. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | Определённый атрибут. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | Определённый атрибут. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | Определённый атрибут. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | Определённый атрибут. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | Определённый атрибут. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | Определённый атрибут. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | Определённый атрибут. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | Определённый атрибут. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | Определённый атрибут. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | Определённый атрибут. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | Определённый атрибут. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | Определённый атрибут. | _The order the definitions are listed in._ |
| Name | Совпадает с class definition ID. | _Order 1. The definition's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | Определённый атрибут. | _How the panel words the group._ |
| Description | Определённый атрибут. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Определённый атрибут. | _Position of the group in the panel._ |
| Name | Совпадает с label. | _Order 1. The group, as the panel words it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | Определённый атрибут. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | Определённый атрибут. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | Определённый атрибут. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | Определённый атрибут. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | Совпадает с pick link ID. | _Order 1. The connection's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Определённый атрибут. | _The graph the fact belongs to._ |
| Subject | Определённый атрибут. | _What the fact describes._ |
| Property | Определённый атрибут. | _How the subject connects to the object._ |
| Object Thing | Определённый атрибут. | _The related thing, for an object or type property._ |
| Object Value | Определённый атрибут. | _The literal value, for a datatype property._ |
| Is Listed | Определённый атрибут. | _Shown in the page's fact list._ |
| Is Built in | Определённый атрибут. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Определённый атрибут. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | Определённый атрибут. | _The fact's checkbox._ |
| Activation Seq | Определённый атрибут. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Определённый атрибут. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Берётся из связанного «subject». | _Order 1. The subject's name._ |
| Property Label | Берётся из связанного «property». | _Order 1. The property's wording._ |
| Object Label | Берётся из связанного «object thing». | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Берётся из связанного «property». | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Истинно, когда связанный «property» имеет «one current value». | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Истинно, когда связанный «property» является «out of ontology». | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Берётся из связанного «property». | _Order 1. The property's domain class._ |
| Property Range Class | Берётся из связанного «property». | _Order 1. The property's range class._ |
| Literal Quote | Берётся из связанного «graph». | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Берётся из связанного «graph». | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Берётся из связанного «graph». | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Берётся из связанного «graph». | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Берётся из связанного «graph». | _Order 6. List position of the next fact to add._ |
| Is Literal | Истинно, когда object thing пусто. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Определяется по приоритету: object value, если object thing пусто; во всех остальных случаях — object label. | _Order 2. The object's name or the value._ |
| Name | Вычисляется как subject label, затем пробел, затем property label, затем пробел, затем object text. | _Order 3. The fact in words._ |
| Words | Вычисляется как subject label, затем пробел, затем property label, затем пробел, затем literal quote, затем object value, затем literal quote, затем literal type marker, затем property datatype, если object thing пусто, во всех остальных случаях — object label. ⚠︎ механически <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Определяется по приоритету: built in source text, если признак «built in» установлен; во всех остальных случаях — user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Вычисляется как subject, затем «|», затем property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Наибольшее значение «activation seq» по записям «statements», связанным с statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Истинно, когда выполняется всё следующее: activation seq больше 0 и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «property is out of ontology» не установлен; и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «in effect when stated» установлен. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | Определяется по приоритету: 1, если признак «on record» установлен; во всех остальных случаях — 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | Определяется по приоритету: 1, если признак «listed» установлен; во всех остальных случаях — 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Определяется по приоритету: 1, если признак «in effect» установлен; во всех остальных случаях — 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «listed» установлен и признак «in effect» не установлен; во всех остальных случаях — 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Истинно, когда выполняется всё следующее: listed off unit равно 1 и sort order равно next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Сумма «fired in round1 unit» по записям «firings», связанным с statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Истинно, когда выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round1 больше 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Сумма «fired in round2 unit» по записям «firings», связанным с statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Истинно, когда выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round2 больше 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Сумма «fired in round3 unit» по записям «firings», связанным с statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round3 больше 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «in effect» не установлен. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Определяется по приоритету: 1, если признак «holds» установлен; во всех остальных случаях — 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Определяется по приоритету: 1, если признак «conclusion» установлен; во всех остальных случаях — 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Определяется по приоритету: 0, если признак «in effect» установлен; 1, если признак «holds after round1» установлен; 2, если признак «holds after round2» установлен; 3, если признак «holds» установлен; во всех остальных случаях — 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «isAncestorOf»; во всех остальных случаях — 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «isParentOf»; во всех остальных случаях — 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «isGrandparentOf»; во всех остальных случаях — 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «attends»; во всех остальных случаях — 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | Определяется по приоритету: object value как число, если выполняется всё следующее: property равно «houseNumber» и in effect unit равно 1; во всех остальных случаях — 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | Наименьшее значение «round one order key» по записям «firings» (statement), которые являются «round one single fired unit». | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Определяется по приоритету: sort order, если признак «in effect» установлен; 100000 плюс first round one order key, если first round one order key больше 0; concluded round умножить на 1000000 плюс sort order, если признак «holds» установлен; во всех остальных случаях — 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Наименьшее значение «order key» по записям «firings» (statement), которые являются «fired unit». | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Совпадает с subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Определяется по приоритету: «literal|», затем object value, затем «|», затем property datatype, если object thing пусто; во всех остальных случаях — object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Берётся из связанного «object thing». | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Определяется по приоритету: «value», если object thing пусто; во всех остальных случаях — object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Берётся из связанного «property». | _Order 1. The small label under a value node._ |
| Count of Violations As First | Сумма «violation unit» по записям «disjoint checks», связанным с statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Сумма «violation unit» по записям «disjoint checks», связанным с statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Истинно, когда выполняется хотя бы одно из следующего: count of violations as first больше 0 или count of violations as second больше 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Сумма «pending unit» по записям «firings», связанным с statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Определяется по приоритету: 1, если count of pending firings больше 0; во всех остальных случаях — 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Определённый атрибут. | _How the rule applies._ |
| Rule | Определённый атрибут. | _The rule switch._ |
| Target | Определённый атрибут. | _The fact this application concludes._ |
| First | Определённый атрибут. | _The premise._ |
| Second | Определённый атрибут. | _The second premise, for the property chain._ |
| Rule Enabled | Истинно, когда связанный «rule» является «enabled». | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Берётся из связанного «kind». | _Order 1. How the card names the rule._ |
| Kind Sort Order | Берётся из связанного «kind». | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Берётся из связанного «target». | _Order 2. The concluded fact's subject._ |
| Target Property Label | Берётся из связанного «target». | _Order 2. The concluded fact's property._ |
| Target Object Text | Берётся из связанного «target». | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Истинно, когда связанный «target» является «conclusion». | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Берётся из связанного «target». | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Берётся из связанного «target». | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Берётся из связанного «target». | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Берётся из связанного «first». | _Order 3. The premise as the card quotes it._ |
| Second Words | Берётся из связанного «second». | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Истинно, когда связанный «first» является «in effect». | _Order 4. Whether the premise is in effect._ |
| First Property | Берётся из связанного «first». | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Берётся из связанного «first». | _Order 2. The premise property's domain class._ |
| First Property Range Class | Берётся из связанного «first». | _Order 2. The premise property's range class._ |
| First Sort Order | Берётся из связанного «first». | _Order 1. The premise's list position._ |
| Second is in Effect | Истинно, когда связанный «second» является «in effect». | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Истинно, когда связанный «first» является «holds after round1». | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Истинно, когда связанный «second» является «holds after round1». | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Истинно, когда связанный «first» является «holds after round2». | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Истинно, когда связанный «second» является «holds after round2». | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Истинно, когда связанный «first» является «holds». | _Order 16. Whether the premise holds._ |
| Second Holds | Истинно, когда связанный «second» является «holds». | _Order 16. Whether the second premise holds._ |
| Target Holds | Истинно, когда связанный «target» является «holds». | _Order 16. Whether the concluded fact holds._ |
| Target Property | Берётся из связанного «target». | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Истинно, когда связанный «target» является «out of ontology». | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Истинно, когда выполняется всё следующее: признак «rule enabled» установлен и признак «target property is out of ontology» не установлен. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Берётся из связанного «first». | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Берётся из связанного «second». | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first is in effect» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second is in effect» установлен; во всех остальных случаях — 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round1» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round1» установлен; во всех остальных случаях — 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round2» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round2» установлен; во всех остальных случаях — 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Определяется по приоритету: 1, если выполняется всё следующее: fired in round1 unit равно 1 и second пусто; во всех остальных случаях — 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Вычисляется как first sort order умножить на 10 плюс kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds» установлен; выполняется хотя бы одно из следующего: second пусто или признак «second holds» установлен; и признак «target holds» не установлен; во всех остальных случаях — 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Совпадает с fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Определяется по приоритету: 1, если fired in round1 unit равно 1; 2, если fired in round2 unit равно 1; 3, если fired in round3 unit равно 1; во всех остальных случаях — 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Вычисляется как round умножить на 1000000000000000 плюс first snap position умножить на 100000000 плюс kind sort order умножить на 10000000 плюс 0, если second пусто, во всех остальных случаях — second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Истинно, когда выполняется всё следующее: fired unit равно 1; признак «target is conclusion» установлен; и order key равно target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Определяется по приоритету: «Worked out by the », затем kind wording, затем « from “», затем first words, затем «”», затем « and “», затем second words, затем «”», если выполняется хотя бы одно из следующего: kind равно «chain» или kind равно «transitive», во всех остальных случаях — « and “», затем first property, затем « has domain », затем first property domain class, затем «”», если kind равно «domain», во всех остальных случаях — « and “», затем first property, затем « has range », затем first property range class, затем «”», если kind равно «range», во всех остальных случаях — « and “», затем first property, затем « is a subproperty of », затем target property, затем «”», затем точка, если признак «chosen» установлен; во всех остальных случаях — пустая строка. ⚠︎ механически <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Совпадает с firing ID. | _Order 1. The application's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Определённый атрибут. | _The graph._ |
| Rule | Определённый атрибут. | _The rule switch._ |
| First | Определённый атрибут. | _The first link._ |
| Second | Определённый атрибут. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Истинно, когда связанный «rule» является «enabled». | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Истинно, когда связанный «first» является «holds». | _Order 16. Whether the first link holds._ |
| Second Holds | Истинно, когда связанный «second» является «holds». | _Order 16. Whether the second link holds._ |
| Subject Label | Берётся из связанного «first». | _Order 2. The person recorded with both links._ |
| Object Label | Берётся из связанного «first». | _Order 2. The other person._ |
| Second Object Label | Берётся из связанного «second». | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | Берётся из связанного «first». | _The kind of fact the first fact is._ |
| Second Property | Берётся из связанного «second». | _The kind of fact the second fact is._ |
| Is About Classes | Истинно, когда выполняется всё следующее: first property имеет значение и first property равно second property. | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «rule enabled» установлен; признак «first holds» установлен; и признак «second holds» установлен; во всех остальных случаях — 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Определяется по приоритету: «Contradiction found. », затем subject label, затем « is recorded as both », затем object label, затем « and », затем second object label, затем «, which are disjoint. Check those facts and the selected disjoint rule.», если признак «about classes» установлен, во всех остальных случаях — «Contradiction found. », затем subject label, затем « is recorded as both parent and spouse of », затем object label, затем «. Check those facts and the selected disjoint rule.», если violation unit равно 1; во всех остальных случаях — пустая строка. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Совпадает с disjoint check ID. | _Order 1. The check's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Определённый атрибут. | _The vocabulary's name._ |
| Namespace | Определённый атрибут. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Определённый атрибут. | _Where the vocabulary is described._ |
| Sort Order | Определённый атрибут. | _Position in the list._ |
| Name | Совпадает с label. | _Order 1. The vocabulary's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Определённый атрибут. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Определённый атрибут. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Определённый атрибут. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Определённый атрибут. | _The outside vocabulary._ |
| Local Name | Определённый атрибут. | _The outside term's name within its vocabulary._ |
| Sort Order | Определённый атрибут. | _Position in the list._ |
| Namespace | Берётся из связанного «vocabulary». | _Order 1. The vocabulary's namespace._ |
| Thing Label | Берётся из связанного «thing». | _Order 1. The thing's name._ |
| Property Label | Берётся из связанного «property». | _Order 1. The property's wording._ |
| Curie | Вычисляется как vocabulary, затем «:», затем local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Определяется по приоритету: property label, если thing пусто; во всех остальных случаях — thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Вычисляется как term label, затем пробел, затем relation, затем пробел, затем curie. | _Order 3. The link in words._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Определённый атрибут. | _The question in words._ |
| Subject | Определённый атрибут. | _What the question asks about._ |
| Property | Определённый атрибут. | _The link or kind asked about (isA for "is a")._ |
| Object | Определённый атрибут. | _The thing or class asked about._ |
| Expected | Определённый атрибут. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Определённый атрибут. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Определённый атрибут. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Определённый атрибут. | _Position in the list._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Определённый атрибут. | _The graph._ |
| Label | Определённый атрибут. | _The button's text._ |
| Note | Определённый атрибут. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Определённый атрибут. | _Position among the buttons._ |
| Button Group | Определённый атрибут. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Определённый атрибут. | _Drawn as the filled button._ |
| Fact Baseline | Определённый атрибут. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Определённый атрибут. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Определённый атрибут. | _Clears the selected node or line._ |
| Clears Form Message | Определённый атрибут. | _Clears the Add fact form's message._ |
| Everyone Leaves | Определённый атрибут. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | Определённый атрибут. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | Совпадает с label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Истинно, когда связанный «graph» имеет «facts to add». | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Истинно, когда выполняется хотя бы одно из следующего: fact baseline не равно «next» или признак «graph has facts to add» установлен. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Определённый атрибут. | _The button._ |
| Subject | Определённый атрибут. | _The subject whose facts change._ |
| Property | Определённый атрибут. | _The property whose facts change._ |
| Object Key | Определённый атрибут. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Определённый атрибут. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Определённый атрибут. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Определённый атрибут. | _Order of the change within the button._ |
| Name | Совпадает с scenario fact change ID. | _Order 1. The change's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Определённый атрибут. | _The button._ |
| Rule | Определённый атрибут. | _The rule switch._ |
| Is Enabled | Определённый атрибут. | _The state the button puts the switch in._ |
| Name | Совпадает с scenario rule setting ID. | _Order 1. The setting's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Определённый атрибут. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Определённый атрибут. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Определённый атрибут. | _The key of the pick, by its kind._ |
| Is on | Определённый атрибут. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Совпадает с scenario pick ID. | _Order 1. The row's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | Определённый атрибут. | _The scenario._ |
| Thing | Определённый атрибут. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Совпадает с scenario departure ID. | _Order 1. The row's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Определённый атрибут. | _The layout: 'default' or 'subject-details'._ |
| Node Key | Определённый атрибут. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Определённый атрибут. | _Horizontal position._ |
| Y | Определённый атрибут. | _Vertical position._ |
| Name | Совпадает с node layout ID. | _Order 1. The position's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Определённый атрибут. | _Order in which slots are used._ |
| X | Определённый атрибут. | _Horizontal position._ |
| Y | Определённый атрибут. | _Vertical position._ |
| Name | Совпадает с layout slot ID. | _Order 1. The slot's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Определённый атрибут. | _The string._ |
| Name | Совпадает с page text ID. | _Order 1. The string's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | Определённый атрибут. | _The string._ |
| Name | Совпадает с world text ID. | _Order 1. The string's key._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Определённый атрибут. | _The engine's name in the switcher._ |
| Substrate | Определённый атрибут. | _The conformance harness's name for this substrate._ |
| Is Default | Определённый атрибут. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Определённый атрибут. | _What computes the page on this engine._ |
| Sort Order | Определённый атрибут. | _Position in the switcher._ |
| Name | Совпадает с label. | _Order 1. The engine's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Определённый атрибут. | _The tool's name._ |
| Adds | Определённый атрибут. | _What it adds, for this form of the rulebook._ |
| Href | Определённый атрибут. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Определённый атрибут. | _The link's text._ |
| Sort Order | Определённый атрибут. | _Position in the panel._ |
| Form | Определённый атрибут. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Совпадает с label. | _Order 1. The tool's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | Определённый атрибут. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Определённый атрибут. | _The stop's name._ |
| Chip Label | Определённый атрибут. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Определённый атрибут. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Определённый атрибут. | _What a reader can add at this stop._ |
| Editor Path | Определённый атрибут. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | Определённый атрибут. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Определённый атрибут. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Определённый атрибут. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | Совпадает с label. | _Order 1. The stop's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | Определённый атрибут. | _The group's heading in the street's settings._ |
| Description | Определённый атрибут. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Определённый атрибут. | _Order of the groups in the street's settings._ |
| Name | Совпадает с label. | _Order 1. The group's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | Определённый атрибут. | _How the page words the drawing._ |
| Description | Определённый атрибут. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | Определённый атрибут. | _The group of the street's settings it is listed under._ |
| Switch Field | Определённый атрибут. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | Определённый атрибут. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | Определённый атрибут. | _Position in the street's settings._ |
| Name | Совпадает с label. | _Order 1. The drawing, as the page words it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | Определённый атрибут. | _The world's name, as home offers it._ |
| Description | Определённый атрибут. | _What the world is, in a sentence a person reads before picking it._ |
| File | Определённый атрибут. | _The world file, relative to the project's worlds folder._ |
| Is Default | Определённый атрибут. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | Определённый атрибут. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | Определённый атрибут. | _Position among the worlds offered._ |
| World Type | Определённый атрибут. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | Совпадает с label. | _Order 1. The world's name._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Определённый атрибут. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Определённый атрибут. | _The name the version was saved under; blank when it was given none._ |
| Hash | Определённый атрибут. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Определённый атрибут. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | Определённый атрибут. | _The version the rows were changed from when this one was saved._ |
| Engine | Определённый атрибут. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | Определённый атрибут. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | Определённый атрибут. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | Определённый атрибут. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Определённый атрибут. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Вычисляется как «v», затем number. | _Order 1. The version as the Versions page names it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Определённый атрибут. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Определённый атрибут. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Определённый атрибут. | _The order of this row inside its change._ |
| Table Name | Определённый атрибут. | _The table whose row was changed._ |
| Row Key | Определённый атрибут. | _The key of the row that was changed._ |
| Before JSON | Определённый атрибут. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Определённый атрибут. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Определённый атрибут. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Определённый атрибут. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Определённый атрибут. | _When the change was made._ |
| Name | Вычисляется как table name, затем пробел, затем row key. | _Order 1. The row as the list of edits names it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Определённый атрибут. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Определённый атрибут. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Определённый атрибут. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Определённый атрибут. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Определённый атрибут. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Определённый атрибут. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Определённый атрибут. | _Display order in lists and reports._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Определённый атрибут. | _The table this field belongs to._ |
| Field Name | Определённый атрибут. | _The field name as it appears in the rulebook schema._ |
| Field Type | Определённый атрибут. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Определённый атрибут. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Определённый атрибут. | _True for the field that identifies a row of its table._ |
| Description | Определённый атрибут. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Определённый атрибут. | _Human-readable name shown in the editor._ |
| Description | Определённый атрибут. | _What this role is for and who typically holds it._ |
| Default CRUD | Определённый атрибут. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Определённый атрибут. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Определённый атрибут. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Определённый атрибут. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Определённый атрибут. | _The email address the user signs in with. Unique._ |
| Display Name | Определённый атрибут. | _Name shown in the application._ |
| ERB Role | Определённый атрибут. | _The role this user holds._ |
| External User ID | Определённый атрибут. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Определённый атрибут. | _False disables the account without deleting its history._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Определённый атрибут. | _The role this override belongs to._ |
| ERB Table | Определённый атрибут. | _The table being overridden._ |
| CRUD | Определённый атрибут. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Определённый атрибут. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Определённый атрибут. | _The role this override belongs to._ |
| ERB Field | Определённый атрибут. | _The field being overridden._ |
| CRUD | Определённый атрибут. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Определённый атрибут. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Определённый атрибут. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Определённый атрибут. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Определённый атрибут. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Определённый атрибут. | _What this variable represents and where its value ultimately comes from._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Определённый атрибут. | _Package name shown in the report._ |
| Description | Определённый атрибут. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Определённый атрибут. | _The build phase this package is mainly delivered in._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Определённый атрибут. | _Epic name shown in the report._ |
| Description | Определённый атрибут. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Определённый атрибут. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Определённый атрибут. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Определённый атрибут. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Определённый атрибут. | _The package this epic is sold as part of._ |
| Sort Order | Определённый атрибут. | _Display order within the package._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Определённый атрибут. | _Feature name._ |
| ERB Epic | Определённый атрибут. | _The epic this feature belongs to._ |
| ERB Package | Определённый атрибут. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Определённый атрибут. | _Display order within the epic._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Определённый атрибут. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Определённый атрибут. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Определённый атрибут. | _Display order from easiest to hardest._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Определённый атрибут. | _Discipline name._ |
| Share Percent | Определённый атрибут. | _Percentage of every price attributed to this discipline._ |
| Description | Определённый атрибут. | _What this discipline covers._ |
| Client Visible | Определённый атрибут. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Определённый атрибут. | _Ordinal of this phase in the plan._ |
| Title | Определённый атрибут. | _Phase name shown in the report._ |
| Description | Определённый атрибут. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Определённый атрибут. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Определённый атрибут. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Определённый атрибут. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Определённый атрибут. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Определённый атрибут. | _Planned duration in months._ |
| Phase Kind | Определённый атрибут. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Определённый атрибут. | _True for the single phase this document is asking for._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Определённый атрибут. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Определённый атрибут. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Определённый атрибут. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Определённый атрибут. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Определённый атрибут. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Определённый атрибут. | _The phase this story is delivered in._ |
| ERB Epic | Определённый атрибут. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Определённый атрибут. | _The feature this story implements._ |
| ERB Effort Class | Определённый атрибут. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Определённый атрибут. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Определённый атрибут. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Определённый атрибут. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Определённый атрибут. | _The note shown when the story needs new modelling._ |
| Roadblock | Определённый атрибут. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Определённый атрибут. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Определённый атрибут. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Определённый атрибут. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Определённый атрибут. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Определённый атрибут. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Определённый атрибут. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Определённый атрибут. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Определённый атрибут. | _The story this criterion belongs to._ |
| Criterion | Определённый атрибут. | _The testable statement._ |
| Sort Order | Определённый атрибут. | _The order criteria are read in._ |
| Depends on Criterion | Определённый атрибут. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Определённый атрибут. | _True once the client has accepted this criterion as met._ |
| Accepted At | Определённый атрибут. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Определённый атрибут. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Определённый атрибут. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Определённый атрибут. | _Heading override; blank keeps the shipped heading._ |
| Body | Определённый атрибут. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Определённый атрибут. | _replace, append or prepend; default append._ |
| Sort Order | Определённый атрибут. | _Order within a section key._ |
| Client Visible | Определённый атрибут. | _False hides this row from the client-facing document._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Определённый атрибут. | _When this status was recorded._ |
| ERB Build Phase | Определённый атрибут. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Определённый атрибут. | _How many stories were in scope._ |
| Criteria Total | Определённый атрибут. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Определённый атрибут. | _Of those, how many were accepted._ |
| Units Total | Определённый атрибут. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Определённый атрибут. | _Units of work accepted._ |
| Accepted Percent | Определённый атрибут. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Определённый атрибут. | _What changed, for example criterion acc-01-a accepted._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Определённый атрибут. | _The story that has the prerequisite._ |
| Depends on Story | Определённый атрибут. | _The story it needs first._ |
| Note | Определённый атрибут. | _Why the dependency exists, when it is not obvious._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Определённый атрибут. | _The line as the customer reads it._ |
| Description | Определённый атрибут. | _What it covers._ |
| Kind | Определённый атрибут. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Определённый атрибут. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Определённый атрибут. | _The amount of a fixed line._ |
| Percent | Определённый атрибут. | _The percent of a percent line, 0 to 100._ |
| Hours | Определённый атрибут. | _The hours of an hourly line._ |
| Hourly Rate | Определённый атрибут. | _The rate of an hourly line._ |
| Recurrence | Определённый атрибут. | _one-time, monthly or yearly._ |
| Yearly Amount | Определённый атрибут. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Определённый атрибут. | _True lets the customer leave the line out._ |
| Is Included by Default | Определённый атрибут. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Определённый атрибут. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Определённый атрибут. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Определённый атрибут. | _The tier as the customer reads it._ |
| Minimum Amount | Определённый атрибут. | _The discountable total at which the tier starts._ |
| Percent | Определённый атрибут. | _The discount, 0 to 100._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Определённый атрибут. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Определённый атрибут. | _How the app shows this person._ |
| App Role | Определённый атрибут. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Определённый атрибут. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Совпадает с display name. | _Order 1. Display label for this person._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Определённый атрибут. | _How the app shows the role._ |
| Description | Определённый атрибут. | _What someone holding it does._ |
| Name | Совпадает с title. | _Order 1. Display label for this role._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Определённый атрибут. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Определённый атрибут. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Определённый атрибут. | _The SQL._ |
| SQL Target | Определённый атрибут. | _Empty or Postgres._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Совпадает с label. | _Order 1. The world as it is named._ |
| Label | Определённый атрибут. | _The world's name, as its owner sees it at home._ |
| App User | Определённый атрибут. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Определённый атрибут. | _When the world was made._ |
| Started From | Определённый атрибут. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 Типы фактов

- **firing kind** ссылается ровно на один **rule**
- **thing** может ссылаться на один **portrait**
- **portrait aliase** ссылается ровно на один **portrait**
- **property** может ссылаться на один **thing**
- **property axiom** ссылается ровно на один **firing kind**
- **property axiom** ссылается ровно на один **property**
- **class definition** может ссылаться на один **property**
- **statement** ссылается ровно на один **graph**
- **statement** ссылается ровно на один **thing**
- **statement** ссылается ровно на один **property**
- **firing** ссылается ровно на один **firing kind**
- **firing** ссылается ровно на один **rule**
- **firing** ссылается ровно на один **statement**
- **disjoint check** ссылается ровно на один **graph**
- **disjoint check** ссылается ровно на один **rule**
- **disjoint check** ссылается ровно на один **statement**
- **vocabulary link** может ссылаться на один **thing**
- **vocabulary link** может ссылаться на один **property**
- **vocabulary link** ссылается ровно на один **vocabulary**
- **competency question** ссылается ровно на один **thing**
- **competency question** ссылается ровно на один **property**
- **scenario** ссылается ровно на один **graph**
- **scenario fact change** ссылается ровно на один **scenario**
- **scenario fact change** ссылается ровно на один **thing**
- **scenario fact change** ссылается ровно на один **property**
- **scenario rule setting** ссылается ровно на один **scenario**
- **scenario rule setting** ссылается ровно на один **rule**
- **scenario pick** ссылается ровно на один **scenario**
- **scenario departure** ссылается ровно на один **scenario**
- **street feature** может ссылаться на один **street feature group**
- **rulebook version** может ссылаться на один **engine**
- **rulebook version** может ссылаться на один **world**
- **ERB table** может ссылаться на один **ERB table**
- **ERB field** может ссылаться на один **ERB table**
- **ERB user** может ссылаться на один **ERB role**
- **ERB role table permission** может ссылаться на один **ERB role**
- **ERB role table permission** может ссылаться на один **ERB table**
- **ERB role field permission** может ссылаться на один **ERB role**
- **ERB role field permission** может ссылаться на один **ERB field**
- **ERB package** может ссылаться на один **ERB build phase**
- **ERB epic** может ссылаться на один **ERB package**
- **ERB feature** может ссылаться на один **ERB epic**
- **ERB feature** может ссылаться на один **ERB package**
- **ERB user story** может ссылаться на один **ERB build phase**
- **ERB user story** может ссылаться на один **ERB epic**
- **ERB user story** может ссылаться на один **ERB feature**
- **ERB user story** может ссылаться на один **ERB effort class**
- **ERB user story** может ссылаться на один **ERB user story**
- **ERB acceptance criterion** может ссылаться на один **ERB user story**
- **ERB acceptance criterion** может ссылаться на один **ERB acceptance criterion**
- **ERB status snapshot** может ссылаться на один **ERB build phase**
- **ERB story dependency** может ссылаться на один **ERB user story**
- **app user** может ссылаться на один **app role**
- **world** ссылается ровно на один **app user**

## 3 Оперативные правила

_Оперативные правила формулируют, что бизнес **обязывает**, **запрещает** или
рекомендует (**следует**). Структурные правила берутся из обязательных полей и внешних
ключей; семантические — из таблицы Constraints, каждое опирается на булево значение,
которое книга правил уже вычисляет (со ссылкой DR-N в определяющих правилах ниже)._

### Структурные ограничения (из схемы)

- Graph **обязан** иметь label; literal quote; literal type marker; built in source text; user source text; no conclusions text; rounds; big school min size; и street speed, а также фиксировать то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; и то, он является «closed» ли.
- Rule **обязан** иметь label; explanation; и sort order, а также фиксировать то, он является «enabled» ли и то, он является «addition» ли.
- Firing kind **обязан** ссылаться ровно на один «rule».
- Firing kind **обязан** иметь wording и sort order.
- Thing **обязан** иметь label; kind; и sort order.
- Portrait **обязан** иметь display name; page; image; и sort order.
- Portrait aliase **обязан** ссылаться ровно на один «portrait».
- Property **обязан** иметь label; property kind; и sort order, а также фиксировать то, он является «user addable» ли; то, он имеет «one current value» ли; то, он является «symmetric» ли; и то, он является «transitive» ли.
- Property axiom **обязан** ссылаться ровно на один «firing kind» в роли «kind».
- Property axiom **обязан** ссылаться ровно на один «property».
- Property axiom **обязан** ссылаться ровно на один «property» в роли «first».
- Class definition **обязан** иметь label.
- Pick group **обязан** иметь label; description; и sort order.
- Pick link **обязан** иметь from pick; relation; и to pick, а также фиксировать то, он является «required» ли.
- Statement **обязан** ссылаться ровно на один «graph».
- Statement **обязан** ссылаться ровно на один «thing» в роли «subject».
- Statement **обязан** ссылаться ровно на один «property».
- Statement **обязан** иметь activation seq и sort order, а также фиксировать то, он является «listed» ли; то, он является «built in» ли; то, он является «detail» ли; и то, он является «stated» ли.
- Firing **обязан** ссылаться ровно на один «firing kind» в роли «kind».
- Firing **обязан** ссылаться ровно на один «rule».
- Firing **обязан** ссылаться ровно на один «statement» в роли «target».
- Firing **обязан** ссылаться ровно на один «statement» в роли «first».
- Disjoint check **обязан** ссылаться ровно на один «graph».
- Disjoint check **обязан** ссылаться ровно на один «rule».
- Disjoint check **обязан** ссылаться ровно на один «statement» в роли «first».
- Disjoint check **обязан** ссылаться ровно на один «statement» в роли «second».
- Vocabulary **обязан** иметь label; namespace; и sort order.
- Vocabulary link **обязан** ссылаться ровно на один «vocabulary».
- Vocabulary link **обязан** иметь relation; local name; и sort order.
- Competency question **обязан** ссылаться ровно на один «thing» в роли «subject».
- Competency question **обязан** ссылаться ровно на один «property».
- Competency question **обязан** ссылаться ровно на один «thing» в роли «object».
- Competency question **обязан** иметь question; expected; rules on; source; и sort order.
- Scenario **обязан** ссылаться ровно на один «graph».
- Scenario **обязан** иметь label; sort order; button group; и fact baseline, а также фиксировать то, он является «primary» ли; то, он является «clears selection» ли; то, он является «clears form message» ли; и то, он является «everyone leaves» ли.
- Scenario fact change **обязан** ссылаться ровно на один «scenario».
- Scenario fact change **обязан** ссылаться ровно на один «thing» в роли «subject».
- Scenario fact change **обязан** ссылаться ровно на один «property».
- Scenario fact change **обязан** иметь action и sort order, а также фиксировать то, он является «adds to list» ли.
- Scenario rule setting **обязан** ссылаться ровно на один «scenario».
- Scenario rule setting **обязан** ссылаться ровно на один «rule».
- Scenario rule setting **обязан** фиксировать то, он является «enabled» ли.
- Scenario pick **обязан** ссылаться ровно на один «scenario».
- Scenario pick **обязан** иметь pick kind и pick, а также фиксировать то, он является «on» ли.
- Scenario departure **обязан** ссылаться ровно на один «scenario».
- Scenario departure **обязан** иметь thing.
- Node layout **обязан** иметь layout; node key; x; и y.
- Layout slot **обязан** иметь sort order; x; и y.
- Page text **обязан** иметь text.
- World text **обязан** иметь text.
- Engine **обязан** иметь label; substrate; description; и sort order, а также фиксировать то, он является «default» ли.
- Rulebook tool **обязан** иметь label; adds; sort order; и form.
- Stop **обязан** иметь number; label; chip label; shows; adds; editor path; и form.
- Street feature group **обязан** иметь label; description; и sort order.
- Street feature **обязан** иметь label; description; switch field; и sort order.
- World template **обязан** иметь label; description; file; sort order; и world type, а также фиксировать то, он является «default» ли и то, он является «random» ли.
- App user **обязан** иметь email address, а также фиксировать то, он является «active» ли.
- ERB customization **обязан** иметь name.
- World **обязан** ссылаться ровно на один «app user».
- World **обязан** иметь label и created at.

## 4 Определяющие правила

_Все утверждения выражают истины предметной области; это не процедуры и не
императивы. Вместо «тогда и только тогда» используется «только если», чтобы
одностороннюю необходимость не приняли за эквивалентность. Пометка
**⚠︎ механически** указывает правило, чья детерминированная формулировка верна,
но тяжеловесна — сигнал для необязательной переформулировки, а не дефект._

| ID | Декларативное правило |
|----|------------------|
| **DR-1 Name** | Graph: «name» совпадает с label. |
| **DR-2 Count of Stated Facts** | Graph: «count of stated facts» — это сумма «in effect unit» по записям «statements», связанным с graph. |
| **DR-3 Count of Conclusions** | Graph: «count of conclusions» — это сумма «conclusion unit» по записям «statements», связанным с graph. |
| **DR-4 Count of Violations** | Graph: «count of violations» — это сумма «violation unit» по записям «disjoint checks», связанным с graph. |
| **DR-5 Is Consistent** | Graph считается «consistent», если count of violations равно 0. |
| **DR-6 Count of Pending Conclusions** | Graph: «count of pending conclusions» — это сумма «pending unit» по записям «statements», связанным с graph. |
| **DR-7 Is Complete** | Graph считается «complete», если count of pending conclusions равно 0. |
| **DR-8 Conclusions Message** | Поле «conclusions message» (Graph) определяется по следующему приоритету:<br>1. no conclusions text, если count of conclusions равно 0;<br>2. во всех остальных случаях — пустая строка. |
| **DR-9 Count of Facts to Add** | Graph: «count of facts to add» — это сумма «listed off unit» по записям «statements», связанным с graph. |
| **DR-10 Has Facts to Add** | Graph считается имеющим «facts to add», если count of facts to add больше 0. |
| **DR-11 Next Fact Sort Order** | Graph: «next fact sort order» — это наименьшее значение «sort order» по записям «statements» (graph), которые являются «listed off unit». |
| **DR-12 Max Activation Seq** | Graph: «max activation seq» — это наибольшее значение «activation seq» по записям «statements», связанным с graph. |
| **DR-13 Next Activation Seq** | Graph: «next activation seq» вычисляется как max activation seq плюс 1. |
| **DR-14 Max Listed Sort Order** | Graph: «max listed sort order» — это наибольшее значение «sort order» по записям «statements» (graph), которые являются «listed unit». |
| **DR-15 Next Listed Sort Order** | Graph: «next listed sort order» вычисляется как max listed sort order плюс 1. |
| **DR-16 Max Sort Order** | Graph: «max sort order» — это наибольшее значение «sort order» по записям «statements», связанным с graph. |
| **DR-17 Max House Number** | Graph: «max house number» — это наибольшее значение «house number value» по записям «statements», связанным с graph. |
| **DR-18 Next House Number** | Graph: «next house number» вычисляется как max house number, если max house number больше 100, во всех остальных случаях — 100 плюс 1. |
| **DR-19 Next Candidate Sort Order** | Graph: «next candidate sort order» вычисляется как max sort order плюс 1. |
| **DR-20 Name** | Rule: «name» совпадает с label. |
| **DR-21 Name** | Firing kind: «name» совпадает с wording. |
| **DR-22 Rule Enabled** | Firing kind: «rule enabled» истинно, когда связанный «rule» является «enabled». |
| **DR-23 Portrait Name** | Thing: «portrait name» — это «display name» связанного «portrait». |
| **DR-24 Portrait Page** | Thing: «portrait page» — берётся из связанного «portrait». |
| **DR-25 Portrait Image** | Thing: «portrait image» — берётся из связанного «portrait». |
| **DR-26 Name** | Thing: «name» совпадает с label. |
| **DR-27 Node Key** | Thing: «node key» совпадает с thing ID. |
| **DR-28 Count of Children** | Thing: «count of children» — это сумма «parent unit» по записям «statements», связанным с thing. |
| **DR-29 Count of Grandchildren** | Thing: «count of grandchildren» — это сумма «grandparent unit» по записям «statements», связанным с thing. |
| **DR-30 Count of Descendants** | Thing: «count of descendants» — это сумма «ancestor unit» по записям «statements», связанным с thing. |
| **DR-31 Count As Place** | Thing: «count as place» — это сумма «place unit» по записям «statements», связанным с thing. |
| **DR-32 Count As Subject** | Thing: «count as subject» — это сумма «holds unit» по записям «statements», связанным с thing. |
| **DR-33 Count As Object** | Thing: «count as object» — это сумма «holds unit» по записям «statements», связанным с thing. |
| **DR-34 Is in Graph** | Thing считается «in graph», если выполняется хотя бы одно из следующего: count as subject больше 0 или count as object больше 0. |
| **DR-35 Node Kind** | Поле «node kind» (Thing) определяется по следующему приоритету:<br>1. пустая строка, если kind пусто;<br>2. «class», если kind равно «class»;<br>3. «place», если count as place больше 0;<br>4. во всех остальных случаях — «person». |
| **DR-36 Name** | Portrait: «name» совпадает с display name. |
| **DR-37 Name** | Portrait aliase: «name» совпадает с portrait alias ID. |
| **DR-38 Name** | Property: «name» совпадает с label. |
| **DR-39 Count of Stated Facts** | Property: «count of stated facts» — это сумма «on record unit» по записям «statements», связанным с property. |
| **DR-40 Name** | Property axiom: «name» совпадает с property axiom ID. |
| **DR-41 Name** | Class definition: «name» совпадает с class definition ID. |
| **DR-42 Name** | Pick group: «name» совпадает с label. |
| **DR-43 Name** | Pick link: «name» совпадает с pick link ID. |
| **DR-44 Subject Label** | Statement: «subject label» — берётся из связанного «subject». |
| **DR-45 Property Label** | Statement: «property label» — берётся из связанного «property». |
| **DR-46 Object Label** | Statement: «object label» — берётся из связанного «object thing». |
| **DR-47 Property Datatype** | Statement: «property datatype» — берётся из связанного «property». |
| **DR-48 Property Has One Current Value** | Statement: «property has one current value» истинно, когда связанный «property» имеет «one current value». |
| **DR-49 Property is Out of Ontology** | Statement: «property is out of ontology» истинно, когда связанный «property» является «out of ontology». |
| **DR-50 Property Domain Class** | Statement: «property domain class» — берётся из связанного «property». |
| **DR-51 Property Range Class** | Statement: «property range class» — берётся из связанного «property». |
| **DR-52 Literal Quote** | Statement: «literal quote» — берётся из связанного «graph». |
| **DR-53 Literal Type Marker** | Statement: «literal type marker» — берётся из связанного «graph». |
| **DR-54 Built in Source Text** | Statement: «built in source text» — берётся из связанного «graph». |
| **DR-55 User Source Text** | Statement: «user source text» — берётся из связанного «graph». |
| **DR-56 Next Fact Sort Order** | Statement: «next fact sort order» — берётся из связанного «graph». |
| **DR-57 Is Literal** | Statement считается «literal», если object thing пусто. |
| **DR-58 Object Text** | Поле «object text» (Statement) определяется по следующему приоритету:<br>1. object value, если object thing пусто;<br>2. во всех остальных случаях — object label. |
| **DR-59 Name** | Statement: «name» вычисляется как subject label, затем пробел, затем property label, затем пробел, затем object text. |
| **DR-60 Words** | Statement: «words» вычисляется как subject label, затем пробел, затем property label, затем пробел, затем literal quote, затем object value, затем literal quote, затем literal type marker, затем property datatype, если object thing пусто, во всех остальных случаях — object label. ⚠︎ механически <!-- rulespeak:reword --> |
| **DR-61 Source** | Поле «source» (Statement) определяется по следующему приоритету:<br>1. built in source text, если признак «built in» установлен;<br>2. во всех остальных случаях — user source text. |
| **DR-62 Subject Property Key** | Statement: «subject property key» вычисляется как subject, затем «|», затем property. |
| **DR-63 Latest Sibling Activation Seq** | Statement: «latest sibling activation seq» — это наибольшее значение «activation seq» по записям «statements», связанным с statement. |
| **DR-64 Is in Effect When Stated** | Statement считается «in effect when stated», если выполняется всё следующее: activation seq больше 0 и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. |
| **DR-65 Is in Effect** | Statement считается «in effect», если выполняется всё следующее: признак «stated» установлен; признак «property is out of ontology» не установлен; и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. |
| **DR-66 Is on Record** | Statement считается «on record», если выполняется всё следующее: признак «stated» установлен и признак «in effect when stated» установлен. |
| **DR-67 On Record Unit** | Поле «on record unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «on record» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-68 Listed Unit** | Поле «listed unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «listed» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-69 In Effect Unit** | Поле «in effect unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «in effect» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-70 Listed Off Unit** | Поле «listed off unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «listed» установлен и признак «in effect» не установлен;<br>2. во всех остальных случаях — 0. |
| **DR-71 Is Next to Add** | Statement считается «next to add», если выполняется всё следующее: listed off unit равно 1 и sort order равно next fact sort order. |
| **DR-72 Count of Firings in Round1** | Statement: «count of firings in round1» — это сумма «fired in round1 unit» по записям «firings», связанным с statement. |
| **DR-73 Holds After Round1** | Statement считается удовлетворяющим условию «after round1», если выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round1 больше 0. |
| **DR-74 Count of Firings in Round2** | Statement: «count of firings in round2» — это сумма «fired in round2 unit» по записям «firings», связанным с statement. |
| **DR-75 Holds After Round2** | Statement считается удовлетворяющим условию «after round2», если выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round2 больше 0. |
| **DR-76 Count of Firings in Round3** | Statement: «count of firings in round3» — это сумма «fired in round3 unit» по записям «firings», связанным с statement. |
| **DR-77 Holds** | Statement считается удовлетворяющим условию «», если выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round3 больше 0. |
| **DR-78 Is Conclusion** | Statement считается «conclusion», если выполняется всё следующее: признак «holds» установлен и признак «in effect» не установлен. |
| **DR-79 Holds Unit** | Поле «holds unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «holds» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-80 Conclusion Unit** | Поле «conclusion unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «conclusion» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-81 Concluded Round** | Поле «concluded round» (Statement) определяется по следующему приоритету:<br>1. 0, если признак «in effect» установлен;<br>2. 1, если признак «holds after round1» установлен;<br>3. 2, если признак «holds after round2» установлен;<br>4. 3, если признак «holds» установлен;<br>5. во всех остальных случаях — 0. |
| **DR-82 Ancestor Unit** | Поле «ancestor unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «isAncestorOf»;<br>2. во всех остальных случаях — 0. |
| **DR-83 Parent Unit** | Поле «parent unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «isParentOf»;<br>2. во всех остальных случаях — 0. |
| **DR-84 Grandparent Unit** | Поле «grandparent unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «isGrandparentOf»;<br>2. во всех остальных случаях — 0. |
| **DR-85 Place Unit** | Поле «place unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «attends»;<br>2. во всех остальных случаях — 0. |
| **DR-86 House Number Value** | Поле «house number value» (Statement) определяется по следующему приоритету:<br>1. object value как число, если выполняется всё следующее: property равно «houseNumber» и in effect unit равно 1;<br>2. во всех остальных случаях — 0. |
| **DR-87 First Round One Order Key** | Statement: «first round one order key» — это наименьшее значение «round one order key» по записям «firings» (statement), которые являются «round one single fired unit». |
| **DR-88 Snap Position** | Поле «snap position» (Statement) определяется по следующему приоритету:<br>1. sort order, если признак «in effect» установлен;<br>2. 100000 плюс first round one order key, если first round one order key больше 0;<br>3. concluded round умножить на 1000000 плюс sort order, если признак «holds» установлен;<br>4. во всех остальных случаях — 0. |
| **DR-89 First Fired Order Key** | Statement: «first fired order key» — это наименьшее значение «order key» по записям «firings» (statement), которые являются «fired unit». |
| **DR-90 Subject Node Key** | Statement: «subject node key» совпадает с subject. |
| **DR-91 Object Node Key** | Поле «object node key» (Statement) определяется по следующему приоритету:<br>1. «literal|», затем object value, затем «|», затем property datatype, если object thing пусто;<br>2. во всех остальных случаях — object thing. |
| **DR-92 Object Thing Node Kind** | Statement: «object thing node kind» — берётся из связанного «object thing». |
| **DR-93 Object Node Kind** | Поле «object node kind» (Statement) определяется по следующему приоритету:<br>1. «value», если object thing пусто;<br>2. во всех остальных случаях — object thing node kind. |
| **DR-94 Object Value Node Label** | Statement: «object value node label» — берётся из связанного «property». |
| **DR-95 Count of Violations As First** | Statement: «count of violations as first» — это сумма «violation unit» по записям «disjoint checks», связанным с statement. |
| **DR-96 Count of Violations As Second** | Statement: «count of violations as second» — это сумма «violation unit» по записям «disjoint checks», связанным с statement. |
| **DR-97 Is in Contradiction** | Statement считается «in contradiction», если выполняется хотя бы одно из следующего: count of violations as first больше 0 или count of violations as second больше 0. |
| **DR-98 Count of Pending Firings** | Statement: «count of pending firings» — это сумма «pending unit» по записям «firings», связанным с statement. |
| **DR-99 Pending Unit** | Поле «pending unit» (Statement) определяется по следующему приоритету:<br>1. 1, если count of pending firings больше 0;<br>2. во всех остальных случаях — 0. |
| **DR-100 Rule Enabled** | Firing: «rule enabled» истинно, когда связанный «rule» является «enabled». |
| **DR-101 Kind Wording** | Firing: «kind wording» — берётся из связанного «kind». |
| **DR-102 Kind Sort Order** | Firing: «kind sort order» — берётся из связанного «kind». |
| **DR-103 Target Subject Label** | Firing: «target subject label» — берётся из связанного «target». |
| **DR-104 Target Property Label** | Firing: «target property label» — берётся из связанного «target». |
| **DR-105 Target Object Text** | Firing: «target object text» — берётся из связанного «target». |
| **DR-106 Target is Conclusion** | Firing: «target is conclusion» истинно, когда связанный «target» является «conclusion». |
| **DR-107 Target Subject Node Key** | Firing: «target subject node key» — берётся из связанного «target». |
| **DR-108 Target Object Node Key** | Firing: «target object node key» — берётся из связанного «target». |
| **DR-109 Target First Fired Order Key** | Firing: «target first fired order key» — берётся из связанного «target». |
| **DR-110 First Words** | Firing: «first words» — берётся из связанного «first». |
| **DR-111 Second Words** | Firing: «second words» — берётся из связанного «second». |
| **DR-112 First is in Effect** | Firing: «first is in effect» истинно, когда связанный «first» является «in effect». |
| **DR-113 First Property** | Firing: «first property» — берётся из связанного «first». |
| **DR-114 First Property Domain Class** | Firing: «first property domain class» — берётся из связанного «first». |
| **DR-115 First Property Range Class** | Firing: «first property range class» — берётся из связанного «first». |
| **DR-116 First Sort Order** | Firing: «first sort order» — берётся из связанного «first». |
| **DR-117 Second is in Effect** | Firing: «second is in effect» истинно, когда связанный «second» является «in effect». |
| **DR-118 First Holds After Round1** | Firing: «first holds after round1» истинно, когда связанный «first» является «holds after round1». |
| **DR-119 Second Holds After Round1** | Firing: «second holds after round1» истинно, когда связанный «second» является «holds after round1». |
| **DR-120 First Holds After Round2** | Firing: «first holds after round2» истинно, когда связанный «first» является «holds after round2». |
| **DR-121 Second Holds After Round2** | Firing: «second holds after round2» истинно, когда связанный «second» является «holds after round2». |
| **DR-122 First Holds** | Firing: «first holds» истинно, когда связанный «first» является «holds». |
| **DR-123 Second Holds** | Firing: «second holds» истинно, когда связанный «second» является «holds». |
| **DR-124 Target Holds** | Firing: «target holds» истинно, когда связанный «target» является «holds». |
| **DR-125 Target Property** | Firing: «target property» — берётся из связанного «target». |
| **DR-126 Target Property is Out of Ontology** | Firing: «target property is out of ontology» истинно, когда связанный «target» является «out of ontology». |
| **DR-127 Applies** | Firing считается удовлетворяющим условию «», если выполняется всё следующее: признак «rule enabled» установлен и признак «target property is out of ontology» не установлен. |
| **DR-128 First Snap Position** | Firing: «first snap position» — берётся из связанного «first». |
| **DR-129 Second Snap Position** | Firing: «second snap position» — берётся из связанного «second». |
| **DR-130 Fired in Round1 Unit** | Поле «fired in round1 unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first is in effect» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second is in effect» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-131 Fired in Round2 Unit** | Поле «fired in round2 unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round1» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round1» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-132 Fired in Round3 Unit** | Поле «fired in round3 unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round2» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round2» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-133 Round One Single Fired Unit** | Поле «round one single fired unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: fired in round1 unit равно 1 и second пусто;<br>2. во всех остальных случаях — 0. |
| **DR-134 Round One Order Key** | Firing: «round one order key» вычисляется как first sort order умножить на 10 плюс kind sort order. |
| **DR-135 Pending Unit** | Поле «pending unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds» установлен; выполняется хотя бы одно из следующего: second пусто или признак «second holds» установлен; и признак «target holds» не установлен;<br>2. во всех остальных случаях — 0. |
| **DR-136 Fired Unit** | Firing: «fired unit» совпадает с fired in round3 unit. |
| **DR-137 Round** | Поле «round» (Firing) определяется по следующему приоритету:<br>1. 1, если fired in round1 unit равно 1;<br>2. 2, если fired in round2 unit равно 1;<br>3. 3, если fired in round3 unit равно 1;<br>4. во всех остальных случаях — 0. |
| **DR-138 Order Key** | Firing: «order key» вычисляется как round умножить на 1000000000000000 плюс first snap position умножить на 100000000 плюс kind sort order умножить на 10000000 плюс 0, если second пусто, во всех остальных случаях — second snap position. |
| **DR-139 Is Chosen** | Firing считается «chosen», если выполняется всё следующее: fired unit равно 1; признак «target is conclusion» установлен; и order key равно target first fired order key. |
| **DR-140 Card Text** | Поле «card text» (Firing) определяется по следующему приоритету:<br>1. «Worked out by the », затем kind wording, затем « from “», затем first words, затем «”», затем « and “», затем second words, затем «”», если выполняется хотя бы одно из следующего: kind равно «chain» или kind равно «transitive», во всех остальных случаях — « and “», затем first property, затем « has domain », затем first property domain class, затем «”», если kind равно «domain», во всех остальных случаях — « and “», затем first property, затем « has range », затем first property range class, затем «”», если kind равно «range», во всех остальных случаях — « and “», затем first property, затем « is a subproperty of », затем target property, затем «”», затем точка, если признак «chosen» установлен;<br>2. во всех остальных случаях — пустая строка. ⚠︎ механически <!-- rulespeak:reword --> |
| **DR-141 Name** | Firing: «name» совпадает с firing ID. |
| **DR-142 Rule Enabled** | Disjoint check: «rule enabled» истинно, когда связанный «rule» является «enabled». |
| **DR-143 First Holds** | Disjoint check: «first holds» истинно, когда связанный «first» является «holds». |
| **DR-144 Second Holds** | Disjoint check: «second holds» истинно, когда связанный «second» является «holds». |
| **DR-145 Subject Label** | Disjoint check: «subject label» — берётся из связанного «first». |
| **DR-146 Object Label** | Disjoint check: «object label» — берётся из связанного «first». |
| **DR-147 Second Object Label** | Disjoint check: «second object label» — берётся из связанного «second». |
| **DR-148 First Property** | Disjoint check: «first property» — берётся из связанного «first». |
| **DR-149 Second Property** | Disjoint check: «second property» — берётся из связанного «second». |
| **DR-150 Is About Classes** | Disjoint check считается «about classes», если выполняется всё следующее: first property имеет значение и first property равно second property. |
| **DR-151 Violation Unit** | Поле «violation unit» (Disjoint check) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «rule enabled» установлен; признак «first holds» установлен; и признак «second holds» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-152 Alarm Text** | Поле «alarm text» (Disjoint check) определяется по следующему приоритету:<br>1. «Contradiction found. », затем subject label, затем « is recorded as both », затем object label, затем « and », затем second object label, затем «, which are disjoint. Check those facts and the selected disjoint rule.», если признак «about classes» установлен, во всех остальных случаях — «Contradiction found. », затем subject label, затем « is recorded as both parent and spouse of », затем object label, затем «. Check those facts and the selected disjoint rule.», если violation unit равно 1;<br>2. во всех остальных случаях — пустая строка. |
| **DR-153 Name** | Disjoint check: «name» совпадает с disjoint check ID. |
| **DR-154 Name** | Vocabulary: «name» совпадает с label. |
| **DR-155 Namespace** | Vocabulary link: «namespace» — берётся из связанного «vocabulary». |
| **DR-156 Thing Label** | Vocabulary link: «thing label» — берётся из связанного «thing». |
| **DR-157 Property Label** | Vocabulary link: «property label» — берётся из связанного «property». |
| **DR-158 Curie** | Vocabulary link: «curie» вычисляется как vocabulary, затем «:», затем local name. |
| **DR-159 Term Label** | Поле «term label» (Vocabulary link) определяется по следующему приоритету:<br>1. property label, если thing пусто;<br>2. во всех остальных случаях — thing label. |
| **DR-160 Name** | Vocabulary link: «name» вычисляется как term label, затем пробел, затем relation, затем пробел, затем curie. |
| **DR-161 Name** | Scenario: «name» совпадает с label. |
| **DR-162 Graph Has Facts to Add** | Scenario: «graph has facts to add» истинно, когда связанный «graph» имеет «facts to add». |
| **DR-163 Is Available** | Scenario считается «available», если выполняется хотя бы одно из следующего: fact baseline не равно «next» или признак «graph has facts to add» установлен. |
| **DR-164 Name** | Scenario fact change: «name» совпадает с scenario fact change ID. |
| **DR-165 Name** | Scenario rule setting: «name» совпадает с scenario rule setting ID. |
| **DR-166 Name** | Scenario pick: «name» совпадает с scenario pick ID. |
| **DR-167 Name** | Scenario departure: «name» совпадает с scenario departure ID. |
| **DR-168 Name** | Node layout: «name» совпадает с node layout ID. |
| **DR-169 Name** | Layout slot: «name» совпадает с layout slot ID. |
| **DR-170 Name** | Page text: «name» совпадает с page text ID. |
| **DR-171 Name** | World text: «name» совпадает с world text ID. |
| **DR-172 Name** | Engine: «name» совпадает с label. |
| **DR-173 Name** | Rulebook tool: «name» совпадает с label. |
| **DR-174 Name** | Stop: «name» совпадает с label. |
| **DR-175 Name** | Street feature group: «name» совпадает с label. |
| **DR-176 Name** | Street feature: «name» совпадает с label. |
| **DR-177 Name** | World template: «name» совпадает с label. |
| **DR-178 Name** | Rulebook version: «name» вычисляется как «v», затем number. |
| **DR-179 Name** | Rulebook edit: «name» вычисляется как table name, затем пробел, затем row key. |
| **DR-180 Name** | App user: «name» совпадает с display name. |
| **DR-181 Name** | App role: «name» совпадает с title. |
| **DR-182 Name** | World: «name» совпадает с label. |

## 5 Прослеживаемость к схеме

_Колонка выражения — определение правила в нотации Документация:
та же логика, что хранит книга правил, записанная для бизнес-читателя._

| Элемент схемы | Вид | Выражение |
|----------------|------|------------|
| **Graphs.Name** | формула | `Label` |
| **Graphs.CountOfStatedFacts** | свёртка | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | свёртка | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | свёртка | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | формула | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | свёртка | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | формула | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | формула | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | свёртка | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | формула | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | свёртка | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | свёртка | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | формула | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | свёртка | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | формула | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | свёртка | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | свёртка | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | формула | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | формула | `MaxSortOrder + 1` |
| **Rules.Name** | формула | `Label` |
| **FiringKinds.Name** | формула | `Wording` |
| **FiringKinds.RuleEnabled** | подстановка | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | подстановка | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | подстановка | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | подстановка | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | формула | `Label` |
| **Things.NodeKey** | формула | `ThingId` |
| **Things.CountOfChildren** | свёртка | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | свёртка | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | свёртка | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | свёртка | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | свёртка | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | свёртка | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | формула | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | формула | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | формула | `DisplayName` |
| **PortraitAliases.Name** | формула | `PortraitAliasId` |
| **Properties.Name** | формула | `Label` |
| **Properties.CountOfStatedFacts** | свёртка | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | формула | `PropertyAxiomId` |
| **ClassDefinitions.Name** | формула | `ClassDefinitionId` |
| **PickGroups.Name** | формула | `Label` |
| **PickLinks.Name** | формула | `PickLinkId` |
| **Statements.SubjectLabel** | подстановка | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | подстановка | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | подстановка | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | подстановка | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | подстановка | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | подстановка | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | подстановка | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | подстановка | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | подстановка | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | подстановка | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | подстановка | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | подстановка | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | подстановка | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | формула | `ObjectThing = ""` |
| **Statements.ObjectText** | формула | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | формула | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | формула | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | формула | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | формула | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | свёртка | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | формула | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | формула | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | формула | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | формула | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | формула | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | формула | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | формула | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | формула | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | свёртка | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | формула | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | свёртка | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | формула | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | свёртка | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | формула | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | формула | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | формула | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | формула | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | формула | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | формула | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | формула | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | формула | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | формула | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | формула | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | свёртка | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | формула | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | свёртка | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | формула | `Subject` |
| **Statements.ObjectNodeKey** | формула | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | подстановка | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | формула | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | подстановка | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | свёртка | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | свёртка | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | формула | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | свёртка | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | формула | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | подстановка | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | подстановка | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | подстановка | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | подстановка | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | подстановка | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | подстановка | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | подстановка | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | подстановка | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | подстановка | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | подстановка | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | подстановка | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | подстановка | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | подстановка | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | подстановка | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | подстановка | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | подстановка | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | подстановка | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | подстановка | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | подстановка | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | подстановка | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | подстановка | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | подстановка | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | подстановка | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | подстановка | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | подстановка | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | подстановка | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | подстановка | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | формула | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | подстановка | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | подстановка | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | формула | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | формула | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | формула | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | формула | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | формула | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | формула | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | формула | `FiredInRound3Unit` |
| **Firings.Round** | формула | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | формула | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | формула | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | формула | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | формула | `FiringId` |
| **DisjointChecks.RuleEnabled** | подстановка | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | подстановка | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | подстановка | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | подстановка | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | подстановка | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | подстановка | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | подстановка | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | подстановка | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | формула | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | формула | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | формула | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | формула | `DisjointCheckId` |
| **Vocabularies.Name** | формула | `Label` |
| **VocabularyLinks.Namespace** | подстановка | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | подстановка | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | подстановка | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | формула | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | формула | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | формула | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | формула | `Label` |
| **Scenarios.GraphHasFactsToAdd** | подстановка | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | формула | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | формула | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | формула | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | формула | `ScenarioPickId` |
| **ScenarioDepartures.Name** | формула | `ScenarioDepartureId` |
| **NodeLayouts.Name** | формула | `NodeLayoutId` |
| **LayoutSlots.Name** | формула | `LayoutSlotId` |
| **PageTexts.Name** | формула | `PageTextId` |
| **WorldTexts.Name** | формула | `WorldTextId` |
| **Engines.Name** | формула | `Label` |
| **RulebookTools.Name** | формула | `Label` |
| **Stops.Name** | формула | `Label` |
| **StreetFeatureGroups.Name** | формула | `Label` |
| **StreetFeatures.Name** | формула | `Label` |
| **WorldTemplates.Name** | формула | `Label` |
| **RulebookVersions.Name** | формула | `Concat("v", Number)` |
| **RulebookEdits.Name** | формула | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | формула | `DisplayName` |
| **AppRoles.Name** | формула | `Title` |
| **Worlds.Name** | формула | `Label` |

---

> **RuleSpeak®** — декларативная нотация бизнес-правил, созданная **Рональдом Г. Россом** по соглашениям **SBVR**, — скоро появится. А пока эта страница показывает обычную документацию. [www.RonRoss.info](https://www.RonRoss.info)
