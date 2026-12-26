# 📘 Effortless Open Worlds — Dokumentasi

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Aturan bisnis deklaratif yang disusun dari buku aturan. Setiap pernyataan
> di bawah ini mengungkapkan kebenaran dalam domain bisnis — bukan prosedur
> dan bukan pula perintah. Rumus dalam buku aturan merupakan satu-satunya sumber kebenaran;
> dokumen ini adalah pembacaannya dalam bahasa sehari-hari.

## 1 Kosakata Bisnis

_Contoh data tidak ditampilkan: the formula simulator failed to run: timed out. Lebih baik tidak menampilkan nilai daripada menampilkan nilai yang mungkin keliru._

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Atribut terdefinisi. | _Display name of the graph._ |
| World ID | Atribut terdefinisi. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | Atribut terdefinisi. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | Atribut terdefinisi. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | Atribut terdefinisi. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | Atribut terdefinisi. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Atribut terdefinisi. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Atribut terdefinisi. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Atribut terdefinisi. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Atribut terdefinisi. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Atribut terdefinisi. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Atribut terdefinisi. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | Atribut terdefinisi. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Atribut terdefinisi. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Atribut terdefinisi. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | Atribut terdefinisi. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | Atribut terdefinisi. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | Atribut terdefinisi. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | Atribut terdefinisi. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | Atribut terdefinisi. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | Atribut terdefinisi. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | Atribut terdefinisi. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | Atribut terdefinisi. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | Atribut terdefinisi. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | Atribut terdefinisi. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | Atribut terdefinisi. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | Atribut terdefinisi. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | Atribut terdefinisi. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | Atribut terdefinisi. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Atribut terdefinisi. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | Atribut terdefinisi. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | Atribut terdefinisi. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | Atribut terdefinisi. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | Atribut terdefinisi. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast)._ |
| Name | Sama dengan label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Nilai total in effect unit pada seluruh statements yang terkait dengan graph tersebut. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Nilai total conclusion unit pada seluruh statements yang terkait dengan graph tersebut. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Nilai total violation unit pada seluruh disjoint checks yang terkait dengan graph tersebut. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Bernilai benar jika count of violations adalah 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Nilai total pending unit pada seluruh statements yang terkait dengan graph tersebut. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Bernilai benar jika count of pending conclusions adalah 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Ditentukan menurut prioritas: no conclusions text jika count of conclusions adalah 0; dalam semua kasus lainnya, teks kosong. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Nilai total listed off unit pada seluruh statements yang terkait dengan graph tersebut. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Bernilai benar jika count of facts to add lebih dari 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Nilai minimum sort order pada seluruh statements dari graph tersebut yang tergolong “listed off unit”. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Nilai maksimum activation seq pada seluruh statements yang terkait dengan graph tersebut. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Dihitung sebagai max activation seq ditambah 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Nilai maksimum sort order pada seluruh statements dari graph tersebut yang tergolong “listed unit”. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Dihitung sebagai max listed sort order ditambah 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Nilai maksimum sort order pada seluruh statements yang terkait dengan graph tersebut. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | Nilai maksimum house number value pada seluruh statements yang terkait dengan graph tersebut. | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | Dihitung sebagai max house number jika max house number lebih dari 100, dan dalam semua kasus lainnya 100 ditambah 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | Dihitung sebagai max sort order ditambah 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Atribut terdefinisi. | _The rule's name on the page._ |
| Explanation | Atribut terdefinisi. | _The rule's one-line explanation on the page._ |
| Is Enabled | Atribut terdefinisi. | _The rule's checkbox._ |
| Sort Order | Atribut terdefinisi. | _Position in the rule list._ |
| Is Addition | Atribut terdefinisi. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | Atribut terdefinisi. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | Atribut terdefinisi. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | Atribut terdefinisi. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | Atribut terdefinisi. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | Sama dengan label. | _Order 1. The rule's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Atribut terdefinisi. | _The rule switch this kind belongs to._ |
| Wording | Atribut terdefinisi. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Atribut terdefinisi. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Sama dengan wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Bernilai benar jika rule yang tertaut pada firing kind tersebut tergolong “enabled”. | _Order 1. Whether the owning rule is switched on._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Atribut terdefinisi. | _The name the page shows._ |
| Kind | Atribut terdefinisi. | _'individual' or 'class'._ |
| Sort Order | Atribut terdefinisi. | _Position in the cast._ |
| Portrait | Atribut terdefinisi. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Atribut terdefinisi. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | Atribut terdefinisi. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | Atribut terdefinisi. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | Atribut terdefinisi. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | Atribut terdefinisi. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | Atribut terdefinisi. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | Nilai display name dari portrait yang tertaut pada thing tersebut. | _Order 1. The name the portrait goes by._ |
| Portrait Page | Diambil dari portrait yang tertaut. | _Order 1. Where the portrait comes from._ |
| Portrait Image | Diambil dari portrait yang tertaut. | _Order 1. The picture itself._ |
| Name | Sama dengan label. | _Order 1. The thing's name._ |
| Node Key | Sama dengan thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Nilai total parent unit pada seluruh statements yang terkait dengan thing tersebut. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Nilai total grandparent unit pada seluruh statements yang terkait dengan thing tersebut. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Nilai total ancestor unit pada seluruh statements yang terkait dengan thing tersebut. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Nilai total place unit pada seluruh statements yang terkait dengan thing tersebut. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Nilai total holds unit pada seluruh statements yang terkait dengan thing tersebut. | _Order 17. Holding facts about this thing._ |
| Count As Object | Nilai total holds unit pada seluruh statements yang terkait dengan thing tersebut. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: count as subject lebih dari 0 atau count as object lebih dari 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Ditentukan menurut prioritas: teks kosong jika kind kosong; “class” jika kind adalah “class”; “place” jika count as place lebih dari 0; dalam semua kasus lainnya, “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Atribut terdefinisi. | _The name the portrait goes by._ |
| Page | Atribut terdefinisi. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Atribut terdefinisi. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Atribut terdefinisi. | _Position in the credits._ |
| Name | Sama dengan display name. | _Order 1. The portrait's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Atribut terdefinisi. | _The portrait this name selects._ |
| Name | Sama dengan portrait alias ID. | _Order 1. The alias._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Atribut terdefinisi. | _The property's wording on the page._ |
| Property Kind | Atribut terdefinisi. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Atribut terdefinisi. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Atribut terdefinisi. | _Offered in the page's Add fact form._ |
| Has One Current Value | Atribut terdefinisi. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Atribut terdefinisi. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Atribut terdefinisi. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Atribut terdefinisi. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Atribut terdefinisi. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Atribut terdefinisi. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Atribut terdefinisi. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Atribut terdefinisi. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | Atribut terdefinisi. | _The class the domain rule gives this property's subject._ |
| Range Class | Atribut terdefinisi. | _The class the range rule gives this property's object._ |
| Sort Order | Atribut terdefinisi. | _Position in the Add fact form's property list._ |
| Value Node Label | Atribut terdefinisi. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Atribut terdefinisi. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Atribut terdefinisi. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Atribut terdefinisi. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Atribut terdefinisi. | _Position of this property in the current-record summary._ |
| Value Formula | Atribut terdefinisi. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | Atribut terdefinisi. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | Sama dengan label. | _Order 1. The property's wording._ |
| Count of Stated Facts | Nilai total on record unit pada seluruh statements yang terkait dengan property tersebut. | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Atribut terdefinisi. | _inverse, subproperty, chain or disjoint._ |
| Property | Atribut terdefinisi. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Atribut terdefinisi. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Atribut terdefinisi. | _The chain's second link._ |
| Through | Atribut terdefinisi. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | Atribut terdefinisi. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | Atribut terdefinisi. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | Sama dengan property axiom ID. | _Order 1. The axiom's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | Atribut terdefinisi. | _The class in words._ |
| Meaning | Atribut terdefinisi. | _What makes somebody or something one, in a sentence._ |
| Intersection of | Atribut terdefinisi. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | Atribut terdefinisi. | _The property the restriction is about._ |
| On Inverse | Atribut terdefinisi. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | Atribut terdefinisi. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | Atribut terdefinisi. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | Atribut terdefinisi. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | Atribut terdefinisi. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | Atribut terdefinisi. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | Atribut terdefinisi. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | Atribut terdefinisi. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | Atribut terdefinisi. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | Atribut terdefinisi. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | Atribut terdefinisi. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | Atribut terdefinisi. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | Atribut terdefinisi. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | Atribut terdefinisi. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | Atribut terdefinisi. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | Atribut terdefinisi. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | Atribut terdefinisi. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | Atribut terdefinisi. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | Atribut terdefinisi. | _The order the definitions are listed in._ |
| Name | Sama dengan class definition ID. | _Order 1. The definition's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | Atribut terdefinisi. | _How the panel words the group._ |
| Description | Atribut terdefinisi. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Atribut terdefinisi. | _Position of the group in the panel._ |
| Name | Sama dengan label. | _Order 1. The group, as the panel words it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | Atribut terdefinisi. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | Atribut terdefinisi. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | Atribut terdefinisi. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | Atribut terdefinisi. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | Sama dengan pick link ID. | _Order 1. The connection's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Atribut terdefinisi. | _The graph the fact belongs to._ |
| Subject | Atribut terdefinisi. | _What the fact describes._ |
| Property | Atribut terdefinisi. | _How the subject connects to the object._ |
| Object Thing | Atribut terdefinisi. | _The related thing, for an object or type property._ |
| Object Value | Atribut terdefinisi. | _The literal value, for a datatype property._ |
| Is Listed | Atribut terdefinisi. | _Shown in the page's fact list._ |
| Is Built in | Atribut terdefinisi. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Atribut terdefinisi. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | Atribut terdefinisi. | _The fact's checkbox._ |
| Activation Seq | Atribut terdefinisi. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Atribut terdefinisi. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Diambil dari subject yang tertaut. | _Order 1. The subject's name._ |
| Property Label | Diambil dari property yang tertaut. | _Order 1. The property's wording._ |
| Object Label | Diambil dari object thing yang tertaut. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Diambil dari property yang tertaut. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Bernilai benar jika property yang tertaut pada statement tersebut memiliki “one current value”. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Bernilai benar jika property yang tertaut pada statement tersebut tergolong “out of ontology”. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Diambil dari property yang tertaut. | _Order 1. The property's domain class._ |
| Property Range Class | Diambil dari property yang tertaut. | _Order 1. The property's range class._ |
| Literal Quote | Diambil dari graph yang tertaut. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Diambil dari graph yang tertaut. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Diambil dari graph yang tertaut. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Diambil dari graph yang tertaut. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Diambil dari graph yang tertaut. | _Order 6. List position of the next fact to add._ |
| Is Literal | Bernilai benar jika object thing kosong. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Ditentukan menurut prioritas: object value jika object thing kosong; dalam semua kasus lainnya, object label. | _Order 2. The object's name or the value._ |
| Name | Dihitung sebagai subject label, diikuti spasi, diikuti property label, diikuti spasi, diikuti object text. | _Order 3. The fact in words._ |
| Words | Dihitung sebagai subject label, diikuti spasi, diikuti property label, diikuti spasi, diikuti literal quote, diikuti object value, diikuti literal quote, diikuti literal type marker, diikuti property datatype jika object thing kosong, dan dalam semua kasus lainnya object label. ⚠︎ mekanis <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Ditentukan menurut prioritas: built in source text jika penanda “built in” aktif; dalam semua kasus lainnya, user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Dihitung sebagai subject, diikuti “|”, diikuti property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Nilai maksimum activation seq pada seluruh statements yang terkait dengan statement tersebut. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Bernilai benar jika semua kondisi berikut terpenuhi: activation seq lebih dari 0 dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “property has one current value” tidak aktif atau activation seq adalah latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif; penanda “property is out of ontology” tidak aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “property has one current value” tidak aktif atau activation seq adalah latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “in effect when stated” aktif. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | Ditentukan menurut prioritas: 1 jika penanda “on record” aktif; dalam semua kasus lainnya, 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | Ditentukan menurut prioritas: 1 jika penanda “listed” aktif; dalam semua kasus lainnya, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Ditentukan menurut prioritas: 1 jika penanda “in effect” aktif; dalam semua kasus lainnya, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “listed” aktif dan penanda “in effect” tidak aktif; dalam semua kasus lainnya, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Bernilai benar jika semua kondisi berikut terpenuhi: listed off unit adalah 1 dan sort order adalah next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Nilai total fired in round1 unit pada seluruh firings yang terkait dengan statement tersebut. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “in effect” aktif atau count of firings in round1 lebih dari 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Nilai total fired in round2 unit pada seluruh firings yang terkait dengan statement tersebut. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “in effect” aktif atau count of firings in round2 lebih dari 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Nilai total fired in round3 unit pada seluruh firings yang terkait dengan statement tersebut. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “in effect” aktif atau count of firings in round3 lebih dari 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “in effect” tidak aktif. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Ditentukan menurut prioritas: 1 jika penanda “holds” aktif; dalam semua kasus lainnya, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Ditentukan menurut prioritas: 1 jika penanda “conclusion” aktif; dalam semua kasus lainnya, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Ditentukan menurut prioritas: 0 jika penanda “in effect” aktif; 1 jika penanda “holds after round1” aktif; 2 jika penanda “holds after round2” aktif; 3 jika penanda “holds” aktif; dalam semua kasus lainnya, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “isAncestorOf”; dalam semua kasus lainnya, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “isParentOf”; dalam semua kasus lainnya, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “isGrandparentOf”; dalam semua kasus lainnya, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “attends”; dalam semua kasus lainnya, 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | Ditentukan menurut prioritas: object value yang ditafsirkan sebagai bilangan jika semua kondisi berikut terpenuhi: property adalah “houseNumber” dan in effect unit adalah 1; dalam semua kasus lainnya, 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | Nilai minimum round one order key pada seluruh firings dari statement tersebut yang tergolong “round one single fired unit”. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Ditentukan menurut prioritas: sort order jika penanda “in effect” aktif; 100000 ditambah first round one order key jika first round one order key lebih dari 0; concluded round dikali 1000000 ditambah sort order jika penanda “holds” aktif; dalam semua kasus lainnya, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Nilai minimum order key pada seluruh firings dari statement tersebut yang tergolong “fired unit”. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Sama dengan subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Ditentukan menurut prioritas: “literal|”, diikuti object value, diikuti “|”, diikuti property datatype jika object thing kosong; dalam semua kasus lainnya, object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Diambil dari object thing yang tertaut. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Ditentukan menurut prioritas: “value” jika object thing kosong; dalam semua kasus lainnya, object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Diambil dari property yang tertaut. | _Order 1. The small label under a value node._ |
| Count of Violations As First | Nilai total violation unit pada seluruh disjoint checks yang terkait dengan statement tersebut. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Nilai total violation unit pada seluruh disjoint checks yang terkait dengan statement tersebut. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: count of violations as first lebih dari 0 atau count of violations as second lebih dari 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Nilai total pending unit pada seluruh firings yang terkait dengan statement tersebut. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Ditentukan menurut prioritas: 1 jika count of pending firings lebih dari 0; dalam semua kasus lainnya, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Atribut terdefinisi. | _How the rule applies._ |
| Rule | Atribut terdefinisi. | _The rule switch._ |
| Target | Atribut terdefinisi. | _The fact this application concludes._ |
| First | Atribut terdefinisi. | _The premise._ |
| Second | Atribut terdefinisi. | _The second premise, for the property chain._ |
| Rule Enabled | Bernilai benar jika rule yang tertaut pada firing tersebut tergolong “enabled”. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Diambil dari kind yang tertaut. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Diambil dari kind yang tertaut. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Diambil dari target yang tertaut. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Diambil dari target yang tertaut. | _Order 2. The concluded fact's property._ |
| Target Object Text | Diambil dari target yang tertaut. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Bernilai benar jika target yang tertaut pada firing tersebut tergolong “conclusion”. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Diambil dari target yang tertaut. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Diambil dari target yang tertaut. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Diambil dari target yang tertaut. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Diambil dari first yang tertaut. | _Order 3. The premise as the card quotes it._ |
| Second Words | Diambil dari second yang tertaut. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Bernilai benar jika first yang tertaut pada firing tersebut tergolong “in effect”. | _Order 4. Whether the premise is in effect._ |
| First Property | Diambil dari first yang tertaut. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Diambil dari first yang tertaut. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Diambil dari first yang tertaut. | _Order 2. The premise property's range class._ |
| First Sort Order | Diambil dari first yang tertaut. | _Order 1. The premise's list position._ |
| Second is in Effect | Bernilai benar jika second yang tertaut pada firing tersebut tergolong “in effect”. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Bernilai benar jika first yang tertaut pada firing tersebut memenuhi kondisi “holds after round1”. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Bernilai benar jika second yang tertaut pada firing tersebut memenuhi kondisi “holds after round1”. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Bernilai benar jika first yang tertaut pada firing tersebut memenuhi kondisi “holds after round2”. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Bernilai benar jika second yang tertaut pada firing tersebut memenuhi kondisi “holds after round2”. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Bernilai benar jika first yang tertaut pada firing tersebut memenuhi kondisi “holds”. | _Order 16. Whether the premise holds._ |
| Second Holds | Bernilai benar jika second yang tertaut pada firing tersebut memenuhi kondisi “holds”. | _Order 16. Whether the second premise holds._ |
| Target Holds | Bernilai benar jika target yang tertaut pada firing tersebut memenuhi kondisi “holds”. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Diambil dari target yang tertaut. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Bernilai benar jika target yang tertaut pada firing tersebut tergolong “out of ontology”. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “rule enabled” aktif dan penanda “target property is out of ontology” tidak aktif. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Diambil dari first yang tertaut. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Diambil dari second yang tertaut. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first is in effect” aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second is in effect” aktif; dalam semua kasus lainnya, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first holds after round1” aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second holds after round1” aktif; dalam semua kasus lainnya, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first holds after round2” aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second holds after round2” aktif; dalam semua kasus lainnya, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: fired in round1 unit adalah 1 dan second kosong; dalam semua kasus lainnya, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Dihitung sebagai first sort order dikali 10 ditambah kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first holds” aktif; paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second holds” aktif; dan penanda “target holds” tidak aktif; dalam semua kasus lainnya, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Sama dengan fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Ditentukan menurut prioritas: 1 jika fired in round1 unit adalah 1; 2 jika fired in round2 unit adalah 1; 3 jika fired in round3 unit adalah 1; dalam semua kasus lainnya, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Dihitung sebagai round dikali 1000000000000000 ditambah first snap position dikali 100000000 ditambah kind sort order dikali 10000000 ditambah 0 jika second kosong, dan dalam semua kasus lainnya second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Bernilai benar jika semua kondisi berikut terpenuhi: fired unit adalah 1, penanda “target is conclusion” aktif, dan order key adalah target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Ditentukan menurut prioritas: “Worked out by the ”, diikuti kind wording, diikuti “ from “”, diikuti first words, diikuti “””, diikuti “ and “”, diikuti second words, diikuti “”” jika paling sedikit satu dari kondisi berikut terpenuhi: kind adalah “chain” atau kind adalah “transitive”, dan dalam semua kasus lainnya “ and “”, diikuti first property, diikuti “ has domain ”, diikuti first property domain class, diikuti “”” jika kind adalah “domain”, dan dalam semua kasus lainnya “ and “”, diikuti first property, diikuti “ has range ”, diikuti first property range class, diikuti “”” jika kind adalah “range”, dan dalam semua kasus lainnya “ and “”, diikuti first property, diikuti “ is a subproperty of ”, diikuti target property, diikuti “””, diikuti tanda titik jika penanda “chosen” aktif; dalam semua kasus lainnya, teks kosong. ⚠︎ mekanis <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Sama dengan firing ID. | _Order 1. The application's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Atribut terdefinisi. | _The graph._ |
| Rule | Atribut terdefinisi. | _The rule switch._ |
| First | Atribut terdefinisi. | _The first link._ |
| Second | Atribut terdefinisi. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Bernilai benar jika rule yang tertaut pada disjoint check tersebut tergolong “enabled”. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Bernilai benar jika first yang tertaut pada disjoint check tersebut memenuhi kondisi “holds”. | _Order 16. Whether the first link holds._ |
| Second Holds | Bernilai benar jika second yang tertaut pada disjoint check tersebut memenuhi kondisi “holds”. | _Order 16. Whether the second link holds._ |
| Subject Label | Diambil dari first yang tertaut. | _Order 2. The person recorded with both links._ |
| Object Label | Diambil dari first yang tertaut. | _Order 2. The other person._ |
| Second Object Label | Diambil dari second yang tertaut. | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | Diambil dari first yang tertaut. | _The kind of fact the first fact is._ |
| Second Property | Diambil dari second yang tertaut. | _The kind of fact the second fact is._ |
| Is About Classes | Bernilai benar jika semua kondisi berikut terpenuhi: first property memiliki nilai dan first property adalah second property. | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “rule enabled” aktif, penanda “first holds” aktif, dan penanda “second holds” aktif; dalam semua kasus lainnya, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Ditentukan menurut prioritas: “Contradiction found. ”, diikuti subject label, diikuti “ is recorded as both ”, diikuti object label, diikuti “ and ”, diikuti second object label, diikuti “, which are disjoint. Check those facts and the selected disjoint rule.” jika penanda “about classes” aktif, dan dalam semua kasus lainnya “Contradiction found. ”, diikuti subject label, diikuti “ is recorded as both parent and spouse of ”, diikuti object label, diikuti “. Check those facts and the selected disjoint rule.” jika violation unit adalah 1; dalam semua kasus lainnya, teks kosong. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Sama dengan disjoint check ID. | _Order 1. The check's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Atribut terdefinisi. | _The vocabulary's name._ |
| Namespace | Atribut terdefinisi. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Atribut terdefinisi. | _Where the vocabulary is described._ |
| Sort Order | Atribut terdefinisi. | _Position in the list._ |
| Name | Sama dengan label. | _Order 1. The vocabulary's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Atribut terdefinisi. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Atribut terdefinisi. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Atribut terdefinisi. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Atribut terdefinisi. | _The outside vocabulary._ |
| Local Name | Atribut terdefinisi. | _The outside term's name within its vocabulary._ |
| Sort Order | Atribut terdefinisi. | _Position in the list._ |
| Namespace | Diambil dari vocabulary yang tertaut. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Diambil dari thing yang tertaut. | _Order 1. The thing's name._ |
| Property Label | Diambil dari property yang tertaut. | _Order 1. The property's wording._ |
| Curie | Dihitung sebagai vocabulary, diikuti “:”, diikuti local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Ditentukan menurut prioritas: property label jika thing kosong; dalam semua kasus lainnya, thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Dihitung sebagai term label, diikuti spasi, diikuti relation, diikuti spasi, diikuti curie. | _Order 3. The link in words._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Atribut terdefinisi. | _The question in words._ |
| Subject | Atribut terdefinisi. | _What the question asks about._ |
| Property | Atribut terdefinisi. | _The link or kind asked about (isA for "is a")._ |
| Object | Atribut terdefinisi. | _The thing or class asked about._ |
| Expected | Atribut terdefinisi. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Atribut terdefinisi. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Atribut terdefinisi. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Atribut terdefinisi. | _Position in the list._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Atribut terdefinisi. | _The graph._ |
| Label | Atribut terdefinisi. | _The button's text._ |
| Note | Atribut terdefinisi. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Atribut terdefinisi. | _Position among the buttons._ |
| Button Group | Atribut terdefinisi. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Atribut terdefinisi. | _Drawn as the filled button._ |
| Fact Baseline | Atribut terdefinisi. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Atribut terdefinisi. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Atribut terdefinisi. | _Clears the selected node or line._ |
| Clears Form Message | Atribut terdefinisi. | _Clears the Add fact form's message._ |
| Everyone Leaves | Atribut terdefinisi. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | Atribut terdefinisi. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | Sama dengan label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Bernilai benar jika graph yang tertaut pada scenario tersebut memiliki “facts to add”. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: fact baseline bukan “next” atau penanda “graph has facts to add” aktif. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Atribut terdefinisi. | _The button._ |
| Subject | Atribut terdefinisi. | _The subject whose facts change._ |
| Property | Atribut terdefinisi. | _The property whose facts change._ |
| Object Key | Atribut terdefinisi. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Atribut terdefinisi. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Atribut terdefinisi. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Atribut terdefinisi. | _Order of the change within the button._ |
| Name | Sama dengan scenario fact change ID. | _Order 1. The change's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Atribut terdefinisi. | _The button._ |
| Rule | Atribut terdefinisi. | _The rule switch._ |
| Is Enabled | Atribut terdefinisi. | _The state the button puts the switch in._ |
| Name | Sama dengan scenario rule setting ID. | _Order 1. The setting's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Atribut terdefinisi. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Atribut terdefinisi. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Atribut terdefinisi. | _The key of the pick, by its kind._ |
| Is on | Atribut terdefinisi. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Sama dengan scenario pick ID. | _Order 1. The row's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | Atribut terdefinisi. | _The scenario._ |
| Thing | Atribut terdefinisi. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Sama dengan scenario departure ID. | _Order 1. The row's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Atribut terdefinisi. | _The layout: 'default' or 'subject-details'._ |
| Node Key | Atribut terdefinisi. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Atribut terdefinisi. | _Horizontal position._ |
| Y | Atribut terdefinisi. | _Vertical position._ |
| Name | Sama dengan node layout ID. | _Order 1. The position's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Atribut terdefinisi. | _Order in which slots are used._ |
| X | Atribut terdefinisi. | _Horizontal position._ |
| Y | Atribut terdefinisi. | _Vertical position._ |
| Name | Sama dengan layout slot ID. | _Order 1. The slot's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Atribut terdefinisi. | _The string._ |
| Name | Sama dengan page text ID. | _Order 1. The string's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | Atribut terdefinisi. | _The string._ |
| Name | Sama dengan world text ID. | _Order 1. The string's key._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Atribut terdefinisi. | _The engine's name in the switcher._ |
| Substrate | Atribut terdefinisi. | _The conformance harness's name for this substrate._ |
| Is Default | Atribut terdefinisi. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Atribut terdefinisi. | _What computes the page on this engine._ |
| Sort Order | Atribut terdefinisi. | _Position in the switcher._ |
| Name | Sama dengan label. | _Order 1. The engine's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Atribut terdefinisi. | _The tool's name._ |
| Adds | Atribut terdefinisi. | _What it adds, for this form of the rulebook._ |
| Href | Atribut terdefinisi. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Atribut terdefinisi. | _The link's text._ |
| Sort Order | Atribut terdefinisi. | _Position in the panel._ |
| Form | Atribut terdefinisi. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Sama dengan label. | _Order 1. The tool's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | Atribut terdefinisi. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Atribut terdefinisi. | _The stop's name._ |
| Chip Label | Atribut terdefinisi. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Atribut terdefinisi. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Atribut terdefinisi. | _What a reader can add at this stop._ |
| Editor Path | Atribut terdefinisi. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | Atribut terdefinisi. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Atribut terdefinisi. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Atribut terdefinisi. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | Sama dengan label. | _Order 1. The stop's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | Atribut terdefinisi. | _The group's heading in the street's settings._ |
| Description | Atribut terdefinisi. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Atribut terdefinisi. | _Order of the groups in the street's settings._ |
| Name | Sama dengan label. | _Order 1. The group's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | Atribut terdefinisi. | _How the page words the drawing._ |
| Description | Atribut terdefinisi. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | Atribut terdefinisi. | _The group of the street's settings it is listed under._ |
| Switch Field | Atribut terdefinisi. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | Atribut terdefinisi. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | Atribut terdefinisi. | _Position in the street's settings._ |
| Name | Sama dengan label. | _Order 1. The drawing, as the page words it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | Atribut terdefinisi. | _The world's name, as home offers it._ |
| Description | Atribut terdefinisi. | _What the world is, in a sentence a person reads before picking it._ |
| File | Atribut terdefinisi. | _The world file, relative to the project's worlds folder._ |
| Is Default | Atribut terdefinisi. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | Atribut terdefinisi. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | Atribut terdefinisi. | _Position among the worlds offered._ |
| World Type | Atribut terdefinisi. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | Sama dengan label. | _Order 1. The world's name._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Atribut terdefinisi. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Atribut terdefinisi. | _The name the version was saved under; blank when it was given none._ |
| Hash | Atribut terdefinisi. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Atribut terdefinisi. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | Atribut terdefinisi. | _The version the rows were changed from when this one was saved._ |
| Engine | Atribut terdefinisi. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | Atribut terdefinisi. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | Atribut terdefinisi. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | Atribut terdefinisi. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Atribut terdefinisi. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Dihitung sebagai “v”, diikuti number. | _Order 1. The version as the Versions page names it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Atribut terdefinisi. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Atribut terdefinisi. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Atribut terdefinisi. | _The order of this row inside its change._ |
| Table Name | Atribut terdefinisi. | _The table whose row was changed._ |
| Row Key | Atribut terdefinisi. | _The key of the row that was changed._ |
| Before JSON | Atribut terdefinisi. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Atribut terdefinisi. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Atribut terdefinisi. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Atribut terdefinisi. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Atribut terdefinisi. | _When the change was made._ |
| Name | Dihitung sebagai table name, diikuti spasi, diikuti row key. | _Order 1. The row as the list of edits names it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Atribut terdefinisi. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Atribut terdefinisi. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Atribut terdefinisi. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Atribut terdefinisi. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Atribut terdefinisi. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Atribut terdefinisi. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Atribut terdefinisi. | _Display order in lists and reports._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Atribut terdefinisi. | _The table this field belongs to._ |
| Field Name | Atribut terdefinisi. | _The field name as it appears in the rulebook schema._ |
| Field Type | Atribut terdefinisi. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Atribut terdefinisi. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Atribut terdefinisi. | _True for the field that identifies a row of its table._ |
| Description | Atribut terdefinisi. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Atribut terdefinisi. | _Human-readable name shown in the editor._ |
| Description | Atribut terdefinisi. | _What this role is for and who typically holds it._ |
| Default CRUD | Atribut terdefinisi. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Atribut terdefinisi. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Atribut terdefinisi. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Atribut terdefinisi. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Atribut terdefinisi. | _Display order._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Atribut terdefinisi. | _The email address the user signs in with. Unique._ |
| Display Name | Atribut terdefinisi. | _Name shown in the application._ |
| ERB Role | Atribut terdefinisi. | _The role this user holds._ |
| External User ID | Atribut terdefinisi. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Atribut terdefinisi. | _False disables the account without deleting its history._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Atribut terdefinisi. | _The role this override belongs to._ |
| ERB Table | Atribut terdefinisi. | _The table being overridden._ |
| CRUD | Atribut terdefinisi. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Atribut terdefinisi. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Atribut terdefinisi. | _The role this override belongs to._ |
| ERB Field | Atribut terdefinisi. | _The field being overridden._ |
| CRUD | Atribut terdefinisi. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Atribut terdefinisi. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Atribut terdefinisi. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Atribut terdefinisi. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Atribut terdefinisi. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Atribut terdefinisi. | _What this variable represents and where its value ultimately comes from._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Atribut terdefinisi. | _Package name shown in the report._ |
| Description | Atribut terdefinisi. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Atribut terdefinisi. | _The build phase this package is mainly delivered in._ |
| Sort Order | Atribut terdefinisi. | _Display order._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Atribut terdefinisi. | _Epic name shown in the report._ |
| Description | Atribut terdefinisi. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Atribut terdefinisi. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Atribut terdefinisi. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Atribut terdefinisi. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Atribut terdefinisi. | _The package this epic is sold as part of._ |
| Sort Order | Atribut terdefinisi. | _Display order within the package._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Atribut terdefinisi. | _Feature name._ |
| ERB Epic | Atribut terdefinisi. | _The epic this feature belongs to._ |
| ERB Package | Atribut terdefinisi. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Atribut terdefinisi. | _Display order within the epic._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Atribut terdefinisi. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Atribut terdefinisi. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Atribut terdefinisi. | _Display order from easiest to hardest._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Atribut terdefinisi. | _Discipline name._ |
| Share Percent | Atribut terdefinisi. | _Percentage of every price attributed to this discipline._ |
| Description | Atribut terdefinisi. | _What this discipline covers._ |
| Client Visible | Atribut terdefinisi. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Atribut terdefinisi. | _Display order._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Atribut terdefinisi. | _Ordinal of this phase in the plan._ |
| Title | Atribut terdefinisi. | _Phase name shown in the report._ |
| Description | Atribut terdefinisi. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Atribut terdefinisi. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Atribut terdefinisi. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Atribut terdefinisi. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Atribut terdefinisi. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Atribut terdefinisi. | _Planned duration in months._ |
| Phase Kind | Atribut terdefinisi. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Atribut terdefinisi. | _True for the single phase this document is asking for._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Atribut terdefinisi. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Atribut terdefinisi. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Atribut terdefinisi. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Atribut terdefinisi. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Atribut terdefinisi. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Atribut terdefinisi. | _The phase this story is delivered in._ |
| ERB Epic | Atribut terdefinisi. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Atribut terdefinisi. | _The feature this story implements._ |
| ERB Effort Class | Atribut terdefinisi. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Atribut terdefinisi. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Atribut terdefinisi. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Atribut terdefinisi. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Atribut terdefinisi. | _The note shown when the story needs new modelling._ |
| Roadblock | Atribut terdefinisi. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Atribut terdefinisi. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Atribut terdefinisi. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Atribut terdefinisi. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Atribut terdefinisi. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Atribut terdefinisi. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Atribut terdefinisi. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Atribut terdefinisi. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Atribut terdefinisi. | _The story this criterion belongs to._ |
| Criterion | Atribut terdefinisi. | _The testable statement._ |
| Sort Order | Atribut terdefinisi. | _The order criteria are read in._ |
| Depends on Criterion | Atribut terdefinisi. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Atribut terdefinisi. | _True once the client has accepted this criterion as met._ |
| Accepted At | Atribut terdefinisi. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Atribut terdefinisi. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Atribut terdefinisi. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Atribut terdefinisi. | _Heading override; blank keeps the shipped heading._ |
| Body | Atribut terdefinisi. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Atribut terdefinisi. | _replace, append or prepend; default append._ |
| Sort Order | Atribut terdefinisi. | _Order within a section key._ |
| Client Visible | Atribut terdefinisi. | _False hides this row from the client-facing document._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Atribut terdefinisi. | _When this status was recorded._ |
| ERB Build Phase | Atribut terdefinisi. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Atribut terdefinisi. | _How many stories were in scope._ |
| Criteria Total | Atribut terdefinisi. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Atribut terdefinisi. | _Of those, how many were accepted._ |
| Units Total | Atribut terdefinisi. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Atribut terdefinisi. | _Units of work accepted._ |
| Accepted Percent | Atribut terdefinisi. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Atribut terdefinisi. | _What changed, for example criterion acc-01-a accepted._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Atribut terdefinisi. | _The story that has the prerequisite._ |
| Depends on Story | Atribut terdefinisi. | _The story it needs first._ |
| Note | Atribut terdefinisi. | _Why the dependency exists, when it is not obvious._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Atribut terdefinisi. | _The line as the customer reads it._ |
| Description | Atribut terdefinisi. | _What it covers._ |
| Kind | Atribut terdefinisi. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Atribut terdefinisi. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Atribut terdefinisi. | _The amount of a fixed line._ |
| Percent | Atribut terdefinisi. | _The percent of a percent line, 0 to 100._ |
| Hours | Atribut terdefinisi. | _The hours of an hourly line._ |
| Hourly Rate | Atribut terdefinisi. | _The rate of an hourly line._ |
| Recurrence | Atribut terdefinisi. | _one-time, monthly or yearly._ |
| Yearly Amount | Atribut terdefinisi. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Atribut terdefinisi. | _True lets the customer leave the line out._ |
| Is Included by Default | Atribut terdefinisi. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Atribut terdefinisi. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Atribut terdefinisi. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Atribut terdefinisi. | _Display order._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Atribut terdefinisi. | _The tier as the customer reads it._ |
| Minimum Amount | Atribut terdefinisi. | _The discountable total at which the tier starts._ |
| Percent | Atribut terdefinisi. | _The discount, 0 to 100._ |
| Sort Order | Atribut terdefinisi. | _Display order._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Atribut terdefinisi. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Atribut terdefinisi. | _How the app shows this person._ |
| App Role | Atribut terdefinisi. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Atribut terdefinisi. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Sama dengan display name. | _Order 1. Display label for this person._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Atribut terdefinisi. | _How the app shows the role._ |
| Description | Atribut terdefinisi. | _What someone holding it does._ |
| Name | Sama dengan title. | _Order 1. Display label for this role._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Atribut terdefinisi. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Atribut terdefinisi. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Atribut terdefinisi. | _The SQL._ |
| SQL Target | Atribut terdefinisi. | _Empty or Postgres._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Sama dengan label. | _Order 1. The world as it is named._ |
| Label | Atribut terdefinisi. | _The world's name, as its owner sees it at home._ |
| App User | Atribut terdefinisi. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Atribut terdefinisi. | _When the world was made._ |
| Started From | Atribut terdefinisi. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 Jenis Fakta

