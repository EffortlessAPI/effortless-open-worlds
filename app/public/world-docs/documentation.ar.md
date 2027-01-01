# 📘 Effortless Open Worlds, with a rulebook underneath — التوثيق

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> قواعد عمل تصريحية مستخرجة من دفتر القواعد. كل عبارة واردة أدناه تعبّر عن حقيقة
> في مجال العمل؛ فهي ليست إجراءً ولا أمرًا. صيغ دفتر القواعد هي المصدر الوحيد للحقيقة،
> وهذه الوثيقة قراءتها بلغة مبسّطة.

## 1 مفردات العمل

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | يتحدد وفق الأولوية: «individual ID» إذا تحقق أنّ حقل «label» فارغ؛ وفي سائر الحالات حقل «label». | _The individual's label, or its id when it has none._ |
| Label | سمة معرّفة. | _Its rdfs:label._ |
| Is Stated Bandstand | سمة معرّفة. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | سمة معرّفة. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | سمة معرّفة. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | سمة معرّفة. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | سمة معرّفة. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | سمة معرّفة. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | سمة معرّفة. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | سمة معرّفة. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | سمة معرّفة. | _Stated to be a Teacher (rdf:type)._ |
| See Also | سمة معرّفة. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | سمة معرّفة. | _hasFavoriteColor._ |
| Has Grade Level | سمة معرّفة. | _hasGradeLevel._ |
| Has Role | سمة معرّفة. | _hasRole._ |
| House Number | سمة معرّفة. | _houseNumber._ |
| Is Juggler | سمة معرّفة. | _isJuggler._ |
| On Street | سمة معرّفة. | _onStreet._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand class is in» مفعّلة وعلامة «stated bandstand» مفعّلة. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وحقل «attends as object count» أكبر من 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class School is part of the ontology._ |
| Is School | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated school» مفعّلة أو علامة «school by domain» مفعّلة. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «attends as subject count» أكبر من 0، أو حقل «has grade level» له قيمة، أو حقل «has role» له قيمة. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class Student is part of the ontology._ |
| Is Student | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated student» مفعّلة أو علامة «student by domain» مفعّلة. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | مأخوذ من السجل المرتبط عبر حقل «reasoning». | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «subject is student». | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «big school class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «big school count» لا يقل عن حقل «big school min size». | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «object is big school». | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «big school student class is in» مفعّلة وحقل «big school student count» أكبر من 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «school» مفعّلة. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class Building is part of the ontology._ |
| Is Building | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated building» مفعّلة أو علامة «building by subclass» مفعّلة. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home class is in» مفعّلة وعلامة «stated child at home» مفعّلة. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «child at home itself» مفعّلة. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» حائزًا على «no home stated class is in». | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «no home stated class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated has no home stated» مفعّلة أو علامة «has no home stated by subclass» مفعّلة. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | عدد سجلات «has home links» المرتبطة بسجل «individual» التي تحوز «home holds». | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | عدد سجلات «is ancestor of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «ancestor of holds». | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | عدد سجلات «is friend of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «friend of holds». | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | عدد سجلات «is parent of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «parent of holds». | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | عدد سجلات «is sibling of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «sibling of holds». | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | عدد سجلات «is spouse of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «spouse of holds». | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | عدد سجلات «is ancestor of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «ancestor of holds». | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | عدد سجلات «is friend of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «friend of holds». | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | عدد سجلات «is parent of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «parent of holds». | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «has home as subject count» أكبر من 0؛ أو حقل «is ancestor of as subject count» أكبر من 0؛ أو حقل «is friend of as subject count» أكبر من 0؛ أو حقل «is parent of as subject count» أكبر من 0؛ أو حقل «is sibling of as subject count» أكبر من 0؛ أو حقل «is spouse of as subject count» أكبر من 0؛ أو حقل «is ancestor of as object count» أكبر من 0؛ أو حقل «is friend of as object count» أكبر من 0؛ أو حقل «is parent of as object count» أكبر من 0؛ أو حقل «has favorite color» له قيمة؛ أو حقل «is juggler»، ثم نص فارغ له قيمة. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «child at home itself» مفعّلة. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «not a parent class is in» مفعّلة وعلامة «not a parent by subclass» مفعّلة. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «has no home stated itself» مفعّلة، أو علامة «not a parent itself» مفعّلة، أو علامة «student» مفعّلة. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class Person is part of the ontology._ |
| Is Person | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated person» مفعّلة، أو علامة «person by domain» مفعّلة، أو علامة «person by subclass» مفعّلة. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | عدد سجلات «has home links» المرتبطة بسجل «individual» التي تحوز «home holds». | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وحقل «has no home stated count» يساوي 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «no home stated class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «has no home stated itself» مفعّلة أو علامة «has no home stated by definition» مفعّلة. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | عدد سجلات «is parent of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «parent of holds». | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وحقل «not a parent count» يساوي 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «not a parent class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «not a parent itself» مفعّلة أو علامة «not a parent by definition» مفعّلة. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «has no home stated» مفعّلة وعلامة «not a parent» مفعّلة. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «child at home itself» مفعّلة أو علامة «child at home by definition» مفعّلة. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «empty building class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: علامة «building» مفعّلة وحقل «empty building count» يساوي 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | عدد سجلات «has home links» المرتبطة بسجل «individual» التي تحوز «home holds». | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | عدد سجلات «keeps house at links» المرتبطة بسجل «individual» التي تحقق شرط «keeps house at holds». | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | عدد سجلات «lives at links» المرتبطة بسجل «individual» التي تحقق شرط «lives at holds». | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | عدد سجلات «parent home links» المرتبطة بسجل «individual» التي تحمل علامة «parent home holds». | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | عدد سجلات «spouse home links» المرتبطة بسجل «individual» التي تحمل علامة «spouse home holds». | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «has home as object count» أكبر من 0، أو حقل «keeps house at as object count» أكبر من 0، أو حقل «lives at as object count» أكبر من 0، أو حقل «parent home as object count» أكبر من 0، أو حقل «spouse home as object count» أكبر من 0، أو حقل «house number» له قيمة، أو حقل «on street» له قيمة. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class House is part of the ontology._ |
| Is House | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «house class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated house» مفعّلة أو علامة «house by domain» مفعّلة. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «juggles class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: حقل «is juggler»، ثم نص فارغ له قيمة؛ وحقل «is juggler» يساوي صحيح. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher class is in» مفعّلة وعلامة «stated teacher» مفعّلة. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand» مفعّلة وعلامة «stated bandstand» غير مفعّلة. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وعلامة «stated building» غير مفعّلة. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home» مفعّلة وعلامة «stated child at home» غير مفعّلة. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «has no home stated» مفعّلة وعلامة «stated has no home stated» غير مفعّلة. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «house» مفعّلة وعلامة «stated house» غير مفعّلة. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وعلامة «stated person» غير مفعّلة. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وعلامة «stated school» غير مفعّلة. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student» مفعّلة وعلامة «stated student» غير مفعّلة. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher» مفعّلة وعلامة «stated teacher» غير مفعّلة. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «house» مفعّلة، وعلامة «person» مفعّلة. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated bandstand» مفعّلة وعلامة «bandstand class is in» مفعّلة. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated building» مفعّلة وعلامة «building class is in» مفعّلة. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated child at home» مفعّلة وعلامة «child at home class is in» مفعّلة. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated has no home stated» مفعّلة وعلامة «no home stated class is in» مفعّلة. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated house» مفعّلة وعلامة «house class is in» مفعّلة. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated person» مفعّلة وعلامة «person class is in» مفعّلة. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated school» مفعّلة وعلامة «school class is in» مفعّلة. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated student» مفعّلة وعلامة «student class is in» مفعّلة. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated teacher» مفعّلة وعلامة «teacher class is in» مفعّلة. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «bandstand concluded» مفعّلة، وعلامة «big school» مفعّلة، وعلامة «big school student» مفعّلة، وعلامة «building concluded» مفعّلة، وعلامة «child at home concluded» مفعّلة، وعلامة «empty building» مفعّلة، وعلامة «has no home stated concluded» مفعّلة، وعلامة «house concluded» مفعّلة، وعلامة «juggles» مفعّلة، وعلامة «not a parent» مفعّلة، وعلامة «person concluded» مفعّلة، وعلامة «school concluded» مفعّلة، وعلامة «student concluded» مفعّلة، وعلامة «teacher concluded» مفعّلة. | _How many conclusions are counted on this row._ |
| Contradiction Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «house and person» مفعّلة؛ وفي سائر الحالات 0. | _How many contradictions this row shows._ |
| Stated Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «stated bandstand and in» مفعّلة؛ وعلامة «stated building and in» مفعّلة؛ وعلامة «stated child at home and in» مفعّلة؛ وعلامة «stated has no home stated and in» مفعّلة؛ وعلامة «stated house and in» مفعّلة؛ وعلامة «stated person and in» مفعّلة؛ وعلامة «stated school and in» مفعّلة؛ وعلامة «stated student and in» مفعّلة؛ وعلامة «stated teacher and in» مفعّلة؛ وحقل «has favorite color» له قيمة؛ وحقل «has grade level» له قيمة؛ وحقل «has role» له قيمة؛ وحقل «house number» له قيمة؛ وحقل «is juggler»، ثم نص فارغ له قيمة؛ وحقل «on street» له قيمة. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is parent of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Is Stated As Inverse | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «child of is in». | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «parent of is in». | _Whether isParentOf is part of the ontology._ |
| Inverse is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds reversed» مفعّلة وعلامة «stated as inverse» غير مفعّلة. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | عدد سجلات «is spouse of links» المرتبطة بسجل «is parent of links». | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وحقل «is parent of meets is spouse of count» أكبر من 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is concluded reversed» مفعّلة وعلامة «parent of is concluded» مفعّلة. | _How many conclusions are counted on this row._ |
| Contradiction Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «parent of clashes is spouse of» مفعّلة؛ وفي سائر الحالات 0. | _How many contradictions this row shows._ |
| Stated Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is stated and in» مفعّلة وعلامة «parent of is stated and in» مفعّلة. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is friend of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «friend of is in». | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «friend of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | عدد سجلات «is friend of links» المرتبطة بسجل «is friend of links». | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «friend of stated here» مفعّلة أو حقل «is friend of from is friend of links reversed count» أكبر من 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «friend of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «friend of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «friend of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « has home »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» حائزًا على «home is in». | _Whether hasHome is part of the ontology._ |
| Has Home Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «home is in» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «home is in» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «home holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Has Home is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «home is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «home is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is spouse of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «spouse of is in». | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | عدد سجلات «is spouse of links» المرتبطة بسجل «is spouse of links». | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse of stated here» مفعّلة أو حقل «is spouse of from is spouse of links reversed count» أكبر من 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at a parent's home »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent home is in» مفعّلة. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | عدد سجلات «parent home paths» المرتبطة بسجل «parent home link». | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «parent home stated here» مفعّلة أو حقل «parent home from parent home paths count» أكبر من 0. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «parent home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent home holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent home is in» مفعّلة. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «parent home is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «parent home is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at their spouse's home »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse home is in» مفعّلة. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | عدد سجلات «spouse home paths» المرتبطة بسجل «spouse home link». | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse home stated here» مفعّلة أو حقل «spouse home from spouse home paths count» أكبر من 0. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse home holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse home is in» مفعّلة. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse home is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse home is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « attends »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether attends is part of the ontology._ |
| Attends Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | صحيح عندما يكون السجل المرتبط عبر حقل «subject» مصنّفًا على أنه «student». | _Whether the individual at Subject is a Student._ |
| Object is Big School | صحيح عندما يكون السجل المرتبط عبر حقل «object» مصنّفًا على أنه «big school». | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «attends holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Attends is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «attends is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «attends is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is ancestor of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | عدد سجلات «is parent of links» المرتبطة بسجل «is ancestor of links». | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «ancestor of stated here» مفعّلة أو حقل «is ancestor of from is parent of links count» أكبر من 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | سمة معرّفة. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | عدد سجلات «vw is ancestor of links closure where holds directly» المرتبطة بسجل «is ancestor of links». | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «is ancestor of reach count» أكبر من 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «ancestor of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «ancestor of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «ancestor of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « keeps house at »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «keeps house at is in» مفعّلة. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | عدد سجلات «has home links» المرتبطة بسجل «keeps house at link». | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | عدد سجلات «spouse home links» المرتبطة بسجل «keeps house at link». | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | عدد سجلات «spouse home paths» المرتبطة بسجل «keeps house at link». | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «keeps house at stated here» مفعّلة، أو حقل «keeps house at from has home links count» أكبر من 0، أو حقل «keeps house at from spouse home links count» أكبر من 0، أو حقل «keeps house at from spouse home paths count» أكبر من 0. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «keeps house at holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «keeps house at is in» مفعّلة. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «keeps house at is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «keeps house at is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is grandparent of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | عدد سجلات «is grandparent of paths» المرتبطة بسجل «is grandparent of links». | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «grandparent of stated here» مفعّلة أو حقل «is grandparent of from is grandparent of paths count» أكبر من 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «grandparent of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «grandparent of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «grandparent of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is sibling of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «sibling of is in». | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «sibling of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | عدد سجلات «is sibling of links» المرتبطة بسجل «is sibling of links». | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «sibling of stated here» مفعّلة أو حقل «is sibling of from is sibling of links reversed count» أكبر من 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «sibling of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «sibling of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «sibling of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | عدد سجلات «has home links» المرتبطة بسجل «lives at link». | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | عدد سجلات «keeps house at links» المرتبطة بسجل «lives at link». | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | عدد سجلات «parent home links» المرتبطة بسجل «lives at link». | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | عدد سجلات «parent home paths» المرتبطة بسجل «lives at link». | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | عدد سجلات «spouse home links» المرتبطة بسجل «lives at link». | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | عدد سجلات «spouse home paths» المرتبطة بسجل «lives at link». | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «lives at stated here» مفعّلة، أو حقل «lives at from has home links count» أكبر من 0، أو حقل «lives at from keeps house at links count» أكبر من 0، أو حقل «lives at from parent home links count» أكبر من 0، أو حقل «lives at from parent home paths count» أكبر من 0، أو حقل «lives at from spouse home links count» أكبر من 0، أو حقل «lives at from spouse home paths count» أكبر من 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «lives at holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Lives At is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «lives at is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «lives at is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches at »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches at is in» مفعّلة. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | عدد سجلات «teaches at paths» المرتبطة بسجل «teaches at link». | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «teaches at stated here» مفعّلة أو حقل «teaches at from teaches at paths count» أكبر من 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches at holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches at is in» مفعّلة. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «teaches at is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «teaches at is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is classmate of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «classmate of is in». | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «classmate of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | عدد سجلات «is classmate of links» المرتبطة بسجل «is classmate of links». | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «classmate of stated here» مفعّلة أو حقل «is classmate of from is classmate of links reversed count» أكبر من 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «classmate of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «classmate of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «classmate of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « plays at »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether playsAt is part of the ontology._ |
| Plays At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «plays at holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Plays At is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «plays at is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «plays at is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether teaches is part of the ontology._ |
| Teaches Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Teaches is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «teaches is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «teaches is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Table** | سجل «ERB table» يُعرّف بحقل «table name». | — |
| Table Name | سمة معرّفة. | — |
| Ontology Role | سمة معرّفة. | — |
| Ontology Label | سمة معرّفة. | — |
| Rdfs Label | سمة معرّفة. | — |
| Subject Field | سمة معرّفة. | — |
| Object Field | سمة معرّفة. | — |
| Value Field | سمة معرّفة. | — |
| Stated Field | سمة معرّفة. | — |
| Inverse Label | سمة معرّفة. | — |
| Inverse Rdfs Label | سمة معرّفة. | — |
| Inverse Stated Field | سمة معرّفة. | — |
| Is Symmetric | سمة معرّفة. | — |
| Is Transitive | سمة معرّفة. | — |
| Is Functional | سمة معرّفة. | — |
| Is Irreflexive | سمة معرّفة. | — |
| Is Asymmetric | سمة معرّفة. | — |
| Sub Property of | سمة معرّفة. | — |
| Disjoint With | سمة معرّفة. | — |
| Chain of | سمة معرّفة. | — |
| Chain From | سمة معرّفة. | — |
| Domain Class | سمة معرّفة. | — |
| Range Class | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Field** | سجل «ERB field» يُعرّف بحقل «ERB table». | — |
| ERB Table | سمة معرّفة. | — |
| Field Name | سمة معرّفة. | — |
| Ontology Role | سمة معرّفة. | — |
| Ontology Label | سمة معرّفة. | — |
| Type of | سمة معرّفة. | — |
| Rdfs Label | سمة معرّفة. | — |
| Disjoint Classes | سمة معرّفة. | — |
| Rows are Distinct | سمة معرّفة. | — |
| Is Functional | سمة معرّفة. | — |
| Is Symmetric | سمة معرّفة. | — |
| Is Transitive | سمة معرّفة. | — |
| Is Irreflexive | سمة معرّفة. | — |
| Is Asymmetric | سمة معرّفة. | — |
| Sub Property of | سمة معرّفة. | — |
| Disjoint With | سمة معرّفة. | — |
| Domain Class | سمة معرّفة. | — |
| Range Class | سمة معرّفة. | — |
| Intersection of | سمة معرّفة. | — |
| On Property | سمة معرّفة. | — |
| On Inverse | سمة معرّفة. | — |
| Has Value | سمة معرّفة. | — |
| Some Values From | سمة معرّفة. | — |
| Min Count | سمة معرّفة. | — |
| On Class | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | سمة معرّفة. | — |
| Predicate | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Object is Literal | سمة معرّفة. | — |
| Datatype | سمة معرّفة. | — |
| Turtle | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary** | سجل «vocabulary» يُعرّف بحقل «label». | — |
| Label | سمة معرّفة. | — |
| Namespace | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary Link** | سجل «vocabulary link» يُعرّف بحقل «thing». | — |
| Thing | سمة معرّفة. | — |
| Property | سمة معرّفة. | — |
| Relation | سمة معرّفة. | — |
| Vocabulary | سمة معرّفة. | — |
| Local Name | سمة معرّفة. | — |
| Outside Label | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | سمة معرّفة. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | سمة معرّفة. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | سمة معرّفة. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | سمة معرّفة. | _Property chain: a property follows from one link then another._ |
| Transitive is on | سمة معرّفة. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | سمة معرّفة. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | سمة معرّفة. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | سمة معرّفة. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | سمة معرّفة. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | سمة معرّفة. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | سمة معرّفة. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | سمة معرّفة. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | سمة معرّفة. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | سمة معرّفة. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | سمة معرّفة. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | سمة معرّفة. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | سمة معرّفة. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | سمة معرّفة. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | سمة معرّفة. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | سمة معرّفة. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | سمة معرّفة. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | سمة معرّفة. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | سمة معرّفة. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | سمة معرّفة. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | سمة معرّفة. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | سمة معرّفة. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | سمة معرّفة. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | سمة معرّفة. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | سمة معرّفة. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | سمة معرّفة. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | سمة معرّفة. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | سمة معرّفة. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | سمة معرّفة. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | سمة معرّفة. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | سمة معرّفة. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | سمة معرّفة. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | سمة معرّفة. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | سمة معرّفة. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | سمة معرّفة. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | سمة معرّفة. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | سمة معرّفة. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | سمة معرّفة. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | سمة معرّفة. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | يُحسب على النحو الآتي: حقل «clock instant» مضافًا إليه عدد الثواني من حقل «clock set at» إلى التاريخ والوقت الحاليان مضروبًا في حقل «clock speed» مقرّبًا إلى 0 من المنازل العشرية من الثواني إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «clock is running» مفعّلة وحقل «clock set at» له قيمة، وفي سائر الحالات حقل «clock instant» إذا تحقق أنّ حقل «clock instant» له قيمة، وفي سائر الحالات قيمة فارغة. ⚠︎ آلي <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | سمة معرّفة. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «has home links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «has home links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | مجموع قيم حقل «contradiction count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | مجموع قيم حقل «stated count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | مجموع قيم حقل «contradiction count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «keeps house at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «keeps house at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «parent home links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «parent home links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «spouse home links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «spouse home links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «teaches at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «teaches at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «bandstand». | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school». | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school student». | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «building». | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «child at home». | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «empty building». | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «has no home stated». | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «house». | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «juggles». | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «not a parent». | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person». | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school». | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «student». | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «teacher». | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | يُحسب على النحو الآتي: حقل «attends links stated count» زائد حقل «has home links stated count» زائد حقل «individuals stated count» زائد حقل «is ancestor of links stated count» زائد حقل «is classmate of links stated count» زائد حقل «is friend of links stated count» زائد حقل «is grandparent of links stated count» زائد حقل «is parent of links stated count» زائد حقل «is sibling of links stated count» زائد حقل «is spouse of links stated count» زائد حقل «keeps house at links stated count» زائد حقل «lives at links stated count» زائد حقل «parent home links stated count» زائد حقل «plays at links stated count» زائد حقل «spouse home links stated count» زائد حقل «teaches at links stated count» زائد حقل «teaches links stated count». | _How many facts are stated._ |
| Count of Conclusions | يُحسب على النحو الآتي: حقل «attends links conclusion count» زائد حقل «has home links conclusion count» زائد حقل «individuals conclusion count» زائد حقل «is ancestor of links conclusion count» زائد حقل «is classmate of links conclusion count» زائد حقل «is friend of links conclusion count» زائد حقل «is grandparent of links conclusion count» زائد حقل «is parent of links conclusion count» زائد حقل «is sibling of links conclusion count» زائد حقل «is spouse of links conclusion count» زائد حقل «keeps house at links conclusion count» زائد حقل «lives at links conclusion count» زائد حقل «parent home links conclusion count» زائد حقل «plays at links conclusion count» زائد حقل «spouse home links conclusion count» زائد حقل «teaches at links conclusion count» زائد حقل «teaches links conclusion count». | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | يُحسب على النحو الآتي: حقل «individuals contradiction count» زائد حقل «is parent of links contradiction count». | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | يُحسب على النحو الآتي: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of violations» يساوي 0. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | يُحسب على النحو الآتي: 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>بيانات توضيحية</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2027-01-01T20:17:13+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « is grandparent of »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes isParentOf true._ |
| Lower | سمة معرّفة. | _The row that makes isParentOf true._ |
| Path Start | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the isParentOf fact ends._ |
| Lower Start | حقل «subject» من السجل المرتبط عبر حقل «lower». | _Where the isParentOf fact begins._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «lower». | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» مصنّفًا على أنه «parent of holds». | _Whether the isParentOf fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» مصنّفًا على أنه «parent of holds». | _Whether the isParentOf fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «grandparent of is in» مفعّلة. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Middle Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path passes through._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « lives at their spouse's home »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes isSpouseOf true._ |
| Lower | سمة معرّفة. | _The row that makes hasHome true._ |
| Path Start | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the isSpouseOf fact ends._ |
| Lower Start | حقل «subject» من السجل المرتبط عبر حقل «lower». | _Where the hasHome fact begins._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «lower». | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» مصنّفًا على أنه «spouse of holds». | _Whether the isSpouseOf fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» حائزًا على «home holds». | _Whether the hasHome fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | صحيح عندما يكون السجل المرتبط عبر حقل «path start» مصنّفًا على أنه «has no home stated». | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة، وعلامة «start is has no home stated» مفعّلة. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «spouse home is in» مفعّلة. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Middle Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path passes through._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « lives at a parent's home »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes isChildOf true._ |
| Lower | سمة معرّفة. | _The row that makes keepsHouseAt true._ |
| Path Start | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the isChildOf fact ends._ |
| Lower Start | حقل «subject» من السجل المرتبط عبر حقل «lower». | _Where the keepsHouseAt fact begins._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «lower». | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» مصنّفًا على أنه «child of holds reversed». | _Whether the isChildOf fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» موسومًا بعلامة «keeps house at holds». | _Whether the keepsHouseAt fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | صحيح عندما يكون السجل المرتبط عبر حقل «path start» مصنّفًا على أنه «child at home». | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة، وعلامة «start is child at home» مفعّلة. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «parent home is in» مفعّلة. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «parent home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Middle Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path passes through._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « teaches at »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes teaches true._ |
| Lower | سمة معرّفة. | _The row that makes attends true._ |
| Path Start | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the teaches fact is said of._ |
| Middle | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the teaches fact ends._ |
| Lower Start | حقل «subject» من السجل المرتبط عبر حقل «lower». | _Where the attends fact begins._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «lower». | _Where the path ends: what the attends fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» موسومًا بعلامة «teaches holds». | _Whether the teaches fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» موسومًا بعلامة «attends holds». | _Whether the attends fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «teaches at is in» مفعّلة. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Middle Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path passes through._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | سمة معرّفة. | _link (a property's fact) or class (a membership)._ |
| Term | سمة معرّفة. | _The property or the class._ |
| Words | سمة معرّفة. | _The term in words: its label where the ontology gives one._ |
| Table Name | سمة معرّفة. | _The table whose rows are its facts: one row for each._ |
| Subject Field | سمة معرّفة. | _The field holding who the fact is said of._ |
| Object Field | سمة معرّفة. | _The field holding what it links to; none for a class._ |
| Holds Field | سمة معرّفة. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | سمة معرّفة. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | سمة معرّفة. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | سمة معرّفة. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | سمة معرّفة. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | سمة معرّفة. | _The property, the two properties or the two classes the check is about._ |
| Table Name | سمة معرّفة. | _The table whose rows can fail it._ |
| Subject Field | سمة معرّفة. | _The field holding the first individual._ |
| Object Field | سمة معرّفة. | _The field holding the second; none for classes._ |
| Flag Field | سمة معرّفة. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>بيانات توضيحية</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | سمة معرّفة. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | سمة معرّفة. | _The class._ |
| Terms | سمة معرّفة. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | سمة معرّفة. | _The table whose rows say it._ |
| Flag Field | سمة معرّفة. | _The yes/no field that is TRUE on a row that says it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | سمة معرّفة. | _What it says._ |
| Why | سمة معرّفة. | _Why no formula reads it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | سمة معرّفة. | _The class in words._ |
| Intersection of | سمة معرّفة. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | سمة معرّفة. | _The property the definition asks about._ |
| On Inverse | سمة معرّفة. | _TRUE when the property is read backwards._ |
| Has Value | سمة معرّفة. | _The value, or the individual, the property must have._ |
| Some Values From | سمة معرّفة. | _The class at least one of the property's values must be of._ |
| Min Count | سمة معرّفة. | _The least number of the property's values._ |
| Min Count From | سمة معرّفة. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | سمة معرّفة. | _The class the counted values must be of._ |
| Max Count | سمة معرّفة. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | سمة معرّفة. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | سمة معرّفة. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | سمة معرّفة. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | سمة معرّفة. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | سمة معرّفة. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | سمة معرّفة. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | سمة معرّفة. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 أنواع الحقائق

- كل سجل «**is parent of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is friend of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**has home link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is spouse of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**parent home link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**spouse home link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**attends link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is ancestor of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**keeps house at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is grandparent of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is sibling of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**lives at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**teaches at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is classmate of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**plays at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**teaches link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is grandparent of paths**» يجوز أن يشير إلى سجل «**is parent of links**» واحد
- كل سجل «**spouse home path**» يجوز أن يشير إلى سجل «**is spouse of links**» واحد
- كل سجل «**spouse home path**» يجوز أن يشير إلى سجل «**has home link**» واحد
- كل سجل «**parent home path**» يجوز أن يشير إلى سجل «**is parent of links**» واحد
- كل سجل «**parent home path**» يجوز أن يشير إلى سجل «**keeps house at link**» واحد
- كل سجل «**teaches at path**» يجوز أن يشير إلى سجل «**teaches link**» واحد
- كل سجل «**teaches at path**» يجوز أن يشير إلى سجل «**attends link**» واحد

## 2b قواعد قابلية الوصول

_قاعدة قابلية الوصول إغلاق متعدٍّ: علاقات لا تقوم مباشرةً فحسب، بل عبر أي سلسلة
من العلاقة نفسها. الحواف المصرّح بها هي المصدر الوحيد للحقيقة، أما الحواف المستنتجة
فهي نتائج لازمة عنها._

- **Is Ancestor of Closure** — يمكن الوصول إلى سجل «is ancestor of links» من سجل آخر عبر علاقة **is ancestor of**
  عندما يمكن بلوغ الثاني انطلاقًا من الأول باتباع حافة واحدة أو أكثر من حواف **is ancestor of**
  (من حقل «subject» إلى حقل «object»)، سواء كان ذلك مصرّحًا به مباشرةً أم متوصّلًا إليه بالتعدّي.
  - تكون الحافة **مصرّحًا بها** عندما توجد مباشرةً في سجلات «is ancestor of links»؛ وتكون **مستنتجة**
    عندما لا تنص عليها حافة مباشرة لكنها تنتج عن سلسلة من الحواف المصرّح بها.
  - **مسافة القفزات** لزوج قابل للوصول هي طول أقصر سلسلة من هذا النوع
    (1 للحافة المصرّح بها مباشرةً).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 القواعد التشغيلية

_لا توجد قواعد تشغيلية بعد. الحقول الإلزامية والمفاتيح الأجنبية تستتبع تلقائيًا قواعد بنيوية
من نوع `يجب أن`؛ ولإعلان التزامات دلالية (`يجب أن` / `يجب ألا` / `ينبغي أن`)، أضف جدول **Constraints** تشير صفوفه إلى
حقول محسوبة منطقية. راجع ملف README الخاص بالأداة لمعرفة الأعمدة المطلوبة._

## 4 القواعد التعريفية

_جميع العبارات تعبّر عن حقيقة في مجال العمل؛ فهي ليست إجراءات ولا أوامر.
يُتجنّب التعبير «إذا وفقط إذا» ويُستعمل «فقط إذا»، حتى لا تُحسب الضرورة في اتجاه واحد تكافؤًا.
وتدل شارة **⚠︎ آلي** على قاعدة صياغتها الحتمية أمينة لكنها متكلّفة —
فهي إشارة إلى إعادة صياغة اختيارية لاحقة، لا إلى عيب._

| المعرّف | القاعدة التصريحية |
|----|------------------|
| **DR-1 Name** | حقل «name» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «individual ID»، إذا تحقق أنّ حقل «label» فارغ؛<br>2. حقل «label»، في سائر الحالات. |
| **DR-2 Bandstand Class is in** | حقل «bandstand class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-3 Is Bandstand** | يُصنّف سجل «individual» على أنه «bandstand» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand class is in» مفعّلة وعلامة «stated bandstand» مفعّلة. |
| **DR-4 Attends As Object Count** | حقل «attends as object count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». |
| **DR-5 Domain Range is on** | حقل «domain range is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-6 Is School by Domain** | يُصنّف سجل «individual» على أنه «school by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وحقل «attends as object count» أكبر من 0. |
| **DR-7 School Class is in** | حقل «school class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-8 Is School** | يُصنّف سجل «individual» على أنه «school» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated school» مفعّلة أو علامة «school by domain» مفعّلة. |
| **DR-9 Attends As Subject Count** | حقل «attends as subject count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». |
| **DR-10 Is Student by Domain** | يُصنّف سجل «individual» على أنه «student by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «attends as subject count» أكبر من 0، أو حقل «has grade level» له قيمة، أو حقل «has role» له قيمة. |
| **DR-11 Student Class is in** | حقل «student class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-12 Is Student** | يُصنّف سجل «individual» على أنه «student» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated student» مفعّلة أو علامة «student by domain» مفعّلة. |
| **DR-13 Big School Min Size** | حقل «big school min size» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «reasoning». |
| **DR-14 Big School Count** | حقل «big school count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «subject is student». |
| **DR-15 Big School Class is in** | حقل «big school class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-16 Is Big School** | يُصنّف سجل «individual» على أنه «big school» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «big school class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «big school count» لا يقل عن حقل «big school min size». |
| **DR-17 Big School Student Count** | حقل «big school student count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «object is big school». |
| **DR-18 Big School Student Class is in** | حقل «big school student class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-19 Is Big School Student** | يُصنّف سجل «individual» على أنه «big school student» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «big school student class is in» مفعّلة وحقل «big school student count» أكبر من 0. |
| **DR-20 Subclass is on** | حقل «subclass is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-21 Is Building by Subclass** | يُصنّف سجل «individual» على أنه «building by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «school» مفعّلة. |
| **DR-22 Building Class is in** | حقل «building class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-23 Is Building** | يُصنّف سجل «individual» على أنه «building» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated building» مفعّلة أو علامة «building by subclass» مفعّلة. |
| **DR-24 Child At Home Class is in** | حقل «child at home class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-25 Is Child At Home Itself** | يُصنّف سجل «individual» على أنه «child at home itself» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home class is in» مفعّلة وعلامة «stated child at home» مفعّلة. |
| **DR-26 Is Has No Home Stated by Subclass** | يُصنّف سجل «individual» على أنه «has no home stated by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «child at home itself» مفعّلة. |
| **DR-27 Has No Home Stated Class is in** | حقل «has no home stated class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» حائزًا على «no home stated class is in». |
| **DR-28 Is Has No Home Stated Itself** | يُصنّف سجل «individual» على أنه «has no home stated itself» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «no home stated class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated has no home stated» مفعّلة أو علامة «has no home stated by subclass» مفعّلة. |
| **DR-29 Has Home As Subject Count** | حقل «has home as subject count» في سجل «individual» هو عدد سجلات «has home links» المرتبطة بسجل «individual» التي تحوز «home holds». |
| **DR-30 Is Ancestor of As Subject Count** | حقل «is ancestor of as subject count» في سجل «individual» هو عدد سجلات «is ancestor of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «ancestor of holds». |
| **DR-31 Is Friend of As Subject Count** | حقل «is friend of as subject count» في سجل «individual» هو عدد سجلات «is friend of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «friend of holds». |
| **DR-32 Is Parent of As Subject Count** | حقل «is parent of as subject count» في سجل «individual» هو عدد سجلات «is parent of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «parent of holds». |
| **DR-33 Is Sibling of As Subject Count** | حقل «is sibling of as subject count» في سجل «individual» هو عدد سجلات «is sibling of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «sibling of holds». |
| **DR-34 Is Spouse of As Subject Count** | حقل «is spouse of as subject count» في سجل «individual» هو عدد سجلات «is spouse of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «spouse of holds». |
| **DR-35 Is Ancestor of As Object Count** | حقل «is ancestor of as object count» في سجل «individual» هو عدد سجلات «is ancestor of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «ancestor of holds». |
| **DR-36 Is Friend of As Object Count** | حقل «is friend of as object count» في سجل «individual» هو عدد سجلات «is friend of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «friend of holds». |
| **DR-37 Is Parent of As Object Count** | حقل «is parent of as object count» في سجل «individual» هو عدد سجلات «is parent of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «parent of holds». |
| **DR-38 Is Person by Domain** | يُصنّف سجل «individual» على أنه «person by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «has home as subject count» أكبر من 0؛ أو حقل «is ancestor of as subject count» أكبر من 0؛ أو حقل «is friend of as subject count» أكبر من 0؛ أو حقل «is parent of as subject count» أكبر من 0؛ أو حقل «is sibling of as subject count» أكبر من 0؛ أو حقل «is spouse of as subject count» أكبر من 0؛ أو حقل «is ancestor of as object count» أكبر من 0؛ أو حقل «is friend of as object count» أكبر من 0؛ أو حقل «is parent of as object count» أكبر من 0؛ أو حقل «has favorite color» له قيمة؛ أو حقل «is juggler»، ثم نص فارغ له قيمة. |
| **DR-39 Is Not a Parent by Subclass** | يُصنّف سجل «individual» على أنه «not a parent by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «child at home itself» مفعّلة. |
| **DR-40 Not a Parent Class is in** | حقل «not a parent class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-41 Is Not a Parent Itself** | يُصنّف سجل «individual» على أنه «not a parent itself» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «not a parent class is in» مفعّلة وعلامة «not a parent by subclass» مفعّلة. |
| **DR-42 Is Person by Subclass** | يُصنّف سجل «individual» على أنه «person by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «has no home stated itself» مفعّلة، أو علامة «not a parent itself» مفعّلة، أو علامة «student» مفعّلة. |
| **DR-43 Person Class is in** | حقل «person class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-44 Is Person** | يُصنّف سجل «individual» على أنه «person» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated person» مفعّلة، أو علامة «person by domain» مفعّلة، أو علامة «person by subclass» مفعّلة. |
| **DR-45 Has No Home Stated Count** | حقل «has no home stated count» في سجل «individual» هو عدد سجلات «has home links» المرتبطة بسجل «individual» التي تحوز «home holds». |
| **DR-46 Is Has No Home Stated by Definition** | يُصنّف سجل «individual» على أنه «has no home stated by definition» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وحقل «has no home stated count» يساوي 0. |
| **DR-47 Is Has No Home Stated** | يُصنّف سجل «individual» على أنه «has no home stated» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «no home stated class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «has no home stated itself» مفعّلة أو علامة «has no home stated by definition» مفعّلة. |
| **DR-48 Not a Parent Count** | حقل «not a parent count» في سجل «individual» هو عدد سجلات «is parent of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «parent of holds». |
| **DR-49 Is Not a Parent by Definition** | يُصنّف سجل «individual» على أنه «not a parent by definition» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وحقل «not a parent count» يساوي 0. |
| **DR-50 Is Not a Parent** | يُصنّف سجل «individual» على أنه «not a parent» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «not a parent class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «not a parent itself» مفعّلة أو علامة «not a parent by definition» مفعّلة. |
| **DR-51 Is Child At Home by Definition** | يُصنّف سجل «individual» على أنه «child at home by definition» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «has no home stated» مفعّلة وعلامة «not a parent» مفعّلة. |
| **DR-52 Is Child At Home** | يُصنّف سجل «individual» على أنه «child at home» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «child at home itself» مفعّلة أو علامة «child at home by definition» مفعّلة. |
| **DR-53 Empty Building Count** | حقل «empty building count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». |
| **DR-54 Empty Building Class is in** | حقل «empty building class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-55 Is Empty Building** | يُصنّف سجل «individual» على أنه «empty building» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «empty building class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: علامة «building» مفعّلة وحقل «empty building count» يساوي 0. |
| **DR-56 Has Home As Object Count** | حقل «has home as object count» في سجل «individual» هو عدد سجلات «has home links» المرتبطة بسجل «individual» التي تحوز «home holds». |
| **DR-57 Keeps House At As Object Count** | حقل «keeps house at as object count» في سجل «individual» هو عدد سجلات «keeps house at links» المرتبطة بسجل «individual» التي تحقق شرط «keeps house at holds». |
| **DR-58 Lives At As Object Count** | حقل «lives at as object count» في سجل «individual» هو عدد سجلات «lives at links» المرتبطة بسجل «individual» التي تحقق شرط «lives at holds». |
| **DR-59 Parent Home As Object Count** | حقل «parent home as object count» في سجل «individual» هو عدد سجلات «parent home links» المرتبطة بسجل «individual» التي تحمل علامة «parent home holds». |
| **DR-60 Spouse Home As Object Count** | حقل «spouse home as object count» في سجل «individual» هو عدد سجلات «spouse home links» المرتبطة بسجل «individual» التي تحمل علامة «spouse home holds». |
| **DR-61 Is House by Domain** | يُصنّف سجل «individual» على أنه «house by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «has home as object count» أكبر من 0، أو حقل «keeps house at as object count» أكبر من 0، أو حقل «lives at as object count» أكبر من 0، أو حقل «parent home as object count» أكبر من 0، أو حقل «spouse home as object count» أكبر من 0، أو حقل «house number» له قيمة، أو حقل «on street» له قيمة. |
| **DR-62 House Class is in** | حقل «house class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-63 Is House** | يُصنّف سجل «individual» على أنه «house» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «house class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated house» مفعّلة أو علامة «house by domain» مفعّلة. |
| **DR-64 Juggles Class is in** | حقل «juggles class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-65 Is Juggles** | يُصنّف سجل «individual» على أنه «juggles» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «juggles class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: حقل «is juggler»، ثم نص فارغ له قيمة؛ وحقل «is juggler» يساوي صحيح. |
| **DR-66 Teacher Class is in** | حقل «teacher class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-67 Is Teacher** | يُصنّف سجل «individual» على أنه «teacher» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher class is in» مفعّلة وعلامة «stated teacher» مفعّلة. |
| **DR-68 Is Bandstand Concluded** | يُصنّف سجل «individual» على أنه «bandstand concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand» مفعّلة وعلامة «stated bandstand» غير مفعّلة. |
| **DR-69 Is Building Concluded** | يُصنّف سجل «individual» على أنه «building concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وعلامة «stated building» غير مفعّلة. |
| **DR-70 Is Child At Home Concluded** | يُصنّف سجل «individual» على أنه «child at home concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home» مفعّلة وعلامة «stated child at home» غير مفعّلة. |
| **DR-71 Is Has No Home Stated Concluded** | يُصنّف سجل «individual» على أنه «has no home stated concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «has no home stated» مفعّلة وعلامة «stated has no home stated» غير مفعّلة. |
| **DR-72 Is House Concluded** | يُصنّف سجل «individual» على أنه «house concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «house» مفعّلة وعلامة «stated house» غير مفعّلة. |
| **DR-73 Is Person Concluded** | يُصنّف سجل «individual» على أنه «person concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وعلامة «stated person» غير مفعّلة. |
| **DR-74 Is School Concluded** | يُصنّف سجل «individual» على أنه «school concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وعلامة «stated school» غير مفعّلة. |
| **DR-75 Is Student Concluded** | يُصنّف سجل «individual» على أنه «student concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student» مفعّلة وعلامة «stated student» غير مفعّلة. |
| **DR-76 Is Teacher Concluded** | يُصنّف سجل «individual» على أنه «teacher concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher» مفعّلة وعلامة «stated teacher» غير مفعّلة. |
| **DR-77 Disjoint is on** | حقل «disjoint is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-78 Is House and Person** | يُصنّف سجل «individual» على أنه «house and person» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «house» مفعّلة، وعلامة «person» مفعّلة. |
| **DR-79 Is Stated Bandstand and in** | يُصنّف سجل «individual» على أنه «stated bandstand and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated bandstand» مفعّلة وعلامة «bandstand class is in» مفعّلة. |
| **DR-80 Is Stated Building and in** | يُصنّف سجل «individual» على أنه «stated building and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated building» مفعّلة وعلامة «building class is in» مفعّلة. |
| **DR-81 Is Stated Child At Home and in** | يُصنّف سجل «individual» على أنه «stated child at home and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated child at home» مفعّلة وعلامة «child at home class is in» مفعّلة. |
| **DR-82 Is Stated Has No Home Stated and in** | يُصنّف سجل «individual» على أنه «stated has no home stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated has no home stated» مفعّلة وعلامة «no home stated class is in» مفعّلة. |
| **DR-83 Is Stated House and in** | يُصنّف سجل «individual» على أنه «stated house and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated house» مفعّلة وعلامة «house class is in» مفعّلة. |
| **DR-84 Is Stated Person and in** | يُصنّف سجل «individual» على أنه «stated person and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated person» مفعّلة وعلامة «person class is in» مفعّلة. |
| **DR-85 Is Stated School and in** | يُصنّف سجل «individual» على أنه «stated school and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated school» مفعّلة وعلامة «school class is in» مفعّلة. |
| **DR-86 Is Stated Student and in** | يُصنّف سجل «individual» على أنه «stated student and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated student» مفعّلة وعلامة «student class is in» مفعّلة. |
| **DR-87 Is Stated Teacher and in** | يُصنّف سجل «individual» على أنه «stated teacher and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated teacher» مفعّلة وعلامة «teacher class is in» مفعّلة. |
| **DR-88 Conclusion Count** | حقل «conclusion count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «bandstand concluded» مفعّلة، وعلامة «big school» مفعّلة، وعلامة «big school student» مفعّلة، وعلامة «building concluded» مفعّلة، وعلامة «child at home concluded» مفعّلة، وعلامة «empty building» مفعّلة، وعلامة «has no home stated concluded» مفعّلة، وعلامة «house concluded» مفعّلة، وعلامة «juggles» مفعّلة، وعلامة «not a parent» مفعّلة، وعلامة «person concluded» مفعّلة، وعلامة «school concluded» مفعّلة، وعلامة «student concluded» مفعّلة، وعلامة «teacher concluded» مفعّلة. |
| **DR-89 Contradiction Count** | حقل «contradiction count» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «house and person» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-90 Stated Count** | حقل «stated count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «stated bandstand and in» مفعّلة؛ وعلامة «stated building and in» مفعّلة؛ وعلامة «stated child at home and in» مفعّلة؛ وعلامة «stated has no home stated and in» مفعّلة؛ وعلامة «stated house and in» مفعّلة؛ وعلامة «stated person and in» مفعّلة؛ وعلامة «stated school and in» مفعّلة؛ وعلامة «stated student and in» مفعّلة؛ وعلامة «stated teacher and in» مفعّلة؛ وحقل «has favorite color» له قيمة؛ وحقل «has grade level» له قيمة؛ وحقل «has role» له قيمة؛ وحقل «house number» له قيمة؛ وحقل «is juggler»، ثم نص فارغ له قيمة؛ وحقل «on street» له قيمة. |
| **DR-91 Name** | حقل «name» في سجل «is parent of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is parent of »، ثم حقل «object label». |
| **DR-92 Is Child of is in** | حقل «is child of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «child of is in». |
| **DR-93 Is Parent of is in** | حقل «is parent of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «parent of is in». |
| **DR-94 Inverse is on** | حقل «inverse is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-95 Is Child of Holds Reversed** | يُصنّف سجل «is parent of links» على أنه «child of holds reversed» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. |
| **DR-96 Is Parent of Holds** | يُصنّف سجل «is parent of links» على أنه «parent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-97 Is Ancestor of is in** | حقل «is ancestor of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». |
| **DR-98 Subproperty is on** | حقل «subproperty is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-99 Is Ancestor of Holds** | يُصنّف سجل «is parent of links» على أنه «ancestor of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-100 Is Child of is Concluded Reversed** | يُصنّف سجل «is parent of links» على أنه «child of is concluded reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds reversed» مفعّلة وعلامة «stated as inverse» غير مفعّلة. |
| **DR-101 Is Parent of is Concluded** | يُصنّف سجل «is parent of links» على أنه «parent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-102 Is Parent of Meets is Spouse of Count** | حقل «is parent of meets is spouse of count» في سجل «is parent of links» هو عدد سجلات «is spouse of links» المرتبطة بسجل «is parent of links». |
| **DR-103 Disjoint is on** | حقل «disjoint is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-104 Is Parent of Clashes is Spouse of** | يُصنّف سجل «is parent of links» على أنه «parent of clashes is spouse of» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وحقل «is parent of meets is spouse of count» أكبر من 0. |
| **DR-105 Subject Label** | حقل «subject label» في سجل «is parent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-106 Object Label** | حقل «object label» في سجل «is parent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-107 Is Child of is Stated and in** | يُصنّف سجل «is parent of links» على أنه «child of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. |
| **DR-108 Is Parent of is Stated and in** | يُصنّف سجل «is parent of links» على أنه «parent of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة. |
| **DR-109 Conclusion Count** | حقل «conclusion count» في سجل «is parent of links» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is concluded reversed» مفعّلة وعلامة «parent of is concluded» مفعّلة. |
| **DR-110 Contradiction Count** | حقل «contradiction count» في سجل «is parent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «parent of clashes is spouse of» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-111 Stated Count** | حقل «stated count» في سجل «is parent of links» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is stated and in» مفعّلة وعلامة «parent of is stated and in» مفعّلة. |
| **DR-112 Name** | حقل «name» في سجل «is friend of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is friend of »، ثم حقل «object label». |
| **DR-113 Is Friend of is in** | حقل «is friend of is in» في سجل «is friend of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «friend of is in». |
| **DR-114 Is Friend of Stated Here** | يُصنّف سجل «is friend of links» على أنه «friend of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. |
| **DR-115 Symmetric is on** | حقل «symmetric is on» في سجل «is friend of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-116 Is Friend of Holds Reversed** | يُصنّف سجل «is friend of links» على أنه «friend of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «friend of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | حقل «is friend of from is friend of links reversed count» في سجل «is friend of links» هو عدد سجلات «is friend of links» المرتبطة بسجل «is friend of links». |
| **DR-118 Is Friend of Holds** | يُصنّف سجل «is friend of links» على أنه «friend of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «friend of stated here» مفعّلة أو حقل «is friend of from is friend of links reversed count» أكبر من 0. |
| **DR-119 Is Friend of is Concluded** | يُصنّف سجل «is friend of links» على أنه «friend of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «friend of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-120 Subject Label** | حقل «subject label» في سجل «is friend of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-121 Object Label** | حقل «object label» في سجل «is friend of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-122 Is Friend of is Stated and in** | يُصنّف سجل «is friend of links» على أنه «friend of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. |
| **DR-123 Conclusion Count** | حقل «conclusion count» في سجل «is friend of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «friend of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-124 Stated Count** | حقل «stated count» في سجل «is friend of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «friend of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-125 Name** | حقل «name» في سجل «has home link» يُحسب على النحو الآتي: حقل «subject label»، ثم « has home »، ثم حقل «object label». |
| **DR-126 Has Home is in** | حقل «has home is in» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» حائزًا على «home is in». |
| **DR-127 Has Home Holds** | يُعدّ سجل «has home link» حائزًا على «home holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. |
| **DR-128 Keeps House At is in** | حقل «keeps house at is in» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-129 Subproperty is on** | حقل «subproperty is on» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-130 Keeps House At Holds** | يُعدّ سجل «has home link» محققًا لشرط «keeps house at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «home is in» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-131 Lives At is in** | حقل «lives at is in» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-132 Lives At Holds** | يُعدّ سجل «has home link» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «home is in» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-133 Has Home is Concluded** | يُعدّ سجل «has home link» حائزًا على «home is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «home holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-134 Subject Label** | حقل «subject label» في سجل «has home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-135 Object Label** | حقل «object label» في سجل «has home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-136 Has Home is Stated and in** | يُعدّ سجل «has home link» حائزًا على «home is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. |
| **DR-137 Conclusion Count** | حقل «conclusion count» في سجل «has home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «home is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-138 Stated Count** | حقل «stated count» في سجل «has home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «home is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-139 Name** | حقل «name» في سجل «is spouse of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is spouse of »، ثم حقل «object label». |
| **DR-140 Is Spouse of is in** | حقل «is spouse of is in» في سجل «is spouse of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «spouse of is in». |
| **DR-141 Is Spouse of Stated Here** | يُصنّف سجل «is spouse of links» على أنه «spouse of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. |
| **DR-142 Symmetric is on** | حقل «symmetric is on» في سجل «is spouse of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-143 Is Spouse of Holds Reversed** | يُصنّف سجل «is spouse of links» على أنه «spouse of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | حقل «is spouse of from is spouse of links reversed count» في سجل «is spouse of links» هو عدد سجلات «is spouse of links» المرتبطة بسجل «is spouse of links». |
| **DR-145 Is Spouse of Holds** | يُصنّف سجل «is spouse of links» على أنه «spouse of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse of stated here» مفعّلة أو حقل «is spouse of from is spouse of links reversed count» أكبر من 0. |
| **DR-146 Is Spouse of is Concluded** | يُصنّف سجل «is spouse of links» على أنه «spouse of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-147 Subject Label** | حقل «subject label» في سجل «is spouse of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-148 Object Label** | حقل «object label» في سجل «is spouse of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-149 Is Spouse of is Stated and in** | يُصنّف سجل «is spouse of links» على أنه «spouse of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. |
| **DR-150 Conclusion Count** | حقل «conclusion count» في سجل «is spouse of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-151 Stated Count** | حقل «stated count» في سجل «is spouse of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-152 Name** | حقل «name» في سجل «parent home link» يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at a parent's home »، ثم حقل «object label». |
| **DR-153 Parent Home is in** | حقل «parent home is in» في سجل «parent home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-154 Parent Home Stated Here** | يوسم سجل «parent home link» بعلامة «parent home stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent home is in» مفعّلة. |
| **DR-155 Parent Home From Parent Home Paths Count** | حقل «parent home from parent home paths count» في سجل «parent home link» هو عدد سجلات «parent home paths» المرتبطة بسجل «parent home link». |
| **DR-156 Parent Home Holds** | يوسم سجل «parent home link» بعلامة «parent home holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «parent home stated here» مفعّلة أو حقل «parent home from parent home paths count» أكبر من 0. |
| **DR-157 Lives At is in** | حقل «lives at is in» في سجل «parent home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-158 Subproperty is on** | حقل «subproperty is on» في سجل «parent home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-159 Lives At Holds** | يُعدّ سجل «parent home link» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «parent home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-160 Parent Home is Concluded** | يوسم سجل «parent home link» بعلامة «parent home is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent home holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-161 Subject Label** | حقل «subject label» في سجل «parent home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-162 Object Label** | حقل «object label» في سجل «parent home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-163 Parent Home is Stated and in** | يوسم سجل «parent home link» بعلامة «parent home is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent home is in» مفعّلة. |
| **DR-164 Conclusion Count** | حقل «conclusion count» في سجل «parent home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «parent home is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-165 Stated Count** | حقل «stated count» في سجل «parent home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «parent home is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-166 Name** | حقل «name» في سجل «spouse home link» يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at their spouse's home »، ثم حقل «object label». |
| **DR-167 Spouse Home is in** | حقل «spouse home is in» في سجل «spouse home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-168 Spouse Home Stated Here** | يوسم سجل «spouse home link» بعلامة «spouse home stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse home is in» مفعّلة. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | حقل «spouse home from spouse home paths count» في سجل «spouse home link» هو عدد سجلات «spouse home paths» المرتبطة بسجل «spouse home link». |
| **DR-170 Spouse Home Holds** | يوسم سجل «spouse home link» بعلامة «spouse home holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse home stated here» مفعّلة أو حقل «spouse home from spouse home paths count» أكبر من 0. |
| **DR-171 Keeps House At is in** | حقل «keeps house at is in» في سجل «spouse home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-172 Subproperty is on** | حقل «subproperty is on» في سجل «spouse home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-173 Keeps House At Holds** | يُعدّ سجل «spouse home link» محققًا لشرط «keeps house at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-174 Lives At is in** | حقل «lives at is in» في سجل «spouse home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-175 Lives At Holds** | يُعدّ سجل «spouse home link» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-176 Spouse Home is Concluded** | يوسم سجل «spouse home link» بعلامة «spouse home is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse home holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-177 Subject Label** | حقل «subject label» في سجل «spouse home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-178 Object Label** | حقل «object label» في سجل «spouse home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-179 Spouse Home is Stated and in** | يوسم سجل «spouse home link» بعلامة «spouse home is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse home is in» مفعّلة. |
| **DR-180 Conclusion Count** | حقل «conclusion count» في سجل «spouse home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse home is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-181 Stated Count** | حقل «stated count» في سجل «spouse home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse home is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-182 Name** | حقل «name» في سجل «attends link» يُحسب على النحو الآتي: حقل «subject label»، ثم « attends »، ثم حقل «object label». |
| **DR-183 Attends is in** | حقل «attends is in» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-184 Attends Holds** | يُعدّ سجل «attends link» محققًا لشرط «attends holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. |
| **DR-185 Subject is Student** | حقل «subject is student» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «subject» مصنّفًا على أنه «student». |
| **DR-186 Object is Big School** | حقل «object is big school» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «object» مصنّفًا على أنه «big school». |
| **DR-187 Attends is Concluded** | يُعدّ سجل «attends link» محققًا لشرط «attends is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «attends holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-188 Subject Label** | حقل «subject label» في سجل «attends link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-189 Object Label** | حقل «object label» في سجل «attends link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-190 Attends is Stated and in** | يُعدّ سجل «attends link» محققًا لشرط «attends is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. |
| **DR-191 Conclusion Count** | حقل «conclusion count» في سجل «attends link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «attends is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-192 Stated Count** | حقل «stated count» في سجل «attends link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «attends is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-193 Name** | حقل «name» في سجل «is ancestor of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is ancestor of »، ثم حقل «object label». |
| **DR-194 Is Ancestor of is in** | حقل «is ancestor of is in» في سجل «is ancestor of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». |
| **DR-195 Is Ancestor of Stated Here** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | حقل «is ancestor of from is parent of links count» في سجل «is ancestor of links» هو عدد سجلات «is parent of links» المرتبطة بسجل «is ancestor of links». |
| **DR-197 Holds Directly** | يُعدّ سجل «is ancestor of links» محققًا لشرط «holds directly» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «ancestor of stated here» مفعّلة أو حقل «is ancestor of from is parent of links count» أكبر من 0. |
| **DR-198 Is Ancestor of Reach Count** | حقل «is ancestor of reach count» في سجل «is ancestor of links» هو عدد سجلات «vw is ancestor of links closure where holds directly» المرتبطة بسجل «is ancestor of links». |
| **DR-199 Transitive is on** | حقل «transitive is on» في سجل «is ancestor of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-200 Is Ancestor of Holds** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «is ancestor of reach count» أكبر من 0. |
| **DR-201 Is Ancestor of is Concluded** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «ancestor of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-202 Subject Label** | حقل «subject label» في سجل «is ancestor of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-203 Object Label** | حقل «object label» في سجل «is ancestor of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-204 Is Ancestor of is Stated and in** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. |
| **DR-205 Conclusion Count** | حقل «conclusion count» في سجل «is ancestor of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «ancestor of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-206 Stated Count** | حقل «stated count» في سجل «is ancestor of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «ancestor of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-207 Name** | حقل «name» في سجل «keeps house at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « keeps house at »، ثم حقل «object label». |
| **DR-208 Keeps House At is in** | حقل «keeps house at is in» في سجل «keeps house at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-209 Keeps House At Stated Here** | يُعدّ سجل «keeps house at link» محققًا لشرط «keeps house at stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «keeps house at is in» مفعّلة. |
| **DR-210 Keeps House At From Has Home Links Count** | حقل «keeps house at from has home links count» في سجل «keeps house at link» هو عدد سجلات «has home links» المرتبطة بسجل «keeps house at link». |
| **DR-211 Keeps House At From Spouse Home Links Count** | حقل «keeps house at from spouse home links count» في سجل «keeps house at link» هو عدد سجلات «spouse home links» المرتبطة بسجل «keeps house at link». |
| **DR-212 Keeps House At From Spouse Home Paths Count** | حقل «keeps house at from spouse home paths count» في سجل «keeps house at link» هو عدد سجلات «spouse home paths» المرتبطة بسجل «keeps house at link». |
| **DR-213 Keeps House At Holds** | يُعدّ سجل «keeps house at link» محققًا لشرط «keeps house at holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «keeps house at stated here» مفعّلة، أو حقل «keeps house at from has home links count» أكبر من 0، أو حقل «keeps house at from spouse home links count» أكبر من 0، أو حقل «keeps house at from spouse home paths count» أكبر من 0. |
| **DR-214 Lives At is in** | حقل «lives at is in» في سجل «keeps house at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-215 Subproperty is on** | حقل «subproperty is on» في سجل «keeps house at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-216 Lives At Holds** | يُعدّ سجل «keeps house at link» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-217 Keeps House At is Concluded** | يُعدّ سجل «keeps house at link» محققًا لشرط «keeps house at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «keeps house at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-218 Subject Label** | حقل «subject label» في سجل «keeps house at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-219 Object Label** | حقل «object label» في سجل «keeps house at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-220 Keeps House At is Stated and in** | يُعدّ سجل «keeps house at link» محققًا لشرط «keeps house at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «keeps house at is in» مفعّلة. |
| **DR-221 Conclusion Count** | حقل «conclusion count» في سجل «keeps house at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «keeps house at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-222 Stated Count** | حقل «stated count» في سجل «keeps house at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «keeps house at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-223 Name** | حقل «name» في سجل «is grandparent of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is grandparent of »، ثم حقل «object label». |
| **DR-224 Is Grandparent of is in** | حقل «is grandparent of is in» في سجل «is grandparent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». |
| **DR-225 Is Grandparent of Stated Here** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | حقل «is grandparent of from is grandparent of paths count» في سجل «is grandparent of links» هو عدد سجلات «is grandparent of paths» المرتبطة بسجل «is grandparent of links». |
| **DR-227 Is Grandparent of Holds** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «grandparent of stated here» مفعّلة أو حقل «is grandparent of from is grandparent of paths count» أكبر من 0. |
| **DR-228 Is Grandparent of is Concluded** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «grandparent of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-229 Subject Label** | حقل «subject label» في سجل «is grandparent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-230 Object Label** | حقل «object label» في سجل «is grandparent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-231 Is Grandparent of is Stated and in** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-232 Conclusion Count** | حقل «conclusion count» في سجل «is grandparent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «grandparent of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-233 Stated Count** | حقل «stated count» في سجل «is grandparent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «grandparent of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-234 Name** | حقل «name» في سجل «is sibling of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is sibling of »، ثم حقل «object label». |
| **DR-235 Is Sibling of is in** | حقل «is sibling of is in» في سجل «is sibling of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «sibling of is in». |
| **DR-236 Is Sibling of Stated Here** | يُصنّف سجل «is sibling of links» على أنه «sibling of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. |
| **DR-237 Symmetric is on** | حقل «symmetric is on» في سجل «is sibling of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-238 Is Sibling of Holds Reversed** | يُصنّف سجل «is sibling of links» على أنه «sibling of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «sibling of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | حقل «is sibling of from is sibling of links reversed count» في سجل «is sibling of links» هو عدد سجلات «is sibling of links» المرتبطة بسجل «is sibling of links». |
| **DR-240 Is Sibling of Holds** | يُصنّف سجل «is sibling of links» على أنه «sibling of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «sibling of stated here» مفعّلة أو حقل «is sibling of from is sibling of links reversed count» أكبر من 0. |
| **DR-241 Is Sibling of is Concluded** | يُصنّف سجل «is sibling of links» على أنه «sibling of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «sibling of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-242 Subject Label** | حقل «subject label» في سجل «is sibling of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-243 Object Label** | حقل «object label» في سجل «is sibling of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-244 Is Sibling of is Stated and in** | يُصنّف سجل «is sibling of links» على أنه «sibling of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. |
| **DR-245 Conclusion Count** | حقل «conclusion count» في سجل «is sibling of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «sibling of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-246 Stated Count** | حقل «stated count» في سجل «is sibling of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «sibling of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-247 Name** | حقل «name» في سجل «lives at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at »، ثم حقل «object label». |
| **DR-248 Lives At is in** | حقل «lives at is in» في سجل «lives at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-249 Lives At Stated Here** | يُعدّ سجل «lives at link» محققًا لشرط «lives at stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. |
| **DR-250 Lives At From Has Home Links Count** | حقل «lives at from has home links count» في سجل «lives at link» هو عدد سجلات «has home links» المرتبطة بسجل «lives at link». |
| **DR-251 Lives At From Keeps House At Links Count** | حقل «lives at from keeps house at links count» في سجل «lives at link» هو عدد سجلات «keeps house at links» المرتبطة بسجل «lives at link». |
| **DR-252 Lives At From Parent Home Links Count** | حقل «lives at from parent home links count» في سجل «lives at link» هو عدد سجلات «parent home links» المرتبطة بسجل «lives at link». |
| **DR-253 Lives At From Parent Home Paths Count** | حقل «lives at from parent home paths count» في سجل «lives at link» هو عدد سجلات «parent home paths» المرتبطة بسجل «lives at link». |
| **DR-254 Lives At From Spouse Home Links Count** | حقل «lives at from spouse home links count» في سجل «lives at link» هو عدد سجلات «spouse home links» المرتبطة بسجل «lives at link». |
| **DR-255 Lives At From Spouse Home Paths Count** | حقل «lives at from spouse home paths count» في سجل «lives at link» هو عدد سجلات «spouse home paths» المرتبطة بسجل «lives at link». |
| **DR-256 Lives At Holds** | يُعدّ سجل «lives at link» محققًا لشرط «lives at holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «lives at stated here» مفعّلة، أو حقل «lives at from has home links count» أكبر من 0، أو حقل «lives at from keeps house at links count» أكبر من 0، أو حقل «lives at from parent home links count» أكبر من 0، أو حقل «lives at from parent home paths count» أكبر من 0، أو حقل «lives at from spouse home links count» أكبر من 0، أو حقل «lives at from spouse home paths count» أكبر من 0. |
| **DR-257 Lives At is Concluded** | يُعدّ سجل «lives at link» محققًا لشرط «lives at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «lives at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-258 Subject Label** | حقل «subject label» في سجل «lives at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-259 Object Label** | حقل «object label» في سجل «lives at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-260 Lives At is Stated and in** | يُعدّ سجل «lives at link» محققًا لشرط «lives at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. |
| **DR-261 Conclusion Count** | حقل «conclusion count» في سجل «lives at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «lives at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-262 Stated Count** | حقل «stated count» في سجل «lives at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «lives at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-263 Name** | حقل «name» في سجل «teaches at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches at »، ثم حقل «object label». |
| **DR-264 Teaches At is in** | حقل «teaches at is in» في سجل «teaches at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-265 Teaches At Stated Here** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches at is in» مفعّلة. |
| **DR-266 Teaches At From Teaches At Paths Count** | حقل «teaches at from teaches at paths count» في سجل «teaches at link» هو عدد سجلات «teaches at paths» المرتبطة بسجل «teaches at link». |
| **DR-267 Teaches At Holds** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «teaches at stated here» مفعّلة أو حقل «teaches at from teaches at paths count» أكبر من 0. |
| **DR-268 Teaches At is Concluded** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-269 Subject Label** | حقل «subject label» في سجل «teaches at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-270 Object Label** | حقل «object label» في سجل «teaches at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-271 Teaches At is Stated and in** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches at is in» مفعّلة. |
| **DR-272 Conclusion Count** | حقل «conclusion count» في سجل «teaches at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-273 Stated Count** | حقل «stated count» في سجل «teaches at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-274 Name** | حقل «name» في سجل «is classmate of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is classmate of »، ثم حقل «object label». |
| **DR-275 Is Classmate of is in** | حقل «is classmate of is in» في سجل «is classmate of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «classmate of is in». |
| **DR-276 Is Classmate of Stated Here** | يُصنّف سجل «is classmate of links» على أنه «classmate of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. |
| **DR-277 Symmetric is on** | حقل «symmetric is on» في سجل «is classmate of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-278 Is Classmate of Holds Reversed** | يُصنّف سجل «is classmate of links» على أنه «classmate of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «classmate of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | حقل «is classmate of from is classmate of links reversed count» في سجل «is classmate of links» هو عدد سجلات «is classmate of links» المرتبطة بسجل «is classmate of links». |
| **DR-280 Is Classmate of Holds** | يُصنّف سجل «is classmate of links» على أنه «classmate of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «classmate of stated here» مفعّلة أو حقل «is classmate of from is classmate of links reversed count» أكبر من 0. |
| **DR-281 Is Classmate of is Concluded** | يُصنّف سجل «is classmate of links» على أنه «classmate of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «classmate of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-282 Subject Label** | حقل «subject label» في سجل «is classmate of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-283 Object Label** | حقل «object label» في سجل «is classmate of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-284 Is Classmate of is Stated and in** | يُصنّف سجل «is classmate of links» على أنه «classmate of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. |
| **DR-285 Conclusion Count** | حقل «conclusion count» في سجل «is classmate of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «classmate of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-286 Stated Count** | حقل «stated count» في سجل «is classmate of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «classmate of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-287 Name** | حقل «name» في سجل «plays at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « plays at »، ثم حقل «object label». |
| **DR-288 Plays At is in** | حقل «plays at is in» في سجل «plays at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-289 Plays At Holds** | يُعدّ سجل «plays at link» محققًا لشرط «plays at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. |
| **DR-290 Plays At is Concluded** | يُعدّ سجل «plays at link» محققًا لشرط «plays at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «plays at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-291 Subject Label** | حقل «subject label» في سجل «plays at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-292 Object Label** | حقل «object label» في سجل «plays at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-293 Plays At is Stated and in** | يُعدّ سجل «plays at link» محققًا لشرط «plays at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. |
| **DR-294 Conclusion Count** | حقل «conclusion count» في سجل «plays at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «plays at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-295 Stated Count** | حقل «stated count» في سجل «plays at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «plays at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-296 Name** | حقل «name» في سجل «teaches link» يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches »، ثم حقل «object label». |
| **DR-297 Teaches is in** | حقل «teaches is in» في سجل «teaches link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-298 Teaches Holds** | يُعدّ سجل «teaches link» محققًا لشرط «teaches holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. |
| **DR-299 Teaches is Concluded** | يُعدّ سجل «teaches link» محققًا لشرط «teaches is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-300 Subject Label** | حقل «subject label» في سجل «teaches link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-301 Object Label** | حقل «object label» في سجل «teaches link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-302 Teaches is Stated and in** | يُعدّ سجل «teaches link» محققًا لشرط «teaches is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. |
| **DR-303 Conclusion Count** | حقل «conclusion count» في سجل «teaches link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-304 Stated Count** | حقل «stated count» في سجل «teaches link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-305 World Now** | حقل «world now» في سجل «reasoning» يُحسب على النحو الآتي: حقل «clock instant» مضافًا إليه عدد الثواني من حقل «clock set at» إلى التاريخ والوقت الحاليان مضروبًا في حقل «clock speed» مقرّبًا إلى 0 من المنازل العشرية من الثواني إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «clock is running» مفعّلة وحقل «clock set at» له قيمة، وفي سائر الحالات حقل «clock instant» إذا تحقق أنّ حقل «clock instant» له قيمة، وفي سائر الحالات قيمة فارغة. ⚠︎ آلي <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | حقل «attends links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». |
| **DR-307 Attends Links Stated Count** | حقل «attends links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». |
| **DR-308 Has Home Links Conclusion Count** | حقل «has home links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «has home links» المرتبطة بسجل «reasoning». |
| **DR-309 Has Home Links Stated Count** | حقل «has home links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «has home links» المرتبطة بسجل «reasoning». |
| **DR-310 Individuals Conclusion Count** | حقل «individuals conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-311 Individuals Contradiction Count** | حقل «individuals contradiction count» في سجل «reasoning» هو مجموع قيم حقل «contradiction count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-312 Individuals Stated Count** | حقل «individuals stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-313 Is Ancestor of Links Conclusion Count** | حقل «is ancestor of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». |
| **DR-314 Is Ancestor of Links Stated Count** | حقل «is ancestor of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». |
| **DR-315 Is Classmate of Links Conclusion Count** | حقل «is classmate of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». |
| **DR-316 Is Classmate of Links Stated Count** | حقل «is classmate of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». |
| **DR-317 Is Friend of Links Conclusion Count** | حقل «is friend of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». |
| **DR-318 Is Friend of Links Stated Count** | حقل «is friend of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». |
| **DR-319 Is Grandparent of Links Conclusion Count** | حقل «is grandparent of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». |
| **DR-320 Is Grandparent of Links Stated Count** | حقل «is grandparent of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». |
| **DR-321 Is Parent of Links Conclusion Count** | حقل «is parent of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-322 Is Parent of Links Contradiction Count** | حقل «is parent of links contradiction count» في سجل «reasoning» هو مجموع قيم حقل «contradiction count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-323 Is Parent of Links Stated Count** | حقل «is parent of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-324 Is Sibling of Links Conclusion Count** | حقل «is sibling of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». |
| **DR-325 Is Sibling of Links Stated Count** | حقل «is sibling of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». |
| **DR-326 Is Spouse of Links Conclusion Count** | حقل «is spouse of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». |
| **DR-327 Is Spouse of Links Stated Count** | حقل «is spouse of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». |
| **DR-328 Keeps House At Links Conclusion Count** | حقل «keeps house at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «keeps house at links» المرتبطة بسجل «reasoning». |
| **DR-329 Keeps House At Links Stated Count** | حقل «keeps house at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «keeps house at links» المرتبطة بسجل «reasoning». |
| **DR-330 Lives At Links Conclusion Count** | حقل «lives at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». |
| **DR-331 Lives At Links Stated Count** | حقل «lives at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». |
| **DR-332 Parent Home Links Conclusion Count** | حقل «parent home links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «parent home links» المرتبطة بسجل «reasoning». |
| **DR-333 Parent Home Links Stated Count** | حقل «parent home links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «parent home links» المرتبطة بسجل «reasoning». |
| **DR-334 Plays At Links Conclusion Count** | حقل «plays at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». |
| **DR-335 Plays At Links Stated Count** | حقل «plays at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». |
| **DR-336 Spouse Home Links Conclusion Count** | حقل «spouse home links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «spouse home links» المرتبطة بسجل «reasoning». |
| **DR-337 Spouse Home Links Stated Count** | حقل «spouse home links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «spouse home links» المرتبطة بسجل «reasoning». |
| **DR-338 Teaches At Links Conclusion Count** | حقل «teaches at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «teaches at links» المرتبطة بسجل «reasoning». |
| **DR-339 Teaches At Links Stated Count** | حقل «teaches at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «teaches at links» المرتبطة بسجل «reasoning». |
| **DR-340 Teaches Links Conclusion Count** | حقل «teaches links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». |
| **DR-341 Teaches Links Stated Count** | حقل «teaches links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». |
| **DR-342 Bandstand Member Count** | حقل «bandstand member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «bandstand». |
| **DR-343 Big School Member Count** | حقل «big school member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school». |
| **DR-344 Big School Student Member Count** | حقل «big school student member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school student». |
| **DR-345 Building Member Count** | حقل «building member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «building». |
| **DR-346 Child At Home Member Count** | حقل «child at home member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «child at home». |
| **DR-347 Empty Building Member Count** | حقل «empty building member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «empty building». |
| **DR-348 Has No Home Stated Member Count** | حقل «has no home stated member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «has no home stated». |
| **DR-349 House Member Count** | حقل «house member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «house». |
| **DR-350 Juggles Member Count** | حقل «juggles member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «juggles». |
| **DR-351 Not a Parent Member Count** | حقل «not a parent member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «not a parent». |
| **DR-352 Person Member Count** | حقل «person member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person». |
| **DR-353 School Member Count** | حقل «school member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school». |
| **DR-354 Student Member Count** | حقل «student member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «student». |
| **DR-355 Teacher Member Count** | حقل «teacher member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «teacher». |
| **DR-356 Count of Stated Facts** | حقل «count of stated facts» في سجل «reasoning» يُحسب على النحو الآتي: حقل «attends links stated count» زائد حقل «has home links stated count» زائد حقل «individuals stated count» زائد حقل «is ancestor of links stated count» زائد حقل «is classmate of links stated count» زائد حقل «is friend of links stated count» زائد حقل «is grandparent of links stated count» زائد حقل «is parent of links stated count» زائد حقل «is sibling of links stated count» زائد حقل «is spouse of links stated count» زائد حقل «keeps house at links stated count» زائد حقل «lives at links stated count» زائد حقل «parent home links stated count» زائد حقل «plays at links stated count» زائد حقل «spouse home links stated count» زائد حقل «teaches at links stated count» زائد حقل «teaches links stated count». |
| **DR-357 Count of Conclusions** | حقل «count of conclusions» في سجل «reasoning» يُحسب على النحو الآتي: حقل «attends links conclusion count» زائد حقل «has home links conclusion count» زائد حقل «individuals conclusion count» زائد حقل «is ancestor of links conclusion count» زائد حقل «is classmate of links conclusion count» زائد حقل «is friend of links conclusion count» زائد حقل «is grandparent of links conclusion count» زائد حقل «is parent of links conclusion count» زائد حقل «is sibling of links conclusion count» زائد حقل «is spouse of links conclusion count» زائد حقل «keeps house at links conclusion count» زائد حقل «lives at links conclusion count» زائد حقل «parent home links conclusion count» زائد حقل «plays at links conclusion count» زائد حقل «spouse home links conclusion count» زائد حقل «teaches at links conclusion count» زائد حقل «teaches links conclusion count». |
| **DR-358 Count of Contradictions** | حقل «count of contradictions» في سجل «reasoning» يُحسب على النحو الآتي: حقل «individuals contradiction count» زائد حقل «is parent of links contradiction count». |
| **DR-359 Count of Violations** | حقل «count of violations» في سجل «reasoning» يُحسب على النحو الآتي: 0. |
| **DR-360 Is Consistent** | يُصنّف سجل «reasoning» على أنه «consistent» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of violations» يساوي 0. |
| **DR-361 Count of Unsatisfiable Classes** | حقل «count of unsatisfiable classes» في سجل «reasoning» يُحسب على النحو الآتي: 0. |
| **DR-362 Name** | حقل «name» في سجل «is grandparent of paths» يُحسب على النحو الآتي: حقل «path start label»، ثم « is grandparent of »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-363 Path Start** | حقل «path start» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-364 Middle** | حقل «middle» في سجل «is grandparent of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-365 Lower Start** | حقل «lower start» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-366 Path End** | حقل «path end» في سجل «is grandparent of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-367 Upper Holds** | حقل «upper holds» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «parent of holds». |
| **DR-368 Lower Holds** | حقل «lower holds» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» مصنّفًا على أنه «parent of holds». |
| **DR-369 Meets** | يُعدّ سجل «is grandparent of paths» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-370 Chain is on** | حقل «chain is on» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-371 Holds** | يُعدّ سجل «is grandparent of paths» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-372 Is Grandparent of is in** | حقل «is grandparent of is in» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». |
| **DR-373 Is Grandparent of Holds** | يُصنّف سجل «is grandparent of paths» على أنه «grandparent of holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-374 Path Start Label** | حقل «path start label» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-375 Middle Label** | حقل «middle label» في سجل «is grandparent of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-376 Path End Label** | حقل «path end label» في سجل «is grandparent of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |
| **DR-377 Name** | حقل «name» في سجل «spouse home path» يُحسب على النحو الآتي: حقل «path start label»، ثم « lives at their spouse's home »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-378 Path Start** | حقل «path start» في سجل «spouse home path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-379 Middle** | حقل «middle» في سجل «spouse home path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-380 Lower Start** | حقل «lower start» في سجل «spouse home path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-381 Path End** | حقل «path end» في سجل «spouse home path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-382 Upper Holds** | حقل «upper holds» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «spouse of holds». |
| **DR-383 Lower Holds** | حقل «lower holds» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» حائزًا على «home holds». |
| **DR-384 Meets** | يُعدّ سجل «spouse home path» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-385 Chain is on** | حقل «chain is on» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-386 Start is Has No Home Stated** | حقل «start is has no home stated» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «path start» مصنّفًا على أنه «has no home stated». |
| **DR-387 Holds** | يُعدّ سجل «spouse home path» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة، وعلامة «start is has no home stated» مفعّلة. |
| **DR-388 Spouse Home is in** | حقل «spouse home is in» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-389 Spouse Home Holds** | يوسم سجل «spouse home path» بعلامة «spouse home holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «spouse home is in» مفعّلة. |
| **DR-390 Keeps House At is in** | حقل «keeps house at is in» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-391 Subproperty is on** | حقل «subproperty is on» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-392 Keeps House At Holds** | يُعدّ سجل «spouse home path» محققًا لشرط «keeps house at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». |
| **DR-393 Lives At is in** | حقل «lives at is in» في سجل «spouse home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-394 Lives At Holds** | يُعدّ سجل «spouse home path» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «keeps house at is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «spouse home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». |
| **DR-395 Path Start Label** | حقل «path start label» في سجل «spouse home path» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-396 Middle Label** | حقل «middle label» في سجل «spouse home path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-397 Path End Label** | حقل «path end label» في سجل «spouse home path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |
| **DR-398 Name** | حقل «name» في سجل «parent home path» يُحسب على النحو الآتي: حقل «path start label»، ثم « lives at a parent's home »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-399 Path Start** | حقل «path start» في سجل «parent home path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-400 Middle** | حقل «middle» في سجل «parent home path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-401 Lower Start** | حقل «lower start» في سجل «parent home path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-402 Path End** | حقل «path end» في سجل «parent home path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-403 Upper Holds** | حقل «upper holds» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «child of holds reversed». |
| **DR-404 Lower Holds** | حقل «lower holds» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «keeps house at holds». |
| **DR-405 Meets** | يُعدّ سجل «parent home path» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-406 Chain is on** | حقل «chain is on» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-407 Start is Child At Home** | حقل «start is child at home» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «path start» مصنّفًا على أنه «child at home». |
| **DR-408 Holds** | يُعدّ سجل «parent home path» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة، وعلامة «start is child at home» مفعّلة. |
| **DR-409 Parent Home is in** | حقل «parent home is in» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-410 Parent Home Holds** | يوسم سجل «parent home path» بعلامة «parent home holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «parent home is in» مفعّلة. |
| **DR-411 Lives At is in** | حقل «lives at is in» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-412 Subproperty is on** | حقل «subproperty is on» في سجل «parent home path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-413 Lives At Holds** | يُعدّ سجل «parent home path» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «parent home is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». |
| **DR-414 Path Start Label** | حقل «path start label» في سجل «parent home path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-415 Middle Label** | حقل «middle label» في سجل «parent home path» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-416 Path End Label** | حقل «path end label» في سجل «parent home path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |
| **DR-417 Name** | حقل «name» في سجل «teaches at path» يُحسب على النحو الآتي: حقل «path start label»، ثم « teaches at »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-418 Path Start** | حقل «path start» في سجل «teaches at path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-419 Middle** | حقل «middle» في سجل «teaches at path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-420 Lower Start** | حقل «lower start» في سجل «teaches at path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-421 Path End** | حقل «path end» في سجل «teaches at path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-422 Upper Holds** | حقل «upper holds» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «teaches holds». |
| **DR-423 Lower Holds** | حقل «lower holds» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «attends holds». |
| **DR-424 Meets** | يُعدّ سجل «teaches at path» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-425 Chain is on** | حقل «chain is on» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-426 Holds** | يُعدّ سجل «teaches at path» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-427 Teaches At is in** | حقل «teaches at is in» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-428 Teaches At Holds** | يُعدّ سجل «teaches at path» محققًا لشرط «teaches at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «teaches at is in» مفعّلة. |
| **DR-429 Path Start Label** | حقل «path start label» في سجل «teaches at path» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-430 Middle Label** | حقل «middle label» في سجل «teaches at path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-431 Path End Label** | حقل «path end label» في سجل «teaches at path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |

## 5 التتبّع إلى المخطط

_عمود التعبير هو تعريف القاعدة بترميز التوثيق —
المنطق نفسه الذي يخزّنه دفتر القواعد، مكتوبًا لقارئ من أهل العمل._

| عنصر المخطط | النوع | التعبير |
|----------------|------|------------|
| **Individuals.Name** | صيغة | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | بحث | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | صيغة | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | تجميع | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | بحث | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | صيغة | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | بحث | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | صيغة | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | تجميع | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | صيغة | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | بحث | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | صيغة | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | بحث | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | تجميع | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | بحث | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | صيغة | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | تجميع | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | بحث | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | صيغة | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | بحث | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | صيغة | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | بحث | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | صيغة | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | بحث | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | صيغة | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | صيغة | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | بحث | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | صيغة | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | تجميع | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | تجميع | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | تجميع | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | تجميع | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | تجميع | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | تجميع | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | تجميع | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | تجميع | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | تجميع | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | صيغة | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | صيغة | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | بحث | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | صيغة | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | صيغة | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | بحث | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | صيغة | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | تجميع | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | صيغة | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | صيغة | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | تجميع | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | صيغة | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | صيغة | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | صيغة | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | صيغة | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | تجميع | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | بحث | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | صيغة | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | تجميع | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | تجميع | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | تجميع | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | تجميع | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | تجميع | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | صيغة | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | بحث | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | صيغة | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | بحث | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | صيغة | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | بحث | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | صيغة | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | صيغة | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | صيغة | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | صيغة | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | صيغة | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | صيغة | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | صيغة | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | صيغة | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | صيغة | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | صيغة | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | بحث | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | صيغة | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | صيغة | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | صيغة | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | صيغة | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | صيغة | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | صيغة | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | صيغة | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | صيغة | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | صيغة | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | صيغة | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | صيغة | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | صيغة | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | صيغة | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | بحث | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | بحث | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | بحث | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | صيغة | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | صيغة | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | بحث | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | صيغة | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | صيغة | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | صيغة | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | تجميع | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | بحث | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | صيغة | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | صيغة | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | صيغة | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | صيغة | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | صيغة | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | صيغة | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | بحث | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | صيغة | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | صيغة | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | تجميع | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | صيغة | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | صيغة | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | صيغة | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | صيغة | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | صيغة | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | صيغة | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | بحث | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | صيغة | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | بحث | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | صيغة | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | صيغة | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | صيغة | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | صيغة | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | صيغة | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | صيغة | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | بحث | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | صيغة | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | صيغة | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | تجميع | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | صيغة | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | صيغة | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | صيغة | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | صيغة | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | صيغة | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | صيغة | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | بحث | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | صيغة | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | تجميع | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | صيغة | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | صيغة | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | صيغة | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | صيغة | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | صيغة | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | صيغة | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | صيغة | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | بحث | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | صيغة | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | تجميع | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | صيغة | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | بحث | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | صيغة | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | صيغة | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | صيغة | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | صيغة | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | صيغة | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | صيغة | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | صيغة | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | بحث | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | صيغة | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | بحث | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | بحث | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | صيغة | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | صيغة | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | صيغة | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | صيغة | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | بحث | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | صيغة | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | تجميع | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | صيغة | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | تجميع | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | بحث | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | صيغة | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | صيغة | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | صيغة | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | صيغة | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | صيغة | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | صيغة | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | بحث | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | صيغة | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | تجميع | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | تجميع | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | تجميع | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | صيغة | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | صيغة | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | صيغة | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | صيغة | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | صيغة | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | صيغة | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | بحث | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | صيغة | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | تجميع | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | صيغة | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | صيغة | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | صيغة | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | صيغة | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | صيغة | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | بحث | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | صيغة | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | صيغة | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | تجميع | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | صيغة | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | صيغة | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | صيغة | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | صيغة | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | صيغة | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | صيغة | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | صيغة | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | تجميع | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | تجميع | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | تجميع | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | تجميع | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | تجميع | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | تجميع | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | صيغة | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | صيغة | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | صيغة | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | صيغة | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | صيغة | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | صيغة | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | بحث | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | صيغة | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | تجميع | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | صيغة | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | صيغة | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | صيغة | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | صيغة | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | صيغة | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | بحث | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | صيغة | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | صيغة | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | تجميع | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | صيغة | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | صيغة | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | صيغة | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | صيغة | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | صيغة | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | صيغة | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | بحث | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | صيغة | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | صيغة | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | صيغة | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | صيغة | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | صيغة | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | صيغة | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | بحث | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | صيغة | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | صيغة | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | صيغة | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | صيغة | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | صيغة | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | صيغة | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | تجميع | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | تجميع | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | تجميع | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | تجميع | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | تجميع | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | تجميع | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | تجميع | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | تجميع | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | تجميع | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | تجميع | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | تجميع | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | تجميع | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | تجميع | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | تجميع | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | تجميع | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | تجميع | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | تجميع | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | تجميع | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | تجميع | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | تجميع | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | تجميع | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | تجميع | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | تجميع | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | تجميع | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | تجميع | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | تجميع | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | تجميع | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | تجميع | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | تجميع | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | تجميع | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | تجميع | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | تجميع | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | تجميع | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | تجميع | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | تجميع | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | تجميع | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | صيغة | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | صيغة | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | صيغة | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | صيغة | `0` |
| **Reasoning.IsConsistent** | صيغة | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | صيغة | `0` |
| **IsGrandparentOfPaths.Name** | صيغة | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | بحث | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | بحث | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | بحث | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | بحث | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | بحث | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | بحث | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | صيغة | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | بحث | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | صيغة | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | بحث | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | بحث | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | بحث | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | صيغة | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | بحث | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | بحث | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | بحث | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | بحث | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | بحث | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | بحث | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | صيغة | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | بحث | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | بحث | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | صيغة | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | بحث | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | صيغة | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | صيغة | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | بحث | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | بحث | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | بحث | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | صيغة | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | بحث | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | بحث | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | بحث | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | بحث | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | بحث | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | بحث | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | صيغة | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | بحث | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | بحث | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | صيغة | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | صيغة | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | بحث | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | بحث | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | بحث | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | صيغة | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | بحث | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | بحث | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | بحث | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | بحث | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | بحث | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | بحث | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | صيغة | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | بحث | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | صيغة | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | بحث | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | بحث | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | بحث | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — صيغة قواعد العمل التصريحية التي ابتكرها **Ronald G. Ross** وفق اصطلاحات **SBVR** — قادمة قريبًا. إلى ذلك الحين تعرض هذه الصفحة التوثيق المعتاد. [www.RonRoss.info](https://www.RonRoss.info)
