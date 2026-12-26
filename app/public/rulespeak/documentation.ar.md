# 📘 Effortless Open Worlds — التوثيق

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> قواعد عمل تصريحية مستخرجة من دفتر القواعد. كل عبارة واردة أدناه تعبّر عن حقيقة
> في مجال العمل؛ فهي ليست إجراءً ولا أمرًا. صيغ دفتر القواعد هي المصدر الوحيد للحقيقة،
> وهذه الوثيقة قراءتها بلغة مبسّطة.

## 1 مفردات العمل

_لا تُعرض البيانات التوضيحية: the formula simulator failed to run: timed out. عدم عرض أي قيمة أولى من عرض قيمة قد تكون خاطئة._

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | سمة معرّفة. | _Display name of the graph._ |
| World ID | سمة معرّفة. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | سمة معرّفة. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | سمة معرّفة. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | سمة معرّفة. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | سمة معرّفة. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | سمة معرّفة. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | سمة معرّفة. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | سمة معرّفة. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | سمة معرّفة. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | سمة معرّفة. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | سمة معرّفة. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | سمة معرّفة. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | سمة معرّفة. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | سمة معرّفة. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | سمة معرّفة. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | سمة معرّفة. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | سمة معرّفة. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | سمة معرّفة. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | سمة معرّفة. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | سمة معرّفة. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | سمة معرّفة. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | سمة معرّفة. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | سمة معرّفة. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | سمة معرّفة. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | سمة معرّفة. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | سمة معرّفة. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | سمة معرّفة. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | سمة معرّفة. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | سمة معرّفة. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | سمة معرّفة. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | سمة معرّفة. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | سمة معرّفة. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | سمة معرّفة. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast)._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | مجموع قيم حقل «in effect unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | مجموع قيم حقل «conclusion unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «graph». | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | صحيح إذا تحقق أنّ حقل «count of violations» يساوي 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | مجموع قيم حقل «pending unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | صحيح إذا تحقق أنّ حقل «count of pending conclusions» يساوي 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | يتحدد وفق الأولوية: حقل «no conclusions text» إذا تحقق أنّ حقل «count of conclusions» يساوي 0؛ وفي سائر الحالات نص فارغ. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | مجموع قيم حقل «listed off unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | صحيح إذا تحقق أنّ حقل «count of facts to add» أكبر من 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | أصغر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed off unit». | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | يُحسب على النحو الآتي: حقل «max activation seq» زائد 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed unit». | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | يُحسب على النحو الآتي: حقل «max listed sort order» زائد 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | أكبر قيم حقل «house number value» عبر سجلات «statements» المرتبطة بسجل «graph». | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | يُحسب على النحو الآتي: حقل «max house number» إذا تحقق أنّ حقل «max house number» أكبر من 100، وفي سائر الحالات 100 زائد 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | يُحسب على النحو الآتي: حقل «max sort order» زائد 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | سمة معرّفة. | _The rule's name on the page._ |
| Explanation | سمة معرّفة. | _The rule's one-line explanation on the page._ |
| Is Enabled | سمة معرّفة. | _The rule's checkbox._ |
| Sort Order | سمة معرّفة. | _Position in the rule list._ |
| Is Addition | سمة معرّفة. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | سمة معرّفة. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | سمة معرّفة. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | سمة معرّفة. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | سمة معرّفة. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The rule's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | سمة معرّفة. | _The rule switch this kind belongs to._ |
| Wording | سمة معرّفة. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | سمة معرّفة. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | يطابق حقل «wording» في السجل نفسه. | _Order 1. The kind's wording._ |
| Rule Enabled | صحيح عندما يكون السجل المرتبط عبر حقل «rule» مصنّفًا على أنه «enabled». | _Order 1. Whether the owning rule is switched on._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | سمة معرّفة. | _The name the page shows._ |
| Kind | سمة معرّفة. | _'individual' or 'class'._ |
| Sort Order | سمة معرّفة. | _Position in the cast._ |
| Portrait | سمة معرّفة. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | سمة معرّفة. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | سمة معرّفة. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | سمة معرّفة. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | سمة معرّفة. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | سمة معرّفة. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | سمة معرّفة. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | حقل «display name» من السجل المرتبط عبر حقل «portrait». | _Order 1. The name the portrait goes by._ |
| Portrait Page | مأخوذ من السجل المرتبط عبر حقل «portrait». | _Order 1. Where the portrait comes from._ |
| Portrait Image | مأخوذ من السجل المرتبط عبر حقل «portrait». | _Order 1. The picture itself._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The thing's name._ |
| Node Key | يطابق حقل «thing ID» في السجل نفسه. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | مجموع قيم حقل «parent unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | مجموع قيم حقل «grandparent unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | مجموع قيم حقل «ancestor unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. People this thing is an ancestor of._ |
| Count As Place | مجموع قيم حقل «place unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. Holding facts about this thing._ |
| Count As Object | مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count as subject» أكبر من 0 أو حقل «count as object» أكبر من 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | يتحدد وفق الأولوية: نص فارغ إذا تحقق أنّ حقل «kind» فارغ; «class» إذا تحقق أنّ حقل «kind» يساوي «class»; «place» إذا تحقق أنّ حقل «count as place» أكبر من 0؛ وفي سائر الحالات «person». | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | سمة معرّفة. | _The name the portrait goes by._ |
| Page | سمة معرّفة. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | سمة معرّفة. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | سمة معرّفة. | _Position in the credits._ |
| Name | يطابق حقل «display name» في السجل نفسه. | _Order 1. The portrait's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | سمة معرّفة. | _The portrait this name selects._ |
| Name | يطابق حقل «portrait alias ID» في السجل نفسه. | _Order 1. The alias._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | سمة معرّفة. | _The property's wording on the page._ |
| Property Kind | سمة معرّفة. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | سمة معرّفة. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | سمة معرّفة. | _Offered in the page's Add fact form._ |
| Has One Current Value | سمة معرّفة. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | سمة معرّفة. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | سمة معرّفة. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | سمة معرّفة. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | سمة معرّفة. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | سمة معرّفة. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | سمة معرّفة. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | سمة معرّفة. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | سمة معرّفة. | _The class the domain rule gives this property's subject._ |
| Range Class | سمة معرّفة. | _The class the range rule gives this property's object._ |
| Sort Order | سمة معرّفة. | _Position in the Add fact form's property list._ |
| Value Node Label | سمة معرّفة. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | سمة معرّفة. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | سمة معرّفة. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | سمة معرّفة. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | سمة معرّفة. | _Position of this property in the current-record summary._ |
| Value Formula | سمة معرّفة. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | سمة معرّفة. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The property's wording._ |
| Count of Stated Facts | مجموع قيم حقل «on record unit» عبر سجلات «statements» المرتبطة بسجل «property». | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | سمة معرّفة. | _inverse, subproperty, chain or disjoint._ |
| Property | سمة معرّفة. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | سمة معرّفة. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | سمة معرّفة. | _The chain's second link._ |
| Through | سمة معرّفة. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | سمة معرّفة. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | سمة معرّفة. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | يطابق حقل «property axiom ID» في السجل نفسه. | _Order 1. The axiom's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | سمة معرّفة. | _The class in words._ |
| Meaning | سمة معرّفة. | _What makes somebody or something one, in a sentence._ |
| Intersection of | سمة معرّفة. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | سمة معرّفة. | _The property the restriction is about._ |
| On Inverse | سمة معرّفة. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | سمة معرّفة. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | سمة معرّفة. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | سمة معرّفة. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | سمة معرّفة. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | سمة معرّفة. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | سمة معرّفة. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | سمة معرّفة. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | سمة معرّفة. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | سمة معرّفة. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | سمة معرّفة. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | سمة معرّفة. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | سمة معرّفة. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | سمة معرّفة. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | سمة معرّفة. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | سمة معرّفة. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | سمة معرّفة. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | سمة معرّفة. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | سمة معرّفة. | _The order the definitions are listed in._ |
| Name | يطابق حقل «class definition ID» في السجل نفسه. | _Order 1. The definition's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | سمة معرّفة. | _How the panel words the group._ |
| Description | سمة معرّفة. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | سمة معرّفة. | _Position of the group in the panel._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The group, as the panel words it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | سمة معرّفة. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | سمة معرّفة. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | سمة معرّفة. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | سمة معرّفة. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | يطابق حقل «pick link ID» في السجل نفسه. | _Order 1. The connection's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | سمة معرّفة. | _The graph the fact belongs to._ |
| Subject | سمة معرّفة. | _What the fact describes._ |
| Property | سمة معرّفة. | _How the subject connects to the object._ |
| Object Thing | سمة معرّفة. | _The related thing, for an object or type property._ |
| Object Value | سمة معرّفة. | _The literal value, for a datatype property._ |
| Is Listed | سمة معرّفة. | _Shown in the page's fact list._ |
| Is Built in | سمة معرّفة. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | سمة معرّفة. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | سمة معرّفة. | _The fact's checkbox._ |
| Activation Seq | سمة معرّفة. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | سمة معرّفة. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | مأخوذ من السجل المرتبط عبر حقل «subject». | _Order 1. The subject's name._ |
| Property Label | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's wording._ |
| Object Label | مأخوذ من السجل المرتبط عبر حقل «object thing». | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | صحيح عندما يكون السجل المرتبط عبر حقل «property» حائزًا على «one current value». | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | صحيح عندما يكون السجل المرتبط عبر حقل «property» مصنّفًا على أنه «out of ontology». | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's domain class._ |
| Property Range Class | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's range class._ |
| Literal Quote | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's datatype marker._ |
| Built in Source Text | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 6. List position of the next fact to add._ |
| Is Literal | صحيح إذا تحقق أنّ حقل «object thing» فارغ. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | يتحدد وفق الأولوية: حقل «object value» إذا تحقق أنّ حقل «object thing» فارغ؛ وفي سائر الحالات حقل «object label». | _Order 2. The object's name or the value._ |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «object text». | _Order 3. The fact in words._ |
| Words | يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «literal quote»، ثم حقل «object value»، ثم حقل «literal quote»، ثم حقل «literal type marker»، ثم حقل «property datatype» إذا تحقق أنّ حقل «object thing» فارغ، وفي سائر الحالات حقل «object label». ⚠︎ آلي <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | يتحدد وفق الأولوية: حقل «built in source text» إذا تحقق أنّ علامة «built in» مفعّلة؛ وفي سائر الحالات حقل «user source text». | _Order 2. Where a listed fact came from._ |
| Subject Property Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «property». | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «statement». | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «activation seq» أكبر من 0؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة؛ وعلامة «property is out of ontology» غير مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «in effect when stated» مفعّلة. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «on record» مفعّلة؛ وفي سائر الحالات 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «listed» مفعّلة؛ وفي سائر الحالات 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «in effect» مفعّلة؛ وفي سائر الحالات 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «listed» مفعّلة وعلامة «in effect» غير مفعّلة؛ وفي سائر الحالات 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «listed off unit» يساوي 1 وحقل «sort order» يساوي حقل «next fact sort order». | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | مجموع قيم حقل «fired in round1 unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round1» أكبر من 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | مجموع قيم حقل «fired in round2 unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round2» أكبر من 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | مجموع قيم حقل «fired in round3 unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round3» أكبر من 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «in effect» غير مفعّلة. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «conclusion» مفعّلة؛ وفي سائر الحالات 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | يتحدد وفق الأولوية: 0 إذا تحقق أنّ علامة «in effect» مفعّلة; 1 إذا تحقق أنّ علامة «holds after round1» مفعّلة; 2 إذا تحقق أنّ علامة «holds after round2» مفعّلة; 3 إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isAncestorOf»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isParentOf»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isGrandparentOf»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «attends»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | يتحدد وفق الأولوية: حقل «object value» محوّلًا إلى عدد إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «property» يساوي «houseNumber» وحقل «in effect unit» يساوي 1؛ وفي سائر الحالات 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | أصغر قيم حقل «round one order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «round one single fired unit». | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | يتحدد وفق الأولوية: حقل «sort order» إذا تحقق أنّ علامة «in effect» مفعّلة; 100000 زائد حقل «first round one order key» إذا تحقق أنّ حقل «first round one order key» أكبر من 0; حقل «concluded round» مضروبًا في 1000000 زائد حقل «sort order» إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | أصغر قيم حقل «order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «fired unit». | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | يطابق حقل «subject» في السجل نفسه. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | يتحدد وفق الأولوية: «literal|»، ثم حقل «object value»، ثم «|»، ثم حقل «property datatype» إذا تحقق أنّ حقل «object thing» فارغ؛ وفي سائر الحالات حقل «object thing». | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | مأخوذ من السجل المرتبط عبر حقل «object thing». | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | يتحدد وفق الأولوية: «value» إذا تحقق أنّ حقل «object thing» فارغ؛ وفي سائر الحالات حقل «object thing node kind». | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The small label under a value node._ |
| Count of Violations As First | مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count of violations as first» أكبر من 0 أو حقل «count of violations as second» أكبر من 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | مجموع قيم حقل «pending unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ حقل «count of pending firings» أكبر من 0؛ وفي سائر الحالات 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | سمة معرّفة. | _How the rule applies._ |
| Rule | سمة معرّفة. | _The rule switch._ |
| Target | سمة معرّفة. | _The fact this application concludes._ |
| First | سمة معرّفة. | _The premise._ |
| Second | سمة معرّفة. | _The second premise, for the property chain._ |
| Rule Enabled | صحيح عندما يكون السجل المرتبط عبر حقل «rule» مصنّفًا على أنه «enabled». | _Order 1. Whether the rule is switched on._ |
| Kind Wording | مأخوذ من السجل المرتبط عبر حقل «kind». | _Order 1. How the card names the rule._ |
| Kind Sort Order | مأخوذ من السجل المرتبط عبر حقل «kind». | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 2. The concluded fact's subject._ |
| Target Property Label | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 2. The concluded fact's property._ |
| Target Object Text | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 3. The concluded fact's object._ |
| Target is Conclusion | صحيح عندما يكون السجل المرتبط عبر حقل «target» مصنّفًا على أنه «conclusion». | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 21. The order key of the concluded fact's first application._ |
| First Words | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 3. The premise as the card quotes it._ |
| Second Words | مأخوذ من السجل المرتبط عبر حقل «second». | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | صحيح عندما يكون السجل المرتبط عبر حقل «first» مصنّفًا على أنه «in effect». | _Order 4. Whether the premise is in effect._ |
| First Property | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The premise property's domain class._ |
| First Property Range Class | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The premise property's range class._ |
| First Sort Order | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 1. The premise's list position._ |
| Second is in Effect | صحيح عندما يكون السجل المرتبط عبر حقل «second» مصنّفًا على أنه «in effect». | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds after round1». | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds after round1». | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds after round2». | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds after round2». | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds». | _Order 16. Whether the premise holds._ |
| Second Holds | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds». | _Order 16. Whether the second premise holds._ |
| Target Holds | صحيح عندما يكون السجل المرتبط عبر حقل «target» موسومًا بعلامة «holds». | _Order 16. Whether the concluded fact holds._ |
| Target Property | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | صحيح عندما يكون السجل المرتبط عبر حقل «target» مصنّفًا على أنه «out of ontology». | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة وعلامة «target property is out of ontology» غير مفعّلة. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | مأخوذ من السجل المرتبط عبر حقل «second». | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first is in effect» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second is in effect» مفعّلة؛ وفي سائر الحالات 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round1» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round1» مفعّلة؛ وفي سائر الحالات 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round2» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round2» مفعّلة؛ وفي سائر الحالات 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired in round1 unit» يساوي 1 وحقل «second» فارغ؛ وفي سائر الحالات 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | يُحسب على النحو الآتي: حقل «first sort order» مضروبًا في 10 زائد حقل «kind sort order». | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds» مفعّلة؛ وعلامة «target holds» غير مفعّلة؛ وفي سائر الحالات 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | يطابق حقل «fired in round3 unit» في السجل نفسه. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | يتحدد وفق الأولوية: 1 إذا تحقق أنّ حقل «fired in round1 unit» يساوي 1; 2 إذا تحقق أنّ حقل «fired in round2 unit» يساوي 1; 3 إذا تحقق أنّ حقل «fired in round3 unit» يساوي 1؛ وفي سائر الحالات 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | يُحسب على النحو الآتي: حقل «round» مضروبًا في 1000000000000000 زائد حقل «first snap position» مضروبًا في 100000000 زائد حقل «kind sort order» مضروبًا في 10000000 زائد 0 إذا تحقق أنّ حقل «second» فارغ، وفي سائر الحالات حقل «second snap position». | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired unit» يساوي 1، وعلامة «target is conclusion» مفعّلة، وحقل «order key» يساوي حقل «target first fired order key». | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | يتحدد وفق الأولوية: «Worked out by the »، ثم حقل «kind wording»، ثم « from “»، ثم حقل «first words»، ثم «”»، ثم « and “»، ثم حقل «second words»، ثم «”» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «kind» يساوي «chain» أو حقل «kind» يساوي «transitive»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has domain »، ثم حقل «first property domain class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «domain»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has range »، ثم حقل «first property range class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «range»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « is a subproperty of »، ثم حقل «target property»، ثم «”»، ثم نقطة إذا تحقق أنّ علامة «chosen» مفعّلة؛ وفي سائر الحالات نص فارغ. ⚠︎ آلي <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | يطابق حقل «firing ID» في السجل نفسه. | _Order 1. The application's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | سمة معرّفة. | _The graph._ |
| Rule | سمة معرّفة. | _The rule switch._ |
| First | سمة معرّفة. | _The first link._ |
| Second | سمة معرّفة. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | صحيح عندما يكون السجل المرتبط عبر حقل «rule» مصنّفًا على أنه «enabled». | _Order 1. Whether the disjointness rule is on._ |
| First Holds | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds». | _Order 16. Whether the first link holds._ |
| Second Holds | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds». | _Order 16. Whether the second link holds._ |
| Subject Label | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The person recorded with both links._ |
| Object Label | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The other person._ |
| Second Object Label | مأخوذ من السجل المرتبط عبر حقل «second». | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | مأخوذ من السجل المرتبط عبر حقل «first». | _The kind of fact the first fact is._ |
| Second Property | مأخوذ من السجل المرتبط عبر حقل «second». | _The kind of fact the second fact is._ |
| Is About Classes | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «first property» له قيمة وحقل «first property» يساوي حقل «second property». | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة، وعلامة «first holds» مفعّلة، وعلامة «second holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | يتحدد وفق الأولوية: «Contradiction found. »، ثم حقل «subject label»، ثم « is recorded as both »، ثم حقل «object label»، ثم « and »، ثم حقل «second object label»، ثم «, which are disjoint. Check those facts and the selected disjoint rule.» إذا تحقق أنّ علامة «about classes» مفعّلة، وفي سائر الحالات «Contradiction found. »، ثم حقل «subject label»، ثم « is recorded as both parent and spouse of »، ثم حقل «object label»، ثم «. Check those facts and the selected disjoint rule.» إذا تحقق أنّ حقل «violation unit» يساوي 1؛ وفي سائر الحالات نص فارغ. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | يطابق حقل «disjoint check ID» في السجل نفسه. | _Order 1. The check's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | سمة معرّفة. | _The vocabulary's name._ |
| Namespace | سمة معرّفة. | _The IRI every term of the vocabulary starts with._ |
| Homepage | سمة معرّفة. | _Where the vocabulary is described._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The vocabulary's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | سمة معرّفة. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | سمة معرّفة. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | سمة معرّفة. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | سمة معرّفة. | _The outside vocabulary._ |
| Local Name | سمة معرّفة. | _The outside term's name within its vocabulary._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |
| Namespace | مأخوذ من السجل المرتبط عبر حقل «vocabulary». | _Order 1. The vocabulary's namespace._ |
| Thing Label | مأخوذ من السجل المرتبط عبر حقل «thing». | _Order 1. The thing's name._ |
| Property Label | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's wording._ |
| Curie | يُحسب على النحو الآتي: حقل «vocabulary»، ثم «:»، ثم حقل «local name». | _Order 1. The outside term as prefix:name._ |
| Term Label | يتحدد وفق الأولوية: حقل «property label» إذا تحقق أنّ حقل «thing» فارغ؛ وفي سائر الحالات حقل «thing label». | _Order 2. The name of the thing or property the link is about._ |
| Name | يُحسب على النحو الآتي: حقل «term label»، ثم مسافة، ثم حقل «relation»، ثم مسافة، ثم حقل «curie». | _Order 3. The link in words._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | سمة معرّفة. | _The question in words._ |
| Subject | سمة معرّفة. | _What the question asks about._ |
| Property | سمة معرّفة. | _The link or kind asked about (isA for "is a")._ |
| Object | سمة معرّفة. | _The thing or class asked about._ |
| Expected | سمة معرّفة. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | سمة معرّفة. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | سمة معرّفة. | _What in Talisman's explainer the question comes from._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | سمة معرّفة. | _The graph._ |
| Label | سمة معرّفة. | _The button's text._ |
| Note | سمة معرّفة. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | سمة معرّفة. | _Position among the buttons._ |
| Button Group | سمة معرّفة. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | سمة معرّفة. | _Drawn as the filled button._ |
| Fact Baseline | سمة معرّفة. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | سمة معرّفة. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | سمة معرّفة. | _Clears the selected node or line._ |
| Clears Form Message | سمة معرّفة. | _Clears the Add fact form's message._ |
| Everyone Leaves | سمة معرّفة. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | سمة معرّفة. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The button's text._ |
| Graph Has Facts to Add | صحيح عندما يكون السجل المرتبط عبر حقل «graph» حائزًا على «facts to add». | _Order 7. Whether a listed fact can still be added._ |
| Is Available | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «fact baseline» لا يساوي «next» أو علامة «graph has facts to add» مفعّلة. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | سمة معرّفة. | _The button._ |
| Subject | سمة معرّفة. | _The subject whose facts change._ |
| Property | سمة معرّفة. | _The property whose facts change._ |
| Object Key | سمة معرّفة. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | سمة معرّفة. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | سمة معرّفة. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | سمة معرّفة. | _Order of the change within the button._ |
| Name | يطابق حقل «scenario fact change ID» في السجل نفسه. | _Order 1. The change's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | سمة معرّفة. | _The button._ |
| Rule | سمة معرّفة. | _The rule switch._ |
| Is Enabled | سمة معرّفة. | _The state the button puts the switch in._ |
| Name | يطابق حقل «scenario rule setting ID» في السجل نفسه. | _Order 1. The setting's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | سمة معرّفة. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | سمة معرّفة. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | سمة معرّفة. | _The key of the pick, by its kind._ |
| Is on | سمة معرّفة. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | يطابق حقل «scenario pick ID» في السجل نفسه. | _Order 1. The row's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | سمة معرّفة. | _The scenario._ |
| Thing | سمة معرّفة. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | يطابق حقل «scenario departure ID» في السجل نفسه. | _Order 1. The row's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | سمة معرّفة. | _The layout: 'default' or 'subject-details'._ |
| Node Key | سمة معرّفة. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | سمة معرّفة. | _Horizontal position._ |
| Y | سمة معرّفة. | _Vertical position._ |
| Name | يطابق حقل «node layout ID» في السجل نفسه. | _Order 1. The position's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | سمة معرّفة. | _Order in which slots are used._ |
| X | سمة معرّفة. | _Horizontal position._ |
| Y | سمة معرّفة. | _Vertical position._ |
| Name | يطابق حقل «layout slot ID» في السجل نفسه. | _Order 1. The slot's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | سمة معرّفة. | _The string._ |
| Name | يطابق حقل «page text ID» في السجل نفسه. | _Order 1. The string's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | سمة معرّفة. | _The string._ |
| Name | يطابق حقل «world text ID» في السجل نفسه. | _Order 1. The string's key._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | سمة معرّفة. | _The engine's name in the switcher._ |
| Substrate | سمة معرّفة. | _The conformance harness's name for this substrate._ |
| Is Default | سمة معرّفة. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | سمة معرّفة. | _What computes the page on this engine._ |
| Sort Order | سمة معرّفة. | _Position in the switcher._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The engine's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | سمة معرّفة. | _The tool's name._ |
| Adds | سمة معرّفة. | _What it adds, for this form of the rulebook._ |
| Href | سمة معرّفة. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | سمة معرّفة. | _The link's text._ |
| Sort Order | سمة معرّفة. | _Position in the panel._ |
| Form | سمة معرّفة. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The tool's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | سمة معرّفة. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | سمة معرّفة. | _The stop's name._ |
| Chip Label | سمة معرّفة. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | سمة معرّفة. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | سمة معرّفة. | _What a reader can add at this stop._ |
| Editor Path | سمة معرّفة. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | سمة معرّفة. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | سمة معرّفة. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | سمة معرّفة. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The stop's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | سمة معرّفة. | _The group's heading in the street's settings._ |
| Description | سمة معرّفة. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | سمة معرّفة. | _Order of the groups in the street's settings._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The group's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | سمة معرّفة. | _How the page words the drawing._ |
| Description | سمة معرّفة. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | سمة معرّفة. | _The group of the street's settings it is listed under._ |
| Switch Field | سمة معرّفة. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | سمة معرّفة. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | سمة معرّفة. | _Position in the street's settings._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The drawing, as the page words it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | سمة معرّفة. | _The world's name, as home offers it._ |
| Description | سمة معرّفة. | _What the world is, in a sentence a person reads before picking it._ |
| File | سمة معرّفة. | _The world file, relative to the project's worlds folder._ |
| Is Default | سمة معرّفة. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | سمة معرّفة. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | سمة معرّفة. | _Position among the worlds offered._ |
| World Type | سمة معرّفة. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The world's name._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | سمة معرّفة. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | سمة معرّفة. | _The name the version was saved under; blank when it was given none._ |
| Hash | سمة معرّفة. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | سمة معرّفة. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | سمة معرّفة. | _The version the rows were changed from when this one was saved._ |
| Engine | سمة معرّفة. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | سمة معرّفة. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | سمة معرّفة. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | سمة معرّفة. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | سمة معرّفة. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | يُحسب على النحو الآتي: «v»، ثم حقل «number». | _Order 1. The version as the Versions page names it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | سمة معرّفة. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | سمة معرّفة. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | سمة معرّفة. | _The order of this row inside its change._ |
| Table Name | سمة معرّفة. | _The table whose row was changed._ |
| Row Key | سمة معرّفة. | _The key of the row that was changed._ |
| Before JSON | سمة معرّفة. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | سمة معرّفة. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | سمة معرّفة. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | سمة معرّفة. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | سمة معرّفة. | _When the change was made._ |
| Name | يُحسب على النحو الآتي: حقل «table name»، ثم مسافة، ثم حقل «row key». | _Order 1. The row as the list of edits names it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | سمة معرّفة. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | سمة معرّفة. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | سمة معرّفة. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | سمة معرّفة. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | سمة معرّفة. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | سمة معرّفة. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | سمة معرّفة. | _Display order in lists and reports._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | سمة معرّفة. | _The table this field belongs to._ |
| Field Name | سمة معرّفة. | _The field name as it appears in the rulebook schema._ |
| Field Type | سمة معرّفة. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | سمة معرّفة. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | سمة معرّفة. | _True for the field that identifies a row of its table._ |
| Description | سمة معرّفة. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | سمة معرّفة. | _Human-readable name shown in the editor._ |
| Description | سمة معرّفة. | _What this role is for and who typically holds it._ |
| Default CRUD | سمة معرّفة. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | سمة معرّفة. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | سمة معرّفة. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | سمة معرّفة. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | سمة معرّفة. | _The email address the user signs in with. Unique._ |
| Display Name | سمة معرّفة. | _Name shown in the application._ |
| ERB Role | سمة معرّفة. | _The role this user holds._ |
| External User ID | سمة معرّفة. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | سمة معرّفة. | _False disables the account without deleting its history._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | سمة معرّفة. | _The role this override belongs to._ |
| ERB Table | سمة معرّفة. | _The table being overridden._ |
| CRUD | سمة معرّفة. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | سمة معرّفة. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | سمة معرّفة. | _The role this override belongs to._ |
| ERB Field | سمة معرّفة. | _The field being overridden._ |
| CRUD | سمة معرّفة. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | سمة معرّفة. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | سمة معرّفة. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | سمة معرّفة. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | سمة معرّفة. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | سمة معرّفة. | _What this variable represents and where its value ultimately comes from._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | سمة معرّفة. | _Package name shown in the report._ |
| Description | سمة معرّفة. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | سمة معرّفة. | _The build phase this package is mainly delivered in._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | سمة معرّفة. | _Epic name shown in the report._ |
| Description | سمة معرّفة. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | سمة معرّفة. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | سمة معرّفة. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | سمة معرّفة. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | سمة معرّفة. | _The package this epic is sold as part of._ |
| Sort Order | سمة معرّفة. | _Display order within the package._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | سمة معرّفة. | _Feature name._ |
| ERB Epic | سمة معرّفة. | _The epic this feature belongs to._ |
| ERB Package | سمة معرّفة. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | سمة معرّفة. | _Display order within the epic._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | سمة معرّفة. | _Band name such as Routine or Demanding._ |
| Complexity Weight | سمة معرّفة. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | سمة معرّفة. | _Display order from easiest to hardest._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | سمة معرّفة. | _Discipline name._ |
| Share Percent | سمة معرّفة. | _Percentage of every price attributed to this discipline._ |
| Description | سمة معرّفة. | _What this discipline covers._ |
| Client Visible | سمة معرّفة. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | سمة معرّفة. | _Ordinal of this phase in the plan._ |
| Title | سمة معرّفة. | _Phase name shown in the report._ |
| Description | سمة معرّفة. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | سمة معرّفة. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | سمة معرّفة. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | سمة معرّفة. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | سمة معرّفة. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | سمة معرّفة. | _Planned duration in months._ |
| Phase Kind | سمة معرّفة. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | سمة معرّفة. | _True for the single phase this document is asking for._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | سمة معرّفة. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | سمة معرّفة. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | سمة معرّفة. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | سمة معرّفة. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | سمة معرّفة. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | سمة معرّفة. | _The phase this story is delivered in._ |
| ERB Epic | سمة معرّفة. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | سمة معرّفة. | _The feature this story implements._ |
| ERB Effort Class | سمة معرّفة. | _The complexity band, chosen by what the work is._ |
| Depends on Story | سمة معرّفة. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | سمة معرّفة. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | سمة معرّفة. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | سمة معرّفة. | _The note shown when the story needs new modelling._ |
| Roadblock | سمة معرّفة. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | سمة معرّفة. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | سمة معرّفة. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | سمة معرّفة. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | سمة معرّفة. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | سمة معرّفة. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | سمة معرّفة. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | سمة معرّفة. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | سمة معرّفة. | _The story this criterion belongs to._ |
| Criterion | سمة معرّفة. | _The testable statement._ |
| Sort Order | سمة معرّفة. | _The order criteria are read in._ |
| Depends on Criterion | سمة معرّفة. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | سمة معرّفة. | _True once the client has accepted this criterion as met._ |
| Accepted At | سمة معرّفة. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | سمة معرّفة. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | سمة معرّفة. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | سمة معرّفة. | _Heading override; blank keeps the shipped heading._ |
| Body | سمة معرّفة. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | سمة معرّفة. | _replace, append or prepend; default append._ |
| Sort Order | سمة معرّفة. | _Order within a section key._ |
| Client Visible | سمة معرّفة. | _False hides this row from the client-facing document._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | سمة معرّفة. | _When this status was recorded._ |
| ERB Build Phase | سمة معرّفة. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | سمة معرّفة. | _How many stories were in scope._ |
| Criteria Total | سمة معرّفة. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | سمة معرّفة. | _Of those, how many were accepted._ |
| Units Total | سمة معرّفة. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | سمة معرّفة. | _Units of work accepted._ |
| Accepted Percent | سمة معرّفة. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | سمة معرّفة. | _What changed, for example criterion acc-01-a accepted._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | سمة معرّفة. | _The story that has the prerequisite._ |
| Depends on Story | سمة معرّفة. | _The story it needs first._ |
| Note | سمة معرّفة. | _Why the dependency exists, when it is not obvious._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | سمة معرّفة. | _The line as the customer reads it._ |
| Description | سمة معرّفة. | _What it covers._ |
| Kind | سمة معرّفة. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | سمة معرّفة. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | سمة معرّفة. | _The amount of a fixed line._ |
| Percent | سمة معرّفة. | _The percent of a percent line, 0 to 100._ |
| Hours | سمة معرّفة. | _The hours of an hourly line._ |
| Hourly Rate | سمة معرّفة. | _The rate of an hourly line._ |
| Recurrence | سمة معرّفة. | _one-time, monthly or yearly._ |
| Yearly Amount | سمة معرّفة. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | سمة معرّفة. | _True lets the customer leave the line out._ |
| Is Included by Default | سمة معرّفة. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | سمة معرّفة. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | سمة معرّفة. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | سمة معرّفة. | _The tier as the customer reads it._ |
| Minimum Amount | سمة معرّفة. | _The discountable total at which the tier starts._ |
| Percent | سمة معرّفة. | _The discount, 0 to 100._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | سمة معرّفة. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | سمة معرّفة. | _How the app shows this person._ |
| App Role | سمة معرّفة. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | سمة معرّفة. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | يطابق حقل «display name» في السجل نفسه. | _Order 1. Display label for this person._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | سمة معرّفة. | _How the app shows the role._ |
| Description | سمة معرّفة. | _What someone holding it does._ |
| Name | يطابق حقل «title» في السجل نفسه. | _Order 1. Display label for this role._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | سمة معرّفة. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | سمة معرّفة. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | سمة معرّفة. | _The SQL._ |
| SQL Target | سمة معرّفة. | _Empty or Postgres._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The world as it is named._ |
| Label | سمة معرّفة. | _The world's name, as its owner sees it at home._ |
| App User | سمة معرّفة. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | سمة معرّفة. | _When the world was made._ |
| Started From | سمة معرّفة. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 أنواع الحقائق