- Setiap **firing kind** merujuk pada tepat satu **rule**
- Setiap **thing** dapat merujuk pada satu **portrait**
- Setiap **portrait aliase** merujuk pada tepat satu **portrait**
- Setiap **property** dapat merujuk pada satu **thing**
- Setiap **property axiom** merujuk pada tepat satu **firing kind**
- Setiap **property axiom** merujuk pada tepat satu **property**
- Setiap **class definition** dapat merujuk pada satu **property**
- Setiap **statement** merujuk pada tepat satu **graph**
- Setiap **statement** merujuk pada tepat satu **thing**
- Setiap **statement** merujuk pada tepat satu **property**
- Setiap **firing** merujuk pada tepat satu **firing kind**
- Setiap **firing** merujuk pada tepat satu **rule**
- Setiap **firing** merujuk pada tepat satu **statement**
- Setiap **disjoint check** merujuk pada tepat satu **graph**
- Setiap **disjoint check** merujuk pada tepat satu **rule**
- Setiap **disjoint check** merujuk pada tepat satu **statement**
- Setiap **vocabulary link** dapat merujuk pada satu **thing**
- Setiap **vocabulary link** dapat merujuk pada satu **property**
- Setiap **vocabulary link** merujuk pada tepat satu **vocabulary**
- Setiap **competency question** merujuk pada tepat satu **thing**
- Setiap **competency question** merujuk pada tepat satu **property**
- Setiap **scenario** merujuk pada tepat satu **graph**
- Setiap **scenario fact change** merujuk pada tepat satu **scenario**
- Setiap **scenario fact change** merujuk pada tepat satu **thing**
- Setiap **scenario fact change** merujuk pada tepat satu **property**
- Setiap **scenario rule setting** merujuk pada tepat satu **scenario**
- Setiap **scenario rule setting** merujuk pada tepat satu **rule**
- Setiap **scenario pick** merujuk pada tepat satu **scenario**
- Setiap **scenario departure** merujuk pada tepat satu **scenario**
- Setiap **street feature** dapat merujuk pada satu **street feature group**
- Setiap **rulebook version** dapat merujuk pada satu **engine**
- Setiap **rulebook version** dapat merujuk pada satu **world**
- Setiap **ERB table** dapat merujuk pada satu **ERB table**
- Setiap **ERB field** dapat merujuk pada satu **ERB table**
- Setiap **ERB user** dapat merujuk pada satu **ERB role**
- Setiap **ERB role table permission** dapat merujuk pada satu **ERB role**
- Setiap **ERB role table permission** dapat merujuk pada satu **ERB table**
- Setiap **ERB role field permission** dapat merujuk pada satu **ERB role**
- Setiap **ERB role field permission** dapat merujuk pada satu **ERB field**
- Setiap **ERB package** dapat merujuk pada satu **ERB build phase**
- Setiap **ERB epic** dapat merujuk pada satu **ERB package**
- Setiap **ERB feature** dapat merujuk pada satu **ERB epic**
- Setiap **ERB feature** dapat merujuk pada satu **ERB package**
- Setiap **ERB user story** dapat merujuk pada satu **ERB build phase**
- Setiap **ERB user story** dapat merujuk pada satu **ERB epic**
- Setiap **ERB user story** dapat merujuk pada satu **ERB feature**
- Setiap **ERB user story** dapat merujuk pada satu **ERB effort class**
- Setiap **ERB user story** dapat merujuk pada satu **ERB user story**
- Setiap **ERB acceptance criterion** dapat merujuk pada satu **ERB user story**
- Setiap **ERB acceptance criterion** dapat merujuk pada satu **ERB acceptance criterion**
- Setiap **ERB status snapshot** dapat merujuk pada satu **ERB build phase**
- Setiap **ERB story dependency** dapat merujuk pada satu **ERB user story**
- Setiap **app user** dapat merujuk pada satu **app role**
- Setiap **world** merujuk pada tepat satu **app user**

