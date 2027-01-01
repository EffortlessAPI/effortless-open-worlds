# 📘 Effortless Open Worlds — Docs

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

_Example data is not shown: the formula simulator failed to run: timed out. No value is displayed rather than a possibly-incorrect one._

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | A defined attribute. | _Display name of the graph._ |
| World ID | A defined attribute. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | A defined attribute. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | A defined attribute. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | A defined attribute. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | A defined attribute. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | A defined attribute. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | A defined attribute. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | A defined attribute. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | A defined attribute. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | A defined attribute. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | A defined attribute. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | A defined attribute. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | A defined attribute. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | A defined attribute. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | A defined attribute. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | A defined attribute. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | A defined attribute. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | A defined attribute. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | A defined attribute. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | A defined attribute. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | A defined attribute. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | A defined attribute. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | A defined attribute. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | A defined attribute. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | A defined attribute. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | A defined attribute. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | A defined attribute. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | A defined attribute. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | A defined attribute. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | A defined attribute. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | A defined attribute. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | A defined attribute. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | A defined attribute. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast; below 0, the world's time runs backwards)._ |
| Name | The same as its label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | The total in effect unit across the statements related to the graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | The total conclusion unit across the statements related to the graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | The total violation unit across the disjoint checks related to the graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | True when the count of violations is 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | The total pending unit across the statements related to the graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | True when the count of pending conclusions is 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Determined by priority: the no conclusions text if the count of conclusions is 0; in all other cases, an empty string. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | The total listed off unit across the statements related to the graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | True when the count of facts to add is greater than 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | The smallest sort order across the graph's statements that are listed off unit. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | The largest activation seq across the statements related to the graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Computed as the max activation seq plus 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | The largest sort order across the graph's statements that are listed unit. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Computed as the max listed sort order plus 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | The largest sort order across the statements related to the graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | The largest house number value across the statements related to the graph. | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | Computed as the max house number if the max house number is greater than 100, in all other cases 100 plus 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | Computed as the max sort order plus 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | A defined attribute. | _The rule's name on the page._ |
| Explanation | A defined attribute. | _The rule's one-line explanation on the page._ |
| Is Enabled | A defined attribute. | _The rule's checkbox._ |
| Sort Order | A defined attribute. | _Position in the rule list._ |
| Is Addition | A defined attribute. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | A defined attribute. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | A defined attribute. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | A defined attribute. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | A defined attribute. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | The same as its label. | _Order 1. The rule's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | A defined attribute. | _The rule switch this kind belongs to._ |
| Wording | A defined attribute. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | A defined attribute. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | The same as its wording. | _Order 1. The kind's wording._ |
| Rule Enabled | True when the linked rule is enabled. | _Order 1. Whether the owning rule is switched on._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | A defined attribute. | _The name the page shows._ |
| Kind | A defined attribute. | _'individual' or 'class'._ |
| Sort Order | A defined attribute. | _Position in the cast._ |
| Portrait | A defined attribute. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | A defined attribute. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | A defined attribute. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | A defined attribute. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | A defined attribute. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | A defined attribute. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | A defined attribute. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | The display name of the thing's portrait. | _Order 1. The name the portrait goes by._ |
| Portrait Page | Taken from the linked portrait. | _Order 1. Where the portrait comes from._ |
| Portrait Image | Taken from the linked portrait. | _Order 1. The picture itself._ |
| Name | The same as its label. | _Order 1. The thing's name._ |
| Node Key | The same as its thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | The total parent unit across the statements related to the thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | The total grandparent unit across the statements related to the thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | The total ancestor unit across the statements related to the thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | The total place unit across the statements related to the thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | The total holds unit across the statements related to the thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | The total holds unit across the statements related to the thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | True when at least one of the following holds: the count as subject is greater than 0 or the count as object is greater than 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Determined by priority: an empty string if the kind is blank; “class” if the kind is “class”; “place” if the count as place is greater than 0; in all other cases, “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | A defined attribute. | _The name the portrait goes by._ |
| Page | A defined attribute. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | A defined attribute. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | A defined attribute. | _Position in the credits._ |
| Name | The same as its display name. | _Order 1. The portrait's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | A defined attribute. | _The portrait this name selects._ |
| Name | The same as its portrait alias ID. | _Order 1. The alias._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | A defined attribute. | _The property's wording on the page._ |
| Property Kind | A defined attribute. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | A defined attribute. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | A defined attribute. | _Offered in the page's Add fact form._ |
| Has One Current Value | A defined attribute. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | A defined attribute. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | A defined attribute. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | A defined attribute. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | A defined attribute. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | A defined attribute. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | A defined attribute. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | A defined attribute. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | A defined attribute. | _The class the domain rule gives this property's subject._ |
| Range Class | A defined attribute. | _The class the range rule gives this property's object._ |
| Sort Order | A defined attribute. | _Position in the Add fact form's property list._ |
| Value Node Label | A defined attribute. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | A defined attribute. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | A defined attribute. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | A defined attribute. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | A defined attribute. | _Position of this property in the current-record summary._ |
| Value Formula | A defined attribute. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | A defined attribute. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | The same as its label. | _Order 1. The property's wording._ |
| Count of Stated Facts | The total on record unit across the statements related to the property. | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | A defined attribute. | _inverse, subproperty, chain or disjoint._ |
| Property | A defined attribute. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | A defined attribute. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | A defined attribute. | _The chain's second link._ |
| Through | A defined attribute. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | A defined attribute. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | A defined attribute. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | The same as its property axiom ID. | _Order 1. The axiom's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | A defined attribute. | _The class in words._ |
| Meaning | A defined attribute. | _What makes somebody or something one, in a sentence._ |
| Intersection of | A defined attribute. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | A defined attribute. | _The property the restriction is about._ |
| On Inverse | A defined attribute. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | A defined attribute. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | A defined attribute. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | A defined attribute. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | A defined attribute. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | A defined attribute. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | A defined attribute. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | A defined attribute. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | A defined attribute. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | A defined attribute. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | A defined attribute. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | A defined attribute. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | A defined attribute. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | A defined attribute. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | A defined attribute. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | A defined attribute. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | A defined attribute. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | A defined attribute. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | A defined attribute. | _The order the definitions are listed in._ |
| Name | The same as its class definition ID. | _Order 1. The definition's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | A defined attribute. | _How the panel words the group._ |
| Description | A defined attribute. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | A defined attribute. | _Position of the group in the panel._ |
| Name | The same as its label. | _Order 1. The group, as the panel words it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | A defined attribute. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | A defined attribute. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | A defined attribute. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | A defined attribute. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | The same as its pick link ID. | _Order 1. The connection's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | A defined attribute. | _The graph the fact belongs to._ |
| Subject | A defined attribute. | _What the fact describes._ |
| Property | A defined attribute. | _How the subject connects to the object._ |
| Object Thing | A defined attribute. | _The related thing, for an object or type property._ |
| Object Value | A defined attribute. | _The literal value, for a datatype property._ |
| Is Listed | A defined attribute. | _Shown in the page's fact list._ |
| Is Built in | A defined attribute. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | A defined attribute. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | A defined attribute. | _The fact's checkbox._ |
| Activation Seq | A defined attribute. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | A defined attribute. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Taken from the linked subject. | _Order 1. The subject's name._ |
| Property Label | Taken from the linked property. | _Order 1. The property's wording._ |
| Object Label | Taken from the linked object thing. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Taken from the linked property. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | True when the linked property has a one current value. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | True when the linked property is out of ontology. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Taken from the linked property. | _Order 1. The property's domain class._ |
| Property Range Class | Taken from the linked property. | _Order 1. The property's range class._ |
| Literal Quote | Taken from the linked graph. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Taken from the linked graph. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Taken from the linked graph. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Taken from the linked graph. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Taken from the linked graph. | _Order 6. List position of the next fact to add._ |
| Is Literal | True when the object thing is blank. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Determined by priority: the object value if the object thing is blank; in all other cases, the object label. | _Order 2. The object's name or the value._ |
| Name | Computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the object text. | _Order 3. The fact in words._ |
| Words | Computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the literal quote, followed by the object value, followed by the literal quote, followed by the literal type marker, followed by the property datatype if the object thing is blank, in all other cases the object label. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Determined by priority: the built in source text if the built in flag is set; in all other cases, the user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Computed as the subject, followed by “|”, followed by the property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | The largest activation seq across the statements related to the statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | True when all of the following hold: the activation seq is greater than 0 and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | True when all of the following hold: the stated flag is set; the property is out of ontology flag is not set; and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | True when all of the following hold: the stated flag is set and the in effect when stated flag is set. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | Determined by priority: 1 if the on record flag is set; in all other cases, 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | Determined by priority: 1 if the listed flag is set; in all other cases, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Determined by priority: 1 if the in effect flag is set; in all other cases, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Determined by priority: 1 if all of the following hold: the listed flag is set and the in effect flag is not set; in all other cases, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | True when all of the following hold: the listed off unit is 1 and the sort order is the next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | The total fired in round1 unit across the firings related to the statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | True when at least one of the following holds: the in effect flag is set or the count of firings in round1 is greater than 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | The total fired in round2 unit across the firings related to the statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | True when at least one of the following holds: the in effect flag is set or the count of firings in round2 is greater than 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | The total fired in round3 unit across the firings related to the statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | True when at least one of the following holds: the in effect flag is set or the count of firings in round3 is greater than 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | True when all of the following hold: the holds flag is set and the in effect flag is not set. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Determined by priority: 1 if the holds flag is set; in all other cases, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Determined by priority: 1 if the conclusion flag is set; in all other cases, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Determined by priority: 0 if the in effect flag is set; 1 if the holds after round1 flag is set; 2 if the holds after round2 flag is set; 3 if the holds flag is set; in all other cases, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “isAncestorOf”; in all other cases, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “isParentOf”; in all other cases, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “isGrandparentOf”; in all other cases, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “attends”; in all other cases, 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | Determined by priority: the object value interpreted as a number if all of the following hold: the property is “houseNumber” and the in effect unit is 1; in all other cases, 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | The smallest round one order key across the statement's firings that are round one single fired unit. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Determined by priority: the sort order if the in effect flag is set; 100000 plus the first round one order key if the first round one order key is greater than 0; the concluded round times 1000000 plus the sort order if the holds flag is set; in all other cases, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | The smallest order key across the statement's firings that are fired unit. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | The same as its subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Determined by priority: “literal|”, followed by the object value, followed by “|”, followed by the property datatype if the object thing is blank; in all other cases, the object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Taken from the linked object thing. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Determined by priority: “value” if the object thing is blank; in all other cases, the object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Taken from the linked property. | _Order 1. The small label under a value node._ |
| Count of Violations As First | The total violation unit across the disjoint checks related to the statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | The total violation unit across the disjoint checks related to the statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | True when at least one of the following holds: the count of violations as first is greater than 0 or the count of violations as second is greater than 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | The total pending unit across the firings related to the statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Determined by priority: 1 if the count of pending firings is greater than 0; in all other cases, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | A defined attribute. | _How the rule applies._ |
| Rule | A defined attribute. | _The rule switch._ |
| Target | A defined attribute. | _The fact this application concludes._ |
| First | A defined attribute. | _The premise._ |
| Second | A defined attribute. | _The second premise, for the property chain._ |
| Rule Enabled | True when the linked rule is enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Taken from the linked kind. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Taken from the linked kind. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Taken from the linked target. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Taken from the linked target. | _Order 2. The concluded fact's property._ |
| Target Object Text | Taken from the linked target. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | True when the linked target is a conclusion. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Taken from the linked target. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Taken from the linked target. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Taken from the linked target. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Taken from the linked first. | _Order 3. The premise as the card quotes it._ |
| Second Words | Taken from the linked second. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | True when the linked first is in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Taken from the linked first. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Taken from the linked first. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Taken from the linked first. | _Order 2. The premise property's range class._ |
| First Sort Order | Taken from the linked first. | _Order 1. The premise's list position._ |
| Second is in Effect | True when the linked second is in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | True when the linked first is holds after round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | True when the linked second is holds after round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | True when the linked first is holds after round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | True when the linked second is holds after round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | True when the linked first is holds. | _Order 16. Whether the premise holds._ |
| Second Holds | True when the linked second is holds. | _Order 16. Whether the second premise holds._ |
| Target Holds | True when the linked target is holds. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Taken from the linked target. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | True when the linked target is out of ontology. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | True when all of the following hold: the rule enabled flag is set and the target property is out of ontology flag is not set. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Taken from the linked first. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Taken from the linked second. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first is in effect flag is set; and at least one of the following holds: the second is blank or the second is in effect flag is set; in all other cases, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first holds after round1 flag is set; and at least one of the following holds: the second is blank or the second holds after round1 flag is set; in all other cases, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first holds after round2 flag is set; and at least one of the following holds: the second is blank or the second holds after round2 flag is set; in all other cases, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Determined by priority: 1 if all of the following hold: the fired in round1 unit is 1 and the second is blank; in all other cases, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Computed as the first sort order times 10 plus the kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first holds flag is set; at least one of the following holds: the second is blank or the second holds flag is set; and the target holds flag is not set; in all other cases, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | The same as its fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Determined by priority: 1 if the fired in round1 unit is 1; 2 if the fired in round2 unit is 1; 3 if the fired in round3 unit is 1; in all other cases, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Computed as the round times 1000000000000000 plus the first snap position times 100000000 plus the kind sort order times 10000000 plus 0 if the second is blank, in all other cases the second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | True when all of the following hold: the fired unit is 1; the target is conclusion flag is set; and the order key is the target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Determined by priority: “Worked out by the ”, followed by the kind wording, followed by “ from “”, followed by the first words, followed by “””, followed by “ and “”, followed by the second words, followed by “”” if at least one of the following holds: the kind is “chain” or the kind is “transitive”, in all other cases “ and “”, followed by the first property, followed by “ has domain ”, followed by the first property domain class, followed by “”” if the kind is “domain”, in all other cases “ and “”, followed by the first property, followed by “ has range ”, followed by the first property range class, followed by “”” if the kind is “range”, in all other cases “ and “”, followed by the first property, followed by “ is a subproperty of ”, followed by the target property, followed by “””, followed by a period if the chosen flag is set; in all other cases, an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | The same as its firing ID. | _Order 1. The application's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | A defined attribute. | _The graph._ |
| Rule | A defined attribute. | _The rule switch._ |
| First | A defined attribute. | _The first link._ |
| Second | A defined attribute. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | True when the linked rule is enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | True when the linked first is holds. | _Order 16. Whether the first link holds._ |
| Second Holds | True when the linked second is holds. | _Order 16. Whether the second link holds._ |
| Subject Label | Taken from the linked first. | _Order 2. The person recorded with both links._ |
| Object Label | Taken from the linked first. | _Order 2. The other person._ |
| Second Object Label | Taken from the linked second. | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | Taken from the linked first. | _The kind of fact the first fact is._ |
| Second Property | Taken from the linked second. | _The kind of fact the second fact is._ |
| Is About Classes | True when all of the following hold: the first property has a value and the first property is the second property. | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | Determined by priority: 1 if all of the following hold: the rule enabled flag is set; the first holds flag is set; and the second holds flag is set; in all other cases, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Determined by priority: “Contradiction found. ”, followed by the subject label, followed by “ is recorded as both ”, followed by the object label, followed by “ and ”, followed by the second object label, followed by “, which are disjoint. Check those facts and the selected disjoint rule.” if the about classes flag is set, in all other cases “Contradiction found. ”, followed by the subject label, followed by “ is recorded as both parent and spouse of ”, followed by the object label, followed by “. Check those facts and the selected disjoint rule.” if the violation unit is 1; in all other cases, an empty string. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | The same as its disjoint check ID. | _Order 1. The check's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | A defined attribute. | _The vocabulary's name._ |
| Namespace | A defined attribute. | _The IRI every term of the vocabulary starts with._ |
| Homepage | A defined attribute. | _Where the vocabulary is described._ |
| Sort Order | A defined attribute. | _Position in the list._ |
| Name | The same as its label. | _Order 1. The vocabulary's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | A defined attribute. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | A defined attribute. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | A defined attribute. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | A defined attribute. | _The outside vocabulary._ |
| Local Name | A defined attribute. | _The outside term's name within its vocabulary._ |
| Sort Order | A defined attribute. | _Position in the list._ |
| Namespace | Taken from the linked vocabulary. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Taken from the linked thing. | _Order 1. The thing's name._ |
| Property Label | Taken from the linked property. | _Order 1. The property's wording._ |
| Curie | Computed as the vocabulary, followed by “:”, followed by the local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Determined by priority: the property label if the thing is blank; in all other cases, the thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Computed as the term label, followed by a space, followed by the relation, followed by a space, followed by the curie. | _Order 3. The link in words._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | A defined attribute. | _The question in words._ |
| Subject | A defined attribute. | _What the question asks about._ |
| Property | A defined attribute. | _The link or kind asked about (isA for "is a")._ |
| Object | A defined attribute. | _The thing or class asked about._ |
| Expected | A defined attribute. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | A defined attribute. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | A defined attribute. | _What in Talisman's explainer the question comes from._ |
| Sort Order | A defined attribute. | _Position in the list._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | A defined attribute. | _The graph._ |
| Label | A defined attribute. | _The button's text._ |
| Note | A defined attribute. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | A defined attribute. | _Position among the buttons._ |
| Button Group | A defined attribute. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | A defined attribute. | _Drawn as the filled button._ |
| Fact Baseline | A defined attribute. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | A defined attribute. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | A defined attribute. | _Clears the selected node or line._ |
| Clears Form Message | A defined attribute. | _Clears the Add fact form's message._ |
| Everyone Leaves | A defined attribute. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | A defined attribute. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | The same as its label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | True when the linked graph has a facts to add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | True when at least one of the following holds: the fact baseline is not “next” or the graph has facts to add flag is set. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | A defined attribute. | _The button._ |
| Subject | A defined attribute. | _The subject whose facts change._ |
| Property | A defined attribute. | _The property whose facts change._ |
| Object Key | A defined attribute. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | A defined attribute. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | A defined attribute. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | A defined attribute. | _Order of the change within the button._ |
| Name | The same as its scenario fact change ID. | _Order 1. The change's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | A defined attribute. | _The button._ |
| Rule | A defined attribute. | _The rule switch._ |
| Is Enabled | A defined attribute. | _The state the button puts the switch in._ |
| Name | The same as its scenario rule setting ID. | _Order 1. The setting's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | A defined attribute. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | A defined attribute. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | A defined attribute. | _The key of the pick, by its kind._ |
| Is on | A defined attribute. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | The same as its scenario pick ID. | _Order 1. The row's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | A defined attribute. | _The scenario._ |
| Thing | A defined attribute. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | The same as its scenario departure ID. | _Order 1. The row's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | A defined attribute. | _The layout: 'default' or 'subject-details'._ |
| Node Key | A defined attribute. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | A defined attribute. | _Horizontal position._ |
| Y | A defined attribute. | _Vertical position._ |
| Name | The same as its node layout ID. | _Order 1. The position's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | A defined attribute. | _Order in which slots are used._ |
| X | A defined attribute. | _Horizontal position._ |
| Y | A defined attribute. | _Vertical position._ |
| Name | The same as its layout slot ID. | _Order 1. The slot's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | A defined attribute. | _The string._ |
| Name | The same as its page text ID. | _Order 1. The string's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | A defined attribute. | _The string._ |
| Name | The same as its world text ID. | _Order 1. The string's key._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | A defined attribute. | _The engine's name in the switcher._ |
| Substrate | A defined attribute. | _The conformance harness's name for this substrate._ |
| Is Default | A defined attribute. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | A defined attribute. | _What computes the page on this engine._ |
| Sort Order | A defined attribute. | _Position in the switcher._ |
| Name | The same as its label. | _Order 1. The engine's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | A defined attribute. | _The tool's name._ |
| Adds | A defined attribute. | _What it adds, for this form of the rulebook._ |
| Href | A defined attribute. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | A defined attribute. | _The link's text._ |
| Sort Order | A defined attribute. | _Position in the panel._ |
| Form | A defined attribute. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | The same as its label. | _Order 1. The tool's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | A defined attribute. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | A defined attribute. | _The stop's name._ |
| Chip Label | A defined attribute. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | A defined attribute. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | A defined attribute. | _What a reader can add at this stop._ |
| Editor Path | A defined attribute. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | A defined attribute. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | A defined attribute. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | A defined attribute. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | The same as its label. | _Order 1. The stop's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | A defined attribute. | _The group's heading in the street's settings._ |
| Description | A defined attribute. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | A defined attribute. | _Order of the groups in the street's settings._ |
| Name | The same as its label. | _Order 1. The group's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | A defined attribute. | _How the page words the drawing._ |
| Description | A defined attribute. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | A defined attribute. | _The group of the street's settings it is listed under._ |
| Switch Field | A defined attribute. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | A defined attribute. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | A defined attribute. | _Position in the street's settings._ |
| Name | The same as its label. | _Order 1. The drawing, as the page words it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **View Term** | The kinds of thing and kinds of fact the platform's views can draw, each with its name and what it is in plain words. Which view draws which is the catalog's (the widgets' requiresTerm and supportsTerm); what a term needs is read from its own definition. | — |
| Label | A defined attribute. | _Its name as a page lists it: the label its definition has where the platform ships it (a type of world's taxonomy, or a built-in world)._ |
| Description | A defined attribute. | _What it is, in a sentence or two for somebody who is filling a view: the list under every view, the popup that picks terms, and the conversation read it._ |
| Name | The same as its label. | _Order 1. The term's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Picture** | The platform's library of pictures: what somebody or something in a world can be given to wear. Each has a name, the group it is filed under, the words a search finds it by and the description it is drawn from. One that is picked becomes a portrait of that world (a Portraits row), so a world goes out with the pictures it uses and no others; the library itself is no part of any world. | — |
| Label | A defined attribute. | _Its name as the chooser lists it and as a search finds it. No two pictures have the same._ |
| Kind | A defined attribute. | _The group the chooser files it under and filters by: People, Jobs, Moods, Buildings, Places, Vehicles, Objects, Papers and money, Animals, Food, Emoji._ |
| Keywords | A defined attribute. | _Other words a search finds it by, separated by spaces, in small letters._ |
| Portrait | A defined attribute. | _The picture itself: the JSON of a portrait description as a world file says one (worlds/README.md, Portraits): a drawn face, a drawn building, an svg or an emoji._ |
| Sort Order | A defined attribute. | _Position in the chooser: the groups in order, and the pictures of a group in order._ |
| Name | The same as its label. | _Order 1. The picture's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Picture Use** | The pictures that have been picked, across the whole app: how many times each, and when last, so the chooser offers the ones used last first. The app's own state, in its own database, and about no world: the rulebook file holds no rows, and a build's reset of the database keeps them (effortless.json, keepAcrossDatabaseReset). | — |
| Uses | A defined attribute. | _How many times it has been picked._ |
| Last Used At | A defined attribute. | _When it was picked last._ |
| Name | The same as its picture use ID. | _Order 1. The picture, by its id._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **View Use** | The views that have been used from the view picker (the + after the tabs), across the whole app: how many times each, and when last, so the picker offers the ones used last first. The app's own state, in its own database, and about no world, as PictureUses is of the pictures: the rulebook file holds no rows, and a build's reset of the database keeps them (effortless.json, keepAcrossDatabaseReset). | — |
| Uses | A defined attribute. | _How many times it has been added to a world, or gone to, from the picker._ |
| Last Used At | A defined attribute. | _When it was used last._ |
| Name | The same as its view use ID. | _Order 1. The view, by its id._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | A defined attribute. | _The world's name, as home offers it._ |
| Description | A defined attribute. | _What the world is, in a sentence a person reads before picking it._ |
| File | A defined attribute. | _The world file, relative to the project's worlds folder._ |
| Is Default | A defined attribute. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | A defined attribute. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | A defined attribute. | _Position among the worlds offered._ |
| World Type | A defined attribute. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | The same as its label. | _Order 1. The world's name._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | A defined attribute. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | A defined attribute. | _The name the version was saved under; blank when it was given none._ |
| Hash | A defined attribute. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | A defined attribute. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | A defined attribute. | _The version the rows were changed from when this one was saved._ |
| Engine | A defined attribute. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | A defined attribute. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | A defined attribute. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | A defined attribute. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | A defined attribute. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Computed as “v”, followed by the number. | _Order 1. The version as the Versions page names it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | A defined attribute. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | A defined attribute. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | A defined attribute. | _The order of this row inside its change._ |
| Table Name | A defined attribute. | _The table whose row was changed._ |
| Row Key | A defined attribute. | _The key of the row that was changed._ |
| Before JSON | A defined attribute. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | A defined attribute. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | A defined attribute. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | A defined attribute. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | A defined attribute. | _When the change was made._ |
| Name | Computed as the table name, followed by a space, followed by the row key. | _Order 1. The row as the list of edits names it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | A defined attribute. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | A defined attribute. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | A defined attribute. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | A defined attribute. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | A defined attribute. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | A defined attribute. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | A defined attribute. | _Display order in lists and reports._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | A defined attribute. | _The table this field belongs to._ |
| Field Name | A defined attribute. | _The field name as it appears in the rulebook schema._ |
| Field Type | A defined attribute. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | A defined attribute. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | A defined attribute. | _True for the field that identifies a row of its table._ |
| Description | A defined attribute. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | A defined attribute. | _Human-readable name shown in the editor._ |
| Description | A defined attribute. | _What this role is for and who typically holds it._ |
| Default CRUD | A defined attribute. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | A defined attribute. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | A defined attribute. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | A defined attribute. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | A defined attribute. | _The email address the user signs in with. Unique._ |
| Display Name | A defined attribute. | _Name shown in the application._ |
| ERB Role | A defined attribute. | _The role this user holds._ |
| External User ID | A defined attribute. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | A defined attribute. | _False disables the account without deleting its history._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | A defined attribute. | _The role this override belongs to._ |
| ERB Table | A defined attribute. | _The table being overridden._ |
| CRUD | A defined attribute. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | A defined attribute. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | A defined attribute. | _The role this override belongs to._ |
| ERB Field | A defined attribute. | _The field being overridden._ |
| CRUD | A defined attribute. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | A defined attribute. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | A defined attribute. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | A defined attribute. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | A defined attribute. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | A defined attribute. | _What this variable represents and where its value ultimately comes from._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | A defined attribute. | _Package name shown in the report._ |
| Description | A defined attribute. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | A defined attribute. | _The build phase this package is mainly delivered in._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | A defined attribute. | _Epic name shown in the report._ |
| Description | A defined attribute. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | A defined attribute. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | A defined attribute. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | A defined attribute. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | A defined attribute. | _The package this epic is sold as part of._ |
| Sort Order | A defined attribute. | _Display order within the package._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | A defined attribute. | _Feature name._ |
| ERB Epic | A defined attribute. | _The epic this feature belongs to._ |
| ERB Package | A defined attribute. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | A defined attribute. | _Display order within the epic._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | A defined attribute. | _Band name such as Routine or Demanding._ |
| Complexity Weight | A defined attribute. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | A defined attribute. | _Display order from easiest to hardest._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | A defined attribute. | _Discipline name._ |
| Share Percent | A defined attribute. | _Percentage of every price attributed to this discipline._ |
| Description | A defined attribute. | _What this discipline covers._ |
| Client Visible | A defined attribute. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | A defined attribute. | _Ordinal of this phase in the plan._ |
| Title | A defined attribute. | _Phase name shown in the report._ |
| Description | A defined attribute. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | A defined attribute. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | A defined attribute. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | A defined attribute. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | A defined attribute. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | A defined attribute. | _Planned duration in months._ |
| Phase Kind | A defined attribute. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | A defined attribute. | _True for the single phase this document is asking for._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | A defined attribute. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | A defined attribute. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | A defined attribute. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | A defined attribute. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | A defined attribute. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | A defined attribute. | _The phase this story is delivered in._ |
| ERB Epic | A defined attribute. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | A defined attribute. | _The feature this story implements._ |
| ERB Effort Class | A defined attribute. | _The complexity band, chosen by what the work is._ |
| Depends on Story | A defined attribute. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | A defined attribute. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | A defined attribute. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | A defined attribute. | _The note shown when the story needs new modelling._ |
| Roadblock | A defined attribute. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | A defined attribute. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | A defined attribute. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | A defined attribute. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | A defined attribute. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | A defined attribute. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | A defined attribute. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | A defined attribute. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | A defined attribute. | _The story this criterion belongs to._ |
| Criterion | A defined attribute. | _The testable statement._ |
| Sort Order | A defined attribute. | _The order criteria are read in._ |
| Depends on Criterion | A defined attribute. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | A defined attribute. | _True once the client has accepted this criterion as met._ |
| Accepted At | A defined attribute. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | A defined attribute. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | A defined attribute. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | A defined attribute. | _Heading override; blank keeps the shipped heading._ |
| Body | A defined attribute. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | A defined attribute. | _replace, append or prepend; default append._ |
| Sort Order | A defined attribute. | _Order within a section key._ |
| Client Visible | A defined attribute. | _False hides this row from the client-facing document._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | A defined attribute. | _When this status was recorded._ |
| ERB Build Phase | A defined attribute. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | A defined attribute. | _How many stories were in scope._ |
| Criteria Total | A defined attribute. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | A defined attribute. | _Of those, how many were accepted._ |
| Units Total | A defined attribute. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | A defined attribute. | _Units of work accepted._ |
| Accepted Percent | A defined attribute. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | A defined attribute. | _What changed, for example criterion acc-01-a accepted._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | A defined attribute. | _The story that has the prerequisite._ |
| Depends on Story | A defined attribute. | _The story it needs first._ |
| Note | A defined attribute. | _Why the dependency exists, when it is not obvious._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | A defined attribute. | _The line as the customer reads it._ |
| Description | A defined attribute. | _What it covers._ |
| Kind | A defined attribute. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | A defined attribute. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | A defined attribute. | _The amount of a fixed line._ |
| Percent | A defined attribute. | _The percent of a percent line, 0 to 100._ |
| Hours | A defined attribute. | _The hours of an hourly line._ |
| Hourly Rate | A defined attribute. | _The rate of an hourly line._ |
| Recurrence | A defined attribute. | _one-time, monthly or yearly._ |
| Yearly Amount | A defined attribute. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | A defined attribute. | _True lets the customer leave the line out._ |
| Is Included by Default | A defined attribute. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | A defined attribute. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | A defined attribute. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | A defined attribute. | _The tier as the customer reads it._ |
| Minimum Amount | A defined attribute. | _The discountable total at which the tier starts._ |
| Percent | A defined attribute. | _The discount, 0 to 100._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | A defined attribute. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | A defined attribute. | _How the app shows this person._ |
| App Role | A defined attribute. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | A defined attribute. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | The same as its display name. | _Order 1. Display label for this person._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | A defined attribute. | _How the app shows the role._ |
| Description | A defined attribute. | _What someone holding it does._ |
| Name | The same as its title. | _Order 1. Display label for this role._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | A defined attribute. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | A defined attribute. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | A defined attribute. | _The SQL._ |
| SQL Target | A defined attribute. | _Empty or Postgres._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | The same as its label. | _Order 1. The world as it is named._ |
| Label | A defined attribute. | _The world's name, as its owner sees it at home._ |
| App User | A defined attribute. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | A defined attribute. | _When the world was made._ |
| Started From | A defined attribute. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 Fact Types

- a **firing kind** references exactly one **rule**
- a **thing** may reference one **portrait**
- a **portrait aliase** references exactly one **portrait**
- a **property** may reference one **thing**
- a **property axiom** references exactly one **firing kind**
- a **property axiom** references exactly one **property**
- a **class definition** may reference one **property**
- a **statement** references exactly one **graph**
- a **statement** references exactly one **thing**
- a **statement** references exactly one **property**
- a **firing** references exactly one **firing kind**
- a **firing** references exactly one **rule**
- a **firing** references exactly one **statement**
- a **disjoint check** references exactly one **graph**
- a **disjoint check** references exactly one **rule**
- a **disjoint check** references exactly one **statement**
- a **vocabulary link** may reference one **thing**
- a **vocabulary link** may reference one **property**
- a **vocabulary link** references exactly one **vocabulary**
- a **competency question** references exactly one **thing**
- a **competency question** references exactly one **property**
- a **scenario** references exactly one **graph**
- a **scenario fact change** references exactly one **scenario**
- a **scenario fact change** references exactly one **thing**
- a **scenario fact change** references exactly one **property**
- a **scenario rule setting** references exactly one **scenario**
- a **scenario rule setting** references exactly one **rule**
- a **scenario pick** references exactly one **scenario**
- a **scenario departure** references exactly one **scenario**
- a **street feature** may reference one **street feature group**
- a **rulebook version** may reference one **engine**
- a **rulebook version** may reference one **world**
- an **ERB table** may reference one **ERB table**
- an **ERB field** may reference one **ERB table**
- an **ERB user** may reference one **ERB role**
- an **ERB role table permission** may reference one **ERB role**
- an **ERB role table permission** may reference one **ERB table**
- an **ERB role field permission** may reference one **ERB role**
- an **ERB role field permission** may reference one **ERB field**
- an **ERB package** may reference one **ERB build phase**
- an **ERB epic** may reference one **ERB package**
- an **ERB feature** may reference one **ERB epic**
- an **ERB feature** may reference one **ERB package**
- an **ERB user story** may reference one **ERB build phase**
- an **ERB user story** may reference one **ERB epic**
- an **ERB user story** may reference one **ERB feature**
- an **ERB user story** may reference one **ERB effort class**
- an **ERB user story** may reference one **ERB user story**
- an **ERB acceptance criterion** may reference one **ERB user story**
- an **ERB acceptance criterion** may reference one **ERB acceptance criterion**
- an **ERB status snapshot** may reference one **ERB build phase**
- an **ERB story dependency** may reference one **ERB user story**
- an **app user** may reference one **app role**
- a **world** references exactly one **app user**

## 3 Operative Rules

_Operative rules state what the business **obliges**, **prohibits**, or
advises (**should**). Structural rules come from required fields and foreign keys;
semantic rules come from the Constraints table, each keyed on a boolean the rulebook
already computes (cross-referenced as DR-N in the Definitional Rules below)._

### Structural Constraints (from the schema)

- A graph **must** have a label; a literal quote; a literal type marker; a built in source text; a user source text; no conclusions text; a rounds; a big school min size; and a street speed, and record whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; and whether it is closed.
- A rule **must** have a label; an explanation; and a sort order, and record whether it is enabled and whether it is an addition.
- A firing kind **must** reference exactly one rule.
- A firing kind **must** have a wording and a sort order.
- A thing **must** have a label; a kind; and a sort order.
- A portrait **must** have a display name; a page; an image; and a sort order.
- A portrait aliase **must** reference exactly one portrait.
- A property **must** have a label; a property kind; and a sort order, and record whether it is user addable; whether it has a one current value; whether it is symmetric; and whether it is transitive.
- A property axiom **must** reference exactly one firing kind as its kind.
- A property axiom **must** reference exactly one property.
- A property axiom **must** reference exactly one property as its first.
- A class definition **must** have a label.
- A pick group **must** have a label; a description; and a sort order.
- A pick link **must** have a from pick; a relation; and a to pick, and record whether it is required.
- A statement **must** reference exactly one graph.
- A statement **must** reference exactly one thing as its subject.
- A statement **must** reference exactly one property.
- A statement **must** have an activation seq and a sort order, and record whether it is listed; whether it is a built in; whether it is a detail; and whether it is stated.
- A firing **must** reference exactly one firing kind as its kind.
- A firing **must** reference exactly one rule.
- A firing **must** reference exactly one statement as its target.
- A firing **must** reference exactly one statement as its first.
- A disjoint check **must** reference exactly one graph.
- A disjoint check **must** reference exactly one rule.
- A disjoint check **must** reference exactly one statement as its first.
- A disjoint check **must** reference exactly one statement as its second.
- A vocabulary **must** have a label; a namespace; and a sort order.
- A vocabulary link **must** reference exactly one vocabulary.
- A vocabulary link **must** have a relation; a local name; and a sort order.
- A competency question **must** reference exactly one thing as its subject.
- A competency question **must** reference exactly one property.
- A competency question **must** reference exactly one thing as its object.
- A competency question **must** have a question; an expected; a rules on; a source; and a sort order.
- A scenario **must** reference exactly one graph.
- A scenario **must** have a label; a sort order; a button group; and a fact baseline, and record whether it is primary; whether it is clears selection; whether it is clears form message; and whether it is everyone leaves.
- A scenario fact change **must** reference exactly one scenario.
- A scenario fact change **must** reference exactly one thing as its subject.
- A scenario fact change **must** reference exactly one property.
- A scenario fact change **must** have an action and a sort order, and record whether it is adds to list.
- A scenario rule setting **must** reference exactly one scenario.
- A scenario rule setting **must** reference exactly one rule.
- A scenario rule setting **must** record whether it is enabled.
- A scenario pick **must** reference exactly one scenario.
- A scenario pick **must** have a pick kind and a pick, and record whether it is on.
- A scenario departure **must** reference exactly one scenario.
- A scenario departure **must** have a thing.
- A node layout **must** have a layout; a node key; a x; and a y.
- A layout slot **must** have a sort order; a x; and a y.
- A page text **must** have a text.
- A world text **must** have a text.
- An engine **must** have a label; a substrate; a description; and a sort order, and record whether it is a default.
- A rulebook tool **must** have a label; an adds; a sort order; and a form.
- A stop **must** have a number; a label; a chip label; a shows; an adds; an editor path; and a form.
- A street feature group **must** have a label; a description; and a sort order.
- A street feature **must** have a label; a description; a switch field; and a sort order.
- A view term **must** have a label and a description.
- A picture **must** have a label; a kind; a keywords; a portrait; and a sort order.
- A picture use **must** have an uses and a last used at.
- A view use **must** have an uses and a last used at.
- A world template **must** have a label; a description; a file; a sort order; and a world type, and record whether it is a default and whether it is a random.
- An app user **must** have an email address, and record whether it is active.
- An ERB customization **must** have a name.
- A world **must** reference exactly one app user.
- A world **must** have a label and a created at.

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Name** | A graph's name is the same as its label. |
| **DR-2 Count of Stated Facts** | A graph's count of stated facts is the total in effect unit across the statements related to the graph. |
| **DR-3 Count of Conclusions** | A graph's count of conclusions is the total conclusion unit across the statements related to the graph. |
| **DR-4 Count of Violations** | A graph's count of violations is the total violation unit across the disjoint checks related to the graph. |
| **DR-5 Is Consistent** | A graph is considered consistent if the count of violations is 0. |
| **DR-6 Count of Pending Conclusions** | A graph's count of pending conclusions is the total pending unit across the statements related to the graph. |
| **DR-7 Is Complete** | A graph is considered a complete if the count of pending conclusions is 0. |
| **DR-8 Conclusions Message** | The graph's conclusions message is determined by the following priority:<br>1. the no conclusions text, if the count of conclusions is 0;<br>2. in all other cases, an empty string. |
| **DR-9 Count of Facts to Add** | A graph's count of facts to add is the total listed off unit across the statements related to the graph. |
| **DR-10 Has Facts to Add** | A graph is considered to have a facts to add if the count of facts to add is greater than 0. |
| **DR-11 Next Fact Sort Order** | A graph's next fact sort order is the smallest sort order across the graph's statements that are listed off unit. |
| **DR-12 Max Activation Seq** | A graph's max activation seq is the largest activation seq across the statements related to the graph. |
| **DR-13 Next Activation Seq** | A graph's next activation seq is computed as the max activation seq plus 1. |
| **DR-14 Max Listed Sort Order** | A graph's max listed sort order is the largest sort order across the graph's statements that are listed unit. |
| **DR-15 Next Listed Sort Order** | A graph's next listed sort order is computed as the max listed sort order plus 1. |
| **DR-16 Max Sort Order** | A graph's max sort order is the largest sort order across the statements related to the graph. |
| **DR-17 Max House Number** | A graph's max house number is the largest house number value across the statements related to the graph. |
| **DR-18 Next House Number** | A graph's next house number is computed as the max house number if the max house number is greater than 100, in all other cases 100 plus 1. |
| **DR-19 Next Candidate Sort Order** | A graph's next candidate sort order is computed as the max sort order plus 1. |
| **DR-20 Name** | A rule's name is the same as its label. |
| **DR-21 Name** | A firing kind's name is the same as its wording. |
| **DR-22 Rule Enabled** | A firing kind's rule enabled when the linked rule is enabled. |
| **DR-23 Portrait Name** | A thing's portrait name is the display name of the thing's portrait. |
| **DR-24 Portrait Page** | A thing's portrait page — taken from the linked portrait. |
| **DR-25 Portrait Image** | A thing's portrait image — taken from the linked portrait. |
| **DR-26 Name** | A thing's name is the same as its label. |
| **DR-27 Node Key** | A thing's node key is the same as its thing ID. |
| **DR-28 Count of Children** | A thing's count of children is the total parent unit across the statements related to the thing. |
| **DR-29 Count of Grandchildren** | A thing's count of grandchildren is the total grandparent unit across the statements related to the thing. |
| **DR-30 Count of Descendants** | A thing's count of descendants is the total ancestor unit across the statements related to the thing. |
| **DR-31 Count As Place** | A thing's count as place is the total place unit across the statements related to the thing. |
| **DR-32 Count As Subject** | A thing's count as subject is the total holds unit across the statements related to the thing. |
| **DR-33 Count As Object** | A thing's count as object is the total holds unit across the statements related to the thing. |
| **DR-34 Is in Graph** | A thing is considered in-graph if at least one of the following holds: the count as subject is greater than 0 or the count as object is greater than 0. |
| **DR-35 Node Kind** | The thing's node kind is determined by the following priority:<br>1. an empty string, if the kind is blank;<br>2. “class”, if the kind is “class”;<br>3. “place”, if the count as place is greater than 0;<br>4. in all other cases, “person”. |
| **DR-36 Name** | A portrait's name is the same as its display name. |
| **DR-37 Name** | A portrait aliase's name is the same as its portrait alias ID. |
| **DR-38 Name** | A property's name is the same as its label. |
| **DR-39 Count of Stated Facts** | A property's count of stated facts is the total on record unit across the statements related to the property. |
| **DR-40 Name** | A property axiom's name is the same as its property axiom ID. |
| **DR-41 Name** | A class definition's name is the same as its class definition ID. |
| **DR-42 Name** | A pick group's name is the same as its label. |
| **DR-43 Name** | A pick link's name is the same as its pick link ID. |
| **DR-44 Subject Label** | A statement's subject label — taken from the linked subject. |
| **DR-45 Property Label** | A statement's property label — taken from the linked property. |
| **DR-46 Object Label** | A statement's object label — taken from the linked object thing. |
| **DR-47 Property Datatype** | A statement's property datatype — taken from the linked property. |
| **DR-48 Property Has One Current Value** | A statement's property has one current value when the linked property has a one current value. |
| **DR-49 Property is Out of Ontology** | A statement's property is out of ontology when the linked property is out of ontology. |
| **DR-50 Property Domain Class** | A statement's property domain class — taken from the linked property. |
| **DR-51 Property Range Class** | A statement's property range class — taken from the linked property. |
| **DR-52 Literal Quote** | A statement's literal quote — taken from the linked graph. |
| **DR-53 Literal Type Marker** | A statement's literal type marker — taken from the linked graph. |
| **DR-54 Built in Source Text** | A statement's built in source text — taken from the linked graph. |
| **DR-55 User Source Text** | A statement's user source text — taken from the linked graph. |
| **DR-56 Next Fact Sort Order** | A statement's next fact sort order — taken from the linked graph. |
| **DR-57 Is Literal** | A statement is considered literal if the object thing is blank. |
| **DR-58 Object Text** | The statement's object text is determined by the following priority:<br>1. the object value, if the object thing is blank;<br>2. in all other cases, the object label. |
| **DR-59 Name** | A statement's name is computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the object text. |
| **DR-60 Words** | A statement's words is computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the literal quote, followed by the object value, followed by the literal quote, followed by the literal type marker, followed by the property datatype if the object thing is blank, in all other cases the object label. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-61 Source** | The statement's source is determined by the following priority:<br>1. the built in source text, if the built in flag is set;<br>2. in all other cases, the user source text. |
| **DR-62 Subject Property Key** | A statement's subject property key is computed as the subject, followed by “|”, followed by the property. |
| **DR-63 Latest Sibling Activation Seq** | A statement's latest sibling activation seq is the largest activation seq across the statements related to the statement. |
| **DR-64 Is in Effect When Stated** | A statement is considered in-effect-when-stated if all of the following hold: the activation seq is greater than 0 and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. |
| **DR-65 Is in Effect** | A statement is considered in-effect if all of the following hold: the stated flag is set; the property is out of ontology flag is not set; and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. |
| **DR-66 Is on Record** | A statement is considered on-record if all of the following hold: the stated flag is set and the in effect when stated flag is set. |
| **DR-67 On Record Unit** | The statement's on record unit is determined by the following priority:<br>1. 1, if the on record flag is set;<br>2. in all other cases, 0. |
| **DR-68 Listed Unit** | The statement's listed unit is determined by the following priority:<br>1. 1, if the listed flag is set;<br>2. in all other cases, 0. |
| **DR-69 In Effect Unit** | The statement's in effect unit is determined by the following priority:<br>1. 1, if the in effect flag is set;<br>2. in all other cases, 0. |
| **DR-70 Listed Off Unit** | The statement's listed off unit is determined by the following priority:<br>1. 1, if all of the following hold: the listed flag is set and the in effect flag is not set;<br>2. in all other cases, 0. |
| **DR-71 Is Next to Add** | A statement is considered a next to add if all of the following hold: the listed off unit is 1 and the sort order is the next fact sort order. |
| **DR-72 Count of Firings in Round1** | A statement's count of firings in round1 is the total fired in round1 unit across the firings related to the statement. |
| **DR-73 Holds After Round1** | A statement is considered to hold an after round1 if at least one of the following holds: the in effect flag is set or the count of firings in round1 is greater than 0. |
| **DR-74 Count of Firings in Round2** | A statement's count of firings in round2 is the total fired in round2 unit across the firings related to the statement. |
| **DR-75 Holds After Round2** | A statement is considered to hold an after round2 if at least one of the following holds: the in effect flag is set or the count of firings in round2 is greater than 0. |
| **DR-76 Count of Firings in Round3** | A statement's count of firings in round3 is the total fired in round3 unit across the firings related to the statement. |
| **DR-77 Holds** | A statement is considered to hold if at least one of the following holds: the in effect flag is set or the count of firings in round3 is greater than 0. |
| **DR-78 Is Conclusion** | A statement is considered a conclusion if all of the following hold: the holds flag is set and the in effect flag is not set. |
| **DR-79 Holds Unit** | The statement's holds unit is determined by the following priority:<br>1. 1, if the holds flag is set;<br>2. in all other cases, 0. |
| **DR-80 Conclusion Unit** | The statement's conclusion unit is determined by the following priority:<br>1. 1, if the conclusion flag is set;<br>2. in all other cases, 0. |
| **DR-81 Concluded Round** | The statement's concluded round is determined by the following priority:<br>1. 0, if the in effect flag is set;<br>2. 1, if the holds after round1 flag is set;<br>3. 2, if the holds after round2 flag is set;<br>4. 3, if the holds flag is set;<br>5. in all other cases, 0. |
| **DR-82 Ancestor Unit** | The statement's ancestor unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “isAncestorOf”;<br>2. in all other cases, 0. |
| **DR-83 Parent Unit** | The statement's parent unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “isParentOf”;<br>2. in all other cases, 0. |
| **DR-84 Grandparent Unit** | The statement's grandparent unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “isGrandparentOf”;<br>2. in all other cases, 0. |
| **DR-85 Place Unit** | The statement's place unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “attends”;<br>2. in all other cases, 0. |
| **DR-86 House Number Value** | The statement's house number value is determined by the following priority:<br>1. the object value interpreted as a number, if all of the following hold: the property is “houseNumber” and the in effect unit is 1;<br>2. in all other cases, 0. |
| **DR-87 First Round One Order Key** | A statement's first round one order key is the smallest round one order key across the statement's firings that are round one single fired unit. |
| **DR-88 Snap Position** | The statement's snap position is determined by the following priority:<br>1. the sort order, if the in effect flag is set;<br>2. 100000 plus the first round one order key, if the first round one order key is greater than 0;<br>3. the concluded round times 1000000 plus the sort order, if the holds flag is set;<br>4. in all other cases, 0. |
| **DR-89 First Fired Order Key** | A statement's first fired order key is the smallest order key across the statement's firings that are fired unit. |
| **DR-90 Subject Node Key** | A statement's subject node key is the same as its subject. |
| **DR-91 Object Node Key** | The statement's object node key is determined by the following priority:<br>1. “literal|”, followed by the object value, followed by “|”, followed by the property datatype, if the object thing is blank;<br>2. in all other cases, the object thing. |
| **DR-92 Object Thing Node Kind** | A statement's object thing node kind — taken from the linked object thing. |
| **DR-93 Object Node Kind** | The statement's object node kind is determined by the following priority:<br>1. “value”, if the object thing is blank;<br>2. in all other cases, the object thing node kind. |
| **DR-94 Object Value Node Label** | A statement's object value node label — taken from the linked property. |
| **DR-95 Count of Violations As First** | A statement's count of violations as first is the total violation unit across the disjoint checks related to the statement. |
| **DR-96 Count of Violations As Second** | A statement's count of violations as second is the total violation unit across the disjoint checks related to the statement. |
| **DR-97 Is in Contradiction** | A statement is considered in-contradiction if at least one of the following holds: the count of violations as first is greater than 0 or the count of violations as second is greater than 0. |
| **DR-98 Count of Pending Firings** | A statement's count of pending firings is the total pending unit across the firings related to the statement. |
| **DR-99 Pending Unit** | The statement's pending unit is determined by the following priority:<br>1. 1, if the count of pending firings is greater than 0;<br>2. in all other cases, 0. |
| **DR-100 Rule Enabled** | A firing's rule enabled when the linked rule is enabled. |
| **DR-101 Kind Wording** | A firing's kind wording — taken from the linked kind. |
| **DR-102 Kind Sort Order** | A firing's kind sort order — taken from the linked kind. |
| **DR-103 Target Subject Label** | A firing's target subject label — taken from the linked target. |
| **DR-104 Target Property Label** | A firing's target property label — taken from the linked target. |
| **DR-105 Target Object Text** | A firing's target object text — taken from the linked target. |
| **DR-106 Target is Conclusion** | A firing's target is conclusion when the linked target is a conclusion. |
| **DR-107 Target Subject Node Key** | A firing's target subject node key — taken from the linked target. |
| **DR-108 Target Object Node Key** | A firing's target object node key — taken from the linked target. |
| **DR-109 Target First Fired Order Key** | A firing's target first fired order key — taken from the linked target. |
| **DR-110 First Words** | A firing's first words — taken from the linked first. |
| **DR-111 Second Words** | A firing's second words — taken from the linked second. |
| **DR-112 First is in Effect** | A firing's first is in effect when the linked first is in effect. |
| **DR-113 First Property** | A firing's first property — taken from the linked first. |
| **DR-114 First Property Domain Class** | A firing's first property domain class — taken from the linked first. |
| **DR-115 First Property Range Class** | A firing's first property range class — taken from the linked first. |
| **DR-116 First Sort Order** | A firing's first sort order — taken from the linked first. |
| **DR-117 Second is in Effect** | A firing's second is in effect when the linked second is in effect. |
| **DR-118 First Holds After Round1** | A firing's first holds after round1 when the linked first is holds after round1. |
| **DR-119 Second Holds After Round1** | A firing's second holds after round1 when the linked second is holds after round1. |
| **DR-120 First Holds After Round2** | A firing's first holds after round2 when the linked first is holds after round2. |
| **DR-121 Second Holds After Round2** | A firing's second holds after round2 when the linked second is holds after round2. |
| **DR-122 First Holds** | A firing's first holds when the linked first is holds. |
| **DR-123 Second Holds** | A firing's second holds when the linked second is holds. |
| **DR-124 Target Holds** | A firing's target holds when the linked target is holds. |
| **DR-125 Target Property** | A firing's target property — taken from the linked target. |
| **DR-126 Target Property is Out of Ontology** | A firing's target property is out of ontology when the linked target is out of ontology. |
| **DR-127 Applies** | A firing is considered to applie if all of the following hold: the rule enabled flag is set and the target property is out of ontology flag is not set. |
| **DR-128 First Snap Position** | A firing's first snap position — taken from the linked first. |
| **DR-129 Second Snap Position** | A firing's second snap position — taken from the linked second. |
| **DR-130 Fired in Round1 Unit** | The firing's fired in round1 unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first is in effect flag is set; and at least one of the following holds: the second is blank or the second is in effect flag is set;<br>2. in all other cases, 0. |
| **DR-131 Fired in Round2 Unit** | The firing's fired in round2 unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first holds after round1 flag is set; and at least one of the following holds: the second is blank or the second holds after round1 flag is set;<br>2. in all other cases, 0. |
| **DR-132 Fired in Round3 Unit** | The firing's fired in round3 unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first holds after round2 flag is set; and at least one of the following holds: the second is blank or the second holds after round2 flag is set;<br>2. in all other cases, 0. |
| **DR-133 Round One Single Fired Unit** | The firing's round one single fired unit is determined by the following priority:<br>1. 1, if all of the following hold: the fired in round1 unit is 1 and the second is blank;<br>2. in all other cases, 0. |
| **DR-134 Round One Order Key** | A firing's round one order key is computed as the first sort order times 10 plus the kind sort order. |
| **DR-135 Pending Unit** | The firing's pending unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first holds flag is set; at least one of the following holds: the second is blank or the second holds flag is set; and the target holds flag is not set;<br>2. in all other cases, 0. |
| **DR-136 Fired Unit** | A firing's fired unit is the same as its fired in round3 unit. |
| **DR-137 Round** | The firing's round is determined by the following priority:<br>1. 1, if the fired in round1 unit is 1;<br>2. 2, if the fired in round2 unit is 1;<br>3. 3, if the fired in round3 unit is 1;<br>4. in all other cases, 0. |
| **DR-138 Order Key** | A firing's order key is computed as the round times 1000000000000000 plus the first snap position times 100000000 plus the kind sort order times 10000000 plus 0 if the second is blank, in all other cases the second snap position. |
| **DR-139 Is Chosen** | A firing is considered chosen if all of the following hold: the fired unit is 1; the target is conclusion flag is set; and the order key is the target first fired order key. |
| **DR-140 Card Text** | The firing's card text is determined by the following priority:<br>1. “Worked out by the ”, followed by the kind wording, followed by “ from “”, followed by the first words, followed by “””, followed by “ and “”, followed by the second words, followed by “”” if at least one of the following holds: the kind is “chain” or the kind is “transitive”, in all other cases “ and “”, followed by the first property, followed by “ has domain ”, followed by the first property domain class, followed by “”” if the kind is “domain”, in all other cases “ and “”, followed by the first property, followed by “ has range ”, followed by the first property range class, followed by “”” if the kind is “range”, in all other cases “ and “”, followed by the first property, followed by “ is a subproperty of ”, followed by the target property, followed by “””, followed by a period, if the chosen flag is set;<br>2. in all other cases, an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-141 Name** | A firing's name is the same as its firing ID. |
| **DR-142 Rule Enabled** | A disjoint check's rule enabled when the linked rule is enabled. |
| **DR-143 First Holds** | A disjoint check's first holds when the linked first is holds. |
| **DR-144 Second Holds** | A disjoint check's second holds when the linked second is holds. |
| **DR-145 Subject Label** | A disjoint check's subject label — taken from the linked first. |
| **DR-146 Object Label** | A disjoint check's object label — taken from the linked first. |
| **DR-147 Second Object Label** | A disjoint check's second object label — taken from the linked second. |
| **DR-148 First Property** | A disjoint check's first property — taken from the linked first. |
| **DR-149 Second Property** | A disjoint check's second property — taken from the linked second. |
| **DR-150 Is About Classes** | A disjoint check is considered an about classes if all of the following hold: the first property has a value and the first property is the second property. |
| **DR-151 Violation Unit** | The disjoint check's violation unit is determined by the following priority:<br>1. 1, if all of the following hold: the rule enabled flag is set; the first holds flag is set; and the second holds flag is set;<br>2. in all other cases, 0. |
| **DR-152 Alarm Text** | The disjoint check's alarm text is determined by the following priority:<br>1. “Contradiction found. ”, followed by the subject label, followed by “ is recorded as both ”, followed by the object label, followed by “ and ”, followed by the second object label, followed by “, which are disjoint. Check those facts and the selected disjoint rule.” if the about classes flag is set, in all other cases “Contradiction found. ”, followed by the subject label, followed by “ is recorded as both parent and spouse of ”, followed by the object label, followed by “. Check those facts and the selected disjoint rule.”, if the violation unit is 1;<br>2. in all other cases, an empty string. |
| **DR-153 Name** | A disjoint check's name is the same as its disjoint check ID. |
| **DR-154 Name** | A vocabulary's name is the same as its label. |
| **DR-155 Namespace** | A vocabulary link's namespace — taken from the linked vocabulary. |
| **DR-156 Thing Label** | A vocabulary link's thing label — taken from the linked thing. |
| **DR-157 Property Label** | A vocabulary link's property label — taken from the linked property. |
| **DR-158 Curie** | A vocabulary link's curie is computed as the vocabulary, followed by “:”, followed by the local name. |
| **DR-159 Term Label** | The vocabulary link's term label is determined by the following priority:<br>1. the property label, if the thing is blank;<br>2. in all other cases, the thing label. |
| **DR-160 Name** | A vocabulary link's name is computed as the term label, followed by a space, followed by the relation, followed by a space, followed by the curie. |
| **DR-161 Name** | A scenario's name is the same as its label. |
| **DR-162 Graph Has Facts to Add** | A scenario's graph has facts to add when the linked graph has a facts to add. |
| **DR-163 Is Available** | A scenario is considered available if at least one of the following holds: the fact baseline is not “next” or the graph has facts to add flag is set. |
| **DR-164 Name** | A scenario fact change's name is the same as its scenario fact change ID. |
| **DR-165 Name** | A scenario rule setting's name is the same as its scenario rule setting ID. |
| **DR-166 Name** | A scenario pick's name is the same as its scenario pick ID. |
| **DR-167 Name** | A scenario departure's name is the same as its scenario departure ID. |
| **DR-168 Name** | A node layout's name is the same as its node layout ID. |
| **DR-169 Name** | A layout slot's name is the same as its layout slot ID. |
| **DR-170 Name** | A page text's name is the same as its page text ID. |
| **DR-171 Name** | A world text's name is the same as its world text ID. |
| **DR-172 Name** | An engine's name is the same as its label. |
| **DR-173 Name** | A rulebook tool's name is the same as its label. |
| **DR-174 Name** | A stop's name is the same as its label. |
| **DR-175 Name** | A street feature group's name is the same as its label. |
| **DR-176 Name** | A street feature's name is the same as its label. |
| **DR-177 Name** | A view term's name is the same as its label. |
| **DR-178 Name** | A picture's name is the same as its label. |
| **DR-179 Name** | A picture use's name is the same as its picture use ID. |
| **DR-180 Name** | A view use's name is the same as its view use ID. |
| **DR-181 Name** | A world template's name is the same as its label. |
| **DR-182 Name** | A rulebook version's name is computed as “v”, followed by the number. |
| **DR-183 Name** | A rulebook edit's name is computed as the table name, followed by a space, followed by the row key. |
| **DR-184 Name** | An app user's name is the same as its display name. |
| **DR-185 Name** | An app role's name is the same as its title. |
| **DR-186 Name** | A world's name is the same as its label. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **Graphs.Name** | formula | `Label` |
| **Graphs.CountOfStatedFacts** | rollup | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | rollup | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | rollup | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | formula | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | rollup | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | formula | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | formula | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | rollup | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | formula | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | rollup | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | rollup | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | formula | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | formula | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | rollup | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | formula | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | formula | `MaxSortOrder + 1` |
| **Rules.Name** | formula | `Label` |
| **FiringKinds.Name** | formula | `Wording` |
| **FiringKinds.RuleEnabled** | lookup | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | lookup | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | lookup | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | lookup | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | formula | `Label` |
| **Things.NodeKey** | formula | `ThingId` |
| **Things.CountOfChildren** | rollup | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | rollup | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | rollup | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | rollup | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | rollup | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | rollup | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | formula | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | formula | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | formula | `DisplayName` |
| **PortraitAliases.Name** | formula | `PortraitAliasId` |
| **Properties.Name** | formula | `Label` |
| **Properties.CountOfStatedFacts** | rollup | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | formula | `PropertyAxiomId` |
| **ClassDefinitions.Name** | formula | `ClassDefinitionId` |
| **PickGroups.Name** | formula | `Label` |
| **PickLinks.Name** | formula | `PickLinkId` |
| **Statements.SubjectLabel** | lookup | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | lookup | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | lookup | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | lookup | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | lookup | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | lookup | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | lookup | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | lookup | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | lookup | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | lookup | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | lookup | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | lookup | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | lookup | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | formula | `ObjectThing = ""` |
| **Statements.ObjectText** | formula | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | formula | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | formula | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | formula | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | formula | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | rollup | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | formula | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | formula | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | formula | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | formula | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | formula | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | formula | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | formula | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | formula | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | rollup | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | formula | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | rollup | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | formula | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | rollup | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | formula | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | formula | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | formula | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | formula | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | formula | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | formula | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | formula | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | formula | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | formula | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | formula | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | rollup | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | formula | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | rollup | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | formula | `Subject` |
| **Statements.ObjectNodeKey** | formula | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | lookup | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | formula | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | lookup | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | rollup | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | rollup | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | formula | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | rollup | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | formula | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | lookup | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | lookup | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | lookup | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | lookup | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | lookup | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | lookup | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | lookup | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | lookup | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | lookup | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | lookup | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | lookup | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | lookup | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | lookup | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | lookup | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | lookup | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | lookup | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | lookup | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | lookup | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | lookup | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | lookup | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | lookup | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | lookup | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | lookup | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | lookup | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | lookup | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | lookup | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | lookup | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | formula | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | lookup | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | lookup | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | formula | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | formula | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | formula | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | formula | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | formula | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | formula | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | formula | `FiredInRound3Unit` |
| **Firings.Round** | formula | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | formula | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | formula | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | formula | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | formula | `FiringId` |
| **DisjointChecks.RuleEnabled** | lookup | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | lookup | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | lookup | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | lookup | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | lookup | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | lookup | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | lookup | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | lookup | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | formula | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | formula | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | formula | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | formula | `DisjointCheckId` |
| **Vocabularies.Name** | formula | `Label` |
| **VocabularyLinks.Namespace** | lookup | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | lookup | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | lookup | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | formula | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | formula | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | formula | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | formula | `Label` |
| **Scenarios.GraphHasFactsToAdd** | lookup | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | formula | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | formula | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | formula | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | formula | `ScenarioPickId` |
| **ScenarioDepartures.Name** | formula | `ScenarioDepartureId` |
| **NodeLayouts.Name** | formula | `NodeLayoutId` |
| **LayoutSlots.Name** | formula | `LayoutSlotId` |
| **PageTexts.Name** | formula | `PageTextId` |
| **WorldTexts.Name** | formula | `WorldTextId` |
| **Engines.Name** | formula | `Label` |
| **RulebookTools.Name** | formula | `Label` |
| **Stops.Name** | formula | `Label` |
| **StreetFeatureGroups.Name** | formula | `Label` |
| **StreetFeatures.Name** | formula | `Label` |
| **ViewTerms.Name** | formula | `Label` |
| **Pictures.Name** | formula | `Label` |
| **PictureUses.Name** | formula | `PictureUseId` |
| **ViewUses.Name** | formula | `ViewUseId` |
| **WorldTemplates.Name** | formula | `Label` |
| **RulebookVersions.Name** | formula | `Concat("v", Number)` |
| **RulebookEdits.Name** | formula | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | formula | `DisplayName` |
| **AppRoles.Name** | formula | `Title` |
| **Worlds.Name** | formula | `Label` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