- كل سجل «**firing kind**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**thing**» يجوز أن يشير إلى سجل «**portrait**» واحد
- كل سجل «**portrait aliase**» يشير إلى سجل «**portrait**» واحد فقط
- كل سجل «**property**» يجوز أن يشير إلى سجل «**thing**» واحد
- كل سجل «**property axiom**» يشير إلى سجل «**firing kind**» واحد فقط
- كل سجل «**property axiom**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**class definition**» يجوز أن يشير إلى سجل «**property**» واحد
- كل سجل «**statement**» يشير إلى سجل «**graph**» واحد فقط
- كل سجل «**statement**» يشير إلى سجل «**thing**» واحد فقط
- كل سجل «**statement**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**firing**» يشير إلى سجل «**firing kind**» واحد فقط
- كل سجل «**firing**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**firing**» يشير إلى سجل «**statement**» واحد فقط
- كل سجل «**disjoint check**» يشير إلى سجل «**graph**» واحد فقط
- كل سجل «**disjoint check**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**disjoint check**» يشير إلى سجل «**statement**» واحد فقط
- كل سجل «**vocabulary link**» يجوز أن يشير إلى سجل «**thing**» واحد
- كل سجل «**vocabulary link**» يجوز أن يشير إلى سجل «**property**» واحد
- كل سجل «**vocabulary link**» يشير إلى سجل «**vocabulary**» واحد فقط
- كل سجل «**competency question**» يشير إلى سجل «**thing**» واحد فقط
- كل سجل «**competency question**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**scenario**» يشير إلى سجل «**graph**» واحد فقط
- كل سجل «**scenario fact change**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**scenario fact change**» يشير إلى سجل «**thing**» واحد فقط
- كل سجل «**scenario fact change**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**scenario rule setting**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**scenario rule setting**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**scenario pick**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**scenario departure**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**street feature**» يجوز أن يشير إلى سجل «**street feature group**» واحد
- كل سجل «**rulebook version**» يجوز أن يشير إلى سجل «**engine**» واحد
- كل سجل «**rulebook version**» يجوز أن يشير إلى سجل «**world**» واحد
- كل سجل «**ERB table**» يجوز أن يشير إلى سجل «**ERB table**» واحد
- كل سجل «**ERB field**» يجوز أن يشير إلى سجل «**ERB table**» واحد
- كل سجل «**ERB user**» يجوز أن يشير إلى سجل «**ERB role**» واحد
- كل سجل «**ERB role table permission**» يجوز أن يشير إلى سجل «**ERB role**» واحد
- كل سجل «**ERB role table permission**» يجوز أن يشير إلى سجل «**ERB table**» واحد
- كل سجل «**ERB role field permission**» يجوز أن يشير إلى سجل «**ERB role**» واحد
- كل سجل «**ERB role field permission**» يجوز أن يشير إلى سجل «**ERB field**» واحد
- كل سجل «**ERB package**» يجوز أن يشير إلى سجل «**ERB build phase**» واحد
- كل سجل «**ERB epic**» يجوز أن يشير إلى سجل «**ERB package**» واحد
- كل سجل «**ERB feature**» يجوز أن يشير إلى سجل «**ERB epic**» واحد
- كل سجل «**ERB feature**» يجوز أن يشير إلى سجل «**ERB package**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB build phase**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB epic**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB feature**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB effort class**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB user story**» واحد
- كل سجل «**ERB acceptance criterion**» يجوز أن يشير إلى سجل «**ERB user story**» واحد
- كل سجل «**ERB acceptance criterion**» يجوز أن يشير إلى سجل «**ERB acceptance criterion**» واحد
- كل سجل «**ERB status snapshot**» يجوز أن يشير إلى سجل «**ERB build phase**» واحد
- كل سجل «**ERB story dependency**» يجوز أن يشير إلى سجل «**ERB user story**» واحد
- كل سجل «**app user**» يجوز أن يشير إلى سجل «**app role**» واحد
- كل سجل «**world**» يشير إلى سجل «**app user**» واحد فقط

