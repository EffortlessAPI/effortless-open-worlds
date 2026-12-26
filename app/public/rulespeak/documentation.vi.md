# 📘 Effortless Open Worlds — Tài liệu

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Các quy tắc nghiệp vụ dạng khai báo, được sinh ra từ bộ quy tắc. Mỗi phát biểu
> dưới đây diễn đạt một sự thật trong lĩnh vực nghiệp vụ — không phải là một thủ tục,
> cũng không phải là một mệnh lệnh. Các công thức của bộ quy tắc là nguồn sự thật duy nhất;
> tài liệu này là cách đọc các công thức đó bằng lời thông thường.

## 1 Từ vựng nghiệp vụ

_Không hiển thị dữ liệu mẫu: the formula simulator failed to run: timed out. Tài liệu để trống thay vì hiển thị một giá trị có thể sai._

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Thuộc tính đã được định nghĩa. | _Display name of the graph._ |
| World ID | Thuộc tính đã được định nghĩa. | _The id of the world file this world began as (bremen-musician-town), kept so the world can be exported as a file again. Blank for a world made here from nothing._ |
| World Description | Thuộc tính đã được định nghĩa. | _What the world is, in a sentence or two, as its world file says it._ |
| World Source | Thuộc tính đã được định nghĩa. | _Where the world's story is from and why it is free to use, as its world file says it._ |
| World Type | Thuộc tính đã được định nghĩa. | _The type of this open world, as its world file says it: World (people and places), Administration (the platform's own catalog) or Process (steps, skills and what leads to what). Kept so the world goes out as a file of the same type; blank is a Town._ |
| Literal Quote | Thuộc tính đã được định nghĩa. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Thuộc tính đã được định nghĩa. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Thuộc tính đã được định nghĩa. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Thuộc tính đã được định nghĩa. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Thuộc tính đã được định nghĩa. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Thuộc tính đã được định nghĩa. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Thuộc tính đã được định nghĩa. | _How many students a school needs to be a big school (the world reads it: a big school has at least this many). A setting of the world, never a line of code; the world model holds the same number in its Reasoning table._ |
| Big School is on | Thuộc tính đã được định nghĩa. | _The world's switch of the defined class Big school; carried to the world's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Thuộc tính đã được định nghĩa. | _The world's switch of the defined class At a big school; carried to the world's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Thuộc tính đã được định nghĩa. | _The world's switch of the defined class Empty building; carried to the world's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Has No Home Stated is on | Thuộc tính đã được định nghĩa. | _Whether the pages show who is of the class "Has no home stated" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Not a Parent is on | Thuộc tính đã được định nghĩa. | _Whether the pages show who is of the class "Not a parent" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Child At Home is on | Thuộc tính đã được định nghĩa. | _Whether the pages show who is of the class "Child at home" (the ClassDefinitions row names this field as its SwitchField). A stored value of the one world row, so it is part of a version. No rule reads it: the class is worked out whatever it says, and where people live follows from it; off (as a world starts), the cards and the lists of what is defined do not list it._ |
| Street Friends Play is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Juggler is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Sibling Fights is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Favorite Color is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Address is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Student Cap is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Go to School is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Big School is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street School Bus is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Empty School is on | Thuộc tính đã được định nghĩa. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the world whatever it says._ |
| Street Speed | Thuộc tính đã được định nghĩa. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Thuộc tính đã được định nghĩa. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the world's Reasoning row field of the same name, so it is part of a version._ |
| Clock Instant | Thuộc tính đã được định nghĩa. | _The world's own clock: the time it showed when it was last set (stopped, run, sped up, wound back or on). NOW() in a derived value is the world's now, never the time outside it._ |
| Clock Set At | Thuộc tính đã được định nghĩa. | _The time outside the world when the clock was last set: while it runs, the world's now is ClockInstant and as many seconds more as have passed outside since then, times ClockSpeed (the tables' Reasoning.WorldNow)._ |
| Clock is Running | Thuộc tính đã được định nghĩa. | _Whether the world's clock runs. Stopped, the world's time stands still at ClockInstant, and every value worked out from NOW() with it._ |
| Clock Speed | Thuộc tính đã được định nghĩa. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast as outside; 10: ten times as fast)._ |
| Name | Có cùng giá trị với trường “label” của chính graph đó. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Giá trị tổng cộng của trường “in effect unit” trên các statements liên quan đến graph đó. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Giá trị tổng cộng của trường “conclusion unit” trên các statements liên quan đến graph đó. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến graph đó. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Đúng khi count of violations là 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Giá trị tổng cộng của trường “pending unit” trên các statements liên quan đến graph đó. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Đúng khi count of pending conclusions là 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Được xác định theo thứ tự ưu tiên: no conclusions text nếu count of conclusions là 0; trong mọi trường hợp còn lại, chuỗi rỗng. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Giá trị tổng cộng của trường “listed off unit” trên các statements liên quan đến graph đó. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Đúng khi count of facts to add lớn hơn 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Giá trị nhỏ nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed off unit”. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến graph đó. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Được tính bằng max activation seq cộng 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed unit”. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Được tính bằng max listed sort order cộng 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Max House Number | Giá trị lớn nhất của trường “house number value” trên các statements liên quan đến graph đó. | _The highest number a house of the world has (0 when no house has one)._ |
| Next House Number | Được tính bằng max house number nếu max house number lớn hơn 100, trong mọi trường hợp còn lại là 100 cộng 1. | _The number a new house of the world is given (a person dragged onto the empty lot of the street makes one): the next after the highest a house has, and 101 when none has one higher than 100 (owner, 2026-12-13: 101 Main St when none is stated)._ |
| Next Candidate Sort Order | Được tính bằng max sort order cộng 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Thuộc tính đã được định nghĩa. | _The rule's name on the page._ |
| Explanation | Thuộc tính đã được định nghĩa. | _The rule's one-line explanation on the page._ |
| Is Enabled | Thuộc tính đã được định nghĩa. | _The rule's checkbox._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the rule list._ |
| Is Addition | Thuộc tính đã được định nghĩa. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | Thuộc tính đã được định nghĩa. | _The rule's mark in the world's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _The group of the world's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | Thuộc tính đã được định nghĩa. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the world's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | Thuộc tính đã được định nghĩa. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | Có cùng giá trị với trường “label” của chính rule đó. | _Order 1. The rule's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch this kind belongs to._ |
| Wording | Thuộc tính đã được định nghĩa. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Có cùng giá trị với trường “wording” của chính firing kind đó. | _Order 1. The kind's wording._ |
| Rule Enabled | Đúng khi bản ghi liên kết qua trường “rule” là “enabled”. | _Order 1. Whether the owning rule is switched on._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Thuộc tính đã được định nghĩa. | _The name the page shows._ |
| Kind | Thuộc tính đã được định nghĩa. | _'individual' or 'class'._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the cast._ |
| Portrait | Thuộc tính đã được định nghĩa. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Thuộc tính đã được định nghĩa. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Disjoint With | Thuộc tính đã được định nghĩa. | _For a class: the ThingIds of the classes that share no member with it, separated by ', ' (owl:disjointWith). With the Disjoint rule on, an individual that is a member of this class and of one of those is a contradiction. Blank for an individual, and for a class that is disjoint with nothing named here._ |
| Is Carried | Thuộc tính đã được định nghĩa. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Is Out of Ontology | Thuộc tính đã được định nghĩa. | _For a class: it has been taken out of this world's ontology (a world that is no school has no School and no Student). Nobody is one, stated or concluded, and nothing follows from being one; the facts that say somebody is one are kept, and none of them holds. Blank (as a class added anywhere is) means it is in. Blank for individuals._ |
| Badge | Thuộc tính đã được định nghĩa. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Closed Properties | Thuộc tính đã được định nghĩa. | _For an individual: the PropertyIds, separated by ', ', of the kinds of link whose facts stated of it are all it has (a closure: these are all of this pizza's toppings). An open world concludes "only" (a definition's AllValuesFrom) and "none" of an individual only where this is said; a link of such a kind that holds of it and that nobody stated is a contradiction. In OWL the individual is typed "the property only to these", the values stated. Blank: it may have more than is said. Blank for classes._ |
| Portrait Name | Trường “display name” của bản ghi liên kết qua trường “portrait”. | _Order 1. The name the portrait goes by._ |
| Portrait Page | Lấy từ bản ghi liên kết qua trường “portrait”. | _Order 1. Where the portrait comes from._ |
| Portrait Image | Lấy từ bản ghi liên kết qua trường “portrait”. | _Order 1. The picture itself._ |
| Name | Có cùng giá trị với trường “label” của chính thing đó. | _Order 1. The thing's name._ |
| Node Key | Có cùng giá trị với trường “thing ID” của chính thing đó. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Giá trị tổng cộng của trường “parent unit” trên các statements liên quan đến thing đó. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Giá trị tổng cộng của trường “grandparent unit” trên các statements liên quan đến thing đó. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Giá trị tổng cộng của trường “ancestor unit” trên các statements liên quan đến thing đó. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Giá trị tổng cộng của trường “place unit” trên các statements liên quan đến thing đó. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. | _Order 17. Holding facts about this thing._ |
| Count As Object | Giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Đúng khi ít nhất một trong các điều kiện sau đúng: count as subject lớn hơn 0 hoặc count as object lớn hơn 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Được xác định theo thứ tự ưu tiên: chuỗi rỗng nếu kind để trống; “class” nếu kind là “class”; “place” nếu count as place lớn hơn 0; trong mọi trường hợp còn lại, “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Thuộc tính đã được định nghĩa. | _The name the portrait goes by._ |
| Page | Thuộc tính đã được định nghĩa. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Thuộc tính đã được định nghĩa. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the credits._ |
| Name | Có cùng giá trị với trường “display name” của chính portrait đó. | _Order 1. The portrait's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Thuộc tính đã được định nghĩa. | _The portrait this name selects._ |
| Name | Có cùng giá trị với trường “portrait alias ID” của chính portrait aliase đó. | _Order 1. The alias._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Thuộc tính đã được định nghĩa. | _The property's wording on the page._ |
| Property Kind | Thuộc tính đã được định nghĩa. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Thuộc tính đã được định nghĩa. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Thuộc tính đã được định nghĩa. | _Offered in the page's Add fact form._ |
| Has One Current Value | Thuộc tính đã được định nghĩa. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Thuộc tính đã được định nghĩa. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Thuộc tính đã được định nghĩa. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Thuộc tính đã được định nghĩa. | _The property has been taken out of this world's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Thuộc tính đã được định nghĩa. | _A kind of fact a world brought with it that the platform does not model: no rule, no table of the world model and no drawing of the street is about it. It arrives out of the world's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the world when the world is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _The group of the world's pop-up this property is listed under (the world's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Thuộc tính đã được định nghĩa. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Thuộc tính đã được định nghĩa. | _For the world's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | Thuộc tính đã được định nghĩa. | _The class the domain rule gives this property's subject._ |
| Range Class | Thuộc tính đã được định nghĩa. | _The class the range rule gives this property's object._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the Add fact form's property list._ |
| Value Node Label | Thuộc tính đã được định nghĩa. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Thuộc tính đã được định nghĩa. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Thuộc tính đã được định nghĩa. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Thuộc tính đã được định nghĩa. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Thuộc tính đã được định nghĩa. | _Position of this property in the current-record summary._ |
| Value Formula | Thuộc tính đã được định nghĩa. | _A derived value: the formula that works out an individual's value of this property, in the ontology's own names: {{a value}} of the individual itself, {{a link.a value}} at the other end of one of its links, SUM, MIN, MAX({{a link.a value}}), COUNT({{a link}}), and NOW(), the world's own clock. Blank for a property whose values are stated. The platform writes it as the formulas of the world's tables (rulebook-to-ontology, reasoning.py) and carries it in OWL as erb:valueFormula; nobody states a value of it._ |
| Is a Working | Thuộc tính đã được định nghĩa. | _True for a helper value that only the world's own arithmetic reads (a unit a ride adds up, a seconds count another formula builds on): a person reading an individual's card does not need it, so the card folds it behind its "another kind of fact" row. The Dashboard and the tables still hold and show every value._ |
| Name | Có cùng giá trị với trường “label” của chính property đó. | _Order 1. The property's wording._ |
| Count of Stated Facts | Giá trị tổng cộng của trường “on record unit” trên các statements liên quan đến property đó. | _Order 6. How many facts of this kind the version has on record: what a version says of itself lists each kind of fact with it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom), which may go through a class (Through), or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Thuộc tính đã được định nghĩa. | _inverse, subproperty, chain or disjoint._ |
| Property | Thuộc tính đã được định nghĩa. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Thuộc tính đã được định nghĩa. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Thuộc tính đã được định nghĩa. | _The chain's second link._ |
| Through | Thuộc tính đã được định nghĩa. | _Of a chain: the class it goes through, blank for none. The chain holds only where the individual between its two links is a member of this class (OWL: the middle link is the class's own property of being itself, owl:hasSelf). The Family Fair's is riding is has turn, then is a turn on, through the class of turns that are on the ride. The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| From | Thuộc tính đã được định nghĩa. | _Of a chain: the class it begins from, blank for none. The chain holds only where the individual it begins at is a member of this class (OWL: its first link is the class's own property of being itself, owl:hasSelf). A chain from a class may have one link (First, and no Second): the link restricted to subjects of the class. Where people live when nobody states it: a spouse who states no home lives at the home of the one they are married to (lives at their spouse's home is is spouse of, then has home, from Has no home stated). The class may be one the world only defines (a ClassDefinitions row), so it is not a link to Things._ |
| Is Carried | Thuộc tính đã được định nghĩa. | _TRUE for an axiom the world wrote itself (through the conversation, a page or its world file): it is written into the world's file. Blank for the platform's own axioms._ |
| Name | Có cùng giá trị với trường “property axiom ID” của chính property axiom đó. | _Order 1. The axiom's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and three things OWL cannot say: MinCountFrom names the setting that holds the number, MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends), and CompareValue, CompareOp and CompareToValue compare a value of the member with a value of what the property links it to (too short to ride: riding a ride whose minimum height is more than one's height). A row may also be a union (UnionOf), say that every value of the property is of a class (AllValuesFrom, concluded only of an individual whose links of the property are closed: Things.ClosedProperties), and say what a member is not (NotIn: proven not to be one in an open world, or, with IsClosedWorld, not concluded to be one over the facts in hand). The platform writes each row as a formula of the world's tables (the build step worldtables: ontology-to-rulebook with reasoning). A world may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the world with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | Thuộc tính đã được định nghĩa. | _The class in words._ |
| Meaning | Thuộc tính đã được định nghĩa. | _What makes somebody or something one, in a sentence._ |
| Intersection of | Thuộc tính đã được định nghĩa. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | Thuộc tính đã được định nghĩa. | _The property the restriction is about._ |
| On Inverse | Thuộc tính đã được định nghĩa. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | Thuộc tính đã được định nghĩa. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | Thuộc tính đã được định nghĩa. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | Thuộc tính đã được định nghĩa. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | Thuộc tính đã được định nghĩa. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The world's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | Thuộc tính đã được định nghĩa. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | Thuộc tính đã được định nghĩa. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | Thuộc tính đã được định nghĩa. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Compare Value | Thuộc tính đã được định nghĩa. | _A comparison of two values, with CompareOp and CompareToValue: the value property of the MEMBER that is compared (heightCm). A member has the property (OnProperty, read backwards with OnInverse) to something whose CompareToValue its CompareValue stands in CompareOp to. A blank value on either end never makes a member: an unknown height is not too short. OWL cannot compare two individuals' values, so a row that compares is never written as OWL._ |
| Compare Op | Thuộc tính đã được định nghĩa. | _How the member's CompareValue must compare with the other end's CompareToValue: <, <=, > or >= (too short to ride: heightCm < minHeight)._ |
| Compare to Value | Thuộc tính đã được định nghĩa. | _The value property of what the property links the member to that the member's CompareValue is compared with (minHeight)._ |
| Not in | Thuộc tính đã được định nghĩa. | _The classes a member must NOT be of, comma-separated. With IsClosedWorld: not concluded to be one, over the facts in hand (on the ride: still riding and none of TooShortToRide, TooTallToRide, NoStartTime); never written as OWL. Without IsClosedWorld it is OWL's complement (owl:complementOf): a member is PROVEN not to be one (it is of a class disjoint with it, or what the class is defined as fails for certain: a non-vegetarian pizza has a topping that is a meat), never merely not known to be one; a class nothing could ever prove that of is refused. Either way the row says something a member IS too (IntersectionOf, UnionOf or OnProperty)._ |
| Union of | Thuộc tính đã được định nghĩa. | _The classes a member is of AT LEAST ONE of, comma-separated (owl:unionOf): a vegetarian topping is a cheese topping or a vegetable topping. With IntersectionOf and a restriction, if the row has them: a member meets all of it._ |
| All Values From | Thuộc tính đã được định nghĩa. | _The restriction is every value of a class (owl:allValuesFrom): every link of OnProperty the member has is to a member of this class (which may be a defined class): a vegetarian pizza has only vegetarian toppings. In an open world that is concluded of an individual only when its links of the property are closed (Things.ClosedProperties: the ones stated are all it has); one with no such link, closed, is a member. OnProperty is a kind of link, read its own way._ |
| Switch Field | Thuộc tính đã được định nghĩa. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | Thuộc tính đã được định nghĩa. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _The group of the world's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | Thuộc tính đã được định nghĩa. | _TRUE for a definition the world wrote or changed itself (through the conversation, a page or its world file): it is the world's own, kept in its versions and written into its world file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every world is laid with as the build has them._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _The order the definitions are listed in._ |
| Name | Có cùng giá trị với trường “class definition ID” của chính class definition đó. | _Order 1. The definition's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Pick Group** | The groups of the world's panel: the stories its picks (links, rules, classes the world works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | Thuộc tính đã được định nghĩa. | _How the panel words the group._ |
| Description | Thuộc tính đã được định nghĩa. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position of the group in the panel._ |
| Name | Có cùng giá trị với trường “label” của chính pick group đó. | _Order 1. The group, as the panel words it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the world's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | Thuộc tính đã được định nghĩa. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | Thuộc tính đã được định nghĩa. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | Thuộc tính đã được định nghĩa. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | Thuộc tính đã được định nghĩa. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | Có cùng giá trị với trường “pick link ID” của chính pick link đó. | _Order 1. The connection's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Thuộc tính đã được định nghĩa. | _The graph the fact belongs to._ |
| Subject | Thuộc tính đã được định nghĩa. | _What the fact describes._ |
| Property | Thuộc tính đã được định nghĩa. | _How the subject connects to the object._ |
| Object Thing | Thuộc tính đã được định nghĩa. | _The related thing, for an object or type property._ |
| Object Value | Thuộc tính đã được định nghĩa. | _The literal value, for a datatype property._ |
| Is Listed | Thuộc tính đã được định nghĩa. | _Shown in the page's fact list._ |
| Is Built in | Thuộc tính đã được định nghĩa. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Thuộc tính đã được định nghĩa. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | Thuộc tính đã được định nghĩa. | _The fact's checkbox._ |
| Activation Seq | Thuộc tính đã được định nghĩa. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Lấy từ bản ghi liên kết qua trường “subject”. | _Order 1. The subject's name._ |
| Property Label | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's wording._ |
| Object Label | Lấy từ bản ghi liên kết qua trường “object thing”. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Đúng khi bản ghi liên kết qua trường “property” có “one current value”. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Đúng khi bản ghi liên kết qua trường “property” là “out of ontology”. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's domain class._ |
| Property Range Class | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's range class._ |
| Literal Quote | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 6. List position of the next fact to add._ |
| Is Literal | Đúng khi object thing để trống. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Được xác định theo thứ tự ưu tiên: object value nếu object thing để trống; trong mọi trường hợp còn lại, object label. | _Order 2. The object's name or the value._ |
| Name | Được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là object text. | _Order 3. The fact in words._ |
| Words | Được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là literal quote, tiếp theo là object value, tiếp theo là literal quote, tiếp theo là literal type marker, tiếp theo là property datatype nếu object thing để trống, trong mọi trường hợp còn lại là object label. ⚠︎ máy móc <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Được xác định theo thứ tự ưu tiên: built in source text nếu cờ “built in” được bật; trong mọi trường hợp còn lại, user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Được tính bằng subject, tiếp theo là “|”, tiếp theo là property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến statement đó. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Đúng khi tất cả các điều kiện sau đều đúng: activation seq lớn hơn 0 và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật; cờ “property is out of ontology” không được bật; và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Is on Record | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “in effect when stated” được bật. | _Order 4. Stated, and the current one of its group (a property that keeps one value counts its latest): what the version has on record, whether or not its kind of fact is part of the ontology. What a version says it states, and what a comparison of two versions lists as on record in one and not in the other._ |
| On Record Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “on record” được bật; trong mọi trường hợp còn lại, 0. | _Order 5. 1 when the fact is on record._ |
| Listed Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “listed” được bật; trong mọi trường hợp còn lại, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “in effect” được bật; trong mọi trường hợp còn lại, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “listed” được bật và cờ “in effect” không được bật; trong mọi trường hợp còn lại, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Đúng khi tất cả các điều kiện sau đều đúng: listed off unit là 1 và sort order là next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Giá trị tổng cộng của trường “fired in round1 unit” trên các firings liên quan đến statement đó. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round1 lớn hơn 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Giá trị tổng cộng của trường “fired in round2 unit” trên các firings liên quan đến statement đó. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round2 lớn hơn 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Giá trị tổng cộng của trường “fired in round3 unit” trên các firings liên quan đến statement đó. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round3 lớn hơn 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Đúng khi tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “in effect” không được bật. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “conclusion” được bật; trong mọi trường hợp còn lại, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Được xác định theo thứ tự ưu tiên: 0 nếu cờ “in effect” được bật; 1 nếu cờ “holds after round1” được bật; 2 nếu cờ “holds after round2” được bật; 3 nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isAncestorOf”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isParentOf”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isGrandparentOf”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “attends”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding attends link._ |
| House Number Value | Được xác định theo thứ tự ưu tiên: object value được diễn giải thành số nếu tất cả các điều kiện sau đều đúng: property là “houseNumber” và in effect unit là 1; trong mọi trường hợp còn lại, 0. | _The number this fact states of a house, when it is a house's number in effect (has the house number), else 0: what the world's next house number is worked out from. (VALUE reads the fact's text as its number, on every engine: rulebook-to-typescript translates it since 2026-12-25, and the OWL rules compute nothing for a text read as a number without it.)_ |
| First Round One Order Key | Giá trị nhỏ nhất của trường “round one order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “round one single fired unit”. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Được xác định theo thứ tự ưu tiên: sort order nếu cờ “in effect” được bật; 100000 cộng first round one order key nếu first round one order key lớn hơn 0; concluded round nhân 1000000 cộng sort order nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Giá trị nhỏ nhất của trường “order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “fired unit”. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Có cùng giá trị với trường “subject” của chính statement đó. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Được xác định theo thứ tự ưu tiên: “literal|”, tiếp theo là object value, tiếp theo là “|”, tiếp theo là property datatype nếu object thing để trống; trong mọi trường hợp còn lại, object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Lấy từ bản ghi liên kết qua trường “object thing”. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Được xác định theo thứ tự ưu tiên: “value” nếu object thing để trống; trong mọi trường hợp còn lại, object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The small label under a value node._ |
| Count of Violations As First | Giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Đúng khi ít nhất một trong các điều kiện sau đúng: count of violations as first lớn hơn 0 hoặc count of violations as second lớn hơn 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Giá trị tổng cộng của trường “pending unit” trên các firings liên quan đến statement đó. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Được xác định theo thứ tự ưu tiên: 1 nếu count of pending firings lớn hơn 0; trong mọi trường hợp còn lại, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Thuộc tính đã được định nghĩa. | _How the rule applies._ |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch._ |
| Target | Thuộc tính đã được định nghĩa. | _The fact this application concludes._ |
| First | Thuộc tính đã được định nghĩa. | _The premise._ |
| Second | Thuộc tính đã được định nghĩa. | _The second premise, for the property chain._ |
| Rule Enabled | Đúng khi bản ghi liên kết qua trường “rule” là “enabled”. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Lấy từ bản ghi liên kết qua trường “kind”. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Lấy từ bản ghi liên kết qua trường “kind”. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Lấy từ bản ghi liên kết qua trường “target”. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Lấy từ bản ghi liên kết qua trường “target”. | _Order 2. The concluded fact's property._ |
| Target Object Text | Lấy từ bản ghi liên kết qua trường “target”. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Đúng khi bản ghi liên kết qua trường “target” là “conclusion”. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Lấy từ bản ghi liên kết qua trường “target”. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Lấy từ bản ghi liên kết qua trường “target”. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Lấy từ bản ghi liên kết qua trường “target”. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Lấy từ bản ghi liên kết qua trường “first”. | _Order 3. The premise as the card quotes it._ |
| Second Words | Lấy từ bản ghi liên kết qua trường “second”. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Đúng khi bản ghi liên kết qua trường “first” là “in effect”. | _Order 4. Whether the premise is in effect._ |
| First Property | Lấy từ bản ghi liên kết qua trường “first”. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The premise property's range class._ |
| First Sort Order | Lấy từ bản ghi liên kết qua trường “first”. | _Order 1. The premise's list position._ |
| Second is in Effect | Đúng khi bản ghi liên kết qua trường “second” là “in effect”. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round1”. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round1”. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round2”. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round2”. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. | _Order 16. Whether the premise holds._ |
| Second Holds | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. | _Order 16. Whether the second premise holds._ |
| Target Holds | Đúng khi bản ghi liên kết qua trường “target” thỏa điều kiện “holds”. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Lấy từ bản ghi liên kết qua trường “target”. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Đúng khi bản ghi liên kết qua trường “target” là “out of ontology”. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Đúng khi tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật và cờ “target property is out of ontology” không được bật. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Lấy từ bản ghi liên kết qua trường “first”. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Lấy từ bản ghi liên kết qua trường “second”. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first is in effect” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second is in effect” được bật; trong mọi trường hợp còn lại, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round1” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round1” được bật; trong mọi trường hợp còn lại, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round2” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round2” được bật; trong mọi trường hợp còn lại, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: fired in round1 unit là 1 và second để trống; trong mọi trường hợp còn lại, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Được tính bằng first sort order nhân 10 cộng kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds” được bật; ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds” được bật; và cờ “target holds” không được bật; trong mọi trường hợp còn lại, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Có cùng giá trị với trường “fired in round3 unit” của chính firing đó. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Được xác định theo thứ tự ưu tiên: 1 nếu fired in round1 unit là 1; 2 nếu fired in round2 unit là 1; 3 nếu fired in round3 unit là 1; trong mọi trường hợp còn lại, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Được tính bằng round nhân 1000000000000000 cộng first snap position nhân 100000000 cộng kind sort order nhân 10000000 cộng 0 nếu second để trống, trong mọi trường hợp còn lại là second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Đúng khi tất cả các điều kiện sau đều đúng: fired unit là 1, cờ “target is conclusion” được bật và order key là target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Được xác định theo thứ tự ưu tiên: “Worked out by the ”, tiếp theo là kind wording, tiếp theo là “ from “”, tiếp theo là first words, tiếp theo là “””, tiếp theo là “ and “”, tiếp theo là second words, tiếp theo là “”” nếu ít nhất một trong các điều kiện sau đúng: kind là “chain” hoặc kind là “transitive”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has domain ”, tiếp theo là first property domain class, tiếp theo là “”” nếu kind là “domain”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has range ”, tiếp theo là first property range class, tiếp theo là “”” nếu kind là “range”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ is a subproperty of ”, tiếp theo là target property, tiếp theo là “””, tiếp theo là dấu chấm nếu cờ “chosen” được bật; trong mọi trường hợp còn lại, chuỗi rỗng. ⚠︎ máy móc <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Có cùng giá trị với trường “firing ID” của chính firing đó. | _Order 1. The application's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Thuộc tính đã được định nghĩa. | _The graph._ |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch._ |
| First | Thuộc tính đã được định nghĩa. | _The first link._ |
| Second | Thuộc tính đã được định nghĩa. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Đúng khi bản ghi liên kết qua trường “rule” là “enabled”. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. | _Order 16. Whether the first link holds._ |
| Second Holds | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. | _Order 16. Whether the second link holds._ |
| Subject Label | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The person recorded with both links._ |
| Object Label | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The other person._ |
| Second Object Label | Lấy từ bản ghi liên kết qua trường “second”. | _What the second fact links to: of two disjoint classes of one individual, the second class._ |
| First Property | Lấy từ bản ghi liên kết qua trường “first”. | _The kind of fact the first fact is._ |
| Second Property | Lấy từ bản ghi liên kết qua trường “second”. | _The kind of fact the second fact is._ |
| Is About Classes | Đúng khi tất cả các điều kiện sau đều đúng: first property có giá trị và first property là second property. | _TRUE when the check watches two classes of one individual (both facts say what it is: a house is no person), not two kinds of link between two things._ |
| Violation Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật, cờ “first holds” được bật và cờ “second holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Được xác định theo thứ tự ưu tiên: “Contradiction found. ”, tiếp theo là subject label, tiếp theo là “ is recorded as both ”, tiếp theo là object label, tiếp theo là “ and ”, tiếp theo là second object label, tiếp theo là “, which are disjoint. Check those facts and the selected disjoint rule.” nếu cờ “about classes” được bật, trong mọi trường hợp còn lại là “Contradiction found. ”, tiếp theo là subject label, tiếp theo là “ is recorded as both parent and spouse of ”, tiếp theo là object label, tiếp theo là “. Check those facts and the selected disjoint rule.” nếu violation unit là 1; trong mọi trường hợp còn lại, chuỗi rỗng. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Có cùng giá trị với trường “disjoint check ID” của chính disjoint check đó. | _Order 1. The check's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Thuộc tính đã được định nghĩa. | _The vocabulary's name._ |
| Namespace | Thuộc tính đã được định nghĩa. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Thuộc tính đã được định nghĩa. | _Where the vocabulary is described._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |
| Name | Có cùng giá trị với trường “label” của chính vocabulary đó. | _Order 1. The vocabulary's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Thuộc tính đã được định nghĩa. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Thuộc tính đã được định nghĩa. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Thuộc tính đã được định nghĩa. | _The outside vocabulary._ |
| Local Name | Thuộc tính đã được định nghĩa. | _The outside term's name within its vocabulary._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |
| Namespace | Lấy từ bản ghi liên kết qua trường “vocabulary”. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Lấy từ bản ghi liên kết qua trường “thing”. | _Order 1. The thing's name._ |
| Property Label | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's wording._ |
| Curie | Được tính bằng vocabulary, tiếp theo là “:”, tiếp theo là local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Được xác định theo thứ tự ưu tiên: property label nếu thing để trống; trong mọi trường hợp còn lại, thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Được tính bằng term label, tiếp theo là dấu cách, tiếp theo là relation, tiếp theo là dấu cách, tiếp theo là curie. | _Order 3. The link in words._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Thuộc tính đã được định nghĩa. | _The question in words._ |
| Subject | Thuộc tính đã được định nghĩa. | _What the question asks about._ |
| Property | Thuộc tính đã được định nghĩa. | _The link or kind asked about (isA for "is a")._ |
| Object | Thuộc tính đã được định nghĩa. | _The thing or class asked about._ |
| Expected | Thuộc tính đã được định nghĩa. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Thuộc tính đã được định nghĩa. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Thuộc tính đã được định nghĩa. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Thuộc tính đã được định nghĩa. | _The graph._ |
| Label | Thuộc tính đã được định nghĩa. | _The button's text._ |
| Note | Thuộc tính đã được định nghĩa. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position among the buttons._ |
| Button Group | Thuộc tính đã được định nghĩa. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Thuộc tính đã được định nghĩa. | _Drawn as the filled button._ |
| Fact Baseline | Thuộc tính đã được định nghĩa. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Thuộc tính đã được định nghĩa. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Thuộc tính đã được định nghĩa. | _Clears the selected node or line._ |
| Clears Form Message | Thuộc tính đã được định nghĩa. | _Clears the Add fact form's message._ |
| Everyone Leaves | Thuộc tính đã được định nghĩa. | _Every individual leaves the world when this scenario runs (the whole cast, as Leave world did); their facts go with them. Undo brings them back._ |
| Picks Default | Thuộc tính đã được định nghĩa. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full world and out of the others without anybody editing the others._ |
| Name | Có cùng giá trị với trường “label” của chính scenario đó. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Đúng khi bản ghi liên kết qua trường “graph” có “facts to add”. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Đúng khi ít nhất một trong các điều kiện sau đúng: fact baseline khác “next” hoặc cờ “graph has facts to add” được bật. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The button._ |
| Subject | Thuộc tính đã được định nghĩa. | _The subject whose facts change._ |
| Property | Thuộc tính đã được định nghĩa. | _The property whose facts change._ |
| Object Key | Thuộc tính đã được định nghĩa. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Thuộc tính đã được định nghĩa. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Thuộc tính đã được định nghĩa. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order of the change within the button._ |
| Name | Có cùng giá trị với trường “scenario fact change ID” của chính scenario fact change đó. | _Order 1. The change's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The button._ |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch._ |
| Is Enabled | Thuộc tính đã được định nghĩa. | _The state the button puts the switch in._ |
| Name | Có cùng giá trị với trường “scenario rule setting ID” của chính scenario rule setting đó. | _Order 1. The setting's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the world's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Thuộc tính đã được định nghĩa. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Thuộc tính đã được định nghĩa. | _The key of the pick, by its kind._ |
| Is on | Thuộc tính đã được định nghĩa. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Có cùng giá trị với trường “scenario pick ID” của chính scenario pick đó. | _Order 1. The row's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the world when a scenario runs. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The scenario._ |
| Thing | Thuộc tính đã được định nghĩa. | _The individual who leaves the world when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Có cùng giá trị với trường “scenario departure ID” của chính scenario departure đó. | _Order 1. The row's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Thuộc tính đã được định nghĩa. | _The layout: 'default' or 'subject-details'._ |
| Node Key | Thuộc tính đã được định nghĩa. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Thuộc tính đã được định nghĩa. | _Horizontal position._ |
| Y | Thuộc tính đã được định nghĩa. | _Vertical position._ |
| Name | Có cùng giá trị với trường “node layout ID” của chính node layout đó. | _Order 1. The position's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order in which slots are used._ |
| X | Thuộc tính đã được định nghĩa. | _Horizontal position._ |
| Y | Thuộc tính đã được định nghĩa. | _Vertical position._ |
| Name | Có cùng giá trị với trường “layout slot ID” của chính layout slot đó. | _Order 1. The slot's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Thuộc tính đã được định nghĩa. | _The string._ |
| Name | Có cùng giá trị với trường “page text ID” của chính page text đó. | _Order 1. The string's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **World Text** | The words of the pages that show the world (the street, the graph beside a stop, the world's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | Thuộc tính đã được định nghĩa. | _The string._ |
| Name | Có cùng giá trị với trường “world text ID” của chính world text đó. | _Order 1. The string's key._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Thuộc tính đã được định nghĩa. | _The engine's name in the switcher._ |
| Substrate | Thuộc tính đã được định nghĩa. | _The conformance harness's name for this substrate._ |
| Is Default | Thuộc tính đã được định nghĩa. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Thuộc tính đã được định nghĩa. | _What computes the page on this engine._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the switcher._ |
| Name | Có cùng giá trị với trường “label” của chính engine đó. | _Order 1. The engine's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Thuộc tính đã được định nghĩa. | _The tool's name._ |
| Adds | Thuộc tính đã được định nghĩa. | _What it adds, for this form of the rulebook._ |
| Href | Thuộc tính đã được định nghĩa. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Thuộc tính đã được định nghĩa. | _The link's text._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the panel._ |
| Form | Thuộc tính đã được định nghĩa. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Có cùng giá trị với trường “label” của chính rulebook tool đó. | _Order 1. The tool's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the world's graph on the right. | — |
| Number | Thuộc tính đã được định nghĩa. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Thuộc tính đã được định nghĩa. | _The stop's name._ |
| Chip Label | Thuộc tính đã được định nghĩa. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Thuộc tính đã được định nghĩa. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Thuộc tính đã được định nghĩa. | _What a reader can add at this stop._ |
| Editor Path | Thuộc tính đã được định nghĩa. | _The page of this app the stop shows on its left side: the stop's own editor. The world's graph is on the right of every stop._ |
| Form | Thuộc tính đã được định nghĩa. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Thuộc tính đã được định nghĩa. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Thuộc tính đã được định nghĩa. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the world's graph on the right is a graph of the same world._ |
| Name | Có cùng giá trị với trường “label” của chính stop đó. | _Order 1. The stop's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | Thuộc tính đã được định nghĩa. | _The group's heading in the street's settings._ |
| Description | Thuộc tính đã được định nghĩa. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order of the groups in the street's settings._ |
| Name | Có cùng giá trị với trường “label” của chính street feature group đó. | _Order 1. The group's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the world's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | Thuộc tính đã được định nghĩa. | _How the page words the drawing._ |
| Description | Thuộc tính đã được định nghĩa. | _What the street draws, in plain words, and which fact of the world it reads: the hover over the drawing's switch._ |
| Street Feature Group | Thuộc tính đã được định nghĩa. | _The group of the street's settings it is listed under._ |
| Switch Field | Thuộc tính đã được định nghĩa. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | Thuộc tính đã được định nghĩa. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the world's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the street's settings._ |
| Name | Có cùng giá trị với trường “label” của chính street feature đó. | _Order 1. The drawing, as the page words it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **World Template** | The worlds this platform ships with: each is a world file of the worlds folder (worlds/README.md says what a world file is), offered at home when a world is added. A world is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other world file can be dropped onto the home page. | — |
| Label | Thuộc tính đã được định nghĩa. | _The world's name, as home offers it._ |
| Description | Thuộc tính đã được định nghĩa. | _What the world is, in a sentence a person reads before picking it._ |
| File | Thuộc tính đã được định nghĩa. | _The world file, relative to the project's worlds folder._ |
| Is Default | Thuộc tính đã được định nghĩa. | _The world a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | Thuộc tính đã được định nghĩa. | _The world begins differently each time it is started: its file names a pool of people, and who is in the world and how they are related is drawn by chance._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position among the worlds offered._ |
| World Type | Thuộc tính đã được định nghĩa. | _The type of the open world the file holds: World (a world, reasoned over step by step while it is small), Administration (the platform's own catalog: visualizers, widgets, stories, engines) or Process (no street and no people as such: steps, the skills they need, which leads to which). A file that says no type is a Town._ |
| Name | Có cùng giá trị với trường “label” của chính world template đó. | _Order 1. The world's name._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Thuộc tính đã được định nghĩa. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Thuộc tính đã được định nghĩa. | _The name the version was saved under; blank when it was given none._ |
| Hash | Thuộc tính đã được định nghĩa. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Thuộc tính đã được định nghĩa. | _When the version was last saved: a Save of rows that a kept version already says saves that version again, so it is the newest._ |
| Base Number | Thuộc tính đã được định nghĩa. | _The version the rows were changed from when this one was saved._ |
| Engine | Thuộc tính đã được định nghĩa. | _The engine the world was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| World | Thuộc tính đã được định nghĩa. | _The world this is a version of (a Worlds row), when the site keeps worlds for the people who sign in: Number then counts within that world. Blank: a version of the site's own one world._ |
| Is Template | Thuộc tính đã được định nghĩa. | _Whether this version is offered to everybody as a template to start a new world from. Only an admin marks one._ |
| Set Aside At | Thuộc tính đã được định nghĩa. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Thuộc tính đã được định nghĩa. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Được tính bằng “v”, tiếp theo là number. | _Order 1. The version as the Versions page names it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the world: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Thuộc tính đã được định nghĩa. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Thuộc tính đã được định nghĩa. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Thuộc tính đã được định nghĩa. | _The order of this row inside its change._ |
| Table Name | Thuộc tính đã được định nghĩa. | _The table whose row was changed._ |
| Row Key | Thuộc tính đã được định nghĩa. | _The key of the row that was changed._ |
| Before JSON | Thuộc tính đã được định nghĩa. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Thuộc tính đã được định nghĩa. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Thuộc tính đã được định nghĩa. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Thuộc tính đã được định nghĩa. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Thuộc tính đã được định nghĩa. | _When the change was made._ |
| Name | Được tính bằng table name, tiếp theo là dấu cách, tiếp theo là row key. | _Order 1. The row as the list of edits names it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Thuộc tính đã được định nghĩa. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Thuộc tính đã được định nghĩa. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Thuộc tính đã được định nghĩa. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Thuộc tính đã được định nghĩa. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Thuộc tính đã được định nghĩa. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Thuộc tính đã được định nghĩa. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order in lists and reports._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Thuộc tính đã được định nghĩa. | _The table this field belongs to._ |
| Field Name | Thuộc tính đã được định nghĩa. | _The field name as it appears in the rulebook schema._ |
| Field Type | Thuộc tính đã được định nghĩa. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Thuộc tính đã được định nghĩa. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Thuộc tính đã được định nghĩa. | _True for the field that identifies a row of its table._ |
| Description | Thuộc tính đã được định nghĩa. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Thuộc tính đã được định nghĩa. | _Human-readable name shown in the editor._ |
| Description | Thuộc tính đã được định nghĩa. | _What this role is for and who typically holds it._ |
| Default CRUD | Thuộc tính đã được định nghĩa. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Thuộc tính đã được định nghĩa. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Thuộc tính đã được định nghĩa. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Thuộc tính đã được định nghĩa. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Thuộc tính đã được định nghĩa. | _The email address the user signs in with. Unique._ |
| Display Name | Thuộc tính đã được định nghĩa. | _Name shown in the application._ |
| ERB Role | Thuộc tính đã được định nghĩa. | _The role this user holds._ |
| External User ID | Thuộc tính đã được định nghĩa. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Thuộc tính đã được định nghĩa. | _False disables the account without deleting its history._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Thuộc tính đã được định nghĩa. | _The role this override belongs to._ |
| ERB Table | Thuộc tính đã được định nghĩa. | _The table being overridden._ |
| CRUD | Thuộc tính đã được định nghĩa. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Thuộc tính đã được định nghĩa. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Thuộc tính đã được định nghĩa. | _The role this override belongs to._ |
| ERB Field | Thuộc tính đã được định nghĩa. | _The field being overridden._ |
| CRUD | Thuộc tính đã được định nghĩa. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Thuộc tính đã được định nghĩa. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Thuộc tính đã được định nghĩa. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Thuộc tính đã được định nghĩa. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Thuộc tính đã được định nghĩa. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Thuộc tính đã được định nghĩa. | _What this variable represents and where its value ultimately comes from._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Thuộc tính đã được định nghĩa. | _Package name shown in the report._ |
| Description | Thuộc tính đã được định nghĩa. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Thuộc tính đã được định nghĩa. | _The build phase this package is mainly delivered in._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Thuộc tính đã được định nghĩa. | _Epic name shown in the report._ |
| Description | Thuộc tính đã được định nghĩa. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Thuộc tính đã được định nghĩa. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Thuộc tính đã được định nghĩa. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Thuộc tính đã được định nghĩa. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Thuộc tính đã được định nghĩa. | _The package this epic is sold as part of._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order within the package._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Thuộc tính đã được định nghĩa. | _Feature name._ |
| ERB Epic | Thuộc tính đã được định nghĩa. | _The epic this feature belongs to._ |
| ERB Package | Thuộc tính đã được định nghĩa. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order within the epic._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Thuộc tính đã được định nghĩa. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Thuộc tính đã được định nghĩa. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order from easiest to hardest._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Thuộc tính đã được định nghĩa. | _Discipline name._ |
| Share Percent | Thuộc tính đã được định nghĩa. | _Percentage of every price attributed to this discipline._ |
| Description | Thuộc tính đã được định nghĩa. | _What this discipline covers._ |
| Client Visible | Thuộc tính đã được định nghĩa. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Thuộc tính đã được định nghĩa. | _Ordinal of this phase in the plan._ |
| Title | Thuộc tính đã được định nghĩa. | _Phase name shown in the report._ |
| Description | Thuộc tính đã được định nghĩa. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Thuộc tính đã được định nghĩa. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Thuộc tính đã được định nghĩa. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Thuộc tính đã được định nghĩa. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Thuộc tính đã được định nghĩa. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Thuộc tính đã được định nghĩa. | _Planned duration in months._ |
| Phase Kind | Thuộc tính đã được định nghĩa. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Thuộc tính đã được định nghĩa. | _True for the single phase this document is asking for._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Thuộc tính đã được định nghĩa. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Thuộc tính đã được định nghĩa. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Thuộc tính đã được định nghĩa. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Thuộc tính đã được định nghĩa. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Thuộc tính đã được định nghĩa. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Thuộc tính đã được định nghĩa. | _The phase this story is delivered in._ |
| ERB Epic | Thuộc tính đã được định nghĩa. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Thuộc tính đã được định nghĩa. | _The feature this story implements._ |
| ERB Effort Class | Thuộc tính đã được định nghĩa. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Thuộc tính đã được định nghĩa. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Thuộc tính đã được định nghĩa. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Thuộc tính đã được định nghĩa. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Thuộc tính đã được định nghĩa. | _The note shown when the story needs new modelling._ |
| Roadblock | Thuộc tính đã được định nghĩa. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Thuộc tính đã được định nghĩa. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Thuộc tính đã được định nghĩa. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Thuộc tính đã được định nghĩa. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Thuộc tính đã được định nghĩa. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Thuộc tính đã được định nghĩa. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Thuộc tính đã được định nghĩa. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Thuộc tính đã được định nghĩa. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Thuộc tính đã được định nghĩa. | _The story this criterion belongs to._ |
| Criterion | Thuộc tính đã được định nghĩa. | _The testable statement._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _The order criteria are read in._ |
| Depends on Criterion | Thuộc tính đã được định nghĩa. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Thuộc tính đã được định nghĩa. | _True once the client has accepted this criterion as met._ |
| Accepted At | Thuộc tính đã được định nghĩa. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Thuộc tính đã được định nghĩa. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Thuộc tính đã được định nghĩa. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Thuộc tính đã được định nghĩa. | _Heading override; blank keeps the shipped heading._ |
| Body | Thuộc tính đã được định nghĩa. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Thuộc tính đã được định nghĩa. | _replace, append or prepend; default append._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order within a section key._ |
| Client Visible | Thuộc tính đã được định nghĩa. | _False hides this row from the client-facing document._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Thuộc tính đã được định nghĩa. | _When this status was recorded._ |
| ERB Build Phase | Thuộc tính đã được định nghĩa. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Thuộc tính đã được định nghĩa. | _How many stories were in scope._ |
| Criteria Total | Thuộc tính đã được định nghĩa. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Thuộc tính đã được định nghĩa. | _Of those, how many were accepted._ |
| Units Total | Thuộc tính đã được định nghĩa. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Thuộc tính đã được định nghĩa. | _Units of work accepted._ |
| Accepted Percent | Thuộc tính đã được định nghĩa. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Thuộc tính đã được định nghĩa. | _What changed, for example criterion acc-01-a accepted._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Thuộc tính đã được định nghĩa. | _The story that has the prerequisite._ |
| Depends on Story | Thuộc tính đã được định nghĩa. | _The story it needs first._ |
| Note | Thuộc tính đã được định nghĩa. | _Why the dependency exists, when it is not obvious._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Thuộc tính đã được định nghĩa. | _The line as the customer reads it._ |
| Description | Thuộc tính đã được định nghĩa. | _What it covers._ |
| Kind | Thuộc tính đã được định nghĩa. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Thuộc tính đã được định nghĩa. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Thuộc tính đã được định nghĩa. | _The amount of a fixed line._ |
| Percent | Thuộc tính đã được định nghĩa. | _The percent of a percent line, 0 to 100._ |
| Hours | Thuộc tính đã được định nghĩa. | _The hours of an hourly line._ |
| Hourly Rate | Thuộc tính đã được định nghĩa. | _The rate of an hourly line._ |
| Recurrence | Thuộc tính đã được định nghĩa. | _one-time, monthly or yearly._ |
| Yearly Amount | Thuộc tính đã được định nghĩa. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Thuộc tính đã được định nghĩa. | _True lets the customer leave the line out._ |
| Is Included by Default | Thuộc tính đã được định nghĩa. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Thuộc tính đã được định nghĩa. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Thuộc tính đã được định nghĩa. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Thuộc tính đã được định nghĩa. | _The tier as the customer reads it._ |
| Minimum Amount | Thuộc tính đã được định nghĩa. | _The discountable total at which the tier starts._ |
| Percent | Thuộc tính đã được định nghĩa. | _The discount, 0 to 100._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Thuộc tính đã được định nghĩa. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Thuộc tính đã được định nghĩa. | _How the app shows this person._ |
| App Role | Thuộc tính đã được định nghĩa. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Thuộc tính đã được định nghĩa. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Có cùng giá trị với trường “display name” của chính app user đó. | _Order 1. Display label for this person._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Thuộc tính đã được định nghĩa. | _How the app shows the role._ |
| Description | Thuộc tính đã được định nghĩa. | _What someone holding it does._ |
| Name | Có cùng giá trị với trường “title” của chính app role đó. | _Order 1. Display label for this role._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Thuộc tính đã được định nghĩa. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Thuộc tính đã được định nghĩa. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Thuộc tính đã được định nghĩa. | _The SQL._ |
| SQL Target | Thuộc tính đã được định nghĩa. | _Empty or Postgres._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **World** | A person's worlds (notes/service-plan.md). A world is a list of versions (RulebookVersions rows whose World is this row): each a snapshot of the whole world at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Có cùng giá trị với trường “label” của chính world đó. | _Order 1. The world as it is named._ |
| Label | Thuộc tính đã được định nghĩa. | _The world's name, as its owner sees it at home._ |
| App User | Thuộc tính đã được định nghĩa. | _The person whose world it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Thuộc tính đã được định nghĩa. | _When the world was made._ |
| Started From | Thuộc tính đã được định nghĩa. | _What the world was started from: the name of the template its first version was copied from._ |

## 2 Kiểu dữ kiện

- Mỗi **firing kind** tham chiếu đến đúng một **rule**
- Mỗi **thing** có thể tham chiếu đến một **portrait**
- Mỗi **portrait aliase** tham chiếu đến đúng một **portrait**
- Mỗi **property** có thể tham chiếu đến một **thing**
- Mỗi **property axiom** tham chiếu đến đúng một **firing kind**
- Mỗi **property axiom** tham chiếu đến đúng một **property**
- Mỗi **class definition** có thể tham chiếu đến một **property**
- Mỗi **statement** tham chiếu đến đúng một **graph**
- Mỗi **statement** tham chiếu đến đúng một **thing**
- Mỗi **statement** tham chiếu đến đúng một **property**
- Mỗi **firing** tham chiếu đến đúng một **firing kind**
- Mỗi **firing** tham chiếu đến đúng một **rule**
- Mỗi **firing** tham chiếu đến đúng một **statement**
- Mỗi **disjoint check** tham chiếu đến đúng một **graph**
- Mỗi **disjoint check** tham chiếu đến đúng một **rule**
- Mỗi **disjoint check** tham chiếu đến đúng một **statement**
- Mỗi **vocabulary link** có thể tham chiếu đến một **thing**
- Mỗi **vocabulary link** có thể tham chiếu đến một **property**
- Mỗi **vocabulary link** tham chiếu đến đúng một **vocabulary**
- Mỗi **competency question** tham chiếu đến đúng một **thing**
- Mỗi **competency question** tham chiếu đến đúng một **property**
- Mỗi **scenario** tham chiếu đến đúng một **graph**
- Mỗi **scenario fact change** tham chiếu đến đúng một **scenario**
- Mỗi **scenario fact change** tham chiếu đến đúng một **thing**
- Mỗi **scenario fact change** tham chiếu đến đúng một **property**
- Mỗi **scenario rule setting** tham chiếu đến đúng một **scenario**
- Mỗi **scenario rule setting** tham chiếu đến đúng một **rule**
- Mỗi **scenario pick** tham chiếu đến đúng một **scenario**
- Mỗi **scenario departure** tham chiếu đến đúng một **scenario**
- Mỗi **street feature** có thể tham chiếu đến một **street feature group**
- Mỗi **rulebook version** có thể tham chiếu đến một **engine**
- Mỗi **rulebook version** có thể tham chiếu đến một **world**
- Mỗi **ERB table** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB field** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB user** có thể tham chiếu đến một **ERB role**
- Mỗi **ERB role table permission** có thể tham chiếu đến một **ERB role**
- Mỗi **ERB role table permission** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB role field permission** có thể tham chiếu đến một **ERB role**
- Mỗi **ERB role field permission** có thể tham chiếu đến một **ERB field**
- Mỗi **ERB package** có thể tham chiếu đến một **ERB build phase**
- Mỗi **ERB epic** có thể tham chiếu đến một **ERB package**
- Mỗi **ERB feature** có thể tham chiếu đến một **ERB epic**
- Mỗi **ERB feature** có thể tham chiếu đến một **ERB package**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB build phase**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB epic**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB feature**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB effort class**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB user story**
- Mỗi **ERB acceptance criterion** có thể tham chiếu đến một **ERB user story**
- Mỗi **ERB acceptance criterion** có thể tham chiếu đến một **ERB acceptance criterion**
- Mỗi **ERB status snapshot** có thể tham chiếu đến một **ERB build phase**
- Mỗi **ERB story dependency** có thể tham chiếu đến một **ERB user story**
- Mỗi **app user** có thể tham chiếu đến một **app role**
- Mỗi **world** tham chiếu đến đúng một **app user**

## 3 Quy tắc tác nghiệp

_Quy tắc tác nghiệp nêu những điều mà doanh nghiệp **bắt buộc**, **nghiêm cấm** hoặc
khuyến nghị (**nên**). Quy tắc cấu trúc bắt nguồn từ các trường bắt buộc và khóa ngoại;
quy tắc ngữ nghĩa bắt nguồn từ bảng Constraints, mỗi quy tắc căn cứ vào một giá trị logic mà bộ quy tắc
đã tính sẵn (được tham chiếu chéo dưới dạng DR-N trong phần Quy tắc định nghĩa bên dưới)._

### Ràng buộc cấu trúc (từ lược đồ)

- Mỗi graph **phải** có label, literal quote, literal type marker, built in source text, user source text, no conclusions text, rounds, big school min size và street speed, đồng thời được ghi nhận rõ là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không và là “closed” hay không.
- Mỗi rule **phải** có label, explanation và sort order, đồng thời được ghi nhận rõ là “enabled” hay không và là “addition” hay không.
- Mỗi firing kind **phải** tham chiếu đến đúng một rule.
- Mỗi firing kind **phải** có wording và sort order.
- Mỗi thing **phải** có label, kind và sort order.
- Mỗi portrait **phải** có display name, page, image và sort order.
- Mỗi portrait aliase **phải** tham chiếu đến đúng một portrait.
- Mỗi property **phải** có label, property kind và sort order, đồng thời được ghi nhận rõ là “user addable” hay không, có “one current value” hay không, là “symmetric” hay không và là “transitive” hay không.
- Mỗi property axiom **phải** tham chiếu đến đúng một firing kind với vai trò kind.
- Mỗi property axiom **phải** tham chiếu đến đúng một property.
- Mỗi property axiom **phải** tham chiếu đến đúng một property với vai trò first.
- Mỗi class definition **phải** có label.
- Mỗi pick group **phải** có label, description và sort order.
- Mỗi pick link **phải** có from pick, relation và to pick, đồng thời được ghi nhận rõ là “required” hay không.
- Mỗi statement **phải** tham chiếu đến đúng một graph.
- Mỗi statement **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi statement **phải** tham chiếu đến đúng một property.
- Mỗi statement **phải** có activation seq và sort order, đồng thời được ghi nhận rõ là “listed” hay không, là “built in” hay không, là “detail” hay không và là “stated” hay không.
- Mỗi firing **phải** tham chiếu đến đúng một firing kind với vai trò kind.
- Mỗi firing **phải** tham chiếu đến đúng một rule.
- Mỗi firing **phải** tham chiếu đến đúng một statement với vai trò target.
- Mỗi firing **phải** tham chiếu đến đúng một statement với vai trò first.
- Mỗi disjoint check **phải** tham chiếu đến đúng một graph.
- Mỗi disjoint check **phải** tham chiếu đến đúng một rule.
- Mỗi disjoint check **phải** tham chiếu đến đúng một statement với vai trò first.
- Mỗi disjoint check **phải** tham chiếu đến đúng một statement với vai trò second.
- Mỗi vocabulary **phải** có label, namespace và sort order.
- Mỗi vocabulary link **phải** tham chiếu đến đúng một vocabulary.
- Mỗi vocabulary link **phải** có relation, local name và sort order.
- Mỗi competency question **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi competency question **phải** tham chiếu đến đúng một property.
- Mỗi competency question **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi competency question **phải** có question, expected, rules on, source và sort order.
- Mỗi scenario **phải** tham chiếu đến đúng một graph.
- Mỗi scenario **phải** có label, sort order, button group và fact baseline, đồng thời được ghi nhận rõ là “primary” hay không, thỏa điều kiện “clears selection” hay không, thỏa điều kiện “clears form message” hay không và là “everyone leaves” hay không.
- Mỗi scenario fact change **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario fact change **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi scenario fact change **phải** tham chiếu đến đúng một property.
- Mỗi scenario fact change **phải** có action và sort order, đồng thời được ghi nhận rõ thỏa điều kiện “adds to list” hay không.
- Mỗi scenario rule setting **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario rule setting **phải** tham chiếu đến đúng một rule.
- Mỗi scenario rule setting **phải** được ghi nhận rõ là “enabled” hay không.
- Mỗi scenario pick **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario pick **phải** có pick kind và pick, đồng thời được ghi nhận rõ là “on” hay không.
- Mỗi scenario departure **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario departure **phải** có thing.
- Mỗi node layout **phải** có layout, node key, x và y.
- Mỗi layout slot **phải** có sort order, x và y.
- Mỗi page text **phải** có text.
- Mỗi world text **phải** có text.
- Mỗi engine **phải** có label, substrate, description và sort order, đồng thời được ghi nhận rõ là “default” hay không.
- Mỗi rulebook tool **phải** có label, adds, sort order và form.
- Mỗi stop **phải** có number, label, chip label, shows, adds, editor path và form.
- Mỗi street feature group **phải** có label, description và sort order.
- Mỗi street feature **phải** có label, description, switch field và sort order.
- Mỗi world template **phải** có label, description, file, sort order và world type, đồng thời được ghi nhận rõ là “default” hay không và là “random” hay không.
- Mỗi app user **phải** có email address, đồng thời được ghi nhận rõ là “active” hay không.
- Mỗi ERB customization **phải** có name.
- Mỗi world **phải** tham chiếu đến đúng một app user.
- Mỗi world **phải** có label và created at.

## 4 Quy tắc định nghĩa

_Mọi phát biểu đều diễn đạt sự thật trong lĩnh vực nghiệp vụ; chúng không phải là
thủ tục, cũng không phải là mệnh lệnh. Tài liệu dùng “chỉ khi” thay cho “khi và chỉ khi” để một
điều kiện cần một chiều không bị hiểu nhầm thành một quan hệ tương đương. Nhãn
**⚠︎ máy móc** đánh dấu quy tắc có cách diễn đạt tất định, trung thành với công thức
nhưng còn vụng — đó là gợi ý cho một lượt biên tập lại (không bắt buộc) về sau, không phải là lỗi._

| ID | Quy tắc khai báo |
|----|------------------|
| **DR-1 Name** | Trường “name” của mỗi graph có cùng giá trị với trường “label” của chính graph đó. |
| **DR-2 Count of Stated Facts** | Trường “count of stated facts” của mỗi graph là giá trị tổng cộng của trường “in effect unit” trên các statements liên quan đến graph đó. |
| **DR-3 Count of Conclusions** | Trường “count of conclusions” của mỗi graph là giá trị tổng cộng của trường “conclusion unit” trên các statements liên quan đến graph đó. |
| **DR-4 Count of Violations** | Trường “count of violations” của mỗi graph là giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến graph đó. |
| **DR-5 Is Consistent** | Mỗi graph được coi là “consistent” nếu count of violations là 0. |
| **DR-6 Count of Pending Conclusions** | Trường “count of pending conclusions” của mỗi graph là giá trị tổng cộng của trường “pending unit” trên các statements liên quan đến graph đó. |
| **DR-7 Is Complete** | Mỗi graph được coi là “complete” nếu count of pending conclusions là 0. |
| **DR-8 Conclusions Message** | Trường “conclusions message” của mỗi graph được xác định theo thứ tự ưu tiên sau:<br>1. no conclusions text, nếu count of conclusions là 0;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-9 Count of Facts to Add** | Trường “count of facts to add” của mỗi graph là giá trị tổng cộng của trường “listed off unit” trên các statements liên quan đến graph đó. |
| **DR-10 Has Facts to Add** | Mỗi graph được coi là có “facts to add” nếu count of facts to add lớn hơn 0. |
| **DR-11 Next Fact Sort Order** | Trường “next fact sort order” của mỗi graph là giá trị nhỏ nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed off unit”. |
| **DR-12 Max Activation Seq** | Trường “max activation seq” của mỗi graph là giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến graph đó. |
| **DR-13 Next Activation Seq** | Trường “next activation seq” của mỗi graph được tính bằng max activation seq cộng 1. |
| **DR-14 Max Listed Sort Order** | Trường “max listed sort order” của mỗi graph là giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed unit”. |
| **DR-15 Next Listed Sort Order** | Trường “next listed sort order” của mỗi graph được tính bằng max listed sort order cộng 1. |
| **DR-16 Max Sort Order** | Trường “max sort order” của mỗi graph là giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó. |
| **DR-17 Max House Number** | Trường “max house number” của mỗi graph là giá trị lớn nhất của trường “house number value” trên các statements liên quan đến graph đó. |
| **DR-18 Next House Number** | Trường “next house number” của mỗi graph được tính bằng max house number nếu max house number lớn hơn 100, trong mọi trường hợp còn lại là 100 cộng 1. |
| **DR-19 Next Candidate Sort Order** | Trường “next candidate sort order” của mỗi graph được tính bằng max sort order cộng 1. |
| **DR-20 Name** | Trường “name” của mỗi rule có cùng giá trị với trường “label” của chính rule đó. |
| **DR-21 Name** | Trường “name” của mỗi firing kind có cùng giá trị với trường “wording” của chính firing kind đó. |
| **DR-22 Rule Enabled** | Trường “rule enabled” của mỗi firing kind có giá trị đúng khi bản ghi liên kết qua trường “rule” là “enabled”. |
| **DR-23 Portrait Name** | Trường “portrait name” của mỗi thing là trường “display name” của bản ghi liên kết qua trường “portrait”. |
| **DR-24 Portrait Page** | Trường “portrait page” của mỗi thing được lấy từ bản ghi liên kết qua trường “portrait”. |
| **DR-25 Portrait Image** | Trường “portrait image” của mỗi thing được lấy từ bản ghi liên kết qua trường “portrait”. |
| **DR-26 Name** | Trường “name” của mỗi thing có cùng giá trị với trường “label” của chính thing đó. |
| **DR-27 Node Key** | Trường “node key” của mỗi thing có cùng giá trị với trường “thing ID” của chính thing đó. |
| **DR-28 Count of Children** | Trường “count of children” của mỗi thing là giá trị tổng cộng của trường “parent unit” trên các statements liên quan đến thing đó. |
| **DR-29 Count of Grandchildren** | Trường “count of grandchildren” của mỗi thing là giá trị tổng cộng của trường “grandparent unit” trên các statements liên quan đến thing đó. |
| **DR-30 Count of Descendants** | Trường “count of descendants” của mỗi thing là giá trị tổng cộng của trường “ancestor unit” trên các statements liên quan đến thing đó. |
| **DR-31 Count As Place** | Trường “count as place” của mỗi thing là giá trị tổng cộng của trường “place unit” trên các statements liên quan đến thing đó. |
| **DR-32 Count As Subject** | Trường “count as subject” của mỗi thing là giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. |
| **DR-33 Count As Object** | Trường “count as object” của mỗi thing là giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. |
| **DR-34 Is in Graph** | Mỗi thing được coi là “in graph” nếu ít nhất một trong các điều kiện sau đúng: count as subject lớn hơn 0 hoặc count as object lớn hơn 0. |
| **DR-35 Node Kind** | Trường “node kind” của mỗi thing được xác định theo thứ tự ưu tiên sau:<br>1. chuỗi rỗng, nếu kind để trống;<br>2. “class”, nếu kind là “class”;<br>3. “place”, nếu count as place lớn hơn 0;<br>4. trong mọi trường hợp còn lại, “person”. |
| **DR-36 Name** | Trường “name” của mỗi portrait có cùng giá trị với trường “display name” của chính portrait đó. |
| **DR-37 Name** | Trường “name” của mỗi portrait aliase có cùng giá trị với trường “portrait alias ID” của chính portrait aliase đó. |
| **DR-38 Name** | Trường “name” của mỗi property có cùng giá trị với trường “label” của chính property đó. |
| **DR-39 Count of Stated Facts** | Trường “count of stated facts” của mỗi property là giá trị tổng cộng của trường “on record unit” trên các statements liên quan đến property đó. |
| **DR-40 Name** | Trường “name” của mỗi property axiom có cùng giá trị với trường “property axiom ID” của chính property axiom đó. |
| **DR-41 Name** | Trường “name” của mỗi class definition có cùng giá trị với trường “class definition ID” của chính class definition đó. |
| **DR-42 Name** | Trường “name” của mỗi pick group có cùng giá trị với trường “label” của chính pick group đó. |
| **DR-43 Name** | Trường “name” của mỗi pick link có cùng giá trị với trường “pick link ID” của chính pick link đó. |
| **DR-44 Subject Label** | Trường “subject label” của mỗi statement được lấy từ bản ghi liên kết qua trường “subject”. |
| **DR-45 Property Label** | Trường “property label” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-46 Object Label** | Trường “object label” của mỗi statement được lấy từ bản ghi liên kết qua trường “object thing”. |
| **DR-47 Property Datatype** | Trường “property datatype” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-48 Property Has One Current Value** | Trường “property has one current value” của mỗi statement có giá trị đúng khi bản ghi liên kết qua trường “property” có “one current value”. |
| **DR-49 Property is Out of Ontology** | Trường “property is out of ontology” của mỗi statement có giá trị đúng khi bản ghi liên kết qua trường “property” là “out of ontology”. |
| **DR-50 Property Domain Class** | Trường “property domain class” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-51 Property Range Class** | Trường “property range class” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-52 Literal Quote** | Trường “literal quote” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-53 Literal Type Marker** | Trường “literal type marker” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-54 Built in Source Text** | Trường “built in source text” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-55 User Source Text** | Trường “user source text” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-56 Next Fact Sort Order** | Trường “next fact sort order” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-57 Is Literal** | Mỗi statement được coi là “literal” nếu object thing để trống. |
| **DR-58 Object Text** | Trường “object text” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. object value, nếu object thing để trống;<br>2. trong mọi trường hợp còn lại, object label. |
| **DR-59 Name** | Trường “name” của mỗi statement được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là object text. |
| **DR-60 Words** | Trường “words” của mỗi statement được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là literal quote, tiếp theo là object value, tiếp theo là literal quote, tiếp theo là literal type marker, tiếp theo là property datatype nếu object thing để trống, trong mọi trường hợp còn lại là object label. ⚠︎ máy móc <!-- rulespeak:reword --> |
| **DR-61 Source** | Trường “source” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. built in source text, nếu cờ “built in” được bật;<br>2. trong mọi trường hợp còn lại, user source text. |
| **DR-62 Subject Property Key** | Trường “subject property key” của mỗi statement được tính bằng subject, tiếp theo là “|”, tiếp theo là property. |
| **DR-63 Latest Sibling Activation Seq** | Trường “latest sibling activation seq” của mỗi statement là giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến statement đó. |
| **DR-64 Is in Effect When Stated** | Mỗi statement được coi là “in effect when stated” nếu tất cả các điều kiện sau đều đúng: activation seq lớn hơn 0 và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. |
| **DR-65 Is in Effect** | Mỗi statement được coi là “in effect” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật; cờ “property is out of ontology” không được bật; và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. |
| **DR-66 Is on Record** | Mỗi statement được coi là “on record” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “in effect when stated” được bật. |
| **DR-67 On Record Unit** | Trường “on record unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “on record” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-68 Listed Unit** | Trường “listed unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “listed” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-69 In Effect Unit** | Trường “in effect unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “in effect” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-70 Listed Off Unit** | Trường “listed off unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “listed” được bật và cờ “in effect” không được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-71 Is Next to Add** | Mỗi statement được coi là “next to add” nếu tất cả các điều kiện sau đều đúng: listed off unit là 1 và sort order là next fact sort order. |
| **DR-72 Count of Firings in Round1** | Trường “count of firings in round1” của mỗi statement là giá trị tổng cộng của trường “fired in round1 unit” trên các firings liên quan đến statement đó. |
| **DR-73 Holds After Round1** | Mỗi statement được coi là thỏa điều kiện “holds after round1” nếu ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round1 lớn hơn 0. |
| **DR-74 Count of Firings in Round2** | Trường “count of firings in round2” của mỗi statement là giá trị tổng cộng của trường “fired in round2 unit” trên các firings liên quan đến statement đó. |
| **DR-75 Holds After Round2** | Mỗi statement được coi là thỏa điều kiện “holds after round2” nếu ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round2 lớn hơn 0. |
| **DR-76 Count of Firings in Round3** | Trường “count of firings in round3” của mỗi statement là giá trị tổng cộng của trường “fired in round3 unit” trên các firings liên quan đến statement đó. |
| **DR-77 Holds** | Mỗi statement được đánh dấu là “holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round3 lớn hơn 0. |
| **DR-78 Is Conclusion** | Mỗi statement được coi là “conclusion” nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “in effect” không được bật. |
| **DR-79 Holds Unit** | Trường “holds unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “holds” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-80 Conclusion Unit** | Trường “conclusion unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “conclusion” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-81 Concluded Round** | Trường “concluded round” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 0, nếu cờ “in effect” được bật;<br>2. 1, nếu cờ “holds after round1” được bật;<br>3. 2, nếu cờ “holds after round2” được bật;<br>4. 3, nếu cờ “holds” được bật;<br>5. trong mọi trường hợp còn lại, 0. |
| **DR-82 Ancestor Unit** | Trường “ancestor unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isAncestorOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-83 Parent Unit** | Trường “parent unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isParentOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-84 Grandparent Unit** | Trường “grandparent unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isGrandparentOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-85 Place Unit** | Trường “place unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “attends”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-86 House Number Value** | Trường “house number value” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. object value được diễn giải thành số, nếu tất cả các điều kiện sau đều đúng: property là “houseNumber” và in effect unit là 1;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-87 First Round One Order Key** | Trường “first round one order key” của mỗi statement là giá trị nhỏ nhất của trường “round one order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “round one single fired unit”. |
| **DR-88 Snap Position** | Trường “snap position” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. sort order, nếu cờ “in effect” được bật;<br>2. 100000 cộng first round one order key, nếu first round one order key lớn hơn 0;<br>3. concluded round nhân 1000000 cộng sort order, nếu cờ “holds” được bật;<br>4. trong mọi trường hợp còn lại, 0. |
| **DR-89 First Fired Order Key** | Trường “first fired order key” của mỗi statement là giá trị nhỏ nhất của trường “order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “fired unit”. |
| **DR-90 Subject Node Key** | Trường “subject node key” của mỗi statement có cùng giá trị với trường “subject” của chính statement đó. |
| **DR-91 Object Node Key** | Trường “object node key” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. “literal|”, tiếp theo là object value, tiếp theo là “|”, tiếp theo là property datatype, nếu object thing để trống;<br>2. trong mọi trường hợp còn lại, object thing. |
| **DR-92 Object Thing Node Kind** | Trường “object thing node kind” của mỗi statement được lấy từ bản ghi liên kết qua trường “object thing”. |
| **DR-93 Object Node Kind** | Trường “object node kind” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. “value”, nếu object thing để trống;<br>2. trong mọi trường hợp còn lại, object thing node kind. |
| **DR-94 Object Value Node Label** | Trường “object value node label” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-95 Count of Violations As First** | Trường “count of violations as first” của mỗi statement là giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. |
| **DR-96 Count of Violations As Second** | Trường “count of violations as second” của mỗi statement là giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. |
| **DR-97 Is in Contradiction** | Mỗi statement được coi là “in contradiction” nếu ít nhất một trong các điều kiện sau đúng: count of violations as first lớn hơn 0 hoặc count of violations as second lớn hơn 0. |
| **DR-98 Count of Pending Firings** | Trường “count of pending firings” của mỗi statement là giá trị tổng cộng của trường “pending unit” trên các firings liên quan đến statement đó. |
| **DR-99 Pending Unit** | Trường “pending unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu count of pending firings lớn hơn 0;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-100 Rule Enabled** | Trường “rule enabled” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “rule” là “enabled”. |
| **DR-101 Kind Wording** | Trường “kind wording” của mỗi firing được lấy từ bản ghi liên kết qua trường “kind”. |
| **DR-102 Kind Sort Order** | Trường “kind sort order” của mỗi firing được lấy từ bản ghi liên kết qua trường “kind”. |
| **DR-103 Target Subject Label** | Trường “target subject label” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-104 Target Property Label** | Trường “target property label” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-105 Target Object Text** | Trường “target object text” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-106 Target is Conclusion** | Trường “target is conclusion” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “target” là “conclusion”. |
| **DR-107 Target Subject Node Key** | Trường “target subject node key” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-108 Target Object Node Key** | Trường “target object node key” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-109 Target First Fired Order Key** | Trường “target first fired order key” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-110 First Words** | Trường “first words” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-111 Second Words** | Trường “second words” của mỗi firing được lấy từ bản ghi liên kết qua trường “second”. |
| **DR-112 First is in Effect** | Trường “first is in effect” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” là “in effect”. |
| **DR-113 First Property** | Trường “first property” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-114 First Property Domain Class** | Trường “first property domain class” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-115 First Property Range Class** | Trường “first property range class” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-116 First Sort Order** | Trường “first sort order” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-117 Second is in Effect** | Trường “second is in effect” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” là “in effect”. |
| **DR-118 First Holds After Round1** | Trường “first holds after round1” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round1”. |
| **DR-119 Second Holds After Round1** | Trường “second holds after round1” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round1”. |
| **DR-120 First Holds After Round2** | Trường “first holds after round2” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round2”. |
| **DR-121 Second Holds After Round2** | Trường “second holds after round2” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round2”. |
| **DR-122 First Holds** | Trường “first holds” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. |
| **DR-123 Second Holds** | Trường “second holds” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. |
| **DR-124 Target Holds** | Trường “target holds” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “target” thỏa điều kiện “holds”. |
| **DR-125 Target Property** | Trường “target property” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-126 Target Property is Out of Ontology** | Trường “target property is out of ontology” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “target” là “out of ontology”. |
| **DR-127 Applies** | Mỗi firing được đánh dấu là “applies” nếu tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật và cờ “target property is out of ontology” không được bật. |
| **DR-128 First Snap Position** | Trường “first snap position” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-129 Second Snap Position** | Trường “second snap position” của mỗi firing được lấy từ bản ghi liên kết qua trường “second”. |
| **DR-130 Fired in Round1 Unit** | Trường “fired in round1 unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first is in effect” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second is in effect” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-131 Fired in Round2 Unit** | Trường “fired in round2 unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round1” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round1” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-132 Fired in Round3 Unit** | Trường “fired in round3 unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round2” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round2” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-133 Round One Single Fired Unit** | Trường “round one single fired unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: fired in round1 unit là 1 và second để trống;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-134 Round One Order Key** | Trường “round one order key” của mỗi firing được tính bằng first sort order nhân 10 cộng kind sort order. |
| **DR-135 Pending Unit** | Trường “pending unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds” được bật; ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds” được bật; và cờ “target holds” không được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-136 Fired Unit** | Trường “fired unit” của mỗi firing có cùng giá trị với trường “fired in round3 unit” của chính firing đó. |
| **DR-137 Round** | Trường “round” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu fired in round1 unit là 1;<br>2. 2, nếu fired in round2 unit là 1;<br>3. 3, nếu fired in round3 unit là 1;<br>4. trong mọi trường hợp còn lại, 0. |
| **DR-138 Order Key** | Trường “order key” của mỗi firing được tính bằng round nhân 1000000000000000 cộng first snap position nhân 100000000 cộng kind sort order nhân 10000000 cộng 0 nếu second để trống, trong mọi trường hợp còn lại là second snap position. |
| **DR-139 Is Chosen** | Mỗi firing được coi là “chosen” nếu tất cả các điều kiện sau đều đúng: fired unit là 1, cờ “target is conclusion” được bật và order key là target first fired order key. |
| **DR-140 Card Text** | Trường “card text” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. “Worked out by the ”, tiếp theo là kind wording, tiếp theo là “ from “”, tiếp theo là first words, tiếp theo là “””, tiếp theo là “ and “”, tiếp theo là second words, tiếp theo là “”” nếu ít nhất một trong các điều kiện sau đúng: kind là “chain” hoặc kind là “transitive”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has domain ”, tiếp theo là first property domain class, tiếp theo là “”” nếu kind là “domain”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has range ”, tiếp theo là first property range class, tiếp theo là “”” nếu kind là “range”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ is a subproperty of ”, tiếp theo là target property, tiếp theo là “””, tiếp theo là dấu chấm, nếu cờ “chosen” được bật;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. ⚠︎ máy móc <!-- rulespeak:reword --> |
| **DR-141 Name** | Trường “name” của mỗi firing có cùng giá trị với trường “firing ID” của chính firing đó. |
| **DR-142 Rule Enabled** | Trường “rule enabled” của mỗi disjoint check có giá trị đúng khi bản ghi liên kết qua trường “rule” là “enabled”. |
| **DR-143 First Holds** | Trường “first holds” của mỗi disjoint check có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. |
| **DR-144 Second Holds** | Trường “second holds” của mỗi disjoint check có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. |
| **DR-145 Subject Label** | Trường “subject label” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-146 Object Label** | Trường “object label” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-147 Second Object Label** | Trường “second object label” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “second”. |
| **DR-148 First Property** | Trường “first property” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-149 Second Property** | Trường “second property” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “second”. |
| **DR-150 Is About Classes** | Mỗi disjoint check được coi là “about classes” nếu tất cả các điều kiện sau đều đúng: first property có giá trị và first property là second property. |
| **DR-151 Violation Unit** | Trường “violation unit” của mỗi disjoint check được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật, cờ “first holds” được bật và cờ “second holds” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-152 Alarm Text** | Trường “alarm text” của mỗi disjoint check được xác định theo thứ tự ưu tiên sau:<br>1. “Contradiction found. ”, tiếp theo là subject label, tiếp theo là “ is recorded as both ”, tiếp theo là object label, tiếp theo là “ and ”, tiếp theo là second object label, tiếp theo là “, which are disjoint. Check those facts and the selected disjoint rule.” nếu cờ “about classes” được bật, trong mọi trường hợp còn lại là “Contradiction found. ”, tiếp theo là subject label, tiếp theo là “ is recorded as both parent and spouse of ”, tiếp theo là object label, tiếp theo là “. Check those facts and the selected disjoint rule.”, nếu violation unit là 1;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-153 Name** | Trường “name” của mỗi disjoint check có cùng giá trị với trường “disjoint check ID” của chính disjoint check đó. |
| **DR-154 Name** | Trường “name” của mỗi vocabulary có cùng giá trị với trường “label” của chính vocabulary đó. |
| **DR-155 Namespace** | Trường “namespace” của mỗi vocabulary link được lấy từ bản ghi liên kết qua trường “vocabulary”. |
| **DR-156 Thing Label** | Trường “thing label” của mỗi vocabulary link được lấy từ bản ghi liên kết qua trường “thing”. |
| **DR-157 Property Label** | Trường “property label” của mỗi vocabulary link được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-158 Curie** | Trường “curie” của mỗi vocabulary link được tính bằng vocabulary, tiếp theo là “:”, tiếp theo là local name. |
| **DR-159 Term Label** | Trường “term label” của mỗi vocabulary link được xác định theo thứ tự ưu tiên sau:<br>1. property label, nếu thing để trống;<br>2. trong mọi trường hợp còn lại, thing label. |
| **DR-160 Name** | Trường “name” của mỗi vocabulary link được tính bằng term label, tiếp theo là dấu cách, tiếp theo là relation, tiếp theo là dấu cách, tiếp theo là curie. |
| **DR-161 Name** | Trường “name” của mỗi scenario có cùng giá trị với trường “label” của chính scenario đó. |
| **DR-162 Graph Has Facts to Add** | Trường “graph has facts to add” của mỗi scenario có giá trị đúng khi bản ghi liên kết qua trường “graph” có “facts to add”. |
| **DR-163 Is Available** | Mỗi scenario được coi là “available” nếu ít nhất một trong các điều kiện sau đúng: fact baseline khác “next” hoặc cờ “graph has facts to add” được bật. |
| **DR-164 Name** | Trường “name” của mỗi scenario fact change có cùng giá trị với trường “scenario fact change ID” của chính scenario fact change đó. |
| **DR-165 Name** | Trường “name” của mỗi scenario rule setting có cùng giá trị với trường “scenario rule setting ID” của chính scenario rule setting đó. |
| **DR-166 Name** | Trường “name” của mỗi scenario pick có cùng giá trị với trường “scenario pick ID” của chính scenario pick đó. |
| **DR-167 Name** | Trường “name” của mỗi scenario departure có cùng giá trị với trường “scenario departure ID” của chính scenario departure đó. |
| **DR-168 Name** | Trường “name” của mỗi node layout có cùng giá trị với trường “node layout ID” của chính node layout đó. |
| **DR-169 Name** | Trường “name” của mỗi layout slot có cùng giá trị với trường “layout slot ID” của chính layout slot đó. |
| **DR-170 Name** | Trường “name” của mỗi page text có cùng giá trị với trường “page text ID” của chính page text đó. |
| **DR-171 Name** | Trường “name” của mỗi world text có cùng giá trị với trường “world text ID” của chính world text đó. |
| **DR-172 Name** | Trường “name” của mỗi engine có cùng giá trị với trường “label” của chính engine đó. |
| **DR-173 Name** | Trường “name” của mỗi rulebook tool có cùng giá trị với trường “label” của chính rulebook tool đó. |
| **DR-174 Name** | Trường “name” của mỗi stop có cùng giá trị với trường “label” của chính stop đó. |
| **DR-175 Name** | Trường “name” của mỗi street feature group có cùng giá trị với trường “label” của chính street feature group đó. |
| **DR-176 Name** | Trường “name” của mỗi street feature có cùng giá trị với trường “label” của chính street feature đó. |
| **DR-177 Name** | Trường “name” của mỗi world template có cùng giá trị với trường “label” của chính world template đó. |
| **DR-178 Name** | Trường “name” của mỗi rulebook version được tính bằng “v”, tiếp theo là number. |
| **DR-179 Name** | Trường “name” của mỗi rulebook edit được tính bằng table name, tiếp theo là dấu cách, tiếp theo là row key. |
| **DR-180 Name** | Trường “name” của mỗi app user có cùng giá trị với trường “display name” của chính app user đó. |
| **DR-181 Name** | Trường “name” của mỗi app role có cùng giá trị với trường “title” của chính app role đó. |
| **DR-182 Name** | Trường “name” của mỗi world có cùng giá trị với trường “label” của chính world đó. |

## 5 Truy vết đến lược đồ

_Cột biểu thức là định nghĩa của quy tắc theo ký pháp Tài liệu —
cùng một logic mà bộ quy tắc lưu trữ, được viết cho người đọc nghiệp vụ._

| Phần tử lược đồ | Loại | Biểu thức |
|----------------|------|------------|
| **Graphs.Name** | công thức | `Label` |
| **Graphs.CountOfStatedFacts** | tổng hợp | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | tổng hợp | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | tổng hợp | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | công thức | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | tổng hợp | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | công thức | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | công thức | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | tổng hợp | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | công thức | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | tổng hợp | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | tổng hợp | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | công thức | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | tổng hợp | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | công thức | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | tổng hợp | `Max(Statements.SortOrder via Graph)` |
| **Graphs.MaxHouseNumber** | tổng hợp | `Max(Statements.HouseNumberValue via Graph)` |
| **Graphs.NextHouseNumber** | công thức | `If(MaxHouseNumber > 100, MaxHouseNumber, 100) + 1` |
| **Graphs.NextCandidateSortOrder** | công thức | `MaxSortOrder + 1` |
| **Rules.Name** | công thức | `Label` |
| **FiringKinds.Name** | công thức | `Wording` |
| **FiringKinds.RuleEnabled** | tra cứu | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | tra cứu | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | tra cứu | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | tra cứu | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | công thức | `Label` |
| **Things.NodeKey** | công thức | `ThingId` |
| **Things.CountOfChildren** | tổng hợp | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | tổng hợp | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | tổng hợp | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | tổng hợp | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | tổng hợp | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | tổng hợp | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | công thức | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | công thức | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | công thức | `DisplayName` |
| **PortraitAliases.Name** | công thức | `PortraitAliasId` |
| **Properties.Name** | công thức | `Label` |
| **Properties.CountOfStatedFacts** | tổng hợp | `Sum(Statements.OnRecordUnit via Property)` |
| **PropertyAxioms.Name** | công thức | `PropertyAxiomId` |
| **ClassDefinitions.Name** | công thức | `ClassDefinitionId` |
| **PickGroups.Name** | công thức | `Label` |
| **PickLinks.Name** | công thức | `PickLinkId` |
| **Statements.SubjectLabel** | tra cứu | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | tra cứu | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | tra cứu | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | tra cứu | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | tra cứu | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | tra cứu | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | tra cứu | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | tra cứu | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | tra cứu | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | tra cứu | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | tra cứu | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | tra cứu | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | tra cứu | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | công thức | `ObjectThing = ""` |
| **Statements.ObjectText** | công thức | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | công thức | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | công thức | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | công thức | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | công thức | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | tổng hợp | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | công thức | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | công thức | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsOnRecord** | công thức | `And(IsStated, IsInEffectWhenStated)` |
| **Statements.OnRecordUnit** | công thức | `If(IsOnRecord, 1, 0)` |
| **Statements.ListedUnit** | công thức | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | công thức | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | công thức | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | công thức | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | tổng hợp | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | công thức | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | tổng hợp | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | công thức | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | tổng hợp | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | công thức | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | công thức | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | công thức | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | công thức | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | công thức | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | công thức | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | công thức | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | công thức | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | công thức | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.HouseNumberValue** | công thức | `If(And(Property = "houseNumber", InEffectUnit = 1), Value(ObjectValue), 0)` |
| **Statements.FirstRoundOneOrderKey** | tổng hợp | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | công thức | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | tổng hợp | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | công thức | `Subject` |
| **Statements.ObjectNodeKey** | công thức | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | tra cứu | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | công thức | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | tra cứu | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | tổng hợp | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | tổng hợp | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | công thức | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | tổng hợp | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | công thức | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | tra cứu | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | tra cứu | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | tra cứu | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | tra cứu | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | tra cứu | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | tra cứu | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | tra cứu | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | tra cứu | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | tra cứu | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | tra cứu | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | tra cứu | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | tra cứu | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | tra cứu | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | tra cứu | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | tra cứu | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | tra cứu | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | tra cứu | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | tra cứu | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | tra cứu | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | tra cứu | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | tra cứu | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | tra cứu | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | tra cứu | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | tra cứu | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | tra cứu | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | tra cứu | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | tra cứu | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | công thức | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | tra cứu | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | tra cứu | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | công thức | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | công thức | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | công thức | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | công thức | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | công thức | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | công thức | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | công thức | `FiredInRound3Unit` |
| **Firings.Round** | công thức | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | công thức | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | công thức | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | công thức | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | công thức | `FiringId` |
| **DisjointChecks.RuleEnabled** | tra cứu | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | tra cứu | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | tra cứu | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | tra cứu | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | tra cứu | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.SecondObjectLabel** | tra cứu | `Lookup(Statements.ObjectLabel via Second)` |
| **DisjointChecks.FirstProperty** | tra cứu | `Lookup(Statements.Property via First)` |
| **DisjointChecks.SecondProperty** | tra cứu | `Lookup(Statements.Property via Second)` |
| **DisjointChecks.IsAboutClasses** | công thức | `And(FirstProperty <> "", FirstProperty = SecondProperty)` |
| **DisjointChecks.ViolationUnit** | công thức | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | công thức | `If(ViolationUnit = 1, If(IsAboutClasses, Concat("Contradiction found. ", SubjectLabel, " is recorded as both ", ObjectLabel, " and ", SecondObjectLabel, ", which are disjoint. Check those facts and the selected disjoint rule."), Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule.")), "")` |
| **DisjointChecks.Name** | công thức | `DisjointCheckId` |
| **Vocabularies.Name** | công thức | `Label` |
| **VocabularyLinks.Namespace** | tra cứu | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | tra cứu | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | tra cứu | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | công thức | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | công thức | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | công thức | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | công thức | `Label` |
| **Scenarios.GraphHasFactsToAdd** | tra cứu | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | công thức | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | công thức | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | công thức | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | công thức | `ScenarioPickId` |
| **ScenarioDepartures.Name** | công thức | `ScenarioDepartureId` |
| **NodeLayouts.Name** | công thức | `NodeLayoutId` |
| **LayoutSlots.Name** | công thức | `LayoutSlotId` |
| **PageTexts.Name** | công thức | `PageTextId` |
| **WorldTexts.Name** | công thức | `WorldTextId` |
| **Engines.Name** | công thức | `Label` |
| **RulebookTools.Name** | công thức | `Label` |
| **Stops.Name** | công thức | `Label` |
| **StreetFeatureGroups.Name** | công thức | `Label` |
| **StreetFeatures.Name** | công thức | `Label` |
| **WorldTemplates.Name** | công thức | `Label` |
| **RulebookVersions.Name** | công thức | `Concat("v", Number)` |
| **RulebookEdits.Name** | công thức | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | công thức | `DisplayName` |
| **AppRoles.Name** | công thức | `Title` |
| **Worlds.Name** | công thức | `Label` |

---

> **RuleSpeak®** — ký pháp quy tắc nghiệp vụ khai báo do **Ronald G. Ross** sáng tạo, theo quy ước **SBVR** — sắp ra mắt. Trong lúc đó, trang này hiển thị tài liệu thông thường. [www.RonRoss.info](https://www.RonRoss.info)