## 3 Aturan Operatif

_Aturan operatif menyatakan apa yang **diwajibkan**, **dilarang**, atau
dianjurkan (**sebaiknya**) oleh bisnis. Aturan struktural berasal dari kolom wajib dan kunci asing;
aturan semantik berasal dari tabel Constraints, masing-masing didasarkan pada nilai boolean yang sudah
dihitung oleh buku aturan (dirujuk silang sebagai DR-N dalam Aturan Definisional di bawah)._

### Batasan Struktural (dari skema)

- Setiap graph **harus** memiliki label, literal quote, literal type marker, built in source text, user source text, no conclusions text, rounds, big school min size, dan street speed, serta menyatakan apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, dan apakah tergolong “closed”.
- Setiap rule **harus** memiliki label, explanation, dan sort order, serta menyatakan apakah tergolong “enabled” dan apakah tergolong “addition”.
- Setiap firing kind **harus** merujuk pada tepat satu rule.
- Setiap firing kind **harus** memiliki wording dan sort order.
- Setiap thing **harus** memiliki label, kind, dan sort order.
- Setiap portrait **harus** memiliki display name, page, image, dan sort order.
- Setiap portrait aliase **harus** merujuk pada tepat satu portrait.
- Setiap property **harus** memiliki label, property kind, dan sort order, serta menyatakan apakah tergolong “user addable”, apakah memiliki “one current value”, apakah tergolong “symmetric”, dan apakah tergolong “transitive”.
- Setiap property axiom **harus** merujuk pada tepat satu firing kind sebagai kind.
- Setiap property axiom **harus** merujuk pada tepat satu property.
- Setiap property axiom **harus** merujuk pada tepat satu property sebagai first.
- Setiap class definition **harus** memiliki label.
- Setiap pick group **harus** memiliki label, description, dan sort order.
- Setiap pick link **harus** memiliki from pick, relation, dan to pick, serta menyatakan apakah tergolong “required”.
- Setiap statement **harus** merujuk pada tepat satu graph.
- Setiap statement **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap statement **harus** merujuk pada tepat satu property.
- Setiap statement **harus** memiliki activation seq dan sort order, serta menyatakan apakah tergolong “listed”, apakah tergolong “built in”, apakah tergolong “detail”, dan apakah tergolong “stated”.
- Setiap firing **harus** merujuk pada tepat satu firing kind sebagai kind.
- Setiap firing **harus** merujuk pada tepat satu rule.
- Setiap firing **harus** merujuk pada tepat satu statement sebagai target.
- Setiap firing **harus** merujuk pada tepat satu statement sebagai first.
- Setiap disjoint check **harus** merujuk pada tepat satu graph.
- Setiap disjoint check **harus** merujuk pada tepat satu rule.
- Setiap disjoint check **harus** merujuk pada tepat satu statement sebagai first.
- Setiap disjoint check **harus** merujuk pada tepat satu statement sebagai second.
- Setiap vocabulary **harus** memiliki label, namespace, dan sort order.
- Setiap vocabulary link **harus** merujuk pada tepat satu vocabulary.
- Setiap vocabulary link **harus** memiliki relation, local name, dan sort order.
- Setiap competency question **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap competency question **harus** merujuk pada tepat satu property.
- Setiap competency question **harus** merujuk pada tepat satu thing sebagai object.
- Setiap competency question **harus** memiliki question, expected, rules on, source, dan sort order.
- Setiap scenario **harus** merujuk pada tepat satu graph.
- Setiap scenario **harus** memiliki label, sort order, button group, dan fact baseline, serta menyatakan apakah tergolong “primary”, apakah memenuhi kondisi “clears selection”, apakah memenuhi kondisi “clears form message”, dan apakah tergolong “everyone leaves”.
- Setiap scenario fact change **harus** merujuk pada tepat satu scenario.
- Setiap scenario fact change **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap scenario fact change **harus** merujuk pada tepat satu property.
- Setiap scenario fact change **harus** memiliki action dan sort order, serta menyatakan apakah memenuhi kondisi “adds to list”.
- Setiap scenario rule setting **harus** merujuk pada tepat satu scenario.
- Setiap scenario rule setting **harus** merujuk pada tepat satu rule.
- Setiap scenario rule setting **harus** menyatakan apakah tergolong “enabled”.
- Setiap scenario pick **harus** merujuk pada tepat satu scenario.
- Setiap scenario pick **harus** memiliki pick kind dan pick, serta menyatakan apakah tergolong “on”.
- Setiap scenario departure **harus** merujuk pada tepat satu scenario.
- Setiap scenario departure **harus** memiliki thing.
- Setiap node layout **harus** memiliki layout, node key, x, dan y.
- Setiap layout slot **harus** memiliki sort order, x, dan y.
- Setiap page text **harus** memiliki text.
- Setiap world text **harus** memiliki text.
- Setiap engine **harus** memiliki label, substrate, description, dan sort order, serta menyatakan apakah tergolong “default”.
- Setiap rulebook tool **harus** memiliki label, adds, sort order, dan form.
- Setiap stop **harus** memiliki number, label, chip label, shows, adds, editor path, dan form.
- Setiap street feature group **harus** memiliki label, description, dan sort order.
- Setiap street feature **harus** memiliki label, description, switch field, dan sort order.
- Setiap world template **harus** memiliki label, description, file, sort order, dan world type, serta menyatakan apakah tergolong “default” dan apakah tergolong “random”.
- Setiap app user **harus** memiliki email address, serta menyatakan apakah tergolong “active”.
- Setiap ERB customization **harus** memiliki name.
- Setiap world **harus** merujuk pada tepat satu app user.
- Setiap world **harus** memiliki label dan created at.