## 3 القواعد التشغيلية

_القواعد التشغيلية تبيّن ما **يوجبه** العمل وما **يحظره** وما يوصي به (**ينبغي أن**).
القواعد البنيوية مصدرها الحقول الإلزامية والمفاتيح الأجنبية؛ أما القواعد الدلالية فمصدرها
جدول Constraints، وتستند كل قاعدة منها إلى قيمة منطقية يحسبها دفتر القواعد أصلًا
(ويُشار إليها بالرمز DR-N في القواعد التعريفية أدناه)._

### القيود البنيوية (من المخطط)

- في كل سجل «graph»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «literal quote»، وحقل «literal type marker»، وحقل «built in source text»، وحقل «user source text»، وحقل «no conclusions text»، وحقل «rounds»، وحقل «big school min size»، وحقل «street speed»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «closed».
- في كل سجل «rule»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «explanation»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «enabled» وما إذا كان مصنّفًا على أنه «addition».
- **يجب أن** يشير كل سجل «firing kind» إلى سجل «rule» واحد فقط.
- في كل سجل «firing kind»، **يجب أن** تُحدّد قيمة حقل «wording» وحقل «sort order».
- في كل سجل «thing»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «kind»، وحقل «sort order».
- في كل سجل «portrait»، **يجب أن** تُحدّد قيمة حقل «display name»، وحقل «page»، وحقل «image»، وحقل «sort order».
- **يجب أن** يشير كل سجل «portrait aliase» إلى سجل «portrait» واحد فقط.
- في كل سجل «property»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «property kind»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «user addable»، وما إذا كان حائزًا على «one current value»، وما إذا كان مصنّفًا على أنه «symmetric»، وما إذا كان مصنّفًا على أنه «transitive».
- **يجب أن** يشير كل سجل «property axiom» إلى سجل «firing kind» واحد فقط عبر حقل «kind».
- **يجب أن** يشير كل سجل «property axiom» إلى سجل «property» واحد فقط.
- **يجب أن** يشير كل سجل «property axiom» إلى سجل «property» واحد فقط عبر حقل «first».
- في كل سجل «class definition»، **يجب أن** تُحدّد قيمة حقل «label».
- في كل سجل «pick group»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «sort order».
- في كل سجل «pick link»، **يجب أن** تُحدّد قيمة حقل «from pick»، وحقل «relation»، وحقل «to pick»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «required».
- **يجب أن** يشير كل سجل «statement» إلى سجل «graph» واحد فقط.
- **يجب أن** يشير كل سجل «statement» إلى سجل «thing» واحد فقط عبر حقل «subject».
- **يجب أن** يشير كل سجل «statement» إلى سجل «property» واحد فقط.
- في كل سجل «statement»، **يجب أن** تُحدّد قيمة حقل «activation seq» وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «listed»، وما إذا كان مصنّفًا على أنه «built in»، وما إذا كان مصنّفًا على أنه «detail»، وما إذا كان مصنّفًا على أنه «stated».
- **يجب أن** يشير كل سجل «firing» إلى سجل «firing kind» واحد فقط عبر حقل «kind».
- **يجب أن** يشير كل سجل «firing» إلى سجل «rule» واحد فقط.
- **يجب أن** يشير كل سجل «firing» إلى سجل «statement» واحد فقط عبر حقل «target».
- **يجب أن** يشير كل سجل «firing» إلى سجل «statement» واحد فقط عبر حقل «first».
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «graph» واحد فقط.
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «rule» واحد فقط.
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «statement» واحد فقط عبر حقل «first».
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «statement» واحد فقط عبر حقل «second».
- في كل سجل «vocabulary»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «namespace»، وحقل «sort order».
- **يجب أن** يشير كل سجل «vocabulary link» إلى سجل «vocabulary» واحد فقط.
- في كل سجل «vocabulary link»، **يجب أن** تُحدّد قيمة حقل «relation»، وحقل «local name»، وحقل «sort order».
- **يجب أن** يشير كل سجل «competency question» إلى سجل «thing» واحد فقط عبر حقل «subject».
- **يجب أن** يشير كل سجل «competency question» إلى سجل «property» واحد فقط.
- **يجب أن** يشير كل سجل «competency question» إلى سجل «thing» واحد فقط عبر حقل «object».
- في كل سجل «competency question»، **يجب أن** تُحدّد قيمة حقل «question»، وحقل «expected»، وحقل «rules on»، وحقل «source»، وحقل «sort order».
- **يجب أن** يشير كل سجل «scenario» إلى سجل «graph» واحد فقط.
- في كل سجل «scenario»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «sort order»، وحقل «button group»، وحقل «fact baseline»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «primary»، وما إذا كان موسومًا بعلامة «clears selection»، وما إذا كان موسومًا بعلامة «clears form message»، وما إذا كان موسومًا بعلامة «everyone leaves».
- **يجب أن** يشير كل سجل «scenario fact change» إلى سجل «scenario» واحد فقط.
- **يجب أن** يشير كل سجل «scenario fact change» إلى سجل «thing» واحد فقط عبر حقل «subject».
- **يجب أن** يشير كل سجل «scenario fact change» إلى سجل «property» واحد فقط.
- في كل سجل «scenario fact change»، **يجب أن** تُحدّد قيمة حقل «action» وحقل «sort order»، وأن يُسجّل ما إذا كان موسومًا بعلامة «adds to list».
- **يجب أن** يشير كل سجل «scenario rule setting» إلى سجل «scenario» واحد فقط.
- **يجب أن** يشير كل سجل «scenario rule setting» إلى سجل «rule» واحد فقط.
- في كل سجل «scenario rule setting»، **يجب أن** يُسجّل ما إذا كان مصنّفًا على أنه «enabled».
- **يجب أن** يشير كل سجل «scenario pick» إلى سجل «scenario» واحد فقط.
- في كل سجل «scenario pick»، **يجب أن** تُحدّد قيمة حقل «pick kind» وحقل «pick»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on».
- **يجب أن** يشير كل سجل «scenario departure» إلى سجل «scenario» واحد فقط.
- في كل سجل «scenario departure»، **يجب أن** تُحدّد قيمة حقل «thing».
- في كل سجل «node layout»، **يجب أن** تُحدّد قيمة حقل «layout»، وحقل «node key»، وحقل «x»، وحقل «y».
- في كل سجل «layout slot»، **يجب أن** تُحدّد قيمة حقل «sort order»، وحقل «x»، وحقل «y».
- في كل سجل «page text»، **يجب أن** تُحدّد قيمة حقل «text».
- في كل سجل «world text»، **يجب أن** تُحدّد قيمة حقل «text».
- في كل سجل «engine»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «substrate»، وحقل «description»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «default».
- في كل سجل «rulebook tool»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «adds»، وحقل «sort order»، وحقل «form».
- في كل سجل «stop»، **يجب أن** تُحدّد قيمة حقل «number»، وحقل «label»، وحقل «chip label»، وحقل «shows»، وحقل «adds»، وحقل «editor path»، وحقل «form».
- في كل سجل «street feature group»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «sort order».
- في كل سجل «street feature»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «switch field»، وحقل «sort order».
- في كل سجل «world template»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «file»، وحقل «sort order»، وحقل «world type»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «default» وما إذا كان مصنّفًا على أنه «random».
- في كل سجل «app user»، **يجب أن** تُحدّد قيمة حقل «email address»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «active».
- في كل سجل «ERB customization»، **يجب أن** تُحدّد قيمة حقل «name».
- **يجب أن** يشير كل سجل «world» إلى سجل «app user» واحد فقط.
- في كل سجل «world»، **يجب أن** تُحدّد قيمة حقل «label» وحقل «created at».

