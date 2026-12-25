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
| Lives At As Object Count | عدد سجلات «lives at links» المرتبطة بسجل «individual» التي تحقق شرط «lives at holds». | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «has home as object count» أكبر من 0، أو حقل «lives at as object count» أكبر من 0، أو حقل «house number» له قيمة، أو حقل «on street» له قيمة. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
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

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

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
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «home is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «home holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Has Home is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «home is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «home is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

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
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is a child at home of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «child at home of is in». | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «child at home of is in» مفعّلة. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | عدد سجلات «is child at home of paths» المرتبطة بسجل «is child at home of links». | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «child at home of stated here» مفعّلة أو حقل «is child at home of from is child at home of paths count» أكبر من 0. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «child at home of is in» مفعّلة. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «child at home of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «child at home of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is a spouse at home of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «spouse at home of is in». | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse at home of is in» مفعّلة. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | عدد سجلات «is spouse at home of paths» المرتبطة بسجل «is spouse at home of links». | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse at home of stated here» مفعّلة أو حقل «is spouse at home of from is spouse at home of paths count» أكبر من 0. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse at home of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse at home of is in» مفعّلة. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse at home of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse at home of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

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
| Lives At From Lives At Paths Count | عدد سجلات «lives at paths» المرتبطة بسجل «lives at link». | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «lives at stated here» مفعّلة، أو حقل «lives at from has home links count» أكبر من 0، أو حقل «lives at from lives at paths count» أكبر من 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «lives at holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Lives At is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «lives at is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «lives at is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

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

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « makes their home with »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | سمة معرّفة. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «makes home with is in» مفعّلة. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | عدد سجلات «is child at home of links» المرتبطة بسجل «makes home with link». | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | عدد سجلات «is child at home of paths» المرتبطة بسجل «makes home with link». | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | عدد سجلات «is spouse at home of links» المرتبطة بسجل «makes home with link». | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | عدد سجلات «is spouse at home of paths» المرتبطة بسجل «makes home with link». | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «makes home with stated here» مفعّلة، أو حقل «makes home with from is child at home of links count» أكبر من 0، أو حقل «makes home with from is child at home of paths count» أكبر من 0، أو حقل «makes home with from is spouse at home of links count» أكبر من 0، أو حقل «makes home with from is spouse at home of paths count» أكبر من 0. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | سمة معرّفة. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | عدد سجلات «vw makes home with links closure where holds directly» المرتبطة بسجل «makes home with link». | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «makes home with reach count» أكبر من 0. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «makes home with holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «makes home with is in» مفعّلة. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «makes home with is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «makes home with is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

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
| Is Child At Home of is in | سمة معرّفة. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | سمة معرّفة. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | سمة معرّفة. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | سمة معرّفة. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | سمة معرّفة. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | سمة معرّفة. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | سمة معرّفة. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | سمة معرّفة. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | سمة معرّفة. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | سمة معرّفة. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | سمة معرّفة. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | سمة معرّفة. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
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
| Is Child At Home of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is child at home of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is child at home of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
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
| Is Spouse At Home of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is spouse at home of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is spouse at home of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «makes home with links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «makes home with links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of PlaysAtLinks._ |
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
| Count of Stated Facts | يُحسب على النحو الآتي: حقل «attends links stated count» زائد حقل «has home links stated count» زائد حقل «individuals stated count» زائد حقل «is ancestor of links stated count» زائد حقل «is child at home of links stated count» زائد حقل «is classmate of links stated count» زائد حقل «is friend of links stated count» زائد حقل «is grandparent of links stated count» زائد حقل «is parent of links stated count» زائد حقل «is sibling of links stated count» زائد حقل «is spouse at home of links stated count» زائد حقل «is spouse of links stated count» زائد حقل «lives at links stated count» زائد حقل «makes home with links stated count» زائد حقل «plays at links stated count» زائد حقل «teaches at links stated count» زائد حقل «teaches links stated count». | _How many facts are stated._ |
| Count of Conclusions | يُحسب على النحو الآتي: حقل «attends links conclusion count» زائد حقل «has home links conclusion count» زائد حقل «individuals conclusion count» زائد حقل «is ancestor of links conclusion count» زائد حقل «is child at home of links conclusion count» زائد حقل «is classmate of links conclusion count» زائد حقل «is friend of links conclusion count» زائد حقل «is grandparent of links conclusion count» زائد حقل «is parent of links conclusion count» زائد حقل «is sibling of links conclusion count» زائد حقل «is spouse at home of links conclusion count» زائد حقل «is spouse of links conclusion count» زائد حقل «lives at links conclusion count» زائد حقل «makes home with links conclusion count» زائد حقل «plays at links conclusion count» زائد حقل «teaches at links conclusion count» زائد حقل «teaches links conclusion count». | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | يُحسب على النحو الآتي: حقل «individuals contradiction count» زائد حقل «is parent of links contradiction count». | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | يُحسب على النحو الآتي: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of violations» يساوي 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>بيانات توضيحية</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:41:28+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « is a spouse at home of »، ثم حقل «path end label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes isSpouseOf true._ |
| Path Start | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» مصنّفًا على أنه «spouse of holds». | _Whether the isSpouseOf fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ حقل «path start» لا يساوي حقل «path end». | _Whether the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | صحيح عندما يكون السجل المرتبط عبر حقل «path start» مصنّفًا على أنه «has no home stated». | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «start is has no home stated» مفعّلة. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «spouse at home of is in». | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «spouse at home of is in» مفعّلة. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «spouse at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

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
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « is a child at home of »، ثم حقل «path end label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes isChildOf true._ |
| Path Start | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» مصنّفًا على أنه «child of holds reversed». | _Whether the isChildOf fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ حقل «path start» لا يساوي حقل «path end». | _Whether the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | صحيح عندما يكون السجل المرتبط عبر حقل «path start» مصنّفًا على أنه «child at home». | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «start is child at home» مفعّلة. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «child at home of is in». | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «child at home of is in» مفعّلة. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «child at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Path End Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « lives at »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes makesHomeWith true._ |
| Lower | سمة معرّفة. | _The row that makes hasHome true._ |
| Path Start | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the makesHomeWith fact ends._ |
| Lower Start | حقل «subject» من السجل المرتبط عبر حقل «lower». | _Where the hasHome fact begins._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «lower». | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» موسومًا بعلامة «makes home with holds». | _Whether the makesHomeWith fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» حائزًا على «home holds». | _Whether the hasHome fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «lives at is in» مفعّلة. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Middle Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path passes through._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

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
| Kind | سمة معرّفة. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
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
| Not in | سمة معرّفة. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 أنواع الحقائق

