# 📘 Effortless Open Worlds, with a rulebook underneath — Документация

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Декларативные бизнес-правила, построенные из книги правил. Каждое утверждение
> выражает истину предметной области — это не процедура и не императив.
> Формулы книги правил — единственный источник истины; этот документ — их
> прочтение на простом языке.

## 1 Бизнес-словарь

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Определяется по приоритету: individual ID, если label пусто; во всех остальных случаях — label. | _The individual's label, or its id when it has none._ |
| Label | Определённый атрибут. | _Its rdfs:label._ |
| Is Stated Bandstand | Определённый атрибут. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Определённый атрибут. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Определённый атрибут. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Определённый атрибут. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Определённый атрибут. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Определённый атрибут. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Определённый атрибут. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Определённый атрибут. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Определённый атрибут. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Определённый атрибут. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Определённый атрибут. | _hasFavoriteColor._ |
| Has Grade Level | Определённый атрибут. | _hasGradeLevel._ |
| Has Role | Определённый атрибут. | _hasRole._ |
| House Number | Определённый атрибут. | _houseNumber._ |
| Is Juggler | Определённый атрибут. | _isJuggler._ |
| On Street | Определённый атрибут. | _onStreet._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Истинно, когда выполняется всё следующее: признак «bandstand class is in» установлен и признак «stated bandstand» установлен. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds». | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и attends as object count больше 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class School is part of the ontology._ |
| Is School | Истинно, когда выполняется всё следующее: признак «school class is in» установлен и выполняется хотя бы одно из следующего: признак «stated school» установлен или признак «school by domain» установлен. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds». | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: attends as subject count больше 0; has grade level имеет значение; или has role имеет значение. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class Student is part of the ontology._ |
| Is Student | Истинно, когда выполняется всё следующее: признак «student class is in» установлен и выполняется хотя бы одно из следующего: признак «stated student» установлен или признак «student by domain» установлен. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Берётся из связанного «reasoning». | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «subject is student». | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Истинно, когда выполняется всё следующее: признак «big school class is in» установлен и выполняется всё следующее: признак «school» установлен и big school count не меньше big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «object is big school». | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Истинно, когда выполняется всё следующее: признак «big school student class is in» установлен и big school student count больше 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Истинно, когда выполняется всё следующее: признак «subclass is on» установлен и признак «school» установлен. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class Building is part of the ontology._ |
| Is Building | Истинно, когда выполняется всё следующее: признак «building class is in» установлен и выполняется хотя бы одно из следующего: признак «stated building» установлен или признак «building by subclass» установлен. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Истинно, когда выполняется всё следующее: признак «child at home class is in» установлен и признак «stated child at home» установлен. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Истинно, когда выполняется всё следующее: признак «subclass is on» установлен и признак «child at home itself» установлен. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Истинно, когда связанный «reasoning» имеет «no home stated class is in». | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Истинно, когда выполняется всё следующее: признак «no home stated class is in» установлен и выполняется хотя бы одно из следующего: признак «stated has no home stated» установлен или признак «has no home stated by subclass» установлен. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Число записей «has home links» (individual), которые имеют «home holds». | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Число записей «is ancestor of links» (individual), которые являются «ancestor of holds». | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Число записей «is friend of links» (individual), которые являются «friend of holds». | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Число записей «is parent of links» (individual), которые являются «parent of holds». | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Число записей «is sibling of links» (individual), которые являются «sibling of holds». | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Число записей «is spouse of links» (individual), которые являются «spouse of holds». | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Число записей «is ancestor of links» (individual), которые являются «ancestor of holds». | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Число записей «is friend of links» (individual), которые являются «friend of holds». | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Число записей «is parent of links» (individual), которые являются «parent of holds». | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: has home as subject count больше 0; is ancestor of as subject count больше 0; is friend of as subject count больше 0; is parent of as subject count больше 0; is sibling of as subject count больше 0; is spouse of as subject count больше 0; is ancestor of as object count больше 0; is friend of as object count больше 0; is parent of as object count больше 0; has favorite color имеет значение; или is juggler, затем пустая строка имеет значение. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Истинно, когда выполняется всё следующее: признак «subclass is on» установлен и признак «child at home itself» установлен. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Истинно, когда выполняется всё следующее: признак «not a parent class is in» установлен и признак «not a parent by subclass» установлен. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Истинно, когда выполняется всё следующее: признак «subclass is on» установлен и выполняется хотя бы одно из следующего: признак «has no home stated itself» установлен; признак «not a parent itself» установлен; или признак «student» установлен. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class Person is part of the ontology._ |
| Is Person | Истинно, когда выполняется всё следующее: признак «person class is in» установлен и выполняется хотя бы одно из следующего: признак «stated person» установлен; признак «person by domain» установлен; или признак «person by subclass» установлен. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Число записей «has home links» (individual), которые имеют «home holds». | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Истинно, когда выполняется всё следующее: признак «person» установлен и has no home stated count равно 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Истинно, когда выполняется всё следующее: признак «no home stated class is in» установлен и выполняется хотя бы одно из следующего: признак «has no home stated itself» установлен или признак «has no home stated by definition» установлен. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Число записей «is parent of links» (individual), которые являются «parent of holds». | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Истинно, когда выполняется всё следующее: признак «person» установлен и not a parent count равно 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Истинно, когда выполняется всё следующее: признак «not a parent class is in» установлен и выполняется хотя бы одно из следующего: признак «not a parent itself» установлен или признак «not a parent by definition» установлен. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Истинно, когда выполняется всё следующее: признак «has no home stated» установлен и признак «not a parent» установлен. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Истинно, когда выполняется всё следующее: признак «child at home class is in» установлен и выполняется хотя бы одно из следующего: признак «child at home itself» установлен или признак «child at home by definition» установлен. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds». | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Истинно, когда выполняется всё следующее: признак «empty building class is in» установлен и выполняется всё следующее: признак «building» установлен и empty building count равно 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Число записей «has home links» (individual), которые имеют «home holds». | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | Число записей «keeps house at links» (individual), которые удовлетворяют условию «house at holds». | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | Число записей «lives at links» (individual), которые удовлетворяют условию «at holds». | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | Число записей «parent home links» (individual), которые являются «parent home holds». | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | Число записей «spouse home links» (individual), которые являются «spouse home holds». | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: has home as object count больше 0; keeps house at as object count больше 0; lives at as object count больше 0; parent home as object count больше 0; spouse home as object count больше 0; house number имеет значение; или on street имеет значение. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class House is part of the ontology._ |
| Is House | Истинно, когда выполняется всё следующее: признак «house class is in» установлен и выполняется хотя бы одно из следующего: признак «stated house» установлен или признак «house by domain» установлен. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Истинно, когда выполняется всё следующее: признак «juggles class is in» установлен и выполняется всё следующее: is juggler, затем пустая строка имеет значение и is juggler равно истина. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Истинно, когда связанный «reasoning» является «in». | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Истинно, когда выполняется всё следующее: признак «teacher class is in» установлен и признак «stated teacher» установлен. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Истинно, когда выполняется всё следующее: признак «bandstand» установлен и признак «stated bandstand» не установлен. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Истинно, когда выполняется всё следующее: признак «building» установлен и признак «stated building» не установлен. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Истинно, когда выполняется всё следующее: признак «child at home» установлен и признак «stated child at home» не установлен. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Истинно, когда выполняется всё следующее: признак «has no home stated» установлен и признак «stated has no home stated» не установлен. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Истинно, когда выполняется всё следующее: признак «house» установлен и признак «stated house» не установлен. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Истинно, когда выполняется всё следующее: признак «person» установлен и признак «stated person» не установлен. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Истинно, когда выполняется всё следующее: признак «school» установлен и признак «stated school» не установлен. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Истинно, когда выполняется всё следующее: признак «student» установлен и признак «stated student» не установлен. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Истинно, когда выполняется всё следующее: признак «teacher» установлен и признак «stated teacher» не установлен. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Истинно, когда выполняется всё следующее: признак «disjoint is on» установлен; признак «house» установлен; и признак «person» установлен. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Истинно, когда выполняется всё следующее: признак «stated bandstand» установлен и признак «bandstand class is in» установлен. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Истинно, когда выполняется всё следующее: признак «stated building» установлен и признак «building class is in» установлен. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Истинно, когда выполняется всё следующее: признак «stated child at home» установлен и признак «child at home class is in» установлен. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Истинно, когда выполняется всё следующее: признак «stated has no home stated» установлен и признак «no home stated class is in» установлен. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Истинно, когда выполняется всё следующее: признак «stated house» установлен и признак «house class is in» установлен. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Истинно, когда выполняется всё следующее: признак «stated person» установлен и признак «person class is in» установлен. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Истинно, когда выполняется всё следующее: признак «stated school» установлен и признак «school class is in» установлен. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Истинно, когда выполняется всё следующее: признак «stated student» установлен и признак «student class is in» установлен. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Истинно, когда выполняется всё следующее: признак «stated teacher» установлен и признак «teacher class is in» установлен. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Вычисляется как число выполняющихся условий из следующих: признак «bandstand concluded» установлен; признак «big school» установлен; признак «big school student» установлен; признак «building concluded» установлен; признак «child at home concluded» установлен; признак «empty building» установлен; признак «has no home stated concluded» установлен; признак «house concluded» установлен; признак «juggles» установлен; признак «not a parent» установлен; признак «person concluded» установлен; признак «school concluded» установлен; признак «student concluded» установлен; и признак «teacher concluded» установлен. | _How many conclusions are counted on this row._ |
| Contradiction Count | Определяется по приоритету: 1, если признак «house and person» установлен; во всех остальных случаях — 0. | _How many contradictions this row shows._ |
| Stated Count | Вычисляется как число выполняющихся условий из следующих: признак «stated bandstand and in» установлен; признак «stated building and in» установлен; признак «stated child at home and in» установлен; признак «stated has no home stated and in» установлен; признак «stated house and in» установлен; признак «stated person and in» установлен; признак «stated school and in» установлен; признак «stated student and in» установлен; признак «stated teacher and in» установлен; has favorite color имеет значение; has grade level имеет значение; has role имеет значение; house number имеет значение; is juggler, затем пустая строка имеет значение; и on street имеет значение. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is parent of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Is Stated As Inverse | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Истинно, когда связанный «reasoning» является «child of is in». | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Истинно, когда связанный «reasoning» является «parent of is in». | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Истинно, когда выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Истинно, когда выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен или выполняется всё следующее: признак «stated as inverse» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Истинно, когда связанный «reasoning» является «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Истинно, когда выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «ancestor of is in» установлен; признак «parent of is in» установлен; признак «subproperty is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен; признак «ancestor of is in» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Истинно, когда выполняется всё следующее: признак «child of holds reversed» установлен и признак «stated as inverse» не установлен. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Истинно, когда выполняется всё следующее: признак «parent of holds» установлен и признак «stated» не установлен. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Число записей «is spouse of links», связанных с is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Истинно, когда выполняется всё следующее: признак «disjoint is on» установлен; признак «parent of holds» установлен; и is parent of meets is spouse of count больше 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Вычисляется как число выполняющихся условий из следующих: признак «child of is concluded reversed» установлен и признак «parent of is concluded» установлен. | _How many conclusions are counted on this row._ |
| Contradiction Count | Определяется по приоритету: 1, если признак «parent of clashes is spouse of» установлен; во всех остальных случаях — 0. | _How many contradictions this row shows._ |
| Stated Count | Вычисляется как число выполняющихся условий из следующих: признак «child of is stated and in» установлен и признак «parent of is stated and in» установлен. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is friend of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Истинно, когда связанный «reasoning» является «friend of is in». | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «friend of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Число записей «is friend of links», связанных с is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «friend of stated here» установлен или is friend of from is friend of links reversed count больше 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Истинно, когда выполняется всё следующее: признак «friend of holds» установлен и признак «stated» не установлен. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «friend of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «friend of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « has home », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Истинно, когда связанный «reasoning» имеет «home is in». | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | Истинно, когда связанный «reasoning» является «in». | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «home is in» установлен; признак «keeps house at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «home is in» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Истинно, когда выполняется всё следующее: признак «home holds» установлен и признак «stated» не установлен. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «home is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «home is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is spouse of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Истинно, когда связанный «reasoning» является «spouse of is in». | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «spouse of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Число записей «is spouse of links», связанных с is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «spouse of stated here» установлен или is spouse of from is spouse of links reversed count больше 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Истинно, когда выполняется всё следующее: признак «spouse of holds» установлен и признак «stated» не установлен. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «spouse of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «spouse of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « lives at a parent's home », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | Истинно, когда связанный «reasoning» является «in». | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «parent home is in» установлен. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | Число записей «parent home paths», связанных с parent home link. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «parent home stated here» установлен или parent home from parent home paths count больше 0. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «lives at is in» установлен; признак «parent home is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | Истинно, когда выполняется всё следующее: признак «parent home holds» установлен и признак «stated» не установлен. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «parent home is in» установлен. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «parent home is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «parent home is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « lives at their spouse's home », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | Истинно, когда связанный «reasoning» является «in». | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse home is in» установлен. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | Число записей «spouse home paths», связанных с spouse home link. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «spouse home stated here» установлен или spouse home from spouse home paths count больше 0. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | Истинно, когда связанный «reasoning» является «in». | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «keeps house at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | Истинно, когда выполняется всё следующее: признак «spouse home holds» установлен и признак «stated» не установлен. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse home is in» установлен. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «spouse home is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «spouse home is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « attends », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Истинно, когда связанный «reasoning» является «in». | _Whether attends is part of the ontology._ |
| Attends Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Истинно, когда связанный «subject» является «student». | _Whether the individual at Subject is a Student._ |
| Object is Big School | Истинно, когда связанный «object» является «big school». | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Истинно, когда выполняется всё следующее: признак «attends holds» установлен и признак «stated» не установлен. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Attends is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «attends is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «attends is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is ancestor of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Истинно, когда связанный «reasoning» является «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Число записей «is parent of links», связанных с is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Истинно, когда выполняется хотя бы одно из следующего: признак «ancestor of stated here» установлен или is ancestor of from is parent of links count больше 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Определённый атрибут. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Число записей «vw is ancestor of links closure where holds directly», связанных с is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и is ancestor of reach count больше 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Истинно, когда выполняется всё следующее: признак «ancestor of holds» установлен и признак «stated» не установлен. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «ancestor of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «ancestor of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « keeps house at », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | Истинно, когда связанный «reasoning» является «in». | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «keeps house at is in» установлен. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | Число записей «has home links», связанных с keeps house at link. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | Число записей «spouse home links», связанных с keeps house at link. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | Число записей «spouse home paths», связанных с keeps house at link. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «keeps house at stated here» установлен; keeps house at from has home links count больше 0; keeps house at from spouse home links count больше 0; или keeps house at from spouse home paths count больше 0. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | Истинно, когда выполняется всё следующее: признак «keeps house at holds» установлен и признак «stated» не установлен. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «keeps house at is in» установлен. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «keeps house at is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «keeps house at is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is grandparent of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Истинно, когда связанный «reasoning» является «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Число записей «is grandparent of paths», связанных с is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «grandparent of stated here» установлен или is grandparent of from is grandparent of paths count больше 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Истинно, когда выполняется всё следующее: признак «grandparent of holds» установлен и признак «stated» не установлен. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «grandparent of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «grandparent of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is sibling of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Истинно, когда связанный «reasoning» является «sibling of is in». | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «sibling of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Число записей «is sibling of links», связанных с is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «sibling of stated here» установлен или is sibling of from is sibling of links reversed count больше 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Истинно, когда выполняется всё следующее: признак «sibling of holds» установлен и признак «stated» не установлен. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «sibling of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «sibling of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « lives at », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Число записей «has home links», связанных с lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | Число записей «keeps house at links», связанных с lives at link. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | Число записей «parent home links», связанных с lives at link. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | Число записей «parent home paths», связанных с lives at link. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | Число записей «spouse home links», связанных с lives at link. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | Число записей «spouse home paths», связанных с lives at link. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «lives at stated here» установлен; lives at from has home links count больше 0; lives at from keeps house at links count больше 0; lives at from parent home links count больше 0; lives at from parent home paths count больше 0; lives at from spouse home links count больше 0; или lives at from spouse home paths count больше 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Истинно, когда выполняется всё следующее: признак «lives at holds» установлен и признак «stated» не установлен. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «lives at is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «lives at is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « teaches at », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Истинно, когда связанный «reasoning» является «in». | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «teaches at is in» установлен. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Число записей «teaches at paths», связанных с teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «teaches at stated here» установлен или teaches at from teaches at paths count больше 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Истинно, когда выполняется всё следующее: признак «teaches at holds» установлен и признак «stated» не установлен. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «teaches at is in» установлен. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «teaches at is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «teaches at is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is classmate of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Истинно, когда связанный «reasoning» является «classmate of is in». | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «classmate of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Число записей «is classmate of links», связанных с is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «classmate of stated here» установлен или is classmate of from is classmate of links reversed count больше 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Истинно, когда выполняется всё следующее: признак «classmate of holds» установлен и признак «stated» не установлен. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «classmate of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «classmate of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « plays at », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Истинно, когда связанный «reasoning» является «in». | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Истинно, когда выполняется всё следующее: признак «plays at holds» установлен и признак «stated» не установлен. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «plays at is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «plays at is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « teaches », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Истинно, когда связанный «reasoning» является «in». | _Whether teaches is part of the ontology._ |
| Teaches Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Истинно, когда выполняется всё следующее: признак «teaches holds» установлен и признак «stated» не установлен. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «teaches is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «teaches is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Table** | ERB table идентифицируется по полю table name. | — |
| Table Name | Определённый атрибут. | — |
| Ontology Role | Определённый атрибут. | — |
| Ontology Label | Определённый атрибут. | — |
| Rdfs Label | Определённый атрибут. | — |
| Subject Field | Определённый атрибут. | — |
| Object Field | Определённый атрибут. | — |
| Value Field | Определённый атрибут. | — |
| Stated Field | Определённый атрибут. | — |
| Inverse Label | Определённый атрибут. | — |
| Inverse Rdfs Label | Определённый атрибут. | — |
| Inverse Stated Field | Определённый атрибут. | — |
| Is Symmetric | Определённый атрибут. | — |
| Is Transitive | Определённый атрибут. | — |
| Is Functional | Определённый атрибут. | — |
| Is Irreflexive | Определённый атрибут. | — |
| Is Asymmetric | Определённый атрибут. | — |
| Sub Property of | Определённый атрибут. | — |
| Disjoint With | Определённый атрибут. | — |
| Chain of | Определённый атрибут. | — |
| Chain From | Определённый атрибут. | — |
| Domain Class | Определённый атрибут. | — |
| Range Class | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Field** | ERB field идентифицируется по полю ERB table. | — |
| ERB Table | Определённый атрибут. | — |
| Field Name | Определённый атрибут. | — |
| Ontology Role | Определённый атрибут. | — |
| Ontology Label | Определённый атрибут. | — |
| Type of | Определённый атрибут. | — |
| Rdfs Label | Определённый атрибут. | — |
| Disjoint Classes | Определённый атрибут. | — |
| Rows are Distinct | Определённый атрибут. | — |
| Is Functional | Определённый атрибут. | — |
| Is Symmetric | Определённый атрибут. | — |
| Is Transitive | Определённый атрибут. | — |
| Is Irreflexive | Определённый атрибут. | — |
| Is Asymmetric | Определённый атрибут. | — |
| Sub Property of | Определённый атрибут. | — |
| Disjoint With | Определённый атрибут. | — |
| Domain Class | Определённый атрибут. | — |
| Range Class | Определённый атрибут. | — |
| Intersection of | Определённый атрибут. | — |
| On Property | Определённый атрибут. | — |
| On Inverse | Определённый атрибут. | — |
| Has Value | Определённый атрибут. | — |
| Some Values From | Определённый атрибут. | — |
| Min Count | Определённый атрибут. | — |
| On Class | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Определённый атрибут. | — |
| Predicate | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Object is Literal | Определённый атрибут. | — |
| Datatype | Определённый атрибут. | — |
| Turtle | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary идентифицируется по полю label. | — |
| Label | Определённый атрибут. | — |
| Namespace | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link идентифицируется по полю thing. | — |
| Thing | Определённый атрибут. | — |
| Property | Определённый атрибут. | — |
| Relation | Определённый атрибут. | — |
| Vocabulary | Определённый атрибут. | — |
| Local Name | Определённый атрибут. | — |
| Outside Label | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Определённый атрибут. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Определённый атрибут. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Определённый атрибут. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Определённый атрибут. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Определённый атрибут. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Определённый атрибут. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Определённый атрибут. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Определённый атрибут. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Определённый атрибут. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Определённый атрибут. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Определённый атрибут. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Определённый атрибут. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Определённый атрибут. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Определённый атрибут. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Определённый атрибут. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Определённый атрибут. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Определённый атрибут. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Определённый атрибут. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | Определённый атрибут. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Определённый атрибут. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | Определённый атрибут. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Определённый атрибут. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | Определённый атрибут. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Определённый атрибут. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Определённый атрибут. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Определённый атрибут. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Определённый атрибут. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Определённый атрибут. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Определённый атрибут. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Определённый атрибут. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Определённый атрибут. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Определённый атрибут. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Определённый атрибут. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Определённый атрибут. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Определённый атрибут. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Определённый атрибут. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Определённый атрибут. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Определённый атрибут. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Определённый атрибут. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Определённый атрибут. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Определённый атрибут. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Определённый атрибут. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Определённый атрибут. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Вычисляется как число секунд от clock set at до текущие дата и время умножить на clock speed, округлённое до 0 знаков после запятой секунд после clock instant, если выполняется всё следующее: признак «clock is running» установлен и clock set at имеет значение, во всех остальных случаях — clock instant, если clock instant имеет значение, во всех остальных случаях — нет значения. ⚠︎ механически <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Определённый атрибут. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Сумма «conclusion count» по записям «attends links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Сумма «stated count» по записям «attends links», связанным с reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Сумма «conclusion count» по записям «has home links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Сумма «stated count» по записям «has home links», связанным с reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Сумма «conclusion count» по записям «individuals», связанным с reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Сумма «contradiction count» по записям «individuals», связанным с reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Сумма «stated count» по записям «individuals», связанным с reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Сумма «conclusion count» по записям «is ancestor of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Сумма «stated count» по записям «is ancestor of links», связанным с reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Сумма «conclusion count» по записям «is classmate of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Сумма «stated count» по записям «is classmate of links», связанным с reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Сумма «conclusion count» по записям «is friend of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Сумма «stated count» по записям «is friend of links», связанным с reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Сумма «conclusion count» по записям «is grandparent of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Сумма «stated count» по записям «is grandparent of links», связанным с reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Сумма «conclusion count» по записям «is parent of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Сумма «contradiction count» по записям «is parent of links», связанным с reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Сумма «stated count» по записям «is parent of links», связанным с reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Сумма «conclusion count» по записям «is sibling of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Сумма «stated count» по записям «is sibling of links», связанным с reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Сумма «conclusion count» по записям «is spouse of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Сумма «stated count» по записям «is spouse of links», связанным с reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | Сумма «conclusion count» по записям «keeps house at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | Сумма «stated count» по записям «keeps house at links», связанным с reasoning. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | Сумма «conclusion count» по записям «lives at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Сумма «stated count» по записям «lives at links», связанным с reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | Сумма «conclusion count» по записям «parent home links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | Сумма «stated count» по записям «parent home links», связанным с reasoning. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | Сумма «conclusion count» по записям «plays at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Сумма «stated count» по записям «plays at links», связанным с reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | Сумма «conclusion count» по записям «spouse home links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | Сумма «stated count» по записям «spouse home links», связанным с reasoning. | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | Сумма «conclusion count» по записям «teaches at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Сумма «stated count» по записям «teaches at links», связанным с reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Сумма «conclusion count» по записям «teaches links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Сумма «stated count» по записям «teaches links», связанным с reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Число записей «individuals» (reasoning), которые являются «bandstand». | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Число записей «individuals» (reasoning), которые являются «big school». | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Число записей «individuals» (reasoning), которые являются «big school student». | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Число записей «individuals» (reasoning), которые являются «building». | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Число записей «individuals» (reasoning), которые являются «child at home». | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Число записей «individuals» (reasoning), которые являются «empty building». | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Число записей «individuals» (reasoning), которые являются «has no home stated». | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Число записей «individuals» (reasoning), которые являются «house». | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Число записей «individuals» (reasoning), которые являются «juggles». | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Число записей «individuals» (reasoning), которые являются «not a parent». | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Число записей «individuals» (reasoning), которые являются «person». | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Число записей «individuals» (reasoning), которые являются «school». | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Число записей «individuals» (reasoning), которые являются «student». | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Число записей «individuals» (reasoning), которые являются «teacher». | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Вычисляется как attends links stated count плюс has home links stated count плюс individuals stated count плюс is ancestor of links stated count плюс is classmate of links stated count плюс is friend of links stated count плюс is grandparent of links stated count плюс is parent of links stated count плюс is sibling of links stated count плюс is spouse of links stated count плюс keeps house at links stated count плюс lives at links stated count плюс parent home links stated count плюс plays at links stated count плюс spouse home links stated count плюс teaches at links stated count плюс teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Вычисляется как attends links conclusion count плюс has home links conclusion count плюс individuals conclusion count плюс is ancestor of links conclusion count плюс is classmate of links conclusion count плюс is friend of links conclusion count плюс is grandparent of links conclusion count плюс is parent of links conclusion count плюс is sibling of links conclusion count плюс is spouse of links conclusion count плюс keeps house at links conclusion count плюс lives at links conclusion count плюс parent home links conclusion count плюс plays at links conclusion count плюс spouse home links conclusion count плюс teaches at links conclusion count плюс teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Вычисляется как individuals contradiction count плюс is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Вычисляется как 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Истинно, когда выполняется всё следующее: count of contradictions равно 0 и count of violations равно 0. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | Вычисляется как 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>Примеры данных</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-28T16:46:50+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Вычисляется как path start label, затем « is grandparent of », затем path end label, затем « through », затем middle label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes isParentOf true._ |
| Lower | Определённый атрибут. | _The row that makes isParentOf true._ |
| Path Start | «subject» связанного «upper». | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | «object» связанного «upper». | _Where the isParentOf fact ends._ |
| Lower Start | «subject» связанного «lower». | _Where the isParentOf fact begins._ |
| Path End | «object» связанного «lower». | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «parent of holds». | _Whether the isParentOf fact holds._ |
| Lower Holds | Истинно, когда связанный «lower» является «parent of holds». | _Whether the isParentOf fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда выполняется всё следующее: middle равно lower start и path start не равно path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Истинно, когда связанный «reasoning» является «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «grandparent of is in» установлен. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | «subject label» связанного «upper». | _The name of the individual the path begins at._ |
| Middle Label | «object label» связанного «upper». | _The name of the individual the path passes through._ |
| Path End Label | «object label» связанного «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | Вычисляется как path start label, затем « lives at their spouse's home », затем path end label, затем « through », затем middle label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes isSpouseOf true._ |
| Lower | Определённый атрибут. | _The row that makes hasHome true._ |
| Path Start | «subject» связанного «upper». | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | «object» связанного «upper». | _Where the isSpouseOf fact ends._ |
| Lower Start | «subject» связанного «lower». | _Where the hasHome fact begins._ |
| Path End | «object» связанного «lower». | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «spouse of holds». | _Whether the isSpouseOf fact holds._ |
| Lower Holds | Истинно, когда связанный «lower» имеет «home holds». | _Whether the hasHome fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда выполняется всё следующее: middle равно lower start и path start не равно path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Истинно, когда связанный «path start» является «has no home stated». | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; признак «lower holds» установлен; и признак «start is has no home stated» установлен. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | Истинно, когда связанный «reasoning» является «in». | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «spouse home is in» установлен. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | Истинно, когда связанный «reasoning» является «in». | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен; признак «keeps house at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | «subject label» связанного «upper». | _The name of the individual the path begins at._ |
| Middle Label | «object label» связанного «upper». | _The name of the individual the path passes through._ |
| Path End Label | «object label» связанного «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | Вычисляется как path start label, затем « lives at a parent's home », затем path end label, затем « through », затем middle label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes isChildOf true._ |
| Lower | Определённый атрибут. | _The row that makes keepsHouseAt true._ |
| Path Start | «object» связанного «upper». | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | «subject» связанного «upper». | _Where the isChildOf fact ends._ |
| Lower Start | «subject» связанного «lower». | _Where the keepsHouseAt fact begins._ |
| Path End | «object» связанного «lower». | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «child of holds reversed». | _Whether the isChildOf fact holds._ |
| Lower Holds | Истинно, когда связанный «lower» является «keeps house at holds». | _Whether the keepsHouseAt fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда выполняется всё следующее: middle равно lower start и path start не равно path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Истинно, когда связанный «path start» является «child at home». | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; признак «lower holds» установлен; и признак «start is child at home» установлен. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | Истинно, когда связанный «reasoning» является «in». | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «parent home is in» установлен. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен; признак «lives at is in» установлен; признак «parent home is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | «object label» связанного «upper». | _The name of the individual the path begins at._ |
| Middle Label | «subject label» связанного «upper». | _The name of the individual the path passes through._ |
| Path End Label | «object label» связанного «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Вычисляется как path start label, затем « teaches at », затем path end label, затем « through », затем middle label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes teaches true._ |
| Lower | Определённый атрибут. | _The row that makes attends true._ |
| Path Start | «subject» связанного «upper». | _Where the path begins: who the teaches fact is said of._ |
| Middle | «object» связанного «upper». | _Where the teaches fact ends._ |
| Lower Start | «subject» связанного «lower». | _Where the attends fact begins._ |
| Path End | «object» связанного «lower». | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «teaches holds». | _Whether the teaches fact holds._ |
| Lower Holds | Истинно, когда связанный «lower» является «attends holds». | _Whether the attends fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда выполняется всё следующее: middle равно lower start и path start не равно path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Истинно, когда связанный «reasoning» является «in». | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «teaches at is in» установлен. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | «subject label» связанного «upper». | _The name of the individual the path begins at._ |
| Middle Label | «object label» связанного «upper». | _The name of the individual the path passes through._ |
| Path End Label | «object label» связанного «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Определённый атрибут. | _link (a property's fact) or class (a membership)._ |
| Term | Определённый атрибут. | _The property or the class._ |
| Words | Определённый атрибут. | _The term in words: its label where the ontology gives one._ |
| Table Name | Определённый атрибут. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Определённый атрибут. | _The field holding who the fact is said of._ |
| Object Field | Определённый атрибут. | _The field holding what it links to; none for a class._ |
| Holds Field | Определённый атрибут. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Определённый атрибут. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Определённый атрибут. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Определённый атрибут. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Примеры данных</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Определённый атрибут. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | Определённый атрибут. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Определённый атрибут. | _The table whose rows can fail it._ |
| Subject Field | Определённый атрибут. | _The field holding the first individual._ |
| Object Field | Определённый атрибут. | _The field holding the second; none for classes._ |
| Flag Field | Определённый атрибут. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Примеры данных</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | Определённый атрибут. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | Определённый атрибут. | _The class._ |
| Terms | Определённый атрибут. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | Определённый атрибут. | _The table whose rows say it._ |
| Flag Field | Определённый атрибут. | _The yes/no field that is TRUE on a row that says it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Определённый атрибут. | _What it says._ |
| Why | Определённый атрибут. | _Why no formula reads it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Определённый атрибут. | _The class in words._ |
| Intersection of | Определённый атрибут. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Определённый атрибут. | _The property the definition asks about._ |
| On Inverse | Определённый атрибут. | _TRUE when the property is read backwards._ |
| Has Value | Определённый атрибут. | _The value, or the individual, the property must have._ |
| Some Values From | Определённый атрибут. | _The class at least one of the property's values must be of._ |
| Min Count | Определённый атрибут. | _The least number of the property's values._ |
| Min Count From | Определённый атрибут. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Определённый атрибут. | _The class the counted values must be of._ |
| Max Count | Определённый атрибут. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Определённый атрибут. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Определённый атрибут. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Определённый атрибут. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Определённый атрибут. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Определённый атрибут. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | Определённый атрибут. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | Определённый атрибут. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>Примеры данных</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 Типы фактов

- **is parent of links** может ссылаться на один **individual**
- **is friend of links** может ссылаться на один **individual**
- **has home link** может ссылаться на один **individual**
- **is spouse of links** может ссылаться на один **individual**
- **parent home link** может ссылаться на один **individual**
- **spouse home link** может ссылаться на один **individual**
- **attends link** может ссылаться на один **individual**
- **is ancestor of links** может ссылаться на один **individual**
- **keeps house at link** может ссылаться на один **individual**
- **is grandparent of links** может ссылаться на один **individual**
- **is sibling of links** может ссылаться на один **individual**
- **lives at link** может ссылаться на один **individual**
- **teaches at link** может ссылаться на один **individual**
- **is classmate of links** может ссылаться на один **individual**
- **plays at link** может ссылаться на один **individual**
- **teaches link** может ссылаться на один **individual**
- **is grandparent of paths** может ссылаться на один **is parent of links**
- **spouse home path** может ссылаться на один **is spouse of links**
- **spouse home path** может ссылаться на один **has home link**
- **parent home path** может ссылаться на один **is parent of links**
- **parent home path** может ссылаться на один **keeps house at link**
- **teaches at path** может ссылаться на один **teaches link**
- **teaches at path** может ссылаться на один **attends link**

## 2b Правила достижимости

_Правило достижимости — это транзитивное замыкание: отношения, действующие не только
напрямую, но и через любую цепочку того же отношения. Заявленные рёбра — единственный
источник истины; выведенные рёбра — их необходимые следствия._

- **Is Ancestor of Closure** — один is ancestor of links достижим из другого по отношению **is ancestor of**
  когда второй достижим из первого по одному или нескольким рёбрам **is ancestor of**
  (от его subject к его object), заявленным напрямую или достигнутым транзитивно.
  - Ребро **заявлено**, когда оно напрямую существует в is ancestor of links; оно **выведено**,
    когда прямого ребра нет, но оно следует из цепочки заявленных рёбер.
  - **Дистанция в шагах** достижимой пары — длина кратчайшей такой цепочки
    (1 для напрямую заявленного ребра).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Оперативные правила

_Оперативных правил пока нет. Обязательные поля и внешние ключи автоматически задают
структурные правила «обязан»; чтобы объявить семантические обязательства
(«обязан» / «не должен» / «следует»), добавьте таблицу **Constraints**, строки которой
указывают на булевы вычисляемые поля. См. README инструмента._

## 4 Определяющие правила

_Все утверждения выражают истины предметной области; это не процедуры и не
императивы. Вместо «тогда и только тогда» используется «только если», чтобы
одностороннюю необходимость не приняли за эквивалентность. Пометка
**⚠︎ механически** указывает правило, чья детерминированная формулировка верна,
но тяжеловесна — сигнал для необязательной переформулировки, а не дефект._

| ID | Декларативное правило |
|----|------------------|
| **DR-1 Name** | Поле «name» (Individual) определяется по следующему приоритету:<br>1. individual ID, если label пусто;<br>2. во всех остальных случаях — label. |
| **DR-2 Bandstand Class is in** | Individual: «bandstand class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-3 Is Bandstand** | Individual считается «bandstand», если выполняется всё следующее: признак «bandstand class is in» установлен и признак «stated bandstand» установлен. |
| **DR-4 Attends As Object Count** | Individual: «attends as object count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds». |
| **DR-5 Domain Range is on** | Individual: «domain range is on» истинно, когда связанный «reasoning» является «on». |
| **DR-6 Is School by Domain** | Individual считается «school by domain», если выполняется всё следующее: признак «domain range is on» установлен и attends as object count больше 0. |
| **DR-7 School Class is in** | Individual: «school class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-8 Is School** | Individual считается «school», если выполняется всё следующее: признак «school class is in» установлен и выполняется хотя бы одно из следующего: признак «stated school» установлен или признак «school by domain» установлен. |
| **DR-9 Attends As Subject Count** | Individual: «attends as subject count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds». |
| **DR-10 Is Student by Domain** | Individual считается «student by domain», если выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: attends as subject count больше 0; has grade level имеет значение; или has role имеет значение. |
| **DR-11 Student Class is in** | Individual: «student class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-12 Is Student** | Individual считается «student», если выполняется всё следующее: признак «student class is in» установлен и выполняется хотя бы одно из следующего: признак «stated student» установлен или признак «student by domain» установлен. |
| **DR-13 Big School Min Size** | Individual: «big school min size» — берётся из связанного «reasoning». |
| **DR-14 Big School Count** | Individual: «big school count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «subject is student». |
| **DR-15 Big School Class is in** | Individual: «big school class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-16 Is Big School** | Individual считается «big school», если выполняется всё следующее: признак «big school class is in» установлен и выполняется всё следующее: признак «school» установлен и big school count не меньше big school min size. |
| **DR-17 Big School Student Count** | Individual: «big school student count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «object is big school». |
| **DR-18 Big School Student Class is in** | Individual: «big school student class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-19 Is Big School Student** | Individual считается «big school student», если выполняется всё следующее: признак «big school student class is in» установлен и big school student count больше 0. |
| **DR-20 Subclass is on** | Individual: «subclass is on» истинно, когда связанный «reasoning» является «on». |
| **DR-21 Is Building by Subclass** | Individual считается «building by subclass», если выполняется всё следующее: признак «subclass is on» установлен и признак «school» установлен. |
| **DR-22 Building Class is in** | Individual: «building class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-23 Is Building** | Individual считается «building», если выполняется всё следующее: признак «building class is in» установлен и выполняется хотя бы одно из следующего: признак «stated building» установлен или признак «building by subclass» установлен. |
| **DR-24 Child At Home Class is in** | Individual: «child at home class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-25 Is Child At Home Itself** | Individual считается «child at home itself», если выполняется всё следующее: признак «child at home class is in» установлен и признак «stated child at home» установлен. |
| **DR-26 Is Has No Home Stated by Subclass** | Individual считается «has no home stated by subclass», если выполняется всё следующее: признак «subclass is on» установлен и признак «child at home itself» установлен. |
| **DR-27 Has No Home Stated Class is in** | Individual: «has no home stated class is in» истинно, когда связанный «reasoning» имеет «no home stated class is in». |
| **DR-28 Is Has No Home Stated Itself** | Individual считается «has no home stated itself», если выполняется всё следующее: признак «no home stated class is in» установлен и выполняется хотя бы одно из следующего: признак «stated has no home stated» установлен или признак «has no home stated by subclass» установлен. |
| **DR-29 Has Home As Subject Count** | Individual: «has home as subject count» — это число записей «has home links» (individual), которые имеют «home holds». |
| **DR-30 Is Ancestor of As Subject Count** | Individual: «is ancestor of as subject count» — это число записей «is ancestor of links» (individual), которые являются «ancestor of holds». |
| **DR-31 Is Friend of As Subject Count** | Individual: «is friend of as subject count» — это число записей «is friend of links» (individual), которые являются «friend of holds». |
| **DR-32 Is Parent of As Subject Count** | Individual: «is parent of as subject count» — это число записей «is parent of links» (individual), которые являются «parent of holds». |
| **DR-33 Is Sibling of As Subject Count** | Individual: «is sibling of as subject count» — это число записей «is sibling of links» (individual), которые являются «sibling of holds». |
| **DR-34 Is Spouse of As Subject Count** | Individual: «is spouse of as subject count» — это число записей «is spouse of links» (individual), которые являются «spouse of holds». |
| **DR-35 Is Ancestor of As Object Count** | Individual: «is ancestor of as object count» — это число записей «is ancestor of links» (individual), которые являются «ancestor of holds». |
| **DR-36 Is Friend of As Object Count** | Individual: «is friend of as object count» — это число записей «is friend of links» (individual), которые являются «friend of holds». |
| **DR-37 Is Parent of As Object Count** | Individual: «is parent of as object count» — это число записей «is parent of links» (individual), которые являются «parent of holds». |
| **DR-38 Is Person by Domain** | Individual считается «person by domain», если выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: has home as subject count больше 0; is ancestor of as subject count больше 0; is friend of as subject count больше 0; is parent of as subject count больше 0; is sibling of as subject count больше 0; is spouse of as subject count больше 0; is ancestor of as object count больше 0; is friend of as object count больше 0; is parent of as object count больше 0; has favorite color имеет значение; или is juggler, затем пустая строка имеет значение. |
| **DR-39 Is Not a Parent by Subclass** | Individual считается «not a parent by subclass», если выполняется всё следующее: признак «subclass is on» установлен и признак «child at home itself» установлен. |
| **DR-40 Not a Parent Class is in** | Individual: «not a parent class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-41 Is Not a Parent Itself** | Individual считается «not a parent itself», если выполняется всё следующее: признак «not a parent class is in» установлен и признак «not a parent by subclass» установлен. |
| **DR-42 Is Person by Subclass** | Individual считается «person by subclass», если выполняется всё следующее: признак «subclass is on» установлен и выполняется хотя бы одно из следующего: признак «has no home stated itself» установлен; признак «not a parent itself» установлен; или признак «student» установлен. |
| **DR-43 Person Class is in** | Individual: «person class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-44 Is Person** | Individual считается «person», если выполняется всё следующее: признак «person class is in» установлен и выполняется хотя бы одно из следующего: признак «stated person» установлен; признак «person by domain» установлен; или признак «person by subclass» установлен. |
| **DR-45 Has No Home Stated Count** | Individual: «has no home stated count» — это число записей «has home links» (individual), которые имеют «home holds». |
| **DR-46 Is Has No Home Stated by Definition** | Individual считается «has no home stated by definition», если выполняется всё следующее: признак «person» установлен и has no home stated count равно 0. |
| **DR-47 Is Has No Home Stated** | Individual считается «has no home stated», если выполняется всё следующее: признак «no home stated class is in» установлен и выполняется хотя бы одно из следующего: признак «has no home stated itself» установлен или признак «has no home stated by definition» установлен. |
| **DR-48 Not a Parent Count** | Individual: «not a parent count» — это число записей «is parent of links» (individual), которые являются «parent of holds». |
| **DR-49 Is Not a Parent by Definition** | Individual считается «not a parent by definition», если выполняется всё следующее: признак «person» установлен и not a parent count равно 0. |
| **DR-50 Is Not a Parent** | Individual считается «not a parent», если выполняется всё следующее: признак «not a parent class is in» установлен и выполняется хотя бы одно из следующего: признак «not a parent itself» установлен или признак «not a parent by definition» установлен. |
| **DR-51 Is Child At Home by Definition** | Individual считается «child at home by definition», если выполняется всё следующее: признак «has no home stated» установлен и признак «not a parent» установлен. |
| **DR-52 Is Child At Home** | Individual считается «child at home», если выполняется всё следующее: признак «child at home class is in» установлен и выполняется хотя бы одно из следующего: признак «child at home itself» установлен или признак «child at home by definition» установлен. |
| **DR-53 Empty Building Count** | Individual: «empty building count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds». |
| **DR-54 Empty Building Class is in** | Individual: «empty building class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-55 Is Empty Building** | Individual считается «empty building», если выполняется всё следующее: признак «empty building class is in» установлен и выполняется всё следующее: признак «building» установлен и empty building count равно 0. |
| **DR-56 Has Home As Object Count** | Individual: «has home as object count» — это число записей «has home links» (individual), которые имеют «home holds». |
| **DR-57 Keeps House At As Object Count** | Individual: «keeps house at as object count» — это число записей «keeps house at links» (individual), которые удовлетворяют условию «house at holds». |
| **DR-58 Lives At As Object Count** | Individual: «lives at as object count» — это число записей «lives at links» (individual), которые удовлетворяют условию «at holds». |
| **DR-59 Parent Home As Object Count** | Individual: «parent home as object count» — это число записей «parent home links» (individual), которые являются «parent home holds». |
| **DR-60 Spouse Home As Object Count** | Individual: «spouse home as object count» — это число записей «spouse home links» (individual), которые являются «spouse home holds». |
| **DR-61 Is House by Domain** | Individual считается «house by domain», если выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: has home as object count больше 0; keeps house at as object count больше 0; lives at as object count больше 0; parent home as object count больше 0; spouse home as object count больше 0; house number имеет значение; или on street имеет значение. |
| **DR-62 House Class is in** | Individual: «house class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-63 Is House** | Individual считается «house», если выполняется всё следующее: признак «house class is in» установлен и выполняется хотя бы одно из следующего: признак «stated house» установлен или признак «house by domain» установлен. |
| **DR-64 Juggles Class is in** | Individual: «juggles class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-65 Is Juggles** | Individual считается «juggles», если выполняется всё следующее: признак «juggles class is in» установлен и выполняется всё следующее: is juggler, затем пустая строка имеет значение и is juggler равно истина. |
| **DR-66 Teacher Class is in** | Individual: «teacher class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-67 Is Teacher** | Individual считается «teacher», если выполняется всё следующее: признак «teacher class is in» установлен и признак «stated teacher» установлен. |
| **DR-68 Is Bandstand Concluded** | Individual считается «bandstand concluded», если выполняется всё следующее: признак «bandstand» установлен и признак «stated bandstand» не установлен. |
| **DR-69 Is Building Concluded** | Individual считается «building concluded», если выполняется всё следующее: признак «building» установлен и признак «stated building» не установлен. |
| **DR-70 Is Child At Home Concluded** | Individual считается «child at home concluded», если выполняется всё следующее: признак «child at home» установлен и признак «stated child at home» не установлен. |
| **DR-71 Is Has No Home Stated Concluded** | Individual считается «has no home stated concluded», если выполняется всё следующее: признак «has no home stated» установлен и признак «stated has no home stated» не установлен. |
| **DR-72 Is House Concluded** | Individual считается «house concluded», если выполняется всё следующее: признак «house» установлен и признак «stated house» не установлен. |
| **DR-73 Is Person Concluded** | Individual считается «person concluded», если выполняется всё следующее: признак «person» установлен и признак «stated person» не установлен. |
| **DR-74 Is School Concluded** | Individual считается «school concluded», если выполняется всё следующее: признак «school» установлен и признак «stated school» не установлен. |
| **DR-75 Is Student Concluded** | Individual считается «student concluded», если выполняется всё следующее: признак «student» установлен и признак «stated student» не установлен. |
| **DR-76 Is Teacher Concluded** | Individual считается «teacher concluded», если выполняется всё следующее: признак «teacher» установлен и признак «stated teacher» не установлен. |
| **DR-77 Disjoint is on** | Individual: «disjoint is on» истинно, когда связанный «reasoning» является «on». |
| **DR-78 Is House and Person** | Individual считается «house and person», если выполняется всё следующее: признак «disjoint is on» установлен; признак «house» установлен; и признак «person» установлен. |
| **DR-79 Is Stated Bandstand and in** | Individual считается «stated bandstand and in», если выполняется всё следующее: признак «stated bandstand» установлен и признак «bandstand class is in» установлен. |
| **DR-80 Is Stated Building and in** | Individual считается «stated building and in», если выполняется всё следующее: признак «stated building» установлен и признак «building class is in» установлен. |
| **DR-81 Is Stated Child At Home and in** | Individual считается «stated child at home and in», если выполняется всё следующее: признак «stated child at home» установлен и признак «child at home class is in» установлен. |
| **DR-82 Is Stated Has No Home Stated and in** | Individual считается «stated has no home stated and in», если выполняется всё следующее: признак «stated has no home stated» установлен и признак «no home stated class is in» установлен. |
| **DR-83 Is Stated House and in** | Individual считается «stated house and in», если выполняется всё следующее: признак «stated house» установлен и признак «house class is in» установлен. |
| **DR-84 Is Stated Person and in** | Individual считается «stated person and in», если выполняется всё следующее: признак «stated person» установлен и признак «person class is in» установлен. |
| **DR-85 Is Stated School and in** | Individual считается «stated school and in», если выполняется всё следующее: признак «stated school» установлен и признак «school class is in» установлен. |
| **DR-86 Is Stated Student and in** | Individual считается «stated student and in», если выполняется всё следующее: признак «stated student» установлен и признак «student class is in» установлен. |
| **DR-87 Is Stated Teacher and in** | Individual считается «stated teacher and in», если выполняется всё следующее: признак «stated teacher» установлен и признак «teacher class is in» установлен. |
| **DR-88 Conclusion Count** | Individual: «conclusion count» вычисляется как число выполняющихся условий из следующих: признак «bandstand concluded» установлен; признак «big school» установлен; признак «big school student» установлен; признак «building concluded» установлен; признак «child at home concluded» установлен; признак «empty building» установлен; признак «has no home stated concluded» установлен; признак «house concluded» установлен; признак «juggles» установлен; признак «not a parent» установлен; признак «person concluded» установлен; признак «school concluded» установлен; признак «student concluded» установлен; и признак «teacher concluded» установлен. |
| **DR-89 Contradiction Count** | Поле «contradiction count» (Individual) определяется по следующему приоритету:<br>1. 1, если признак «house and person» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-90 Stated Count** | Individual: «stated count» вычисляется как число выполняющихся условий из следующих: признак «stated bandstand and in» установлен; признак «stated building and in» установлен; признак «stated child at home and in» установлен; признак «stated has no home stated and in» установлен; признак «stated house and in» установлен; признак «stated person and in» установлен; признак «stated school and in» установлен; признак «stated student and in» установлен; признак «stated teacher and in» установлен; has favorite color имеет значение; has grade level имеет значение; has role имеет значение; house number имеет значение; is juggler, затем пустая строка имеет значение; и on street имеет значение. |
| **DR-91 Name** | Is parent of links: «name» вычисляется как subject label, затем « is parent of », затем object label. |
| **DR-92 Is Child of is in** | Is parent of links: «is child of is in» истинно, когда связанный «reasoning» является «child of is in». |
| **DR-93 Is Parent of is in** | Is parent of links: «is parent of is in» истинно, когда связанный «reasoning» является «parent of is in». |
| **DR-94 Inverse is on** | Is parent of links: «inverse is on» истинно, когда связанный «reasoning» является «on». |
| **DR-95 Is Child of Holds Reversed** | Is parent of links считается «child of holds reversed», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. |
| **DR-96 Is Parent of Holds** | Is parent of links считается «parent of holds», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен или выполняется всё следующее: признак «stated as inverse» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object. |
| **DR-97 Is Ancestor of is in** | Is parent of links: «is ancestor of is in» истинно, когда связанный «reasoning» является «ancestor of is in». |
| **DR-98 Subproperty is on** | Is parent of links: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-99 Is Ancestor of Holds** | Is parent of links считается «ancestor of holds», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «ancestor of is in» установлен; признак «parent of is in» установлен; признак «subproperty is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен; признак «ancestor of is in» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-100 Is Child of is Concluded Reversed** | Is parent of links считается «child of is concluded reversed», если выполняется всё следующее: признак «child of holds reversed» установлен и признак «stated as inverse» не установлен. |
| **DR-101 Is Parent of is Concluded** | Is parent of links считается «parent of is concluded», если выполняется всё следующее: признак «parent of holds» установлен и признак «stated» не установлен. |
| **DR-102 Is Parent of Meets is Spouse of Count** | Is parent of links: «is parent of meets is spouse of count» — это число записей «is spouse of links», связанных с is parent of links. |
| **DR-103 Disjoint is on** | Is parent of links: «disjoint is on» истинно, когда связанный «reasoning» является «on». |
| **DR-104 Is Parent of Clashes is Spouse of** | Is parent of links считается «parent of clashes is spouse of», если выполняется всё следующее: признак «disjoint is on» установлен; признак «parent of holds» установлен; и is parent of meets is spouse of count больше 0. |
| **DR-105 Subject Label** | Is parent of links: «subject label» — это «name» связанного «subject». |
| **DR-106 Object Label** | Is parent of links: «object label» — это «name» связанного «object». |
| **DR-107 Is Child of is Stated and in** | Is parent of links считается «child of is stated and in», если выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. |
| **DR-108 Is Parent of is Stated and in** | Is parent of links считается «parent of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен. |
| **DR-109 Conclusion Count** | Is parent of links: «conclusion count» вычисляется как число выполняющихся условий из следующих: признак «child of is concluded reversed» установлен и признак «parent of is concluded» установлен. |
| **DR-110 Contradiction Count** | Поле «contradiction count» (Is parent of links) определяется по следующему приоритету:<br>1. 1, если признак «parent of clashes is spouse of» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-111 Stated Count** | Is parent of links: «stated count» вычисляется как число выполняющихся условий из следующих: признак «child of is stated and in» установлен и признак «parent of is stated and in» установлен. |
| **DR-112 Name** | Is friend of links: «name» вычисляется как subject label, затем « is friend of », затем object label. |
| **DR-113 Is Friend of is in** | Is friend of links: «is friend of is in» истинно, когда связанный «reasoning» является «friend of is in». |
| **DR-114 Is Friend of Stated Here** | Is friend of links считается «friend of stated here», если выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. |
| **DR-115 Symmetric is on** | Is friend of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-116 Is Friend of Holds Reversed** | Is friend of links считается «friend of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «friend of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | Is friend of links: «is friend of from is friend of links reversed count» — это число записей «is friend of links», связанных с is friend of links. |
| **DR-118 Is Friend of Holds** | Is friend of links считается «friend of holds», если выполняется хотя бы одно из следующего: признак «friend of stated here» установлен или is friend of from is friend of links reversed count больше 0. |
| **DR-119 Is Friend of is Concluded** | Is friend of links считается «friend of is concluded», если выполняется всё следующее: признак «friend of holds» установлен и признак «stated» не установлен. |
| **DR-120 Subject Label** | Is friend of links: «subject label» — это «name» связанного «subject». |
| **DR-121 Object Label** | Is friend of links: «object label» — это «name» связанного «object». |
| **DR-122 Is Friend of is Stated and in** | Is friend of links считается «friend of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. |
| **DR-123 Conclusion Count** | Поле «conclusion count» (Is friend of links) определяется по следующему приоритету:<br>1. 1, если признак «friend of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-124 Stated Count** | Поле «stated count» (Is friend of links) определяется по следующему приоритету:<br>1. 1, если признак «friend of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-125 Name** | Has home link: «name» вычисляется как subject label, затем « has home », затем object label. |
| **DR-126 Has Home is in** | Has home link: «has home is in» истинно, когда связанный «reasoning» имеет «home is in». |
| **DR-127 Has Home Holds** | Has home link считается имеющим «home holds», если выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. |
| **DR-128 Keeps House At is in** | Has home link: «keeps house at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-129 Subproperty is on** | Has home link: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-130 Keeps House At Holds** | Has home link считается удовлетворяющим условию «house at holds», если выполняется всё следующее: признак «stated» установлен; признак «home is in» установлен; признак «keeps house at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-131 Lives At is in** | Has home link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-132 Lives At Holds** | Has home link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен; признак «home is in» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-133 Has Home is Concluded** | Has home link считается имеющим «home is concluded», если выполняется всё следующее: признак «home holds» установлен и признак «stated» не установлен. |
| **DR-134 Subject Label** | Has home link: «subject label» — это «name» связанного «subject». |
| **DR-135 Object Label** | Has home link: «object label» — это «name» связанного «object». |
| **DR-136 Has Home is Stated and in** | Has home link считается имеющим «home is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. |
| **DR-137 Conclusion Count** | Поле «conclusion count» (Has home link) определяется по следующему приоритету:<br>1. 1, если признак «home is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-138 Stated Count** | Поле «stated count» (Has home link) определяется по следующему приоритету:<br>1. 1, если признак «home is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-139 Name** | Is spouse of links: «name» вычисляется как subject label, затем « is spouse of », затем object label. |
| **DR-140 Is Spouse of is in** | Is spouse of links: «is spouse of is in» истинно, когда связанный «reasoning» является «spouse of is in». |
| **DR-141 Is Spouse of Stated Here** | Is spouse of links считается «spouse of stated here», если выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. |
| **DR-142 Symmetric is on** | Is spouse of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-143 Is Spouse of Holds Reversed** | Is spouse of links считается «spouse of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «spouse of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | Is spouse of links: «is spouse of from is spouse of links reversed count» — это число записей «is spouse of links», связанных с is spouse of links. |
| **DR-145 Is Spouse of Holds** | Is spouse of links считается «spouse of holds», если выполняется хотя бы одно из следующего: признак «spouse of stated here» установлен или is spouse of from is spouse of links reversed count больше 0. |
| **DR-146 Is Spouse of is Concluded** | Is spouse of links считается «spouse of is concluded», если выполняется всё следующее: признак «spouse of holds» установлен и признак «stated» не установлен. |
| **DR-147 Subject Label** | Is spouse of links: «subject label» — это «name» связанного «subject». |
| **DR-148 Object Label** | Is spouse of links: «object label» — это «name» связанного «object». |
| **DR-149 Is Spouse of is Stated and in** | Is spouse of links считается «spouse of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. |
| **DR-150 Conclusion Count** | Поле «conclusion count» (Is spouse of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-151 Stated Count** | Поле «stated count» (Is spouse of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-152 Name** | Parent home link: «name» вычисляется как subject label, затем « lives at a parent's home », затем object label. |
| **DR-153 Parent Home is in** | Parent home link: «parent home is in» истинно, когда связанный «reasoning» является «in». |
| **DR-154 Parent Home Stated Here** | Parent home link помечается как «parent home stated here», если выполняется всё следующее: признак «stated» установлен и признак «parent home is in» установлен. |
| **DR-155 Parent Home From Parent Home Paths Count** | Parent home link: «parent home from parent home paths count» — это число записей «parent home paths», связанных с parent home link. |
| **DR-156 Parent Home Holds** | Parent home link помечается как «parent home holds», если выполняется хотя бы одно из следующего: признак «parent home stated here» установлен или parent home from parent home paths count больше 0. |
| **DR-157 Lives At is in** | Parent home link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-158 Subproperty is on** | Parent home link: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-159 Lives At Holds** | Parent home link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен; признак «lives at is in» установлен; признак «parent home is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-160 Parent Home is Concluded** | Parent home link помечается как «parent home is concluded», если выполняется всё следующее: признак «parent home holds» установлен и признак «stated» не установлен. |
| **DR-161 Subject Label** | Parent home link: «subject label» — это «name» связанного «subject». |
| **DR-162 Object Label** | Parent home link: «object label» — это «name» связанного «object». |
| **DR-163 Parent Home is Stated and in** | Parent home link помечается как «parent home is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «parent home is in» установлен. |
| **DR-164 Conclusion Count** | Поле «conclusion count» (Parent home link) определяется по следующему приоритету:<br>1. 1, если признак «parent home is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-165 Stated Count** | Поле «stated count» (Parent home link) определяется по следующему приоритету:<br>1. 1, если признак «parent home is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-166 Name** | Spouse home link: «name» вычисляется как subject label, затем « lives at their spouse's home », затем object label. |
| **DR-167 Spouse Home is in** | Spouse home link: «spouse home is in» истинно, когда связанный «reasoning» является «in». |
| **DR-168 Spouse Home Stated Here** | Spouse home link помечается как «spouse home stated here», если выполняется всё следующее: признак «stated» установлен и признак «spouse home is in» установлен. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | Spouse home link: «spouse home from spouse home paths count» — это число записей «spouse home paths», связанных с spouse home link. |
| **DR-170 Spouse Home Holds** | Spouse home link помечается как «spouse home holds», если выполняется хотя бы одно из следующего: признак «spouse home stated here» установлен или spouse home from spouse home paths count больше 0. |
| **DR-171 Keeps House At is in** | Spouse home link: «keeps house at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-172 Subproperty is on** | Spouse home link: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-173 Keeps House At Holds** | Spouse home link считается удовлетворяющим условию «house at holds», если выполняется всё следующее: признак «stated» установлен; признак «keeps house at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-174 Lives At is in** | Spouse home link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-175 Lives At Holds** | Spouse home link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-176 Spouse Home is Concluded** | Spouse home link помечается как «spouse home is concluded», если выполняется всё следующее: признак «spouse home holds» установлен и признак «stated» не установлен. |
| **DR-177 Subject Label** | Spouse home link: «subject label» — это «name» связанного «subject». |
| **DR-178 Object Label** | Spouse home link: «object label» — это «name» связанного «object». |
| **DR-179 Spouse Home is Stated and in** | Spouse home link помечается как «spouse home is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «spouse home is in» установлен. |
| **DR-180 Conclusion Count** | Поле «conclusion count» (Spouse home link) определяется по следующему приоритету:<br>1. 1, если признак «spouse home is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-181 Stated Count** | Поле «stated count» (Spouse home link) определяется по следующему приоритету:<br>1. 1, если признак «spouse home is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-182 Name** | Attends link: «name» вычисляется как subject label, затем « attends », затем object label. |
| **DR-183 Attends is in** | Attends link: «attends is in» истинно, когда связанный «reasoning» является «in». |
| **DR-184 Attends Holds** | Attends link считается удовлетворяющим условию «holds», если выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. |
| **DR-185 Subject is Student** | Attends link: «subject is student» истинно, когда связанный «subject» является «student». |
| **DR-186 Object is Big School** | Attends link: «object is big school» истинно, когда связанный «object» является «big school». |
| **DR-187 Attends is Concluded** | Attends link считается удовлетворяющим условию «is concluded», если выполняется всё следующее: признак «attends holds» установлен и признак «stated» не установлен. |
| **DR-188 Subject Label** | Attends link: «subject label» — это «name» связанного «subject». |
| **DR-189 Object Label** | Attends link: «object label» — это «name» связанного «object». |
| **DR-190 Attends is Stated and in** | Attends link считается удовлетворяющим условию «is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. |
| **DR-191 Conclusion Count** | Поле «conclusion count» (Attends link) определяется по следующему приоритету:<br>1. 1, если признак «attends is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-192 Stated Count** | Поле «stated count» (Attends link) определяется по следующему приоритету:<br>1. 1, если признак «attends is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-193 Name** | Is ancestor of links: «name» вычисляется как subject label, затем « is ancestor of », затем object label. |
| **DR-194 Is Ancestor of is in** | Is ancestor of links: «is ancestor of is in» истинно, когда связанный «reasoning» является «ancestor of is in». |
| **DR-195 Is Ancestor of Stated Here** | Is ancestor of links считается «ancestor of stated here», если выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | Is ancestor of links: «is ancestor of from is parent of links count» — это число записей «is parent of links», связанных с is ancestor of links. |
| **DR-197 Holds Directly** | Is ancestor of links считается удовлетворяющим условию «directly», если выполняется хотя бы одно из следующего: признак «ancestor of stated here» установлен или is ancestor of from is parent of links count больше 0. |
| **DR-198 Is Ancestor of Reach Count** | Is ancestor of links: «is ancestor of reach count» — это число записей «vw is ancestor of links closure where holds directly», связанных с is ancestor of links. |
| **DR-199 Transitive is on** | Is ancestor of links: «transitive is on» истинно, когда связанный «reasoning» является «on». |
| **DR-200 Is Ancestor of Holds** | Is ancestor of links считается «ancestor of holds», если выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и is ancestor of reach count больше 0. |
| **DR-201 Is Ancestor of is Concluded** | Is ancestor of links считается «ancestor of is concluded», если выполняется всё следующее: признак «ancestor of holds» установлен и признак «stated» не установлен. |
| **DR-202 Subject Label** | Is ancestor of links: «subject label» — это «name» связанного «subject». |
| **DR-203 Object Label** | Is ancestor of links: «object label» — это «name» связанного «object». |
| **DR-204 Is Ancestor of is Stated and in** | Is ancestor of links считается «ancestor of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. |
| **DR-205 Conclusion Count** | Поле «conclusion count» (Is ancestor of links) определяется по следующему приоритету:<br>1. 1, если признак «ancestor of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-206 Stated Count** | Поле «stated count» (Is ancestor of links) определяется по следующему приоритету:<br>1. 1, если признак «ancestor of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-207 Name** | Keeps house at link: «name» вычисляется как subject label, затем « keeps house at », затем object label. |
| **DR-208 Keeps House At is in** | Keeps house at link: «keeps house at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-209 Keeps House At Stated Here** | Keeps house at link считается удовлетворяющим условию «house at stated here», если выполняется всё следующее: признак «stated» установлен и признак «keeps house at is in» установлен. |
| **DR-210 Keeps House At From Has Home Links Count** | Keeps house at link: «keeps house at from has home links count» — это число записей «has home links», связанных с keeps house at link. |
| **DR-211 Keeps House At From Spouse Home Links Count** | Keeps house at link: «keeps house at from spouse home links count» — это число записей «spouse home links», связанных с keeps house at link. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | Keeps house at link: «keeps house at from spouse home paths count» — это число записей «spouse home paths», связанных с keeps house at link. |
| **DR-213 Keeps House At Holds** | Keeps house at link считается удовлетворяющим условию «house at holds», если выполняется хотя бы одно из следующего: признак «keeps house at stated here» установлен; keeps house at from has home links count больше 0; keeps house at from spouse home links count больше 0; или keeps house at from spouse home paths count больше 0. |
| **DR-214 Lives At is in** | Keeps house at link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-215 Subproperty is on** | Keeps house at link: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-216 Lives At Holds** | Keeps house at link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-217 Keeps House At is Concluded** | Keeps house at link считается удовлетворяющим условию «house at is concluded», если выполняется всё следующее: признак «keeps house at holds» установлен и признак «stated» не установлен. |
| **DR-218 Subject Label** | Keeps house at link: «subject label» — это «name» связанного «subject». |
| **DR-219 Object Label** | Keeps house at link: «object label» — это «name» связанного «object». |
| **DR-220 Keeps House At is Stated and in** | Keeps house at link считается удовлетворяющим условию «house at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «keeps house at is in» установлен. |
| **DR-221 Conclusion Count** | Поле «conclusion count» (Keeps house at link) определяется по следующему приоритету:<br>1. 1, если признак «keeps house at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-222 Stated Count** | Поле «stated count» (Keeps house at link) определяется по следующему приоритету:<br>1. 1, если признак «keeps house at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-223 Name** | Is grandparent of links: «name» вычисляется как subject label, затем « is grandparent of », затем object label. |
| **DR-224 Is Grandparent of is in** | Is grandparent of links: «is grandparent of is in» истинно, когда связанный «reasoning» является «grandparent of is in». |
| **DR-225 Is Grandparent of Stated Here** | Is grandparent of links считается «grandparent of stated here», если выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | Is grandparent of links: «is grandparent of from is grandparent of paths count» — это число записей «is grandparent of paths», связанных с is grandparent of links. |
| **DR-227 Is Grandparent of Holds** | Is grandparent of links считается «grandparent of holds», если выполняется хотя бы одно из следующего: признак «grandparent of stated here» установлен или is grandparent of from is grandparent of paths count больше 0. |
| **DR-228 Is Grandparent of is Concluded** | Is grandparent of links считается «grandparent of is concluded», если выполняется всё следующее: признак «grandparent of holds» установлен и признак «stated» не установлен. |
| **DR-229 Subject Label** | Is grandparent of links: «subject label» — это «name» связанного «subject». |
| **DR-230 Object Label** | Is grandparent of links: «object label» — это «name» связанного «object». |
| **DR-231 Is Grandparent of is Stated and in** | Is grandparent of links считается «grandparent of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. |
| **DR-232 Conclusion Count** | Поле «conclusion count» (Is grandparent of links) определяется по следующему приоритету:<br>1. 1, если признак «grandparent of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-233 Stated Count** | Поле «stated count» (Is grandparent of links) определяется по следующему приоритету:<br>1. 1, если признак «grandparent of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-234 Name** | Is sibling of links: «name» вычисляется как subject label, затем « is sibling of », затем object label. |
| **DR-235 Is Sibling of is in** | Is sibling of links: «is sibling of is in» истинно, когда связанный «reasoning» является «sibling of is in». |
| **DR-236 Is Sibling of Stated Here** | Is sibling of links считается «sibling of stated here», если выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. |
| **DR-237 Symmetric is on** | Is sibling of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-238 Is Sibling of Holds Reversed** | Is sibling of links считается «sibling of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «sibling of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | Is sibling of links: «is sibling of from is sibling of links reversed count» — это число записей «is sibling of links», связанных с is sibling of links. |
| **DR-240 Is Sibling of Holds** | Is sibling of links считается «sibling of holds», если выполняется хотя бы одно из следующего: признак «sibling of stated here» установлен или is sibling of from is sibling of links reversed count больше 0. |
| **DR-241 Is Sibling of is Concluded** | Is sibling of links считается «sibling of is concluded», если выполняется всё следующее: признак «sibling of holds» установлен и признак «stated» не установлен. |
| **DR-242 Subject Label** | Is sibling of links: «subject label» — это «name» связанного «subject». |
| **DR-243 Object Label** | Is sibling of links: «object label» — это «name» связанного «object». |
| **DR-244 Is Sibling of is Stated and in** | Is sibling of links считается «sibling of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. |
| **DR-245 Conclusion Count** | Поле «conclusion count» (Is sibling of links) определяется по следующему приоритету:<br>1. 1, если признак «sibling of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-246 Stated Count** | Поле «stated count» (Is sibling of links) определяется по следующему приоритету:<br>1. 1, если признак «sibling of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-247 Name** | Lives at link: «name» вычисляется как subject label, затем « lives at », затем object label. |
| **DR-248 Lives At is in** | Lives at link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-249 Lives At Stated Here** | Lives at link считается удовлетворяющим условию «at stated here», если выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. |
| **DR-250 Lives At From Has Home Links Count** | Lives at link: «lives at from has home links count» — это число записей «has home links», связанных с lives at link. |
| **DR-251 Lives At From Keeps House At Links Count** | Lives at link: «lives at from keeps house at links count» — это число записей «keeps house at links», связанных с lives at link. |
| **DR-252 Lives At From Parent Home Links Count** | Lives at link: «lives at from parent home links count» — это число записей «parent home links», связанных с lives at link. |
| **DR-253 Lives At From Parent Home Paths Count** | Lives at link: «lives at from parent home paths count» — это число записей «parent home paths», связанных с lives at link. |
| **DR-254 Lives At From Spouse Home Links Count** | Lives at link: «lives at from spouse home links count» — это число записей «spouse home links», связанных с lives at link. |
| **DR-255 Lives At From Spouse Home Paths Count** | Lives at link: «lives at from spouse home paths count» — это число записей «spouse home paths», связанных с lives at link. |
| **DR-256 Lives At Holds** | Lives at link считается удовлетворяющим условию «at holds», если выполняется хотя бы одно из следующего: признак «lives at stated here» установлен; lives at from has home links count больше 0; lives at from keeps house at links count больше 0; lives at from parent home links count больше 0; lives at from parent home paths count больше 0; lives at from spouse home links count больше 0; или lives at from spouse home paths count больше 0. |
| **DR-257 Lives At is Concluded** | Lives at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «lives at holds» установлен и признак «stated» не установлен. |
| **DR-258 Subject Label** | Lives at link: «subject label» — это «name» связанного «subject». |
| **DR-259 Object Label** | Lives at link: «object label» — это «name» связанного «object». |
| **DR-260 Lives At is Stated and in** | Lives at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. |
| **DR-261 Conclusion Count** | Поле «conclusion count» (Lives at link) определяется по следующему приоритету:<br>1. 1, если признак «lives at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-262 Stated Count** | Поле «stated count» (Lives at link) определяется по следующему приоритету:<br>1. 1, если признак «lives at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-263 Name** | Teaches at link: «name» вычисляется как subject label, затем « teaches at », затем object label. |
| **DR-264 Teaches At is in** | Teaches at link: «teaches at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-265 Teaches At Stated Here** | Teaches at link считается удовлетворяющим условию «at stated here», если выполняется всё следующее: признак «stated» установлен и признак «teaches at is in» установлен. |
| **DR-266 Teaches At From Teaches At Paths Count** | Teaches at link: «teaches at from teaches at paths count» — это число записей «teaches at paths», связанных с teaches at link. |
| **DR-267 Teaches At Holds** | Teaches at link считается удовлетворяющим условию «at holds», если выполняется хотя бы одно из следующего: признак «teaches at stated here» установлен или teaches at from teaches at paths count больше 0. |
| **DR-268 Teaches At is Concluded** | Teaches at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «teaches at holds» установлен и признак «stated» не установлен. |
| **DR-269 Subject Label** | Teaches at link: «subject label» — это «name» связанного «subject». |
| **DR-270 Object Label** | Teaches at link: «object label» — это «name» связанного «object». |
| **DR-271 Teaches At is Stated and in** | Teaches at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «teaches at is in» установлен. |
| **DR-272 Conclusion Count** | Поле «conclusion count» (Teaches at link) определяется по следующему приоритету:<br>1. 1, если признак «teaches at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-273 Stated Count** | Поле «stated count» (Teaches at link) определяется по следующему приоритету:<br>1. 1, если признак «teaches at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-274 Name** | Is classmate of links: «name» вычисляется как subject label, затем « is classmate of », затем object label. |
| **DR-275 Is Classmate of is in** | Is classmate of links: «is classmate of is in» истинно, когда связанный «reasoning» является «classmate of is in». |
| **DR-276 Is Classmate of Stated Here** | Is classmate of links считается «classmate of stated here», если выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. |
| **DR-277 Symmetric is on** | Is classmate of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-278 Is Classmate of Holds Reversed** | Is classmate of links считается «classmate of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «classmate of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | Is classmate of links: «is classmate of from is classmate of links reversed count» — это число записей «is classmate of links», связанных с is classmate of links. |
| **DR-280 Is Classmate of Holds** | Is classmate of links считается «classmate of holds», если выполняется хотя бы одно из следующего: признак «classmate of stated here» установлен или is classmate of from is classmate of links reversed count больше 0. |
| **DR-281 Is Classmate of is Concluded** | Is classmate of links считается «classmate of is concluded», если выполняется всё следующее: признак «classmate of holds» установлен и признак «stated» не установлен. |
| **DR-282 Subject Label** | Is classmate of links: «subject label» — это «name» связанного «subject». |
| **DR-283 Object Label** | Is classmate of links: «object label» — это «name» связанного «object». |
| **DR-284 Is Classmate of is Stated and in** | Is classmate of links считается «classmate of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. |
| **DR-285 Conclusion Count** | Поле «conclusion count» (Is classmate of links) определяется по следующему приоритету:<br>1. 1, если признак «classmate of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-286 Stated Count** | Поле «stated count» (Is classmate of links) определяется по следующему приоритету:<br>1. 1, если признак «classmate of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-287 Name** | Plays at link: «name» вычисляется как subject label, затем « plays at », затем object label. |
| **DR-288 Plays At is in** | Plays at link: «plays at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-289 Plays At Holds** | Plays at link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. |
| **DR-290 Plays At is Concluded** | Plays at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «plays at holds» установлен и признак «stated» не установлен. |
| **DR-291 Subject Label** | Plays at link: «subject label» — это «name» связанного «subject». |
| **DR-292 Object Label** | Plays at link: «object label» — это «name» связанного «object». |
| **DR-293 Plays At is Stated and in** | Plays at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. |
| **DR-294 Conclusion Count** | Поле «conclusion count» (Plays at link) определяется по следующему приоритету:<br>1. 1, если признак «plays at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-295 Stated Count** | Поле «stated count» (Plays at link) определяется по следующему приоритету:<br>1. 1, если признак «plays at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-296 Name** | Teaches link: «name» вычисляется как subject label, затем « teaches », затем object label. |
| **DR-297 Teaches is in** | Teaches link: «teaches is in» истинно, когда связанный «reasoning» является «in». |
| **DR-298 Teaches Holds** | Teaches link считается удовлетворяющим условию «holds», если выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. |
| **DR-299 Teaches is Concluded** | Teaches link считается удовлетворяющим условию «is concluded», если выполняется всё следующее: признак «teaches holds» установлен и признак «stated» не установлен. |
| **DR-300 Subject Label** | Teaches link: «subject label» — это «name» связанного «subject». |
| **DR-301 Object Label** | Teaches link: «object label» — это «name» связанного «object». |
| **DR-302 Teaches is Stated and in** | Teaches link считается удовлетворяющим условию «is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. |
| **DR-303 Conclusion Count** | Поле «conclusion count» (Teaches link) определяется по следующему приоритету:<br>1. 1, если признак «teaches is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-304 Stated Count** | Поле «stated count» (Teaches link) определяется по следующему приоритету:<br>1. 1, если признак «teaches is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-305 World Now** | Reasoning: «world now» вычисляется как число секунд от clock set at до текущие дата и время умножить на clock speed, округлённое до 0 знаков после запятой секунд после clock instant, если выполняется всё следующее: признак «clock is running» установлен и clock set at имеет значение, во всех остальных случаях — clock instant, если clock instant имеет значение, во всех остальных случаях — нет значения. ⚠︎ механически <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | Reasoning: «attends links conclusion count» — это сумма «conclusion count» по записям «attends links», связанным с reasoning. |
| **DR-307 Attends Links Stated Count** | Reasoning: «attends links stated count» — это сумма «stated count» по записям «attends links», связанным с reasoning. |
| **DR-308 Has Home Links Conclusion Count** | Reasoning: «has home links conclusion count» — это сумма «conclusion count» по записям «has home links», связанным с reasoning. |
| **DR-309 Has Home Links Stated Count** | Reasoning: «has home links stated count» — это сумма «stated count» по записям «has home links», связанным с reasoning. |
| **DR-310 Individuals Conclusion Count** | Reasoning: «individuals conclusion count» — это сумма «conclusion count» по записям «individuals», связанным с reasoning. |
| **DR-311 Individuals Contradiction Count** | Reasoning: «individuals contradiction count» — это сумма «contradiction count» по записям «individuals», связанным с reasoning. |
| **DR-312 Individuals Stated Count** | Reasoning: «individuals stated count» — это сумма «stated count» по записям «individuals», связанным с reasoning. |
| **DR-313 Is Ancestor of Links Conclusion Count** | Reasoning: «is ancestor of links conclusion count» — это сумма «conclusion count» по записям «is ancestor of links», связанным с reasoning. |
| **DR-314 Is Ancestor of Links Stated Count** | Reasoning: «is ancestor of links stated count» — это сумма «stated count» по записям «is ancestor of links», связанным с reasoning. |
| **DR-315 Is Classmate of Links Conclusion Count** | Reasoning: «is classmate of links conclusion count» — это сумма «conclusion count» по записям «is classmate of links», связанным с reasoning. |
| **DR-316 Is Classmate of Links Stated Count** | Reasoning: «is classmate of links stated count» — это сумма «stated count» по записям «is classmate of links», связанным с reasoning. |
| **DR-317 Is Friend of Links Conclusion Count** | Reasoning: «is friend of links conclusion count» — это сумма «conclusion count» по записям «is friend of links», связанным с reasoning. |
| **DR-318 Is Friend of Links Stated Count** | Reasoning: «is friend of links stated count» — это сумма «stated count» по записям «is friend of links», связанным с reasoning. |
| **DR-319 Is Grandparent of Links Conclusion Count** | Reasoning: «is grandparent of links conclusion count» — это сумма «conclusion count» по записям «is grandparent of links», связанным с reasoning. |
| **DR-320 Is Grandparent of Links Stated Count** | Reasoning: «is grandparent of links stated count» — это сумма «stated count» по записям «is grandparent of links», связанным с reasoning. |
| **DR-321 Is Parent of Links Conclusion Count** | Reasoning: «is parent of links conclusion count» — это сумма «conclusion count» по записям «is parent of links», связанным с reasoning. |
| **DR-322 Is Parent of Links Contradiction Count** | Reasoning: «is parent of links contradiction count» — это сумма «contradiction count» по записям «is parent of links», связанным с reasoning. |
| **DR-323 Is Parent of Links Stated Count** | Reasoning: «is parent of links stated count» — это сумма «stated count» по записям «is parent of links», связанным с reasoning. |
| **DR-324 Is Sibling of Links Conclusion Count** | Reasoning: «is sibling of links conclusion count» — это сумма «conclusion count» по записям «is sibling of links», связанным с reasoning. |
| **DR-325 Is Sibling of Links Stated Count** | Reasoning: «is sibling of links stated count» — это сумма «stated count» по записям «is sibling of links», связанным с reasoning. |
| **DR-326 Is Spouse of Links Conclusion Count** | Reasoning: «is spouse of links conclusion count» — это сумма «conclusion count» по записям «is spouse of links», связанным с reasoning. |
| **DR-327 Is Spouse of Links Stated Count** | Reasoning: «is spouse of links stated count» — это сумма «stated count» по записям «is spouse of links», связанным с reasoning. |
| **DR-328 Keeps House At Links Conclusion Count** | Reasoning: «keeps house at links conclusion count» — это сумма «conclusion count» по записям «keeps house at links», связанным с reasoning. |
| **DR-329 Keeps House At Links Stated Count** | Reasoning: «keeps house at links stated count» — это сумма «stated count» по записям «keeps house at links», связанным с reasoning. |
| **DR-330 Lives At Links Conclusion Count** | Reasoning: «lives at links conclusion count» — это сумма «conclusion count» по записям «lives at links», связанным с reasoning. |
| **DR-331 Lives At Links Stated Count** | Reasoning: «lives at links stated count» — это сумма «stated count» по записям «lives at links», связанным с reasoning. |
| **DR-332 Parent Home Links Conclusion Count** | Reasoning: «parent home links conclusion count» — это сумма «conclusion count» по записям «parent home links», связанным с reasoning. |
| **DR-333 Parent Home Links Stated Count** | Reasoning: «parent home links stated count» — это сумма «stated count» по записям «parent home links», связанным с reasoning. |
| **DR-334 Plays At Links Conclusion Count** | Reasoning: «plays at links conclusion count» — это сумма «conclusion count» по записям «plays at links», связанным с reasoning. |
| **DR-335 Plays At Links Stated Count** | Reasoning: «plays at links stated count» — это сумма «stated count» по записям «plays at links», связанным с reasoning. |
| **DR-336 Spouse Home Links Conclusion Count** | Reasoning: «spouse home links conclusion count» — это сумма «conclusion count» по записям «spouse home links», связанным с reasoning. |
| **DR-337 Spouse Home Links Stated Count** | Reasoning: «spouse home links stated count» — это сумма «stated count» по записям «spouse home links», связанным с reasoning. |
| **DR-338 Teaches At Links Conclusion Count** | Reasoning: «teaches at links conclusion count» — это сумма «conclusion count» по записям «teaches at links», связанным с reasoning. |
| **DR-339 Teaches At Links Stated Count** | Reasoning: «teaches at links stated count» — это сумма «stated count» по записям «teaches at links», связанным с reasoning. |
| **DR-340 Teaches Links Conclusion Count** | Reasoning: «teaches links conclusion count» — это сумма «conclusion count» по записям «teaches links», связанным с reasoning. |
| **DR-341 Teaches Links Stated Count** | Reasoning: «teaches links stated count» — это сумма «stated count» по записям «teaches links», связанным с reasoning. |
| **DR-342 Bandstand Member Count** | Reasoning: «bandstand member count» — это число записей «individuals» (reasoning), которые являются «bandstand». |
| **DR-343 Big School Member Count** | Reasoning: «big school member count» — это число записей «individuals» (reasoning), которые являются «big school». |
| **DR-344 Big School Student Member Count** | Reasoning: «big school student member count» — это число записей «individuals» (reasoning), которые являются «big school student». |
| **DR-345 Building Member Count** | Reasoning: «building member count» — это число записей «individuals» (reasoning), которые являются «building». |
| **DR-346 Child At Home Member Count** | Reasoning: «child at home member count» — это число записей «individuals» (reasoning), которые являются «child at home». |
| **DR-347 Empty Building Member Count** | Reasoning: «empty building member count» — это число записей «individuals» (reasoning), которые являются «empty building». |
| **DR-348 Has No Home Stated Member Count** | Reasoning: «has no home stated member count» — это число записей «individuals» (reasoning), которые являются «has no home stated». |
| **DR-349 House Member Count** | Reasoning: «house member count» — это число записей «individuals» (reasoning), которые являются «house». |
| **DR-350 Juggles Member Count** | Reasoning: «juggles member count» — это число записей «individuals» (reasoning), которые являются «juggles». |
| **DR-351 Not a Parent Member Count** | Reasoning: «not a parent member count» — это число записей «individuals» (reasoning), которые являются «not a parent». |
| **DR-352 Person Member Count** | Reasoning: «person member count» — это число записей «individuals» (reasoning), которые являются «person». |
| **DR-353 School Member Count** | Reasoning: «school member count» — это число записей «individuals» (reasoning), которые являются «school». |
| **DR-354 Student Member Count** | Reasoning: «student member count» — это число записей «individuals» (reasoning), которые являются «student». |
| **DR-355 Teacher Member Count** | Reasoning: «teacher member count» — это число записей «individuals» (reasoning), которые являются «teacher». |
| **DR-356 Count of Stated Facts** | Reasoning: «count of stated facts» вычисляется как attends links stated count плюс has home links stated count плюс individuals stated count плюс is ancestor of links stated count плюс is classmate of links stated count плюс is friend of links stated count плюс is grandparent of links stated count плюс is parent of links stated count плюс is sibling of links stated count плюс is spouse of links stated count плюс keeps house at links stated count плюс lives at links stated count плюс parent home links stated count плюс plays at links stated count плюс spouse home links stated count плюс teaches at links stated count плюс teaches links stated count. |
| **DR-357 Count of Conclusions** | Reasoning: «count of conclusions» вычисляется как attends links conclusion count плюс has home links conclusion count плюс individuals conclusion count плюс is ancestor of links conclusion count плюс is classmate of links conclusion count плюс is friend of links conclusion count плюс is grandparent of links conclusion count плюс is parent of links conclusion count плюс is sibling of links conclusion count плюс is spouse of links conclusion count плюс keeps house at links conclusion count плюс lives at links conclusion count плюс parent home links conclusion count плюс plays at links conclusion count плюс spouse home links conclusion count плюс teaches at links conclusion count плюс teaches links conclusion count. |
| **DR-358 Count of Contradictions** | Reasoning: «count of contradictions» вычисляется как individuals contradiction count плюс is parent of links contradiction count. |
| **DR-359 Count of Violations** | Reasoning: «count of violations» вычисляется как 0. |
| **DR-360 Is Consistent** | Reasoning считается «consistent», если выполняется всё следующее: count of contradictions равно 0 и count of violations равно 0. |
| **DR-361 Count of Unsatisfiable Classes** | Reasoning: «count of unsatisfiable classes» вычисляется как 0. |
| **DR-362 Name** | Is grandparent of paths: «name» вычисляется как path start label, затем « is grandparent of », затем path end label, затем « through », затем middle label. |
| **DR-363 Path Start** | Is grandparent of paths: «path start» — это «subject» связанного «upper». |
| **DR-364 Middle** | Is grandparent of paths: «middle» — это «object» связанного «upper». |
| **DR-365 Lower Start** | Is grandparent of paths: «lower start» — это «subject» связанного «lower». |
| **DR-366 Path End** | Is grandparent of paths: «path end» — это «object» связанного «lower». |
| **DR-367 Upper Holds** | Is grandparent of paths: «upper holds» истинно, когда связанный «upper» является «parent of holds». |
| **DR-368 Lower Holds** | Is grandparent of paths: «lower holds» истинно, когда связанный «lower» является «parent of holds». |
| **DR-369 Meets** | Is grandparent of paths считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-370 Chain is on** | Is grandparent of paths: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-371 Holds** | Is grandparent of paths считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. |
| **DR-372 Is Grandparent of is in** | Is grandparent of paths: «is grandparent of is in» истинно, когда связанный «reasoning» является «grandparent of is in». |
| **DR-373 Is Grandparent of Holds** | Is grandparent of paths считается «grandparent of holds», если выполняется всё следующее: признак «holds» установлен и признак «grandparent of is in» установлен. |
| **DR-374 Path Start Label** | Is grandparent of paths: «path start label» — это «subject label» связанного «upper». |
| **DR-375 Middle Label** | Is grandparent of paths: «middle label» — это «object label» связанного «upper». |
| **DR-376 Path End Label** | Is grandparent of paths: «path end label» — это «object label» связанного «lower». |
| **DR-377 Name** | Spouse home path: «name» вычисляется как path start label, затем « lives at their spouse's home », затем path end label, затем « through », затем middle label. |
| **DR-378 Path Start** | Spouse home path: «path start» — это «subject» связанного «upper». |
| **DR-379 Middle** | Spouse home path: «middle» — это «object» связанного «upper». |
| **DR-380 Lower Start** | Spouse home path: «lower start» — это «subject» связанного «lower». |
| **DR-381 Path End** | Spouse home path: «path end» — это «object» связанного «lower». |
| **DR-382 Upper Holds** | Spouse home path: «upper holds» истинно, когда связанный «upper» является «spouse of holds». |
| **DR-383 Lower Holds** | Spouse home path: «lower holds» истинно, когда связанный «lower» имеет «home holds». |
| **DR-384 Meets** | Spouse home path считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-385 Chain is on** | Spouse home path: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-386 Start is Has No Home Stated** | Spouse home path: «start is has no home stated» истинно, когда связанный «path start» является «has no home stated». |
| **DR-387 Holds** | Spouse home path считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; признак «lower holds» установлен; и признак «start is has no home stated» установлен. |
| **DR-388 Spouse Home is in** | Spouse home path: «spouse home is in» истинно, когда связанный «reasoning» является «in». |
| **DR-389 Spouse Home Holds** | Spouse home path помечается как «spouse home holds», если выполняется всё следующее: признак «holds» установлен и признак «spouse home is in» установлен. |
| **DR-390 Keeps House At is in** | Spouse home path: «keeps house at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-391 Subproperty is on** | Spouse home path: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-392 Keeps House At Holds** | Spouse home path считается удовлетворяющим условию «house at holds», если выполняется всё следующее: признак «holds» установлен; признак «keeps house at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. |
| **DR-393 Lives At is in** | Spouse home path: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-394 Lives At Holds** | Spouse home path считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «holds» установлен; признак «keeps house at is in» установлен; признак «lives at is in» установлен; признак «spouse home is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. |
| **DR-395 Path Start Label** | Spouse home path: «path start label» — это «subject label» связанного «upper». |
| **DR-396 Middle Label** | Spouse home path: «middle label» — это «object label» связанного «upper». |
| **DR-397 Path End Label** | Spouse home path: «path end label» — это «object label» связанного «lower». |
| **DR-398 Name** | Parent home path: «name» вычисляется как path start label, затем « lives at a parent's home », затем path end label, затем « through », затем middle label. |
| **DR-399 Path Start** | Parent home path: «path start» — это «object» связанного «upper». |
| **DR-400 Middle** | Parent home path: «middle» — это «subject» связанного «upper». |
| **DR-401 Lower Start** | Parent home path: «lower start» — это «subject» связанного «lower». |
| **DR-402 Path End** | Parent home path: «path end» — это «object» связанного «lower». |
| **DR-403 Upper Holds** | Parent home path: «upper holds» истинно, когда связанный «upper» является «child of holds reversed». |
| **DR-404 Lower Holds** | Parent home path: «lower holds» истинно, когда связанный «lower» является «keeps house at holds». |
| **DR-405 Meets** | Parent home path считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-406 Chain is on** | Parent home path: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-407 Start is Child At Home** | Parent home path: «start is child at home» истинно, когда связанный «path start» является «child at home». |
| **DR-408 Holds** | Parent home path считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; признак «lower holds» установлен; и признак «start is child at home» установлен. |
| **DR-409 Parent Home is in** | Parent home path: «parent home is in» истинно, когда связанный «reasoning» является «in». |
| **DR-410 Parent Home Holds** | Parent home path помечается как «parent home holds», если выполняется всё следующее: признак «holds» установлен и признак «parent home is in» установлен. |
| **DR-411 Lives At is in** | Parent home path: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-412 Subproperty is on** | Parent home path: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-413 Lives At Holds** | Parent home path считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «holds» установлен; признак «lives at is in» установлен; признак «parent home is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. |
| **DR-414 Path Start Label** | Parent home path: «path start label» — это «object label» связанного «upper». |
| **DR-415 Middle Label** | Parent home path: «middle label» — это «subject label» связанного «upper». |
| **DR-416 Path End Label** | Parent home path: «path end label» — это «object label» связанного «lower». |
| **DR-417 Name** | Teaches at path: «name» вычисляется как path start label, затем « teaches at », затем path end label, затем « through », затем middle label. |
| **DR-418 Path Start** | Teaches at path: «path start» — это «subject» связанного «upper». |
| **DR-419 Middle** | Teaches at path: «middle» — это «object» связанного «upper». |
| **DR-420 Lower Start** | Teaches at path: «lower start» — это «subject» связанного «lower». |
| **DR-421 Path End** | Teaches at path: «path end» — это «object» связанного «lower». |
| **DR-422 Upper Holds** | Teaches at path: «upper holds» истинно, когда связанный «upper» является «teaches holds». |
| **DR-423 Lower Holds** | Teaches at path: «lower holds» истинно, когда связанный «lower» является «attends holds». |
| **DR-424 Meets** | Teaches at path считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-425 Chain is on** | Teaches at path: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-426 Holds** | Teaches at path считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. |
| **DR-427 Teaches At is in** | Teaches at path: «teaches at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-428 Teaches At Holds** | Teaches at path считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «holds» установлен и признак «teaches at is in» установлен. |
| **DR-429 Path Start Label** | Teaches at path: «path start label» — это «subject label» связанного «upper». |
| **DR-430 Middle Label** | Teaches at path: «middle label» — это «object label» связанного «upper». |
| **DR-431 Path End Label** | Teaches at path: «path end label» — это «object label» связанного «lower». |

## 5 Прослеживаемость к схеме

_Колонка выражения — определение правила в нотации Документация:
та же логика, что хранит книга правил, записанная для бизнес-читателя._

| Элемент схемы | Вид | Выражение |
|----------------|------|------------|
| **Individuals.Name** | формула | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | подстановка | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | формула | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | свёртка | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | подстановка | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | формула | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | подстановка | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | формула | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | свёртка | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | формула | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | подстановка | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | формула | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | подстановка | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | свёртка | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | подстановка | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | формула | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | свёртка | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | подстановка | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | формула | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | подстановка | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | формула | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | подстановка | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | формула | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | подстановка | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | формула | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | формула | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | подстановка | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | формула | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | свёртка | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | свёртка | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | свёртка | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | свёртка | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | свёртка | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | свёртка | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | свёртка | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | свёртка | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | свёртка | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | формула | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | формула | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | подстановка | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | формула | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | формула | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | подстановка | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | формула | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | свёртка | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | формула | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | формула | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | свёртка | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | формула | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | формула | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | формула | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | формула | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | свёртка | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | подстановка | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | формула | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | свёртка | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | свёртка | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | свёртка | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | свёртка | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | свёртка | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | формула | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | подстановка | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | формула | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | подстановка | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | формула | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | подстановка | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | формула | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | формула | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | формула | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | формула | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | формула | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | формула | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | формула | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | формула | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | формула | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | формула | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | подстановка | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | формула | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | формула | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | формула | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | формула | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | формула | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | формула | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | формула | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | формула | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | формула | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | формула | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | формула | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | формула | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | формула | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | формула | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | подстановка | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | подстановка | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | подстановка | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | формула | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | формула | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | подстановка | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | формула | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | формула | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | формула | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | свёртка | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | подстановка | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | формула | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | формула | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | формула | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | формула | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | формула | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | формула | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | формула | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | подстановка | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | формула | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | формула | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | свёртка | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | формула | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | формула | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | формула | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | формула | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | формула | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | формула | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | подстановка | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | формула | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | подстановка | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | формула | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | формула | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | формула | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | формула | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | формула | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | формула | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | формула | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | подстановка | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | формула | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | формула | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | свёртка | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | формула | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | формула | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | формула | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | формула | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | формула | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | формула | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | подстановка | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | формула | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | свёртка | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | формула | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | формула | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | формула | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | формула | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | формула | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | формула | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | формула | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | подстановка | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | формула | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | свёртка | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | формула | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | подстановка | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | формула | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | формула | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | формула | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | формула | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | формула | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | формула | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | формула | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | подстановка | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | формула | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | подстановка | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | подстановка | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | формула | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | формула | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | формула | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | формула | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | формула | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | подстановка | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | формула | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | свёртка | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | формула | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | свёртка | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | подстановка | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | формула | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | формула | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | формула | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | формула | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | формула | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | формула | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | подстановка | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | формула | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | свёртка | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | свёртка | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | свёртка | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | формула | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | формула | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | формула | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | формула | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | формула | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | формула | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | формула | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | подстановка | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | формула | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | свёртка | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | формула | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | формула | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | формула | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | формула | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | формула | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | формула | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | подстановка | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | формула | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | формула | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | свёртка | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | формула | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | формула | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | формула | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | формула | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | формула | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | формула | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | формула | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | свёртка | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | свёртка | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | свёртка | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | свёртка | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | свёртка | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | свёртка | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | формула | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | формула | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | формула | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | формула | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | формула | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | формула | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | подстановка | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | формула | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | свёртка | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | формула | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | формула | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | формула | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | формула | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | формула | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | формула | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | подстановка | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | формула | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | формула | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | свёртка | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | формула | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | формула | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | формула | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | формула | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | формула | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | формула | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | подстановка | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | формула | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | формула | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | формула | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | формула | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | формула | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | формула | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | подстановка | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | формула | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | формула | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | формула | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | формула | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | формула | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | формула | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | свёртка | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | свёртка | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | свёртка | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | свёртка | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | свёртка | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | свёртка | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | свёртка | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | свёртка | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | свёртка | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | свёртка | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | свёртка | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | свёртка | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | свёртка | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | свёртка | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | свёртка | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | свёртка | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | свёртка | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | свёртка | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | свёртка | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | свёртка | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | свёртка | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | свёртка | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | свёртка | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | свёртка | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | свёртка | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | свёртка | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | свёртка | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | свёртка | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | свёртка | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | свёртка | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | свёртка | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | свёртка | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | свёртка | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | свёртка | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | свёртка | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | свёртка | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | свёртка | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | формула | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | формула | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | формула | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | формула | `0` |
| **Reasoning.IsConsistent** | формула | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | формула | `0` |
| **IsGrandparentOfPaths.Name** | формула | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | подстановка | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | подстановка | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | подстановка | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | подстановка | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | подстановка | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | подстановка | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | формула | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | подстановка | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | формула | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | подстановка | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | подстановка | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | подстановка | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | формула | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | подстановка | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | подстановка | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | подстановка | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | подстановка | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | подстановка | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | подстановка | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | формула | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | подстановка | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | подстановка | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | формула | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | подстановка | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | формула | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | формула | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | подстановка | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | подстановка | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | подстановка | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | формула | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | подстановка | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | подстановка | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | подстановка | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | подстановка | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | подстановка | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | подстановка | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | формула | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | подстановка | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | подстановка | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | формула | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | формула | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | подстановка | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | подстановка | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | подстановка | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | формула | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | подстановка | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | подстановка | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | подстановка | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | подстановка | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | подстановка | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | подстановка | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | формула | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | подстановка | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | формула | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | подстановка | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | подстановка | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | подстановка | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — декларативная нотация бизнес-правил, созданная **Рональдом Г. Россом** по соглашениям **SBVR**, — скоро появится. А пока эта страница показывает обычную документацию. [www.RonRoss.info](https://www.RonRoss.info)