## 4 القواعد التعريفية

_جميع العبارات تعبّر عن حقيقة في مجال العمل؛ فهي ليست إجراءات ولا أوامر.
يُتجنّب التعبير «إذا وفقط إذا» ويُستعمل «فقط إذا»، حتى لا تُحسب الضرورة في اتجاه واحد تكافؤًا.
وتدل شارة **⚠︎ آلي** على قاعدة صياغتها الحتمية أمينة لكنها متكلّفة —
فهي إشارة إلى إعادة صياغة اختيارية لاحقة، لا إلى عيب._

| المعرّف | القاعدة التصريحية |
|----|------------------|
| **DR-1 Name** | حقل «name» في سجل «graph» يطابق حقل «label» في السجل نفسه. |
| **DR-2 Count of Stated Facts** | حقل «count of stated facts» في سجل «graph» هو مجموع قيم حقل «in effect unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-3 Count of Conclusions** | حقل «count of conclusions» في سجل «graph» هو مجموع قيم حقل «conclusion unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-4 Count of Violations** | حقل «count of violations» في سجل «graph» هو مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «graph». |
| **DR-5 Is Consistent** | يُصنّف سجل «graph» على أنه «consistent» إذا تحقق أنّ حقل «count of violations» يساوي 0. |
| **DR-6 Count of Pending Conclusions** | حقل «count of pending conclusions» في سجل «graph» هو مجموع قيم حقل «pending unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-7 Is Complete** | يُصنّف سجل «graph» على أنه «complete» إذا تحقق أنّ حقل «count of pending conclusions» يساوي 0. |
| **DR-8 Conclusions Message** | حقل «conclusions message» في سجل «graph» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «no conclusions text»، إذا تحقق أنّ حقل «count of conclusions» يساوي 0؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-9 Count of Facts to Add** | حقل «count of facts to add» في سجل «graph» هو مجموع قيم حقل «listed off unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-10 Has Facts to Add** | يُعدّ سجل «graph» حائزًا على «facts to add» إذا تحقق أنّ حقل «count of facts to add» أكبر من 0. |
| **DR-11 Next Fact Sort Order** | حقل «next fact sort order» في سجل «graph» هو أصغر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed off unit». |
| **DR-12 Max Activation Seq** | حقل «max activation seq» في سجل «graph» هو أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-13 Next Activation Seq** | حقل «next activation seq» في سجل «graph» يُحسب على النحو الآتي: حقل «max activation seq» زائد 1. |
| **DR-14 Max Listed Sort Order** | حقل «max listed sort order» في سجل «graph» هو أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed unit». |
| **DR-15 Next Listed Sort Order** | حقل «next listed sort order» في سجل «graph» يُحسب على النحو الآتي: حقل «max listed sort order» زائد 1. |
| **DR-16 Max Sort Order** | حقل «max sort order» في سجل «graph» هو أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-17 Max House Number** | حقل «max house number» في سجل «graph» هو أكبر قيم حقل «house number value» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-18 Next House Number** | حقل «next house number» في سجل «graph» يُحسب على النحو الآتي: حقل «max house number» إذا تحقق أنّ حقل «max house number» أكبر من 100، وفي سائر الحالات 100 زائد 1. |
| **DR-19 Next Candidate Sort Order** | حقل «next candidate sort order» في سجل «graph» يُحسب على النحو الآتي: حقل «max sort order» زائد 1. |
| **DR-20 Name** | حقل «name» في سجل «rule» يطابق حقل «label» في السجل نفسه. |
| **DR-21 Name** | حقل «name» في سجل «firing kind» يطابق حقل «wording» في السجل نفسه. |
| **DR-22 Rule Enabled** | حقل «rule enabled» في سجل «firing kind» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «rule» مصنّفًا على أنه «enabled». |
| **DR-23 Portrait Name** | حقل «portrait name» في سجل «thing» يأخذ قيمة حقل «display name» من السجل المرتبط به عبر حقل «portrait». |
| **DR-24 Portrait Page** | حقل «portrait page» في سجل «thing» مأخوذ من السجل المرتبط به عبر حقل «portrait». |
| **DR-25 Portrait Image** | حقل «portrait image» في سجل «thing» مأخوذ من السجل المرتبط به عبر حقل «portrait». |
| **DR-26 Name** | حقل «name» في سجل «thing» يطابق حقل «label» في السجل نفسه. |
| **DR-27 Node Key** | حقل «node key» في سجل «thing» يطابق حقل «thing ID» في السجل نفسه. |
| **DR-28 Count of Children** | حقل «count of children» في سجل «thing» هو مجموع قيم حقل «parent unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-29 Count of Grandchildren** | حقل «count of grandchildren» في سجل «thing» هو مجموع قيم حقل «grandparent unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-30 Count of Descendants** | حقل «count of descendants» في سجل «thing» هو مجموع قيم حقل «ancestor unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-31 Count As Place** | حقل «count as place» في سجل «thing» هو مجموع قيم حقل «place unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-32 Count As Subject** | حقل «count as subject» في سجل «thing» هو مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-33 Count As Object** | حقل «count as object» في سجل «thing» هو مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-34 Is in Graph** | يُصنّف سجل «thing» على أنه «in graph» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count as subject» أكبر من 0 أو حقل «count as object» أكبر من 0. |
| **DR-35 Node Kind** | حقل «node kind» في سجل «thing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. نص فارغ، إذا تحقق أنّ حقل «kind» فارغ؛<br>2. «class»، إذا تحقق أنّ حقل «kind» يساوي «class»؛<br>3. «place»، إذا تحقق أنّ حقل «count as place» أكبر من 0؛<br>4. «person»، في سائر الحالات. |
| **DR-36 Name** | حقل «name» في سجل «portrait» يطابق حقل «display name» في السجل نفسه. |
| **DR-37 Name** | حقل «name» في سجل «portrait aliase» يطابق حقل «portrait alias ID» في السجل نفسه. |
| **DR-38 Name** | حقل «name» في سجل «property» يطابق حقل «label» في السجل نفسه. |
| **DR-39 Count of Stated Facts** | حقل «count of stated facts» في سجل «property» هو مجموع قيم حقل «on record unit» عبر سجلات «statements» المرتبطة بسجل «property». |
| **DR-40 Name** | حقل «name» في سجل «property axiom» يطابق حقل «property axiom ID» في السجل نفسه. |
| **DR-41 Name** | حقل «name» في سجل «class definition» يطابق حقل «class definition ID» في السجل نفسه. |
| **DR-42 Name** | حقل «name» في سجل «pick group» يطابق حقل «label» في السجل نفسه. |
| **DR-43 Name** | حقل «name» في سجل «pick link» يطابق حقل «pick link ID» في السجل نفسه. |
| **DR-44 Subject Label** | حقل «subject label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «subject». |
| **DR-45 Property Label** | حقل «property label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-46 Object Label** | حقل «object label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «object thing». |
| **DR-47 Property Datatype** | حقل «property datatype» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-48 Property Has One Current Value** | حقل «property has one current value» في سجل «statement» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «property» حائزًا على «one current value». |
| **DR-49 Property is Out of Ontology** | حقل «property is out of ontology» في سجل «statement» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «property» مصنّفًا على أنه «out of ontology». |
| **DR-50 Property Domain Class** | حقل «property domain class» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-51 Property Range Class** | حقل «property range class» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-52 Literal Quote** | حقل «literal quote» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-53 Literal Type Marker** | حقل «literal type marker» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-54 Built in Source Text** | حقل «built in source text» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-55 User Source Text** | حقل «user source text» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-56 Next Fact Sort Order** | حقل «next fact sort order» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-57 Is Literal** | يُصنّف سجل «statement» على أنه «literal» إذا تحقق أنّ حقل «object thing» فارغ. |
| **DR-58 Object Text** | حقل «object text» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «object value»، إذا تحقق أنّ حقل «object thing» فارغ؛<br>2. حقل «object label»، في سائر الحالات. |
| **DR-59 Name** | حقل «name» في سجل «statement» يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «object text». |
| **DR-60 Words** | حقل «words» في سجل «statement» يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «literal quote»، ثم حقل «object value»، ثم حقل «literal quote»، ثم حقل «literal type marker»، ثم حقل «property datatype» إذا تحقق أنّ حقل «object thing» فارغ، وفي سائر الحالات حقل «object label». ⚠︎ آلي <!-- rulespeak:reword --> |
| **DR-61 Source** | حقل «source» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «built in source text»، إذا تحقق أنّ علامة «built in» مفعّلة؛<br>2. حقل «user source text»، في سائر الحالات. |
| **DR-62 Subject Property Key** | حقل «subject property key» في سجل «statement» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «property». |
| **DR-63 Latest Sibling Activation Seq** | حقل «latest sibling activation seq» في سجل «statement» هو أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «statement». |
| **DR-64 Is in Effect When Stated** | يُصنّف سجل «statement» على أنه «in effect when stated» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «activation seq» أكبر من 0؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». |
| **DR-65 Is in Effect** | يُصنّف سجل «statement» على أنه «in effect» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة؛ وعلامة «property is out of ontology» غير مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». |
| **DR-66 Is on Record** | يُصنّف سجل «statement» على أنه «on record» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «in effect when stated» مفعّلة. |
| **DR-67 On Record Unit** | حقل «on record unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «on record» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-68 Listed Unit** | حقل «listed unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «listed» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-69 In Effect Unit** | حقل «in effect unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «in effect» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-70 Listed Off Unit** | حقل «listed off unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «listed» مفعّلة وعلامة «in effect» غير مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-71 Is Next to Add** | يُصنّف سجل «statement» على أنه «next to add» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «listed off unit» يساوي 1 وحقل «sort order» يساوي حقل «next fact sort order». |
| **DR-72 Count of Firings in Round1** | حقل «count of firings in round1» في سجل «statement» هو مجموع قيم حقل «fired in round1 unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-73 Holds After Round1** | يُعدّ سجل «statement» محققًا لشرط «holds after round1» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round1» أكبر من 0. |
| **DR-74 Count of Firings in Round2** | حقل «count of firings in round2» في سجل «statement» هو مجموع قيم حقل «fired in round2 unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-75 Holds After Round2** | يُعدّ سجل «statement» محققًا لشرط «holds after round2» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round2» أكبر من 0. |
| **DR-76 Count of Firings in Round3** | حقل «count of firings in round3» في سجل «statement» هو مجموع قيم حقل «fired in round3 unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-77 Holds** | يُعدّ سجل «statement» محققًا لشرط «holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round3» أكبر من 0. |
| **DR-78 Is Conclusion** | يُصنّف سجل «statement» على أنه «conclusion» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «in effect» غير مفعّلة. |
| **DR-79 Holds Unit** | حقل «holds unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-80 Conclusion Unit** | حقل «conclusion unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «conclusion» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-81 Concluded Round** | حقل «concluded round» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 0، إذا تحقق أنّ علامة «in effect» مفعّلة؛<br>2. 1، إذا تحقق أنّ علامة «holds after round1» مفعّلة؛<br>3. 2، إذا تحقق أنّ علامة «holds after round2» مفعّلة؛<br>4. 3، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>5. 0، في سائر الحالات. |
| **DR-82 Ancestor Unit** | حقل «ancestor unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isAncestorOf»؛<br>2. 0، في سائر الحالات. |
| **DR-83 Parent Unit** | حقل «parent unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isParentOf»؛<br>2. 0، في سائر الحالات. |
| **DR-84 Grandparent Unit** | حقل «grandparent unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isGrandparentOf»؛<br>2. 0، في سائر الحالات. |
| **DR-85 Place Unit** | حقل «place unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «attends»؛<br>2. 0، في سائر الحالات. |
| **DR-86 House Number Value** | حقل «house number value» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «object value» محوّلًا إلى عدد، إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «property» يساوي «houseNumber» وحقل «in effect unit» يساوي 1؛<br>2. 0، في سائر الحالات. |
| **DR-87 First Round One Order Key** | حقل «first round one order key» في سجل «statement» هو أصغر قيم حقل «round one order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «round one single fired unit». |
| **DR-88 Snap Position** | حقل «snap position» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «sort order»، إذا تحقق أنّ علامة «in effect» مفعّلة؛<br>2. 100000 زائد حقل «first round one order key»، إذا تحقق أنّ حقل «first round one order key» أكبر من 0؛<br>3. حقل «concluded round» مضروبًا في 1000000 زائد حقل «sort order»، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>4. 0، في سائر الحالات. |
| **DR-89 First Fired Order Key** | حقل «first fired order key» في سجل «statement» هو أصغر قيم حقل «order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «fired unit». |
| **DR-90 Subject Node Key** | حقل «subject node key» في سجل «statement» يطابق حقل «subject» في السجل نفسه. |
| **DR-91 Object Node Key** | حقل «object node key» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «literal|»، ثم حقل «object value»، ثم «|»، ثم حقل «property datatype»، إذا تحقق أنّ حقل «object thing» فارغ؛<br>2. حقل «object thing»، في سائر الحالات. |
| **DR-92 Object Thing Node Kind** | حقل «object thing node kind» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «object thing». |
| **DR-93 Object Node Kind** | حقل «object node kind» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «value»، إذا تحقق أنّ حقل «object thing» فارغ؛<br>2. حقل «object thing node kind»، في سائر الحالات. |
| **DR-94 Object Value Node Label** | حقل «object value node label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-95 Count of Violations As First** | حقل «count of violations as first» في سجل «statement» هو مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». |
| **DR-96 Count of Violations As Second** | حقل «count of violations as second» في سجل «statement» هو مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». |
| **DR-97 Is in Contradiction** | يُصنّف سجل «statement» على أنه «in contradiction» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count of violations as first» أكبر من 0 أو حقل «count of violations as second» أكبر من 0. |
| **DR-98 Count of Pending Firings** | حقل «count of pending firings» في سجل «statement» هو مجموع قيم حقل «pending unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-99 Pending Unit** | حقل «pending unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ حقل «count of pending firings» أكبر من 0؛<br>2. 0، في سائر الحالات. |
| **DR-100 Rule Enabled** | حقل «rule enabled» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «rule» مصنّفًا على أنه «enabled». |
| **DR-101 Kind Wording** | حقل «kind wording» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «kind». |
| **DR-102 Kind Sort Order** | حقل «kind sort order» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «kind». |
| **DR-103 Target Subject Label** | حقل «target subject label» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-104 Target Property Label** | حقل «target property label» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-105 Target Object Text** | حقل «target object text» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-106 Target is Conclusion** | حقل «target is conclusion» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «target» مصنّفًا على أنه «conclusion». |
| **DR-107 Target Subject Node Key** | حقل «target subject node key» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-108 Target Object Node Key** | حقل «target object node key» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-109 Target First Fired Order Key** | حقل «target first fired order key» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-110 First Words** | حقل «first words» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-111 Second Words** | حقل «second words» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «second». |
| **DR-112 First is in Effect** | حقل «first is in effect» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» مصنّفًا على أنه «in effect». |
| **DR-113 First Property** | حقل «first property» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-114 First Property Domain Class** | حقل «first property domain class» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-115 First Property Range Class** | حقل «first property range class» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-116 First Sort Order** | حقل «first sort order» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-117 Second is in Effect** | حقل «second is in effect» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» مصنّفًا على أنه «in effect». |
| **DR-118 First Holds After Round1** | حقل «first holds after round1» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds after round1». |
| **DR-119 Second Holds After Round1** | حقل «second holds after round1» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds after round1». |
| **DR-120 First Holds After Round2** | حقل «first holds after round2» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds after round2». |
| **DR-121 Second Holds After Round2** | حقل «second holds after round2» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds after round2». |
| **DR-122 First Holds** | حقل «first holds» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds». |
| **DR-123 Second Holds** | حقل «second holds» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds». |
| **DR-124 Target Holds** | حقل «target holds» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «target» موسومًا بعلامة «holds». |
| **DR-125 Target Property** | حقل «target property» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-126 Target Property is Out of Ontology** | حقل «target property is out of ontology» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «target» مصنّفًا على أنه «out of ontology». |
| **DR-127 Applies** | يُعدّ سجل «firing» محققًا لشرط «applies» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة وعلامة «target property is out of ontology» غير مفعّلة. |
| **DR-128 First Snap Position** | حقل «first snap position» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-129 Second Snap Position** | حقل «second snap position» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «second». |
| **DR-130 Fired in Round1 Unit** | حقل «fired in round1 unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first is in effect» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second is in effect» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-131 Fired in Round2 Unit** | حقل «fired in round2 unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round1» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round1» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-132 Fired in Round3 Unit** | حقل «fired in round3 unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round2» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round2» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-133 Round One Single Fired Unit** | حقل «round one single fired unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired in round1 unit» يساوي 1 وحقل «second» فارغ؛<br>2. 0، في سائر الحالات. |
| **DR-134 Round One Order Key** | حقل «round one order key» في سجل «firing» يُحسب على النحو الآتي: حقل «first sort order» مضروبًا في 10 زائد حقل «kind sort order». |
| **DR-135 Pending Unit** | حقل «pending unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds» مفعّلة؛ وعلامة «target holds» غير مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-136 Fired Unit** | حقل «fired unit» في سجل «firing» يطابق حقل «fired in round3 unit» في السجل نفسه. |
| **DR-137 Round** | حقل «round» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ حقل «fired in round1 unit» يساوي 1؛<br>2. 2، إذا تحقق أنّ حقل «fired in round2 unit» يساوي 1؛<br>3. 3، إذا تحقق أنّ حقل «fired in round3 unit» يساوي 1؛<br>4. 0، في سائر الحالات. |
| **DR-138 Order Key** | حقل «order key» في سجل «firing» يُحسب على النحو الآتي: حقل «round» مضروبًا في 1000000000000000 زائد حقل «first snap position» مضروبًا في 100000000 زائد حقل «kind sort order» مضروبًا في 10000000 زائد 0 إذا تحقق أنّ حقل «second» فارغ، وفي سائر الحالات حقل «second snap position». |
| **DR-139 Is Chosen** | يُصنّف سجل «firing» على أنه «chosen» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired unit» يساوي 1، وعلامة «target is conclusion» مفعّلة، وحقل «order key» يساوي حقل «target first fired order key». |
| **DR-140 Card Text** | حقل «card text» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «Worked out by the »، ثم حقل «kind wording»، ثم « from “»، ثم حقل «first words»، ثم «”»، ثم « and “»، ثم حقل «second words»، ثم «”» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «kind» يساوي «chain» أو حقل «kind» يساوي «transitive»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has domain »، ثم حقل «first property domain class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «domain»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has range »، ثم حقل «first property range class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «range»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « is a subproperty of »، ثم حقل «target property»، ثم «”»، ثم نقطة، إذا تحقق أنّ علامة «chosen» مفعّلة؛<br>2. نص فارغ، في سائر الحالات. ⚠︎ آلي <!-- rulespeak:reword --> |
| **DR-141 Name** | حقل «name» في سجل «firing» يطابق حقل «firing ID» في السجل نفسه. |
| **DR-142 Rule Enabled** | حقل «rule enabled» في سجل «disjoint check» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «rule» مصنّفًا على أنه «enabled». |
| **DR-143 First Holds** | حقل «first holds» في سجل «disjoint check» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds». |
| **DR-144 Second Holds** | حقل «second holds» في سجل «disjoint check» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds». |
| **DR-145 Subject Label** | حقل «subject label» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-146 Object Label** | حقل «object label» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-147 Second Object Label** | حقل «second object label» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «second». |
| **DR-148 First Property** | حقل «first property» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-149 Second Property** | حقل «second property» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «second». |
| **DR-150 Is About Classes** | يُصنّف سجل «disjoint check» على أنه «about classes» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «first property» له قيمة وحقل «first property» يساوي حقل «second property». |
| **DR-151 Violation Unit** | حقل «violation unit» في سجل «disjoint check» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة، وعلامة «first holds» مفعّلة، وعلامة «second holds» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-152 Alarm Text** | حقل «alarm text» في سجل «disjoint check» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «Contradiction found. »، ثم حقل «subject label»، ثم « is recorded as both »، ثم حقل «object label»، ثم « and »، ثم حقل «second object label»، ثم «, which are disjoint. Check those facts and the selected disjoint rule.» إذا تحقق أنّ علامة «about classes» مفعّلة، وفي سائر الحالات «Contradiction found. »، ثم حقل «subject label»، ثم « is recorded as both parent and spouse of »، ثم حقل «object label»، ثم «. Check those facts and the selected disjoint rule.»، إذا تحقق أنّ حقل «violation unit» يساوي 1؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-153 Name** | حقل «name» في سجل «disjoint check» يطابق حقل «disjoint check ID» في السجل نفسه. |
| **DR-154 Name** | حقل «name» في سجل «vocabulary» يطابق حقل «label» في السجل نفسه. |
| **DR-155 Namespace** | حقل «namespace» في سجل «vocabulary link» مأخوذ من السجل المرتبط به عبر حقل «vocabulary». |
| **DR-156 Thing Label** | حقل «thing label» في سجل «vocabulary link» مأخوذ من السجل المرتبط به عبر حقل «thing». |
| **DR-157 Property Label** | حقل «property label» في سجل «vocabulary link» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-158 Curie** | حقل «curie» في سجل «vocabulary link» يُحسب على النحو الآتي: حقل «vocabulary»، ثم «:»، ثم حقل «local name». |
| **DR-159 Term Label** | حقل «term label» في سجل «vocabulary link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «property label»، إذا تحقق أنّ حقل «thing» فارغ؛<br>2. حقل «thing label»، في سائر الحالات. |
| **DR-160 Name** | حقل «name» في سجل «vocabulary link» يُحسب على النحو الآتي: حقل «term label»، ثم مسافة، ثم حقل «relation»، ثم مسافة، ثم حقل «curie». |
| **DR-161 Name** | حقل «name» في سجل «scenario» يطابق حقل «label» في السجل نفسه. |
| **DR-162 Graph Has Facts to Add** | حقل «graph has facts to add» في سجل «scenario» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «graph» حائزًا على «facts to add». |
| **DR-163 Is Available** | يُصنّف سجل «scenario» على أنه «available» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «fact baseline» لا يساوي «next» أو علامة «graph has facts to add» مفعّلة. |
| **DR-164 Name** | حقل «name» في سجل «scenario fact change» يطابق حقل «scenario fact change ID» في السجل نفسه. |
| **DR-165 Name** | حقل «name» في سجل «scenario rule setting» يطابق حقل «scenario rule setting ID» في السجل نفسه. |
| **DR-166 Name** | حقل «name» في سجل «scenario pick» يطابق حقل «scenario pick ID» في السجل نفسه. |
| **DR-167 Name** | حقل «name» في سجل «scenario departure» يطابق حقل «scenario departure ID» في السجل نفسه. |
| **DR-168 Name** | حقل «name» في سجل «node layout» يطابق حقل «node layout ID» في السجل نفسه. |
| **DR-169 Name** | حقل «name» في سجل «layout slot» يطابق حقل «layout slot ID» في السجل نفسه. |
| **DR-170 Name** | حقل «name» في سجل «page text» يطابق حقل «page text ID» في السجل نفسه. |
| **DR-171 Name** | حقل «name» في سجل «world text» يطابق حقل «world text ID» في السجل نفسه. |
| **DR-172 Name** | حقل «name» في سجل «engine» يطابق حقل «label» في السجل نفسه. |
| **DR-173 Name** | حقل «name» في سجل «rulebook tool» يطابق حقل «label» في السجل نفسه. |
| **DR-174 Name** | حقل «name» في سجل «stop» يطابق حقل «label» في السجل نفسه. |
| **DR-175 Name** | حقل «name» في سجل «street feature group» يطابق حقل «label» في السجل نفسه. |
| **DR-176 Name** | حقل «name» في سجل «street feature» يطابق حقل «label» في السجل نفسه. |
| **DR-177 Name** | حقل «name» في سجل «world template» يطابق حقل «label» في السجل نفسه. |
| **DR-178 Name** | حقل «name» في سجل «rulebook version» يُحسب على النحو الآتي: «v»، ثم حقل «number». |
| **DR-179 Name** | حقل «name» في سجل «rulebook edit» يُحسب على النحو الآتي: حقل «table name»، ثم مسافة، ثم حقل «row key». |
| **DR-180 Name** | حقل «name» في سجل «app user» يطابق حقل «display name» في السجل نفسه. |
| **DR-181 Name** | حقل «name» في سجل «app role» يطابق حقل «title» في السجل نفسه. |
| **DR-182 Name** | حقل «name» في سجل «world» يطابق حقل «label» في السجل نفسه. |