## 4 Aturan Definisional

_Semua pernyataan mengungkapkan kebenaran dalam domain bisnis; bukan prosedur
dan bukan pula perintah. “Jika dan hanya jika” dihindari dan diganti dengan “hanya jika” agar
syarat perlu yang searah tidak disalahartikan sebagai kesetaraan. Tanda
**⚠︎ mekanis** menandai aturan yang rumusan deterministiknya setia pada rumus
tetapi kaku — isyarat untuk penyuntingan ulang yang opsional, bukan suatu cacat._

| ID | Aturan deklaratif |
|----|------------------|
| **DR-1 Name** | Untuk setiap graph, name sama dengan label. |
| **DR-2 Count of Stated Facts** | Untuk setiap graph, count of stated facts adalah nilai total in effect unit pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-3 Count of Conclusions** | Untuk setiap graph, count of conclusions adalah nilai total conclusion unit pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-4 Count of Violations** | Untuk setiap graph, count of violations adalah nilai total violation unit pada seluruh disjoint checks yang terkait dengan graph tersebut. |
| **DR-5 Is Consistent** | Setiap graph dianggap “consistent” jika count of violations adalah 0. |
| **DR-6 Count of Pending Conclusions** | Untuk setiap graph, count of pending conclusions adalah nilai total pending unit pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-7 Is Complete** | Setiap graph dianggap “complete” jika count of pending conclusions adalah 0. |
| **DR-8 Conclusions Message** | Untuk setiap graph, conclusions message ditentukan menurut urutan prioritas berikut:<br>1. no conclusions text, jika count of conclusions adalah 0;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-9 Count of Facts to Add** | Untuk setiap graph, count of facts to add adalah nilai total listed off unit pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-10 Has Facts to Add** | Setiap graph dianggap memiliki “facts to add” jika count of facts to add lebih dari 0. |
| **DR-11 Next Fact Sort Order** | Untuk setiap graph, next fact sort order adalah nilai minimum sort order pada seluruh statements dari graph tersebut yang tergolong “listed off unit”. |
| **DR-12 Max Activation Seq** | Untuk setiap graph, max activation seq adalah nilai maksimum activation seq pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-13 Next Activation Seq** | Untuk setiap graph, next activation seq dihitung sebagai max activation seq ditambah 1. |
| **DR-14 Max Listed Sort Order** | Untuk setiap graph, max listed sort order adalah nilai maksimum sort order pada seluruh statements dari graph tersebut yang tergolong “listed unit”. |
| **DR-15 Next Listed Sort Order** | Untuk setiap graph, next listed sort order dihitung sebagai max listed sort order ditambah 1. |
| **DR-16 Max Sort Order** | Untuk setiap graph, max sort order adalah nilai maksimum sort order pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-17 Max House Number** | Untuk setiap graph, max house number adalah nilai maksimum house number value pada seluruh statements yang terkait dengan graph tersebut. |
| **DR-18 Next House Number** | Untuk setiap graph, next house number dihitung sebagai max house number jika max house number lebih dari 100, dan dalam semua kasus lainnya 100 ditambah 1. |
| **DR-19 Next Candidate Sort Order** | Untuk setiap graph, next candidate sort order dihitung sebagai max sort order ditambah 1. |
| **DR-20 Name** | Untuk setiap rule, name sama dengan label. |
| **DR-21 Name** | Untuk setiap firing kind, name sama dengan wording. |
| **DR-22 Rule Enabled** | Untuk setiap firing kind, rule enabled bernilai benar jika rule yang tertaut pada firing kind tersebut tergolong “enabled”. |
| **DR-23 Portrait Name** | Untuk setiap thing, portrait name adalah display name dari portrait yang tertaut pada thing tersebut. |
| **DR-24 Portrait Page** | Untuk setiap thing, portrait page diambil dari portrait yang tertaut. |
| **DR-25 Portrait Image** | Untuk setiap thing, portrait image diambil dari portrait yang tertaut. |
| **DR-26 Name** | Untuk setiap thing, name sama dengan label. |
| **DR-27 Node Key** | Untuk setiap thing, node key sama dengan thing ID. |
| **DR-28 Count of Children** | Untuk setiap thing, count of children adalah nilai total parent unit pada seluruh statements yang terkait dengan thing tersebut. |
| **DR-29 Count of Grandchildren** | Untuk setiap thing, count of grandchildren adalah nilai total grandparent unit pada seluruh statements yang terkait dengan thing tersebut. |
| **DR-30 Count of Descendants** | Untuk setiap thing, count of descendants adalah nilai total ancestor unit pada seluruh statements yang terkait dengan thing tersebut. |
| **DR-31 Count As Place** | Untuk setiap thing, count as place adalah nilai total place unit pada seluruh statements yang terkait dengan thing tersebut. |
| **DR-32 Count As Subject** | Untuk setiap thing, count as subject adalah nilai total holds unit pada seluruh statements yang terkait dengan thing tersebut. |
| **DR-33 Count As Object** | Untuk setiap thing, count as object adalah nilai total holds unit pada seluruh statements yang terkait dengan thing tersebut. |
| **DR-34 Is in Graph** | Setiap thing dianggap “in graph” jika paling sedikit satu dari kondisi berikut terpenuhi: count as subject lebih dari 0 atau count as object lebih dari 0. |
| **DR-35 Node Kind** | Untuk setiap thing, node kind ditentukan menurut urutan prioritas berikut:<br>1. teks kosong, jika kind kosong;<br>2. “class”, jika kind adalah “class”;<br>3. “place”, jika count as place lebih dari 0;<br>4. dalam semua kasus lainnya, “person”. |
| **DR-36 Name** | Untuk setiap portrait, name sama dengan display name. |
| **DR-37 Name** | Untuk setiap portrait aliase, name sama dengan portrait alias ID. |
| **DR-38 Name** | Untuk setiap property, name sama dengan label. |
| **DR-39 Count of Stated Facts** | Untuk setiap property, count of stated facts adalah nilai total on record unit pada seluruh statements yang terkait dengan property tersebut. |
| **DR-40 Name** | Untuk setiap property axiom, name sama dengan property axiom ID. |
| **DR-41 Name** | Untuk setiap class definition, name sama dengan class definition ID. |
| **DR-42 Name** | Untuk setiap pick group, name sama dengan label. |
| **DR-43 Name** | Untuk setiap pick link, name sama dengan pick link ID. |
| **DR-44 Subject Label** | Untuk setiap statement, subject label diambil dari subject yang tertaut. |
| **DR-45 Property Label** | Untuk setiap statement, property label diambil dari property yang tertaut. |
| **DR-46 Object Label** | Untuk setiap statement, object label diambil dari object thing yang tertaut. |
| **DR-47 Property Datatype** | Untuk setiap statement, property datatype diambil dari property yang tertaut. |
| **DR-48 Property Has One Current Value** | Untuk setiap statement, property has one current value bernilai benar jika property yang tertaut pada statement tersebut memiliki “one current value”. |
| **DR-49 Property is Out of Ontology** | Untuk setiap statement, property is out of ontology bernilai benar jika property yang tertaut pada statement tersebut tergolong “out of ontology”. |
| **DR-50 Property Domain Class** | Untuk setiap statement, property domain class diambil dari property yang tertaut. |
| **DR-51 Property Range Class** | Untuk setiap statement, property range class diambil dari property yang tertaut. |
| **DR-52 Literal Quote** | Untuk setiap statement, literal quote diambil dari graph yang tertaut. |
| **DR-53 Literal Type Marker** | Untuk setiap statement, literal type marker diambil dari graph yang tertaut. |
| **DR-54 Built in Source Text** | Untuk setiap statement, built in source text diambil dari graph yang tertaut. |
| **DR-55 User Source Text** | Untuk setiap statement, user source text diambil dari graph yang tertaut. |
| **DR-56 Next Fact Sort Order** | Untuk setiap statement, next fact sort order diambil dari graph yang tertaut. |
| **DR-57 Is Literal** | Setiap statement dianggap “literal” jika object thing kosong. |
| **DR-58 Object Text** | Untuk setiap statement, object text ditentukan menurut urutan prioritas berikut:<br>1. object value, jika object thing kosong;<br>2. dalam semua kasus lainnya, object label. |
| **DR-59 Name** | Untuk setiap statement, name dihitung sebagai subject label, diikuti spasi, diikuti property label, diikuti spasi, diikuti object text. |
| **DR-60 Words** | Untuk setiap statement, words dihitung sebagai subject label, diikuti spasi, diikuti property label, diikuti spasi, diikuti literal quote, diikuti object value, diikuti literal quote, diikuti literal type marker, diikuti property datatype jika object thing kosong, dan dalam semua kasus lainnya object label. ⚠︎ mekanis <!-- rulespeak:reword --> |
| **DR-61 Source** | Untuk setiap statement, source ditentukan menurut urutan prioritas berikut:<br>1. built in source text, jika penanda “built in” aktif;<br>2. dalam semua kasus lainnya, user source text. |
| **DR-62 Subject Property Key** | Untuk setiap statement, subject property key dihitung sebagai subject, diikuti “|”, diikuti property. |
| **DR-63 Latest Sibling Activation Seq** | Untuk setiap statement, latest sibling activation seq adalah nilai maksimum activation seq pada seluruh statements yang terkait dengan statement tersebut. |
| **DR-64 Is in Effect When Stated** | Setiap statement dianggap “in effect when stated” jika semua kondisi berikut terpenuhi: activation seq lebih dari 0 dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “property has one current value” tidak aktif atau activation seq adalah latest sibling activation seq. |
| **DR-65 Is in Effect** | Setiap statement dianggap “in effect” jika semua kondisi berikut terpenuhi: penanda “stated” aktif; penanda “property is out of ontology” tidak aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “property has one current value” tidak aktif atau activation seq adalah latest sibling activation seq. |
| **DR-66 Is on Record** | Setiap statement dianggap “on record” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “in effect when stated” aktif. |
| **DR-67 On Record Unit** | Untuk setiap statement, on record unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “on record” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-68 Listed Unit** | Untuk setiap statement, listed unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “listed” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-69 In Effect Unit** | Untuk setiap statement, in effect unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “in effect” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-70 Listed Off Unit** | Untuk setiap statement, listed off unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “listed” aktif dan penanda “in effect” tidak aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-71 Is Next to Add** | Setiap statement dianggap “next to add” jika semua kondisi berikut terpenuhi: listed off unit adalah 1 dan sort order adalah next fact sort order. |
| **DR-72 Count of Firings in Round1** | Untuk setiap statement, count of firings in round1 adalah nilai total fired in round1 unit pada seluruh firings yang terkait dengan statement tersebut. |
| **DR-73 Holds After Round1** | Setiap statement dianggap memenuhi kondisi “holds after round1” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “in effect” aktif atau count of firings in round1 lebih dari 0. |
| **DR-74 Count of Firings in Round2** | Untuk setiap statement, count of firings in round2 adalah nilai total fired in round2 unit pada seluruh firings yang terkait dengan statement tersebut. |
| **DR-75 Holds After Round2** | Setiap statement dianggap memenuhi kondisi “holds after round2” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “in effect” aktif atau count of firings in round2 lebih dari 0. |
| **DR-76 Count of Firings in Round3** | Untuk setiap statement, count of firings in round3 adalah nilai total fired in round3 unit pada seluruh firings yang terkait dengan statement tersebut. |
| **DR-77 Holds** | Setiap statement dianggap memenuhi kondisi “holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “in effect” aktif atau count of firings in round3 lebih dari 0. |
| **DR-78 Is Conclusion** | Setiap statement dianggap “conclusion” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “in effect” tidak aktif. |
| **DR-79 Holds Unit** | Untuk setiap statement, holds unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “holds” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-80 Conclusion Unit** | Untuk setiap statement, conclusion unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “conclusion” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-81 Concluded Round** | Untuk setiap statement, concluded round ditentukan menurut urutan prioritas berikut:<br>1. 0, jika penanda “in effect” aktif;<br>2. 1, jika penanda “holds after round1” aktif;<br>3. 2, jika penanda “holds after round2” aktif;<br>4. 3, jika penanda “holds” aktif;<br>5. dalam semua kasus lainnya, 0. |
| **DR-82 Ancestor Unit** | Untuk setiap statement, ancestor unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “isAncestorOf”;<br>2. dalam semua kasus lainnya, 0. |
| **DR-83 Parent Unit** | Untuk setiap statement, parent unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “isParentOf”;<br>2. dalam semua kasus lainnya, 0. |
| **DR-84 Grandparent Unit** | Untuk setiap statement, grandparent unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “isGrandparentOf”;<br>2. dalam semua kasus lainnya, 0. |
| **DR-85 Place Unit** | Untuk setiap statement, place unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan property adalah “attends”;<br>2. dalam semua kasus lainnya, 0. |
| **DR-86 House Number Value** | Untuk setiap statement, house number value ditentukan menurut urutan prioritas berikut:<br>1. object value yang ditafsirkan sebagai bilangan, jika semua kondisi berikut terpenuhi: property adalah “houseNumber” dan in effect unit adalah 1;<br>2. dalam semua kasus lainnya, 0. |
| **DR-87 First Round One Order Key** | Untuk setiap statement, first round one order key adalah nilai minimum round one order key pada seluruh firings dari statement tersebut yang tergolong “round one single fired unit”. |
| **DR-88 Snap Position** | Untuk setiap statement, snap position ditentukan menurut urutan prioritas berikut:<br>1. sort order, jika penanda “in effect” aktif;<br>2. 100000 ditambah first round one order key, jika first round one order key lebih dari 0;<br>3. concluded round dikali 1000000 ditambah sort order, jika penanda “holds” aktif;<br>4. dalam semua kasus lainnya, 0. |
| **DR-89 First Fired Order Key** | Untuk setiap statement, first fired order key adalah nilai minimum order key pada seluruh firings dari statement tersebut yang tergolong “fired unit”. |
| **DR-90 Subject Node Key** | Untuk setiap statement, subject node key sama dengan subject. |
| **DR-91 Object Node Key** | Untuk setiap statement, object node key ditentukan menurut urutan prioritas berikut:<br>1. “literal|”, diikuti object value, diikuti “|”, diikuti property datatype, jika object thing kosong;<br>2. dalam semua kasus lainnya, object thing. |
| **DR-92 Object Thing Node Kind** | Untuk setiap statement, object thing node kind diambil dari object thing yang tertaut. |
| **DR-93 Object Node Kind** | Untuk setiap statement, object node kind ditentukan menurut urutan prioritas berikut:<br>1. “value”, jika object thing kosong;<br>2. dalam semua kasus lainnya, object thing node kind. |
| **DR-94 Object Value Node Label** | Untuk setiap statement, object value node label diambil dari property yang tertaut. |
| **DR-95 Count of Violations As First** | Untuk setiap statement, count of violations as first adalah nilai total violation unit pada seluruh disjoint checks yang terkait dengan statement tersebut. |
| **DR-96 Count of Violations As Second** | Untuk setiap statement, count of violations as second adalah nilai total violation unit pada seluruh disjoint checks yang terkait dengan statement tersebut. |
| **DR-97 Is in Contradiction** | Setiap statement dianggap “in contradiction” jika paling sedikit satu dari kondisi berikut terpenuhi: count of violations as first lebih dari 0 atau count of violations as second lebih dari 0. |
| **DR-98 Count of Pending Firings** | Untuk setiap statement, count of pending firings adalah nilai total pending unit pada seluruh firings yang terkait dengan statement tersebut. |
| **DR-99 Pending Unit** | Untuk setiap statement, pending unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika count of pending firings lebih dari 0;<br>2. dalam semua kasus lainnya, 0. |
| **DR-100 Rule Enabled** | Untuk setiap firing, rule enabled bernilai benar jika rule yang tertaut pada firing tersebut tergolong “enabled”. |
| **DR-101 Kind Wording** | Untuk setiap firing, kind wording diambil dari kind yang tertaut. |
| **DR-102 Kind Sort Order** | Untuk setiap firing, kind sort order diambil dari kind yang tertaut. |
| **DR-103 Target Subject Label** | Untuk setiap firing, target subject label diambil dari target yang tertaut. |
| **DR-104 Target Property Label** | Untuk setiap firing, target property label diambil dari target yang tertaut. |
| **DR-105 Target Object Text** | Untuk setiap firing, target object text diambil dari target yang tertaut. |
| **DR-106 Target is Conclusion** | Untuk setiap firing, target is conclusion bernilai benar jika target yang tertaut pada firing tersebut tergolong “conclusion”. |
| **DR-107 Target Subject Node Key** | Untuk setiap firing, target subject node key diambil dari target yang tertaut. |
| **DR-108 Target Object Node Key** | Untuk setiap firing, target object node key diambil dari target yang tertaut. |
| **DR-109 Target First Fired Order Key** | Untuk setiap firing, target first fired order key diambil dari target yang tertaut. |
| **DR-110 First Words** | Untuk setiap firing, first words diambil dari first yang tertaut. |
| **DR-111 Second Words** | Untuk setiap firing, second words diambil dari second yang tertaut. |
| **DR-112 First is in Effect** | Untuk setiap firing, first is in effect bernilai benar jika first yang tertaut pada firing tersebut tergolong “in effect”. |
| **DR-113 First Property** | Untuk setiap firing, first property diambil dari first yang tertaut. |
| **DR-114 First Property Domain Class** | Untuk setiap firing, first property domain class diambil dari first yang tertaut. |
| **DR-115 First Property Range Class** | Untuk setiap firing, first property range class diambil dari first yang tertaut. |
| **DR-116 First Sort Order** | Untuk setiap firing, first sort order diambil dari first yang tertaut. |
| **DR-117 Second is in Effect** | Untuk setiap firing, second is in effect bernilai benar jika second yang tertaut pada firing tersebut tergolong “in effect”. |
| **DR-118 First Holds After Round1** | Untuk setiap firing, first holds after round1 bernilai benar jika first yang tertaut pada firing tersebut memenuhi kondisi “holds after round1”. |
| **DR-119 Second Holds After Round1** | Untuk setiap firing, second holds after round1 bernilai benar jika second yang tertaut pada firing tersebut memenuhi kondisi “holds after round1”. |
| **DR-120 First Holds After Round2** | Untuk setiap firing, first holds after round2 bernilai benar jika first yang tertaut pada firing tersebut memenuhi kondisi “holds after round2”. |
| **DR-121 Second Holds After Round2** | Untuk setiap firing, second holds after round2 bernilai benar jika second yang tertaut pada firing tersebut memenuhi kondisi “holds after round2”. |
| **DR-122 First Holds** | Untuk setiap firing, first holds bernilai benar jika first yang tertaut pada firing tersebut memenuhi kondisi “holds”. |
| **DR-123 Second Holds** | Untuk setiap firing, second holds bernilai benar jika second yang tertaut pada firing tersebut memenuhi kondisi “holds”. |
| **DR-124 Target Holds** | Untuk setiap firing, target holds bernilai benar jika target yang tertaut pada firing tersebut memenuhi kondisi “holds”. |
| **DR-125 Target Property** | Untuk setiap firing, target property diambil dari target yang tertaut. |
| **DR-126 Target Property is Out of Ontology** | Untuk setiap firing, target property is out of ontology bernilai benar jika target yang tertaut pada firing tersebut tergolong “out of ontology”. |
| **DR-127 Applies** | Setiap firing dianggap memenuhi kondisi “applies” jika semua kondisi berikut terpenuhi: penanda “rule enabled” aktif dan penanda “target property is out of ontology” tidak aktif. |
| **DR-128 First Snap Position** | Untuk setiap firing, first snap position diambil dari first yang tertaut. |
| **DR-129 Second Snap Position** | Untuk setiap firing, second snap position diambil dari second yang tertaut. |
| **DR-130 Fired in Round1 Unit** | Untuk setiap firing, fired in round1 unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first is in effect” aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second is in effect” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-131 Fired in Round2 Unit** | Untuk setiap firing, fired in round2 unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first holds after round1” aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second holds after round1” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-132 Fired in Round3 Unit** | Untuk setiap firing, fired in round3 unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first holds after round2” aktif; dan paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second holds after round2” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-133 Round One Single Fired Unit** | Untuk setiap firing, round one single fired unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: fired in round1 unit adalah 1 dan second kosong;<br>2. dalam semua kasus lainnya, 0. |
| **DR-134 Round One Order Key** | Untuk setiap firing, round one order key dihitung sebagai first sort order dikali 10 ditambah kind sort order. |
| **DR-135 Pending Unit** | Untuk setiap firing, pending unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “applies” aktif; penanda “first holds” aktif; paling sedikit satu dari kondisi berikut terpenuhi: second kosong atau penanda “second holds” aktif; dan penanda “target holds” tidak aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-136 Fired Unit** | Untuk setiap firing, fired unit sama dengan fired in round3 unit. |
| **DR-137 Round** | Untuk setiap firing, round ditentukan menurut urutan prioritas berikut:<br>1. 1, jika fired in round1 unit adalah 1;<br>2. 2, jika fired in round2 unit adalah 1;<br>3. 3, jika fired in round3 unit adalah 1;<br>4. dalam semua kasus lainnya, 0. |
| **DR-138 Order Key** | Untuk setiap firing, order key dihitung sebagai round dikali 1000000000000000 ditambah first snap position dikali 100000000 ditambah kind sort order dikali 10000000 ditambah 0 jika second kosong, dan dalam semua kasus lainnya second snap position. |
| **DR-139 Is Chosen** | Setiap firing dianggap “chosen” jika semua kondisi berikut terpenuhi: fired unit adalah 1, penanda “target is conclusion” aktif, dan order key adalah target first fired order key. |
| **DR-140 Card Text** | Untuk setiap firing, card text ditentukan menurut urutan prioritas berikut:<br>1. “Worked out by the ”, diikuti kind wording, diikuti “ from “”, diikuti first words, diikuti “””, diikuti “ and “”, diikuti second words, diikuti “”” jika paling sedikit satu dari kondisi berikut terpenuhi: kind adalah “chain” atau kind adalah “transitive”, dan dalam semua kasus lainnya “ and “”, diikuti first property, diikuti “ has domain ”, diikuti first property domain class, diikuti “”” jika kind adalah “domain”, dan dalam semua kasus lainnya “ and “”, diikuti first property, diikuti “ has range ”, diikuti first property range class, diikuti “”” jika kind adalah “range”, dan dalam semua kasus lainnya “ and “”, diikuti first property, diikuti “ is a subproperty of ”, diikuti target property, diikuti “””, diikuti tanda titik, jika penanda “chosen” aktif;<br>2. dalam semua kasus lainnya, teks kosong. ⚠︎ mekanis <!-- rulespeak:reword --> |
| **DR-141 Name** | Untuk setiap firing, name sama dengan firing ID. |
| **DR-142 Rule Enabled** | Untuk setiap disjoint check, rule enabled bernilai benar jika rule yang tertaut pada disjoint check tersebut tergolong “enabled”. |
| **DR-143 First Holds** | Untuk setiap disjoint check, first holds bernilai benar jika first yang tertaut pada disjoint check tersebut memenuhi kondisi “holds”. |
| **DR-144 Second Holds** | Untuk setiap disjoint check, second holds bernilai benar jika second yang tertaut pada disjoint check tersebut memenuhi kondisi “holds”. |
| **DR-145 Subject Label** | Untuk setiap disjoint check, subject label diambil dari first yang tertaut. |
| **DR-146 Object Label** | Untuk setiap disjoint check, object label diambil dari first yang tertaut. |
| **DR-147 Second Object Label** | Untuk setiap disjoint check, second object label diambil dari second yang tertaut. |
| **DR-148 First Property** | Untuk setiap disjoint check, first property diambil dari first yang tertaut. |
| **DR-149 Second Property** | Untuk setiap disjoint check, second property diambil dari second yang tertaut. |
| **DR-150 Is About Classes** | Setiap disjoint check dianggap “about classes” jika semua kondisi berikut terpenuhi: first property memiliki nilai dan first property adalah second property. |
| **DR-151 Violation Unit** | Untuk setiap disjoint check, violation unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “rule enabled” aktif, penanda “first holds” aktif, dan penanda “second holds” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-152 Alarm Text** | Untuk setiap disjoint check, alarm text ditentukan menurut urutan prioritas berikut:<br>1. “Contradiction found. ”, diikuti subject label, diikuti “ is recorded as both ”, diikuti object label, diikuti “ and ”, diikuti second object label, diikuti “, which are disjoint. Check those facts and the selected disjoint rule.” jika penanda “about classes” aktif, dan dalam semua kasus lainnya “Contradiction found. ”, diikuti subject label, diikuti “ is recorded as both parent and spouse of ”, diikuti object label, diikuti “. Check those facts and the selected disjoint rule.”, jika violation unit adalah 1;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-153 Name** | Untuk setiap disjoint check, name sama dengan disjoint check ID. |
| **DR-154 Name** | Untuk setiap vocabulary, name sama dengan label. |
| **DR-155 Namespace** | Untuk setiap vocabulary link, namespace diambil dari vocabulary yang tertaut. |
| **DR-156 Thing Label** | Untuk setiap vocabulary link, thing label diambil dari thing yang tertaut. |
| **DR-157 Property Label** | Untuk setiap vocabulary link, property label diambil dari property yang tertaut. |
| **DR-158 Curie** | Untuk setiap vocabulary link, curie dihitung sebagai vocabulary, diikuti “:”, diikuti local name. |
| **DR-159 Term Label** | Untuk setiap vocabulary link, term label ditentukan menurut urutan prioritas berikut:<br>1. property label, jika thing kosong;<br>2. dalam semua kasus lainnya, thing label. |
| **DR-160 Name** | Untuk setiap vocabulary link, name dihitung sebagai term label, diikuti spasi, diikuti relation, diikuti spasi, diikuti curie. |
| **DR-161 Name** | Untuk setiap scenario, name sama dengan label. |
| **DR-162 Graph Has Facts to Add** | Untuk setiap scenario, graph has facts to add bernilai benar jika graph yang tertaut pada scenario tersebut memiliki “facts to add”. |
| **DR-163 Is Available** | Setiap scenario dianggap “available” jika paling sedikit satu dari kondisi berikut terpenuhi: fact baseline bukan “next” atau penanda “graph has facts to add” aktif. |
| **DR-164 Name** | Untuk setiap scenario fact change, name sama dengan scenario fact change ID. |
| **DR-165 Name** | Untuk setiap scenario rule setting, name sama dengan scenario rule setting ID. |
| **DR-166 Name** | Untuk setiap scenario pick, name sama dengan scenario pick ID. |
| **DR-167 Name** | Untuk setiap scenario departure, name sama dengan scenario departure ID. |
| **DR-168 Name** | Untuk setiap node layout, name sama dengan node layout ID. |
| **DR-169 Name** | Untuk setiap layout slot, name sama dengan layout slot ID. |
| **DR-170 Name** | Untuk setiap page text, name sama dengan page text ID. |
| **DR-171 Name** | Untuk setiap world text, name sama dengan world text ID. |
| **DR-172 Name** | Untuk setiap engine, name sama dengan label. |
| **DR-173 Name** | Untuk setiap rulebook tool, name sama dengan label. |
| **DR-174 Name** | Untuk setiap stop, name sama dengan label. |
| **DR-175 Name** | Untuk setiap street feature group, name sama dengan label. |
| **DR-176 Name** | Untuk setiap street feature, name sama dengan label. |
| **DR-177 Name** | Untuk setiap world template, name sama dengan label. |
| **DR-178 Name** | Untuk setiap rulebook version, name dihitung sebagai “v”, diikuti number. |
| **DR-179 Name** | Untuk setiap rulebook edit, name dihitung sebagai table name, diikuti spasi, diikuti row key. |
| **DR-180 Name** | Untuk setiap app user, name sama dengan display name. |
| **DR-181 Name** | Untuk setiap app role, name sama dengan title. |
| **DR-182 Name** | Untuk setiap world, name sama dengan label. |