- كل سجل «**is parent of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is friend of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**has home link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is spouse of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**attends link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is ancestor of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is child at home of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is spouse at home of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**lives at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is grandparent of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is sibling of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**teaches at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is classmate of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**makes home with link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**plays at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**teaches link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is spouse at home of paths**» يجوز أن يشير إلى سجل «**is spouse of links**» واحد
- كل سجل «**is grandparent of paths**» يجوز أن يشير إلى سجل «**is parent of links**» واحد
- كل سجل «**is child at home of paths**» يجوز أن يشير إلى سجل «**is parent of links**» واحد
- كل سجل «**lives at path**» يجوز أن يشير إلى سجل «**makes home with link**» واحد
- كل سجل «**lives at path**» يجوز أن يشير إلى سجل «**has home link**» واحد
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
- **Makes Home With Closure** — يمكن الوصول إلى سجل «makes home with link» من سجل آخر عبر علاقة **makes home with**
  عندما يمكن بلوغ الثاني انطلاقًا من الأول باتباع حافة واحدة أو أكثر من حواف **makes home with**
  (من حقل «subject» إلى حقل «object»)، سواء كان ذلك مصرّحًا به مباشرةً أم متوصّلًا إليه بالتعدّي.
  - تكون الحافة **مصرّحًا بها** عندما توجد مباشرةً في سجلات «makes home with links»؛ وتكون **مستنتجة**
    عندما لا تنص عليها حافة مباشرة لكنها تنتج عن سلسلة من الحواف المصرّح بها.
  - **مسافة القفزات** لزوج قابل للوصول هي طول أقصر سلسلة من هذا النوع
    (1 للحافة المصرّح بها مباشرةً).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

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
| **DR-57 Lives At As Object Count** | حقل «lives at as object count» في سجل «individual» هو عدد سجلات «lives at links» المرتبطة بسجل «individual» التي تحقق شرط «lives at holds». |
| **DR-58 Is House by Domain** | يُصنّف سجل «individual» على أنه «house by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «has home as object count» أكبر من 0، أو حقل «lives at as object count» أكبر من 0، أو حقل «house number» له قيمة، أو حقل «on street» له قيمة. |
| **DR-59 House Class is in** | حقل «house class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-60 Is House** | يُصنّف سجل «individual» على أنه «house» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «house class is in» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «stated house» مفعّلة أو علامة «house by domain» مفعّلة. |
| **DR-61 Juggles Class is in** | حقل «juggles class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-62 Is Juggles** | يُصنّف سجل «individual» على أنه «juggles» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «juggles class is in» مفعّلة؛ وجميع الشروط الآتية متحققة: حقل «is juggler»، ثم نص فارغ له قيمة؛ وحقل «is juggler» يساوي صحيح. |
| **DR-63 Teacher Class is in** | حقل «teacher class is in» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-64 Is Teacher** | يُصنّف سجل «individual» على أنه «teacher» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher class is in» مفعّلة وعلامة «stated teacher» مفعّلة. |
| **DR-65 Is Bandstand Concluded** | يُصنّف سجل «individual» على أنه «bandstand concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand» مفعّلة وعلامة «stated bandstand» غير مفعّلة. |
| **DR-66 Is Building Concluded** | يُصنّف سجل «individual» على أنه «building concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وعلامة «stated building» غير مفعّلة. |
| **DR-67 Is Child At Home Concluded** | يُصنّف سجل «individual» على أنه «child at home concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home» مفعّلة وعلامة «stated child at home» غير مفعّلة. |
| **DR-68 Is Has No Home Stated Concluded** | يُصنّف سجل «individual» على أنه «has no home stated concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «has no home stated» مفعّلة وعلامة «stated has no home stated» غير مفعّلة. |
| **DR-69 Is House Concluded** | يُصنّف سجل «individual» على أنه «house concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «house» مفعّلة وعلامة «stated house» غير مفعّلة. |
| **DR-70 Is Person Concluded** | يُصنّف سجل «individual» على أنه «person concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وعلامة «stated person» غير مفعّلة. |
| **DR-71 Is School Concluded** | يُصنّف سجل «individual» على أنه «school concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وعلامة «stated school» غير مفعّلة. |
| **DR-72 Is Student Concluded** | يُصنّف سجل «individual» على أنه «student concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student» مفعّلة وعلامة «stated student» غير مفعّلة. |
| **DR-73 Is Teacher Concluded** | يُصنّف سجل «individual» على أنه «teacher concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher» مفعّلة وعلامة «stated teacher» غير مفعّلة. |
| **DR-74 Disjoint is on** | حقل «disjoint is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-75 Is House and Person** | يُصنّف سجل «individual» على أنه «house and person» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «house» مفعّلة، وعلامة «person» مفعّلة. |
| **DR-76 Is Stated Bandstand and in** | يُصنّف سجل «individual» على أنه «stated bandstand and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated bandstand» مفعّلة وعلامة «bandstand class is in» مفعّلة. |
| **DR-77 Is Stated Building and in** | يُصنّف سجل «individual» على أنه «stated building and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated building» مفعّلة وعلامة «building class is in» مفعّلة. |
| **DR-78 Is Stated Child At Home and in** | يُصنّف سجل «individual» على أنه «stated child at home and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated child at home» مفعّلة وعلامة «child at home class is in» مفعّلة. |
| **DR-79 Is Stated Has No Home Stated and in** | يُصنّف سجل «individual» على أنه «stated has no home stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated has no home stated» مفعّلة وعلامة «no home stated class is in» مفعّلة. |
| **DR-80 Is Stated House and in** | يُصنّف سجل «individual» على أنه «stated house and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated house» مفعّلة وعلامة «house class is in» مفعّلة. |
| **DR-81 Is Stated Person and in** | يُصنّف سجل «individual» على أنه «stated person and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated person» مفعّلة وعلامة «person class is in» مفعّلة. |
| **DR-82 Is Stated School and in** | يُصنّف سجل «individual» على أنه «stated school and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated school» مفعّلة وعلامة «school class is in» مفعّلة. |
| **DR-83 Is Stated Student and in** | يُصنّف سجل «individual» على أنه «stated student and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated student» مفعّلة وعلامة «student class is in» مفعّلة. |
| **DR-84 Is Stated Teacher and in** | يُصنّف سجل «individual» على أنه «stated teacher and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated teacher» مفعّلة وعلامة «teacher class is in» مفعّلة. |
| **DR-85 Conclusion Count** | حقل «conclusion count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «bandstand concluded» مفعّلة، وعلامة «big school» مفعّلة، وعلامة «big school student» مفعّلة، وعلامة «building concluded» مفعّلة، وعلامة «child at home concluded» مفعّلة، وعلامة «empty building» مفعّلة، وعلامة «has no home stated concluded» مفعّلة، وعلامة «house concluded» مفعّلة، وعلامة «juggles» مفعّلة، وعلامة «not a parent» مفعّلة، وعلامة «person concluded» مفعّلة، وعلامة «school concluded» مفعّلة، وعلامة «student concluded» مفعّلة، وعلامة «teacher concluded» مفعّلة. |
| **DR-86 Contradiction Count** | حقل «contradiction count» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «house and person» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-87 Stated Count** | حقل «stated count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «stated bandstand and in» مفعّلة؛ وعلامة «stated building and in» مفعّلة؛ وعلامة «stated child at home and in» مفعّلة؛ وعلامة «stated has no home stated and in» مفعّلة؛ وعلامة «stated house and in» مفعّلة؛ وعلامة «stated person and in» مفعّلة؛ وعلامة «stated school and in» مفعّلة؛ وعلامة «stated student and in» مفعّلة؛ وعلامة «stated teacher and in» مفعّلة؛ وحقل «has favorite color» له قيمة؛ وحقل «has grade level» له قيمة؛ وحقل «has role» له قيمة؛ وحقل «house number» له قيمة؛ وحقل «is juggler»، ثم نص فارغ له قيمة؛ وحقل «on street» له قيمة. |
| **DR-88 Name** | حقل «name» في سجل «is parent of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is parent of »، ثم حقل «object label». |
| **DR-89 Is Child of is in** | حقل «is child of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «child of is in». |
| **DR-90 Is Parent of is in** | حقل «is parent of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «parent of is in». |
| **DR-91 Inverse is on** | حقل «inverse is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-92 Is Child of Holds Reversed** | يُصنّف سجل «is parent of links» على أنه «child of holds reversed» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. |
| **DR-93 Is Parent of Holds** | يُصنّف سجل «is parent of links» على أنه «parent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-94 Is Ancestor of is in** | حقل «is ancestor of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». |
| **DR-95 Subproperty is on** | حقل «subproperty is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-96 Is Ancestor of Holds** | يُصنّف سجل «is parent of links» على أنه «ancestor of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-97 Is Child of is Concluded Reversed** | يُصنّف سجل «is parent of links» على أنه «child of is concluded reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds reversed» مفعّلة وعلامة «stated as inverse» غير مفعّلة. |
| **DR-98 Is Parent of is Concluded** | يُصنّف سجل «is parent of links» على أنه «parent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-99 Is Parent of Meets is Spouse of Count** | حقل «is parent of meets is spouse of count» في سجل «is parent of links» هو عدد سجلات «is spouse of links» المرتبطة بسجل «is parent of links». |
| **DR-100 Disjoint is on** | حقل «disjoint is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-101 Is Parent of Clashes is Spouse of** | يُصنّف سجل «is parent of links» على أنه «parent of clashes is spouse of» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وحقل «is parent of meets is spouse of count» أكبر من 0. |
| **DR-102 Subject Label** | حقل «subject label» في سجل «is parent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-103 Object Label** | حقل «object label» في سجل «is parent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-104 Is Child of is Stated and in** | يُصنّف سجل «is parent of links» على أنه «child of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. |
| **DR-105 Is Parent of is Stated and in** | يُصنّف سجل «is parent of links» على أنه «parent of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة. |
| **DR-106 Conclusion Count** | حقل «conclusion count» في سجل «is parent of links» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is concluded reversed» مفعّلة وعلامة «parent of is concluded» مفعّلة. |
| **DR-107 Contradiction Count** | حقل «contradiction count» في سجل «is parent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «parent of clashes is spouse of» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-108 Stated Count** | حقل «stated count» في سجل «is parent of links» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is stated and in» مفعّلة وعلامة «parent of is stated and in» مفعّلة. |
| **DR-109 Name** | حقل «name» في سجل «is friend of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is friend of »، ثم حقل «object label». |
| **DR-110 Is Friend of is in** | حقل «is friend of is in» في سجل «is friend of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «friend of is in». |
| **DR-111 Is Friend of Stated Here** | يُصنّف سجل «is friend of links» على أنه «friend of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. |
| **DR-112 Symmetric is on** | حقل «symmetric is on» في سجل «is friend of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-113 Is Friend of Holds Reversed** | يُصنّف سجل «is friend of links» على أنه «friend of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «friend of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | حقل «is friend of from is friend of links reversed count» في سجل «is friend of links» هو عدد سجلات «is friend of links» المرتبطة بسجل «is friend of links». |
| **DR-115 Is Friend of Holds** | يُصنّف سجل «is friend of links» على أنه «friend of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «friend of stated here» مفعّلة أو حقل «is friend of from is friend of links reversed count» أكبر من 0. |
| **DR-116 Is Friend of is Concluded** | يُصنّف سجل «is friend of links» على أنه «friend of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «friend of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-117 Subject Label** | حقل «subject label» في سجل «is friend of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-118 Object Label** | حقل «object label» في سجل «is friend of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-119 Is Friend of is Stated and in** | يُصنّف سجل «is friend of links» على أنه «friend of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. |
| **DR-120 Conclusion Count** | حقل «conclusion count» في سجل «is friend of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «friend of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-121 Stated Count** | حقل «stated count» في سجل «is friend of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «friend of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-122 Name** | حقل «name» في سجل «has home link» يُحسب على النحو الآتي: حقل «subject label»، ثم « has home »، ثم حقل «object label». |
| **DR-123 Has Home is in** | حقل «has home is in» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» حائزًا على «home is in». |
| **DR-124 Has Home Holds** | يُعدّ سجل «has home link» حائزًا على «home holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. |
| **DR-125 Lives At is in** | حقل «lives at is in» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-126 Subproperty is on** | حقل «subproperty is on» في سجل «has home link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-127 Lives At Holds** | يُعدّ سجل «has home link» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «home is in» مفعّلة، وعلامة «lives at is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-128 Has Home is Concluded** | يُعدّ سجل «has home link» حائزًا على «home is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «home holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-129 Subject Label** | حقل «subject label» في سجل «has home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-130 Object Label** | حقل «object label» في سجل «has home link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-131 Has Home is Stated and in** | يُعدّ سجل «has home link» حائزًا على «home is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «home is in» مفعّلة. |
| **DR-132 Conclusion Count** | حقل «conclusion count» في سجل «has home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «home is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-133 Stated Count** | حقل «stated count» في سجل «has home link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «home is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-134 Name** | حقل «name» في سجل «is spouse of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is spouse of »، ثم حقل «object label». |
| **DR-135 Is Spouse of is in** | حقل «is spouse of is in» في سجل «is spouse of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «spouse of is in». |
| **DR-136 Is Spouse of Stated Here** | يُصنّف سجل «is spouse of links» على أنه «spouse of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. |
| **DR-137 Symmetric is on** | حقل «symmetric is on» في سجل «is spouse of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-138 Is Spouse of Holds Reversed** | يُصنّف سجل «is spouse of links» على أنه «spouse of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | حقل «is spouse of from is spouse of links reversed count» في سجل «is spouse of links» هو عدد سجلات «is spouse of links» المرتبطة بسجل «is spouse of links». |
| **DR-140 Is Spouse of Holds** | يُصنّف سجل «is spouse of links» على أنه «spouse of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse of stated here» مفعّلة أو حقل «is spouse of from is spouse of links reversed count» أكبر من 0. |
| **DR-141 Is Spouse of is Concluded** | يُصنّف سجل «is spouse of links» على أنه «spouse of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-142 Subject Label** | حقل «subject label» في سجل «is spouse of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-143 Object Label** | حقل «object label» في سجل «is spouse of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-144 Is Spouse of is Stated and in** | يُصنّف سجل «is spouse of links» على أنه «spouse of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. |
| **DR-145 Conclusion Count** | حقل «conclusion count» في سجل «is spouse of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-146 Stated Count** | حقل «stated count» في سجل «is spouse of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-147 Name** | حقل «name» في سجل «attends link» يُحسب على النحو الآتي: حقل «subject label»، ثم « attends »، ثم حقل «object label». |
| **DR-148 Attends is in** | حقل «attends is in» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-149 Attends Holds** | يُعدّ سجل «attends link» محققًا لشرط «attends holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. |
| **DR-150 Subject is Student** | حقل «subject is student» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «subject» مصنّفًا على أنه «student». |
| **DR-151 Object is Big School** | حقل «object is big school» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «object» مصنّفًا على أنه «big school». |
| **DR-152 Attends is Concluded** | يُعدّ سجل «attends link» محققًا لشرط «attends is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «attends holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-153 Subject Label** | حقل «subject label» في سجل «attends link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-154 Object Label** | حقل «object label» في سجل «attends link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-155 Attends is Stated and in** | يُعدّ سجل «attends link» محققًا لشرط «attends is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. |
| **DR-156 Conclusion Count** | حقل «conclusion count» في سجل «attends link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «attends is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-157 Stated Count** | حقل «stated count» في سجل «attends link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «attends is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-158 Name** | حقل «name» في سجل «is ancestor of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is ancestor of »، ثم حقل «object label». |
| **DR-159 Is Ancestor of is in** | حقل «is ancestor of is in» في سجل «is ancestor of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». |
| **DR-160 Is Ancestor of Stated Here** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | حقل «is ancestor of from is parent of links count» في سجل «is ancestor of links» هو عدد سجلات «is parent of links» المرتبطة بسجل «is ancestor of links». |
| **DR-162 Holds Directly** | يُعدّ سجل «is ancestor of links» محققًا لشرط «holds directly» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «ancestor of stated here» مفعّلة أو حقل «is ancestor of from is parent of links count» أكبر من 0. |
| **DR-163 Is Ancestor of Reach Count** | حقل «is ancestor of reach count» في سجل «is ancestor of links» هو عدد سجلات «vw is ancestor of links closure where holds directly» المرتبطة بسجل «is ancestor of links». |
| **DR-164 Transitive is on** | حقل «transitive is on» في سجل «is ancestor of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-165 Is Ancestor of Holds** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «is ancestor of reach count» أكبر من 0. |
| **DR-166 Is Ancestor of is Concluded** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «ancestor of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-167 Subject Label** | حقل «subject label» في سجل «is ancestor of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-168 Object Label** | حقل «object label» في سجل «is ancestor of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-169 Is Ancestor of is Stated and in** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. |
| **DR-170 Conclusion Count** | حقل «conclusion count» في سجل «is ancestor of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «ancestor of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-171 Stated Count** | حقل «stated count» في سجل «is ancestor of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «ancestor of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-172 Name** | حقل «name» في سجل «is child at home of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is a child at home of »، ثم حقل «object label». |
| **DR-173 Is Child At Home of is in** | حقل «is child at home of is in» في سجل «is child at home of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «child at home of is in». |
| **DR-174 Is Child At Home of Stated Here** | يُصنّف سجل «is child at home of links» على أنه «child at home of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «child at home of is in» مفعّلة. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | حقل «is child at home of from is child at home of paths count» في سجل «is child at home of links» هو عدد سجلات «is child at home of paths» المرتبطة بسجل «is child at home of links». |
| **DR-176 Is Child At Home of Holds** | يُصنّف سجل «is child at home of links» على أنه «child at home of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «child at home of stated here» مفعّلة أو حقل «is child at home of from is child at home of paths count» أكبر من 0. |
| **DR-177 Makes Home With is in** | حقل «makes home with is in» في سجل «is child at home of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-178 Subproperty is on** | حقل «subproperty is on» في سجل «is child at home of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-179 Makes Home With Holds** | يُعدّ سجل «is child at home of links» محققًا لشرط «makes home with holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-180 Is Child At Home of is Concluded** | يُصنّف سجل «is child at home of links» على أنه «child at home of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child at home of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-181 Subject Label** | حقل «subject label» في سجل «is child at home of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-182 Object Label** | حقل «object label» في سجل «is child at home of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-183 Is Child At Home of is Stated and in** | يُصنّف سجل «is child at home of links» على أنه «child at home of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «child at home of is in» مفعّلة. |
| **DR-184 Conclusion Count** | حقل «conclusion count» في سجل «is child at home of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «child at home of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-185 Stated Count** | حقل «stated count» في سجل «is child at home of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «child at home of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-186 Name** | حقل «name» في سجل «is spouse at home of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is a spouse at home of »، ثم حقل «object label». |
| **DR-187 Is Spouse At Home of is in** | حقل «is spouse at home of is in» في سجل «is spouse at home of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «spouse at home of is in». |
| **DR-188 Is Spouse At Home of Stated Here** | يُصنّف سجل «is spouse at home of links» على أنه «spouse at home of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse at home of is in» مفعّلة. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | حقل «is spouse at home of from is spouse at home of paths count» في سجل «is spouse at home of links» هو عدد سجلات «is spouse at home of paths» المرتبطة بسجل «is spouse at home of links». |
| **DR-190 Is Spouse At Home of Holds** | يُصنّف سجل «is spouse at home of links» على أنه «spouse at home of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse at home of stated here» مفعّلة أو حقل «is spouse at home of from is spouse at home of paths count» أكبر من 0. |
| **DR-191 Makes Home With is in** | حقل «makes home with is in» في سجل «is spouse at home of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-192 Subproperty is on** | حقل «subproperty is on» في سجل «is spouse at home of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-193 Makes Home With Holds** | يُعدّ سجل «is spouse at home of links» محققًا لشرط «makes home with holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-194 Is Spouse At Home of is Concluded** | يُصنّف سجل «is spouse at home of links» على أنه «spouse at home of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse at home of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-195 Subject Label** | حقل «subject label» في سجل «is spouse at home of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-196 Object Label** | حقل «object label» في سجل «is spouse at home of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-197 Is Spouse At Home of is Stated and in** | يُصنّف سجل «is spouse at home of links» على أنه «spouse at home of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse at home of is in» مفعّلة. |
| **DR-198 Conclusion Count** | حقل «conclusion count» في سجل «is spouse at home of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse at home of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-199 Stated Count** | حقل «stated count» في سجل «is spouse at home of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse at home of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-200 Name** | حقل «name» في سجل «lives at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « lives at »، ثم حقل «object label». |
| **DR-201 Lives At is in** | حقل «lives at is in» في سجل «lives at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-202 Lives At Stated Here** | يُعدّ سجل «lives at link» محققًا لشرط «lives at stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. |
| **DR-203 Lives At From Has Home Links Count** | حقل «lives at from has home links count» في سجل «lives at link» هو عدد سجلات «has home links» المرتبطة بسجل «lives at link». |
| **DR-204 Lives At From Lives At Paths Count** | حقل «lives at from lives at paths count» في سجل «lives at link» هو عدد سجلات «lives at paths» المرتبطة بسجل «lives at link». |
| **DR-205 Lives At Holds** | يُعدّ سجل «lives at link» محققًا لشرط «lives at holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «lives at stated here» مفعّلة، أو حقل «lives at from has home links count» أكبر من 0، أو حقل «lives at from lives at paths count» أكبر من 0. |
| **DR-206 Lives At is Concluded** | يُعدّ سجل «lives at link» محققًا لشرط «lives at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «lives at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-207 Subject Label** | حقل «subject label» في سجل «lives at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-208 Object Label** | حقل «object label» في سجل «lives at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-209 Lives At is Stated and in** | يُعدّ سجل «lives at link» محققًا لشرط «lives at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «lives at is in» مفعّلة. |
| **DR-210 Conclusion Count** | حقل «conclusion count» في سجل «lives at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «lives at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-211 Stated Count** | حقل «stated count» في سجل «lives at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «lives at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-212 Name** | حقل «name» في سجل «is grandparent of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is grandparent of »، ثم حقل «object label». |
| **DR-213 Is Grandparent of is in** | حقل «is grandparent of is in» في سجل «is grandparent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». |
| **DR-214 Is Grandparent of Stated Here** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | حقل «is grandparent of from is grandparent of paths count» في سجل «is grandparent of links» هو عدد سجلات «is grandparent of paths» المرتبطة بسجل «is grandparent of links». |
| **DR-216 Is Grandparent of Holds** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «grandparent of stated here» مفعّلة أو حقل «is grandparent of from is grandparent of paths count» أكبر من 0. |
| **DR-217 Is Grandparent of is Concluded** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «grandparent of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-218 Subject Label** | حقل «subject label» في سجل «is grandparent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-219 Object Label** | حقل «object label» في سجل «is grandparent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-220 Is Grandparent of is Stated and in** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-221 Conclusion Count** | حقل «conclusion count» في سجل «is grandparent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «grandparent of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-222 Stated Count** | حقل «stated count» في سجل «is grandparent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «grandparent of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-223 Name** | حقل «name» في سجل «is sibling of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is sibling of »، ثم حقل «object label». |
| **DR-224 Is Sibling of is in** | حقل «is sibling of is in» في سجل «is sibling of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «sibling of is in». |
| **DR-225 Is Sibling of Stated Here** | يُصنّف سجل «is sibling of links» على أنه «sibling of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. |
| **DR-226 Symmetric is on** | حقل «symmetric is on» في سجل «is sibling of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-227 Is Sibling of Holds Reversed** | يُصنّف سجل «is sibling of links» على أنه «sibling of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «sibling of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | حقل «is sibling of from is sibling of links reversed count» في سجل «is sibling of links» هو عدد سجلات «is sibling of links» المرتبطة بسجل «is sibling of links». |
| **DR-229 Is Sibling of Holds** | يُصنّف سجل «is sibling of links» على أنه «sibling of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «sibling of stated here» مفعّلة أو حقل «is sibling of from is sibling of links reversed count» أكبر من 0. |
| **DR-230 Is Sibling of is Concluded** | يُصنّف سجل «is sibling of links» على أنه «sibling of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «sibling of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-231 Subject Label** | حقل «subject label» في سجل «is sibling of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-232 Object Label** | حقل «object label» في سجل «is sibling of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-233 Is Sibling of is Stated and in** | يُصنّف سجل «is sibling of links» على أنه «sibling of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. |
| **DR-234 Conclusion Count** | حقل «conclusion count» في سجل «is sibling of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «sibling of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-235 Stated Count** | حقل «stated count» في سجل «is sibling of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «sibling of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-236 Name** | حقل «name» في سجل «teaches at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches at »، ثم حقل «object label». |
| **DR-237 Teaches At is in** | حقل «teaches at is in» في سجل «teaches at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-238 Teaches At Stated Here** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches at is in» مفعّلة. |
| **DR-239 Teaches At From Teaches At Paths Count** | حقل «teaches at from teaches at paths count» في سجل «teaches at link» هو عدد سجلات «teaches at paths» المرتبطة بسجل «teaches at link». |
| **DR-240 Teaches At Holds** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «teaches at stated here» مفعّلة أو حقل «teaches at from teaches at paths count» أكبر من 0. |
| **DR-241 Teaches At is Concluded** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-242 Subject Label** | حقل «subject label» في سجل «teaches at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-243 Object Label** | حقل «object label» في سجل «teaches at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-244 Teaches At is Stated and in** | يُعدّ سجل «teaches at link» محققًا لشرط «teaches at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches at is in» مفعّلة. |
| **DR-245 Conclusion Count** | حقل «conclusion count» في سجل «teaches at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-246 Stated Count** | حقل «stated count» في سجل «teaches at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-247 Name** | حقل «name» في سجل «is classmate of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is classmate of »، ثم حقل «object label». |
| **DR-248 Is Classmate of is in** | حقل «is classmate of is in» في سجل «is classmate of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «classmate of is in». |
| **DR-249 Is Classmate of Stated Here** | يُصنّف سجل «is classmate of links» على أنه «classmate of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. |
| **DR-250 Symmetric is on** | حقل «symmetric is on» في سجل «is classmate of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-251 Is Classmate of Holds Reversed** | يُصنّف سجل «is classmate of links» على أنه «classmate of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «classmate of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | حقل «is classmate of from is classmate of links reversed count» في سجل «is classmate of links» هو عدد سجلات «is classmate of links» المرتبطة بسجل «is classmate of links». |
| **DR-253 Is Classmate of Holds** | يُصنّف سجل «is classmate of links» على أنه «classmate of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «classmate of stated here» مفعّلة أو حقل «is classmate of from is classmate of links reversed count» أكبر من 0. |
| **DR-254 Is Classmate of is Concluded** | يُصنّف سجل «is classmate of links» على أنه «classmate of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «classmate of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-255 Subject Label** | حقل «subject label» في سجل «is classmate of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-256 Object Label** | حقل «object label» في سجل «is classmate of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-257 Is Classmate of is Stated and in** | يُصنّف سجل «is classmate of links» على أنه «classmate of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. |
| **DR-258 Conclusion Count** | حقل «conclusion count» في سجل «is classmate of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «classmate of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-259 Stated Count** | حقل «stated count» في سجل «is classmate of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «classmate of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-260 Name** | حقل «name» في سجل «makes home with link» يُحسب على النحو الآتي: حقل «subject label»، ثم « makes their home with »، ثم حقل «object label». |
| **DR-261 Makes Home With is in** | حقل «makes home with is in» في سجل «makes home with link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-262 Makes Home With Stated Here** | يُعدّ سجل «makes home with link» محققًا لشرط «makes home with stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «makes home with is in» مفعّلة. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | حقل «makes home with from is child at home of links count» في سجل «makes home with link» هو عدد سجلات «is child at home of links» المرتبطة بسجل «makes home with link». |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | حقل «makes home with from is child at home of paths count» في سجل «makes home with link» هو عدد سجلات «is child at home of paths» المرتبطة بسجل «makes home with link». |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | حقل «makes home with from is spouse at home of links count» في سجل «makes home with link» هو عدد سجلات «is spouse at home of links» المرتبطة بسجل «makes home with link». |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | حقل «makes home with from is spouse at home of paths count» في سجل «makes home with link» هو عدد سجلات «is spouse at home of paths» المرتبطة بسجل «makes home with link». |
| **DR-267 Holds Directly** | يُعدّ سجل «makes home with link» محققًا لشرط «holds directly» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «makes home with stated here» مفعّلة، أو حقل «makes home with from is child at home of links count» أكبر من 0، أو حقل «makes home with from is child at home of paths count» أكبر من 0، أو حقل «makes home with from is spouse at home of links count» أكبر من 0، أو حقل «makes home with from is spouse at home of paths count» أكبر من 0. |
| **DR-268 Makes Home With Reach Count** | حقل «makes home with reach count» في سجل «makes home with link» هو عدد سجلات «vw makes home with links closure where holds directly» المرتبطة بسجل «makes home with link». |
| **DR-269 Transitive is on** | حقل «transitive is on» في سجل «makes home with link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-270 Makes Home With Holds** | يُعدّ سجل «makes home with link» محققًا لشرط «makes home with holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «makes home with reach count» أكبر من 0. |
| **DR-271 Makes Home With is Concluded** | يُعدّ سجل «makes home with link» محققًا لشرط «makes home with is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «makes home with holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-272 Subject Label** | حقل «subject label» في سجل «makes home with link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-273 Object Label** | حقل «object label» في سجل «makes home with link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-274 Makes Home With is Stated and in** | يُعدّ سجل «makes home with link» محققًا لشرط «makes home with is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «makes home with is in» مفعّلة. |
| **DR-275 Conclusion Count** | حقل «conclusion count» في سجل «makes home with link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «makes home with is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-276 Stated Count** | حقل «stated count» في سجل «makes home with link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «makes home with is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-277 Name** | حقل «name» في سجل «plays at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « plays at »، ثم حقل «object label». |
| **DR-278 Plays At is in** | حقل «plays at is in» في سجل «plays at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-279 Plays At Holds** | يُعدّ سجل «plays at link» محققًا لشرط «plays at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. |
| **DR-280 Plays At is Concluded** | يُعدّ سجل «plays at link» محققًا لشرط «plays at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «plays at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-281 Subject Label** | حقل «subject label» في سجل «plays at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-282 Object Label** | حقل «object label» في سجل «plays at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-283 Plays At is Stated and in** | يُعدّ سجل «plays at link» محققًا لشرط «plays at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. |
| **DR-284 Conclusion Count** | حقل «conclusion count» في سجل «plays at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «plays at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-285 Stated Count** | حقل «stated count» في سجل «plays at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «plays at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-286 Name** | حقل «name» في سجل «teaches link» يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches »، ثم حقل «object label». |
| **DR-287 Teaches is in** | حقل «teaches is in» في سجل «teaches link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-288 Teaches Holds** | يُعدّ سجل «teaches link» محققًا لشرط «teaches holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. |
| **DR-289 Teaches is Concluded** | يُعدّ سجل «teaches link» محققًا لشرط «teaches is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-290 Subject Label** | حقل «subject label» في سجل «teaches link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-291 Object Label** | حقل «object label» في سجل «teaches link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-292 Teaches is Stated and in** | يُعدّ سجل «teaches link» محققًا لشرط «teaches is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. |
| **DR-293 Conclusion Count** | حقل «conclusion count» في سجل «teaches link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-294 Stated Count** | حقل «stated count» في سجل «teaches link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-295 World Now** | حقل «world now» في سجل «reasoning» يُحسب على النحو الآتي: حقل «clock instant» مضافًا إليه عدد الثواني من حقل «clock set at» إلى التاريخ والوقت الحاليان مضروبًا في حقل «clock speed» مقرّبًا إلى 0 من المنازل العشرية من الثواني إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «clock is running» مفعّلة وحقل «clock set at» له قيمة، وفي سائر الحالات حقل «clock instant» إذا تحقق أنّ حقل «clock instant» له قيمة، وفي سائر الحالات قيمة فارغة. ⚠︎ آلي <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | حقل «attends links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». |
| **DR-297 Attends Links Stated Count** | حقل «attends links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». |
| **DR-298 Has Home Links Conclusion Count** | حقل «has home links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «has home links» المرتبطة بسجل «reasoning». |
| **DR-299 Has Home Links Stated Count** | حقل «has home links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «has home links» المرتبطة بسجل «reasoning». |
| **DR-300 Individuals Conclusion Count** | حقل «individuals conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-301 Individuals Contradiction Count** | حقل «individuals contradiction count» في سجل «reasoning» هو مجموع قيم حقل «contradiction count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-302 Individuals Stated Count** | حقل «individuals stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-303 Is Ancestor of Links Conclusion Count** | حقل «is ancestor of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». |
| **DR-304 Is Ancestor of Links Stated Count** | حقل «is ancestor of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». |
| **DR-305 Is Child At Home of Links Conclusion Count** | حقل «is child at home of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is child at home of links» المرتبطة بسجل «reasoning». |
| **DR-306 Is Child At Home of Links Stated Count** | حقل «is child at home of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is child at home of links» المرتبطة بسجل «reasoning». |
| **DR-307 Is Classmate of Links Conclusion Count** | حقل «is classmate of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». |
| **DR-308 Is Classmate of Links Stated Count** | حقل «is classmate of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». |
| **DR-309 Is Friend of Links Conclusion Count** | حقل «is friend of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». |
| **DR-310 Is Friend of Links Stated Count** | حقل «is friend of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». |
| **DR-311 Is Grandparent of Links Conclusion Count** | حقل «is grandparent of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». |
| **DR-312 Is Grandparent of Links Stated Count** | حقل «is grandparent of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». |
| **DR-313 Is Parent of Links Conclusion Count** | حقل «is parent of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-314 Is Parent of Links Contradiction Count** | حقل «is parent of links contradiction count» في سجل «reasoning» هو مجموع قيم حقل «contradiction count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-315 Is Parent of Links Stated Count** | حقل «is parent of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-316 Is Sibling of Links Conclusion Count** | حقل «is sibling of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». |
| **DR-317 Is Sibling of Links Stated Count** | حقل «is sibling of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | حقل «is spouse at home of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is spouse at home of links» المرتبطة بسجل «reasoning». |
| **DR-319 Is Spouse At Home of Links Stated Count** | حقل «is spouse at home of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is spouse at home of links» المرتبطة بسجل «reasoning». |
| **DR-320 Is Spouse of Links Conclusion Count** | حقل «is spouse of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». |
| **DR-321 Is Spouse of Links Stated Count** | حقل «is spouse of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». |
| **DR-322 Lives At Links Conclusion Count** | حقل «lives at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». |
| **DR-323 Lives At Links Stated Count** | حقل «lives at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «lives at links» المرتبطة بسجل «reasoning». |
| **DR-324 Makes Home With Links Conclusion Count** | حقل «makes home with links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «makes home with links» المرتبطة بسجل «reasoning». |
| **DR-325 Makes Home With Links Stated Count** | حقل «makes home with links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «makes home with links» المرتبطة بسجل «reasoning». |
| **DR-326 Plays At Links Conclusion Count** | حقل «plays at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». |
| **DR-327 Plays At Links Stated Count** | حقل «plays at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». |
| **DR-328 Teaches At Links Conclusion Count** | حقل «teaches at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «teaches at links» المرتبطة بسجل «reasoning». |
| **DR-329 Teaches At Links Stated Count** | حقل «teaches at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «teaches at links» المرتبطة بسجل «reasoning». |
| **DR-330 Teaches Links Conclusion Count** | حقل «teaches links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». |
| **DR-331 Teaches Links Stated Count** | حقل «teaches links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». |
| **DR-332 Bandstand Member Count** | حقل «bandstand member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «bandstand». |
| **DR-333 Big School Member Count** | حقل «big school member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school». |
| **DR-334 Big School Student Member Count** | حقل «big school student member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school student». |
| **DR-335 Building Member Count** | حقل «building member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «building». |
| **DR-336 Child At Home Member Count** | حقل «child at home member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «child at home». |
| **DR-337 Empty Building Member Count** | حقل «empty building member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «empty building». |
| **DR-338 Has No Home Stated Member Count** | حقل «has no home stated member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «has no home stated». |
| **DR-339 House Member Count** | حقل «house member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «house». |
| **DR-340 Juggles Member Count** | حقل «juggles member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «juggles». |
| **DR-341 Not a Parent Member Count** | حقل «not a parent member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «not a parent». |
| **DR-342 Person Member Count** | حقل «person member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person». |
| **DR-343 School Member Count** | حقل «school member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school». |
| **DR-344 Student Member Count** | حقل «student member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «student». |
| **DR-345 Teacher Member Count** | حقل «teacher member count» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «teacher». |
| **DR-346 Count of Stated Facts** | حقل «count of stated facts» في سجل «reasoning» يُحسب على النحو الآتي: حقل «attends links stated count» زائد حقل «has home links stated count» زائد حقل «individuals stated count» زائد حقل «is ancestor of links stated count» زائد حقل «is child at home of links stated count» زائد حقل «is classmate of links stated count» زائد حقل «is friend of links stated count» زائد حقل «is grandparent of links stated count» زائد حقل «is parent of links stated count» زائد حقل «is sibling of links stated count» زائد حقل «is spouse at home of links stated count» زائد حقل «is spouse of links stated count» زائد حقل «lives at links stated count» زائد حقل «makes home with links stated count» زائد حقل «plays at links stated count» زائد حقل «teaches at links stated count» زائد حقل «teaches links stated count». |
| **DR-347 Count of Conclusions** | حقل «count of conclusions» في سجل «reasoning» يُحسب على النحو الآتي: حقل «attends links conclusion count» زائد حقل «has home links conclusion count» زائد حقل «individuals conclusion count» زائد حقل «is ancestor of links conclusion count» زائد حقل «is child at home of links conclusion count» زائد حقل «is classmate of links conclusion count» زائد حقل «is friend of links conclusion count» زائد حقل «is grandparent of links conclusion count» زائد حقل «is parent of links conclusion count» زائد حقل «is sibling of links conclusion count» زائد حقل «is spouse at home of links conclusion count» زائد حقل «is spouse of links conclusion count» زائد حقل «lives at links conclusion count» زائد حقل «makes home with links conclusion count» زائد حقل «plays at links conclusion count» زائد حقل «teaches at links conclusion count» زائد حقل «teaches links conclusion count». |
| **DR-348 Count of Contradictions** | حقل «count of contradictions» في سجل «reasoning» يُحسب على النحو الآتي: حقل «individuals contradiction count» زائد حقل «is parent of links contradiction count». |
| **DR-349 Count of Violations** | حقل «count of violations» في سجل «reasoning» يُحسب على النحو الآتي: 0. |
| **DR-350 Is Consistent** | يُصنّف سجل «reasoning» على أنه «consistent» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of violations» يساوي 0. |
| **DR-351 Name** | حقل «name» في سجل «is spouse at home of paths» يُحسب على النحو الآتي: حقل «path start label»، ثم « is a spouse at home of »، ثم حقل «path end label». |
| **DR-352 Path Start** | حقل «path start» في سجل «is spouse at home of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-353 Path End** | حقل «path end» في سجل «is spouse at home of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-354 Upper Holds** | حقل «upper holds» في سجل «is spouse at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «spouse of holds». |
| **DR-355 Meets** | يُعدّ سجل «is spouse at home of paths» محققًا لشرط «meets» إذا تحقق أنّ حقل «path start» لا يساوي حقل «path end». |
| **DR-356 Chain is on** | حقل «chain is on» في سجل «is spouse at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-357 Start is Has No Home Stated** | حقل «start is has no home stated» في سجل «is spouse at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «path start» مصنّفًا على أنه «has no home stated». |
| **DR-358 Holds** | يُعدّ سجل «is spouse at home of paths» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «start is has no home stated» مفعّلة. |
| **DR-359 Is Spouse At Home of is in** | حقل «is spouse at home of is in» في سجل «is spouse at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «spouse at home of is in». |
| **DR-360 Is Spouse At Home of Holds** | يُصنّف سجل «is spouse at home of paths» على أنه «spouse at home of holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «spouse at home of is in» مفعّلة. |
| **DR-361 Makes Home With is in** | حقل «makes home with is in» في سجل «is spouse at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-362 Subproperty is on** | حقل «subproperty is on» في سجل «is spouse at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-363 Makes Home With Holds** | يُعدّ سجل «is spouse at home of paths» محققًا لشرط «makes home with holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «spouse at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». |
| **DR-364 Path Start Label** | حقل «path start label» في سجل «is spouse at home of paths» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-365 Path End Label** | حقل «path end label» في سجل «is spouse at home of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-366 Name** | حقل «name» في سجل «is grandparent of paths» يُحسب على النحو الآتي: حقل «path start label»، ثم « is grandparent of »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-367 Path Start** | حقل «path start» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-368 Middle** | حقل «middle» في سجل «is grandparent of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-369 Lower Start** | حقل «lower start» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-370 Path End** | حقل «path end» في سجل «is grandparent of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-371 Upper Holds** | حقل «upper holds» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «parent of holds». |
| **DR-372 Lower Holds** | حقل «lower holds» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» مصنّفًا على أنه «parent of holds». |
| **DR-373 Meets** | يُعدّ سجل «is grandparent of paths» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-374 Chain is on** | حقل «chain is on» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-375 Holds** | يُعدّ سجل «is grandparent of paths» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-376 Is Grandparent of is in** | حقل «is grandparent of is in» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». |
| **DR-377 Is Grandparent of Holds** | يُصنّف سجل «is grandparent of paths» على أنه «grandparent of holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-378 Path Start Label** | حقل «path start label» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-379 Middle Label** | حقل «middle label» في سجل «is grandparent of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-380 Path End Label** | حقل «path end label» في سجل «is grandparent of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |
| **DR-381 Name** | حقل «name» في سجل «is child at home of paths» يُحسب على النحو الآتي: حقل «path start label»، ثم « is a child at home of »، ثم حقل «path end label». |
| **DR-382 Path Start** | حقل «path start» في سجل «is child at home of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-383 Path End** | حقل «path end» في سجل «is child at home of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-384 Upper Holds** | حقل «upper holds» في سجل «is child at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «child of holds reversed». |
| **DR-385 Meets** | يُعدّ سجل «is child at home of paths» محققًا لشرط «meets» إذا تحقق أنّ حقل «path start» لا يساوي حقل «path end». |
| **DR-386 Chain is on** | حقل «chain is on» في سجل «is child at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-387 Start is Child At Home** | حقل «start is child at home» في سجل «is child at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «path start» مصنّفًا على أنه «child at home». |
| **DR-388 Holds** | يُعدّ سجل «is child at home of paths» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «start is child at home» مفعّلة. |
| **DR-389 Is Child At Home of is in** | حقل «is child at home of is in» في سجل «is child at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «child at home of is in». |
| **DR-390 Is Child At Home of Holds** | يُصنّف سجل «is child at home of paths» على أنه «child at home of holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «child at home of is in» مفعّلة. |
| **DR-391 Makes Home With is in** | حقل «makes home with is in» في سجل «is child at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-392 Subproperty is on** | حقل «subproperty is on» في سجل «is child at home of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-393 Makes Home With Holds** | يُعدّ سجل «is child at home of paths» محققًا لشرط «makes home with holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة، وعلامة «child at home of is in» مفعّلة، وعلامة «makes home with is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «path start» لا يساوي حقل «path end». |
| **DR-394 Path Start Label** | حقل «path start label» في سجل «is child at home of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-395 Path End Label** | حقل «path end label» في سجل «is child at home of paths» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-396 Name** | حقل «name» في سجل «lives at path» يُحسب على النحو الآتي: حقل «path start label»، ثم « lives at »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-397 Path Start** | حقل «path start» في سجل «lives at path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-398 Middle** | حقل «middle» في سجل «lives at path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-399 Lower Start** | حقل «lower start» في سجل «lives at path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-400 Path End** | حقل «path end» في سجل «lives at path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-401 Upper Holds** | حقل «upper holds» في سجل «lives at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «makes home with holds». |
| **DR-402 Lower Holds** | حقل «lower holds» في سجل «lives at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» حائزًا على «home holds». |
| **DR-403 Meets** | يُعدّ سجل «lives at path» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-404 Chain is on** | حقل «chain is on» في سجل «lives at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-405 Holds** | يُعدّ سجل «lives at path» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-406 Lives At is in** | حقل «lives at is in» في سجل «lives at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-407 Lives At Holds** | يُعدّ سجل «lives at path» محققًا لشرط «lives at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «lives at is in» مفعّلة. |
| **DR-408 Path Start Label** | حقل «path start label» في سجل «lives at path» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-409 Middle Label** | حقل «middle label» في سجل «lives at path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-410 Path End Label** | حقل «path end label» في سجل «lives at path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |
| **DR-411 Name** | حقل «name» في سجل «teaches at path» يُحسب على النحو الآتي: حقل «path start label»، ثم « teaches at »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-412 Path Start** | حقل «path start» في سجل «teaches at path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-413 Middle** | حقل «middle» في سجل «teaches at path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-414 Lower Start** | حقل «lower start» في سجل «teaches at path» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-415 Path End** | حقل «path end» في سجل «teaches at path» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-416 Upper Holds** | حقل «upper holds» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «teaches holds». |
| **DR-417 Lower Holds** | حقل «lower holds» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «attends holds». |
| **DR-418 Meets** | يُعدّ سجل «teaches at path» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-419 Chain is on** | حقل «chain is on» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-420 Holds** | يُعدّ سجل «teaches at path» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-421 Teaches At is in** | حقل «teaches at is in» في سجل «teaches at path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-422 Teaches At Holds** | يُعدّ سجل «teaches at path» محققًا لشرط «teaches at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «teaches at is in» مفعّلة. |
| **DR-423 Path Start Label** | حقل «path start label» في سجل «teaches at path» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-424 Middle Label** | حقل «middle label» في سجل «teaches at path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-425 Path End Label** | حقل «path end label» في سجل «teaches at path» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |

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
| **Individuals.LivesAtAsObjectCount** | تجميع | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | صيغة | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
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
| **HasHomeLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | صيغة | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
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
| **IsChildAtHomeOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | بحث | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | صيغة | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | تجميع | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | صيغة | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | بحث | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | صيغة | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | صيغة | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | صيغة | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | صيغة | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | صيغة | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | بحث | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | صيغة | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | تجميع | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | صيغة | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | بحث | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | صيغة | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | صيغة | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | صيغة | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | صيغة | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | صيغة | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | صيغة | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | صيغة | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | تجميع | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | تجميع | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | صيغة | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | صيغة | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | صيغة | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | صيغة | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | صيغة | `If(LivesAtIsStatedAndIn, 1, 0)` |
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
| **MakesHomeWithLinks.Name** | صيغة | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | بحث | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | صيغة | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | تجميع | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | تجميع | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | تجميع | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | تجميع | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | صيغة | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | تجميع | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | بحث | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | صيغة | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | صيغة | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | صيغة | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | صيغة | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | صيغة | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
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
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | تجميع | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | تجميع | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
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
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | تجميع | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | تجميع | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | تجميع | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | تجميع | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | تجميع | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | تجميع | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | تجميع | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | تجميع | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | تجميع | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | تجميع | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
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
| **Reasoning.CountOfStatedFacts** | صيغة | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | صيغة | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | صيغة | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | صيغة | `0` |
| **Reasoning.IsConsistent** | صيغة | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | صيغة | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | بحث | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | بحث | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | بحث | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | صيغة | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | بحث | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | بحث | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | صيغة | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | بحث | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | صيغة | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | بحث | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | بحث | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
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
| **IsChildAtHomeOfPaths.Name** | صيغة | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | بحث | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | بحث | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | بحث | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | صيغة | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | بحث | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | بحث | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | صيغة | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | بحث | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | صيغة | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | بحث | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | بحث | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | صيغة | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | بحث | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | بحث | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | بحث | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | بحث | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | بحث | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | بحث | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | صيغة | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | بحث | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | صيغة | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | بحث | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | بحث | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | بحث | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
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