## 5 التتبّع إلى المخطط

_عمود التعبير هو تعريف القاعدة بترميز التوثيق —
المنطق نفسه الذي يخزّنه دفتر القواعد، مكتوبًا لقارئ من أهل العمل._

| عنصر المخطط | النوع | التعبير |
|----------------|------|------------|
| **Graphs.Name** | صيغة | `Label` |
| **Graphs.CountOfStatedFacts** | تجميع | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | تجميع | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | تجميع | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | صيغة | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | تجميع | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | صيغة | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | صيغة | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | تجميع | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | صيغة | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | تجميع | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | تجميع | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | صيغة | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | تجميع | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | صيغة | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | تجميع | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | تجميع | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | صيغة | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | صيغة | `MaxSortOrder + 1` |
| **Rules.Name** | صيغة | `Label` |
| **FiringKinds.Name** | صيغة | `Wording` |
| **FiringKinds.RuleEnabled** | بحث | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | بحث | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | بحث | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | بحث | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | صيغة | `Label` |
| **Things.NodeKey** | صيغة | `ThingId` |
| **Things.CountOfChildren** | تجميع | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | تجميع | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | تجميع | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | تجميع | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | تجميع | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | تجميع | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | صيغة | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | صيغة | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | صيغة | `DisplayName` |
| **PortraitAliases.Name** | صيغة | `PortraitAliasId` |
| **Properties.Name** | صيغة | `Label` |
| **Properties.CountOfStatedFacts** | تجميع | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | صيغة | `PropertyAxiomId` |
| **ClassDefinitions.Name** | صيغة | `ClassDefinitionId` |
| **PickGroups.Name** | صيغة | `Label` |
| **PickLinks.Name** | صيغة | `PickLinkId` |
| **Statements.SubjectLabel** | بحث | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | بحث | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | بحث | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | بحث | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | بحث | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | بحث | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | بحث | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | بحث | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | بحث | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | بحث | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | بحث | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | بحث | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | بحث | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | صيغة | `ObjectThing = ""` |
| **Statements.ObjectText** | صيغة | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | صيغة | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | صيغة | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | صيغة | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | صيغة | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | تجميع | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | صيغة | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | صيغة | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | صيغة | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | صيغة | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | صيغة | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | صيغة | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | صيغة | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | صيغة | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | تجميع | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | صيغة | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | تجميع | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | صيغة | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | تجميع | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | صيغة | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | صيغة | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | صيغة | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | صيغة | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | صيغة | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | صيغة | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | صيغة | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | صيغة | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | صيغة | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | صيغة | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | تجميع | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | صيغة | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | تجميع | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | صيغة | `Subject` |
| **Statements.ObjectNodeKey** | صيغة | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | بحث | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | صيغة | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | بحث | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | تجميع | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | تجميع | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | صيغة | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | تجميع | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | صيغة | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | بحث | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | بحث | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | بحث | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | بحث | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | بحث | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | بحث | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | بحث | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | بحث | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | بحث | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | بحث | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | بحث | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | بحث | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | بحث | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | بحث | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | بحث | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | بحث | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | بحث | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | بحث | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | بحث | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | بحث | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | بحث | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | بحث | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | بحث | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | بحث | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | بحث | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | بحث | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | بحث | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | صيغة | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | بحث | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | بحث | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | صيغة | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | صيغة | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | صيغة | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | صيغة | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | صيغة | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | صيغة | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | صيغة | `FiredInRound3Unit` |
| **Firings.Round** | صيغة | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | صيغة | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | صيغة | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | صيغة | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | صيغة | `FiringId` |
| **DisjointChecks.RuleEnabled** | بحث | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | بحث | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | بحث | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | بحث | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | بحث | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | بحث | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | بحث | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | بحث | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | صيغة | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | صيغة | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | صيغة | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | صيغة | `DisjointCheckId` |
| **Vocabularies.Name** | صيغة | `Label` |
| **VocabularyLinks.Namespace** | بحث | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | بحث | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | بحث | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | صيغة | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | صيغة | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | صيغة | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | صيغة | `Label` |
| **Scenarios.GraphHasFactsToAdd** | بحث | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | صيغة | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | صيغة | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | صيغة | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | صيغة | `ScenarioPickId` |
| **ScenarioDepartures.Name** | صيغة | `ScenarioDepartureId` |
| **NodeLayouts.Name** | صيغة | `NodeLayoutId` |
| **LayoutSlots.Name** | صيغة | `LayoutSlotId` |
| **PageTexts.Name** | صيغة | `PageTextId` |
| **WorldTexts.Name** | صيغة | `WorldTextId` |
| **Engines.Name** | صيغة | `Label` |
| **RulebookTools.Name** | صيغة | `Label` |
| **Stops.Name** | صيغة | `Label` |
| **StreetFeatureGroups.Name** | صيغة | `Label` |
| **StreetFeatures.Name** | صيغة | `Label` |
| **WorldTemplates.Name** | صيغة | `Label` |
| **RulebookVersions.Name** | صيغة | `Concat("v", Number)` |
| **RulebookEdits.Name** | صيغة | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | صيغة | `DisplayName` |
| **AppRoles.Name** | صيغة | `Title` |
| **Worlds.Name** | صيغة | `Label` |

---

> **RuleSpeak®** — صيغة قواعد العمل التصريحية التي ابتكرها **Ronald G. Ross** وفق اصطلاحات **SBVR** — قادمة قريبًا. إلى ذلك الحين تعرض هذه الصفحة التوثيق المعتاد. [www.RonRoss.info](https://www.RonRoss.info)