## 5 Ketertelusuran ke Skema

_Kolom ekspresi memuat definisi aturan dalam notasi Dokumentasi —
logika yang sama dengan yang disimpan dalam buku aturan, ditulis untuk pembaca bisnis._

| Elemen skema | Jenis | Ekspresi |
|----------------|------|------------|
| **Graphs.Name** | rumus | `Label` |
| **Graphs.CountOfStatedFacts** | agregasi | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | agregasi | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | agregasi | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | rumus | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | agregasi | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | rumus | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | rumus | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | agregasi | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | rumus | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | agregasi | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | agregasi | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | rumus | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | agregasi | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | rumus | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | agregasi | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | agregasi | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | rumus | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | rumus | `MaxSortOrder + 1` |
| **Rules.Name** | rumus | `Label` |
| **FiringKinds.Name** | rumus | `Wording` |
| **FiringKinds.RuleEnabled** | pencarian | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | pencarian | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | pencarian | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | pencarian | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | rumus | `Label` |
| **Things.NodeKey** | rumus | `ThingId` |
| **Things.CountOfChildren** | agregasi | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | agregasi | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | agregasi | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | agregasi | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | agregasi | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | agregasi | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | rumus | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | rumus | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | rumus | `DisplayName` |
| **PortraitAliases.Name** | rumus | `PortraitAliasId` |
| **Properties.Name** | rumus | `Label` |
| **Properties.CountOfStatedFacts** | agregasi | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | rumus | `PropertyAxiomId` |
| **ClassDefinitions.Name** | rumus | `ClassDefinitionId` |
| **PickGroups.Name** | rumus | `Label` |
| **PickLinks.Name** | rumus | `PickLinkId` |
| **Statements.SubjectLabel** | pencarian | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | pencarian | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | pencarian | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | pencarian | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | pencarian | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | pencarian | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | pencarian | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | pencarian | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | pencarian | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | pencarian | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | pencarian | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | pencarian | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | pencarian | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | rumus | `ObjectThing = ""` |
| **Statements.ObjectText** | rumus | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | rumus | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | rumus | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | rumus | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | rumus | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | agregasi | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | rumus | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | rumus | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | rumus | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | rumus | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | rumus | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | rumus | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | rumus | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | rumus | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | agregasi | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | rumus | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | agregasi | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | rumus | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | agregasi | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | rumus | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | rumus | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | rumus | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | rumus | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | rumus | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | rumus | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | rumus | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | rumus | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | rumus | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | rumus | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | agregasi | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | rumus | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | agregasi | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | rumus | `Subject` |
| **Statements.ObjectNodeKey** | rumus | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | pencarian | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | rumus | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | pencarian | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | agregasi | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | agregasi | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | rumus | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | agregasi | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | rumus | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | pencarian | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | pencarian | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | pencarian | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | pencarian | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | pencarian | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | pencarian | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | pencarian | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | pencarian | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | pencarian | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | pencarian | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | pencarian | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | pencarian | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | pencarian | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | pencarian | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | pencarian | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | pencarian | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | pencarian | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | pencarian | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | pencarian | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | pencarian | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | pencarian | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | pencarian | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | pencarian | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | pencarian | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | pencarian | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | pencarian | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | pencarian | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | rumus | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | pencarian | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | pencarian | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | rumus | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | rumus | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | rumus | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | rumus | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | rumus | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | rumus | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | rumus | `FiredInRound3Unit` |
| **Firings.Round** | rumus | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | rumus | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | rumus | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | rumus | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | rumus | `FiringId` |
| **DisjointChecks.RuleEnabled** | pencarian | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | pencarian | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | pencarian | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | pencarian | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | pencarian | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | pencarian | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | pencarian | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | pencarian | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | rumus | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | rumus | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | rumus | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | rumus | `DisjointCheckId` |
| **Vocabularies.Name** | rumus | `Label` |
| **VocabularyLinks.Namespace** | pencarian | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | pencarian | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | pencarian | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | rumus | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | rumus | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | rumus | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | rumus | `Label` |
| **Scenarios.GraphHasFactsToAdd** | pencarian | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | rumus | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | rumus | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | rumus | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | rumus | `ScenarioPickId` |
| **ScenarioDepartures.Name** | rumus | `ScenarioDepartureId` |
| **NodeLayouts.Name** | rumus | `NodeLayoutId` |
| **LayoutSlots.Name** | rumus | `LayoutSlotId` |
| **PageTexts.Name** | rumus | `PageTextId` |
| **WorldTexts.Name** | rumus | `WorldTextId` |
| **Engines.Name** | rumus | `Label` |
| **RulebookTools.Name** | rumus | `Label` |
| **Stops.Name** | rumus | `Label` |
| **StreetFeatureGroups.Name** | rumus | `Label` |
| **StreetFeatures.Name** | rumus | `Label` |
| **WorldTemplates.Name** | rumus | `Label` |
| **RulebookVersions.Name** | rumus | `Concat("v", Number)` |
| **RulebookEdits.Name** | rumus | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | rumus | `DisplayName` |
| **AppRoles.Name** | rumus | `Title` |
| **Worlds.Name** | rumus | `Label` |

---

> **RuleSpeak®** — notasi aturan bisnis deklaratif ciptaan **Ronald G. Ross** yang mengikuti konvensi **SBVR** — segera hadir. Sampai saat itu, halaman ini menampilkan dokumentasi biasa. [www.RonRoss.info](https://www.RonRoss.info)
