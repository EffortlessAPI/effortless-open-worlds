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
| Lives At As Object Count | Число записей «lives at links» (individual), которые удовлетворяют условию «at holds». | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: has home as object count больше 0; lives at as object count больше 0; house number имеет значение; или on street имеет значение. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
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

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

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
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «home is in» установлен; признак «lives at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Истинно, когда выполняется всё следующее: признак «home holds» установлен и признак «stated» не установлен. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «home is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «home is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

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
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is a child at home of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | Истинно, когда связанный «reasoning» является «child at home of is in». | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «child at home of is in» установлен. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | Число записей «is child at home of paths», связанных с is child at home of links. | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «child at home of stated here» установлен или is child at home of from is child at home of paths count больше 0. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Истинно, когда связанный «reasoning» является «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «child at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | Истинно, когда выполняется всё следующее: признак «child at home of holds» установлен и признак «stated» не установлен. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «child at home of is in» установлен. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «child at home of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «child at home of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is a spouse at home of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | Истинно, когда связанный «reasoning» является «spouse at home of is in». | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse at home of is in» установлен. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | Число записей «is spouse at home of paths», связанных с is spouse at home of links. | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «spouse at home of stated here» установлен или is spouse at home of from is spouse at home of paths count больше 0. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Истинно, когда связанный «reasoning» является «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «spouse at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | Истинно, когда выполняется всё следующее: признак «spouse at home of holds» установлен и признак «stated» не установлен. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse at home of is in» установлен. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «spouse at home of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «spouse at home of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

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
| Lives At From Lives At Paths Count | Число записей «lives at paths», связанных с lives at link. | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «lives at stated here» установлен; lives at from has home links count больше 0; или lives at from lives at paths count больше 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Истинно, когда выполняется всё следующее: признак «lives at holds» установлен и признак «stated» не установлен. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «lives at is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «lives at is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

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

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « makes their home with », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Определённый атрибут. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | Истинно, когда связанный «reasoning» является «in». | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «makes home with is in» установлен. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | Число записей «is child at home of links», связанных с makes home with link. | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | Число записей «is child at home of paths», связанных с makes home with link. | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | Число записей «is spouse at home of links», связанных с makes home with link. | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | Число записей «is spouse at home of paths», связанных с makes home with link. | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | Истинно, когда выполняется хотя бы одно из следующего: признак «makes home with stated here» установлен; makes home with from is child at home of links count больше 0; makes home with from is child at home of paths count больше 0; makes home with from is spouse at home of links count больше 0; или makes home with from is spouse at home of paths count больше 0. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | Определённый атрибут. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | Число записей «vw makes home with links closure where holds directly», связанных с makes home with link. | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и makes home with reach count больше 0. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | Истинно, когда выполняется всё следующее: признак «makes home with holds» установлен и признак «stated» не установлен. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «makes home with is in» установлен. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «makes home with is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «makes home with is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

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
| Is Child At Home of is in | Определённый атрибут. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Определённый атрибут. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Определённый атрибут. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Определённый атрибут. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Определённый атрибут. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Определённый атрибут. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Определённый атрибут. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | Определённый атрибут. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Определённый атрибут. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Определённый атрибут. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | Определённый атрибут. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Определённый атрибут. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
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
| Is Child At Home of Links Conclusion Count | Сумма «conclusion count» по записям «is child at home of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | Сумма «stated count» по записям «is child at home of links», связанным с reasoning. | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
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
| Is Spouse At Home of Links Conclusion Count | Сумма «conclusion count» по записям «is spouse at home of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | Сумма «stated count» по записям «is spouse at home of links», связанным с reasoning. | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | Сумма «conclusion count» по записям «is spouse of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Сумма «stated count» по записям «is spouse of links», связанным с reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | Сумма «conclusion count» по записям «lives at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Сумма «stated count» по записям «lives at links», связанным с reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | Сумма «conclusion count» по записям «makes home with links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | Сумма «stated count» по записям «makes home with links», связанным с reasoning. | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | Сумма «conclusion count» по записям «plays at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Сумма «stated count» по записям «plays at links», связанным с reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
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
| Count of Stated Facts | Вычисляется как attends links stated count плюс has home links stated count плюс individuals stated count плюс is ancestor of links stated count плюс is child at home of links stated count плюс is classmate of links stated count плюс is friend of links stated count плюс is grandparent of links stated count плюс is parent of links stated count плюс is sibling of links stated count плюс is spouse at home of links stated count плюс is spouse of links stated count плюс lives at links stated count плюс makes home with links stated count плюс plays at links stated count плюс teaches at links stated count плюс teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Вычисляется как attends links conclusion count плюс has home links conclusion count плюс individuals conclusion count плюс is ancestor of links conclusion count плюс is child at home of links conclusion count плюс is classmate of links conclusion count плюс is friend of links conclusion count плюс is grandparent of links conclusion count плюс is parent of links conclusion count плюс is sibling of links conclusion count плюс is spouse at home of links conclusion count плюс is spouse of links conclusion count плюс lives at links conclusion count плюс makes home with links conclusion count плюс plays at links conclusion count плюс teaches at links conclusion count плюс teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Вычисляется как individuals contradiction count плюс is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Вычисляется как 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Истинно, когда выполняется всё следующее: count of contradictions равно 0 и count of violations равно 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Примеры данных</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:41:28+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | Вычисляется как path start label, затем « is a spouse at home of », затем path end label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes isSpouseOf true._ |
| Path Start | «subject» связанного «upper». | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | «object» связанного «upper». | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «spouse of holds». | _Whether the isSpouseOf fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда path start не равно path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Истинно, когда связанный «path start» является «has no home stated». | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «start is has no home stated» установлен. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | Истинно, когда связанный «reasoning» является «spouse at home of is in». | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «spouse at home of is in» установлен. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Истинно, когда связанный «reasoning» является «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен; признак «spouse at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | «subject label» связанного «upper». | _The name of the individual the path begins at._ |
| Path End Label | «object label» связанного «upper». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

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
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | Вычисляется как path start label, затем « is a child at home of », затем path end label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes isChildOf true._ |
| Path Start | «object» связанного «upper». | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | «subject» связанного «upper». | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «child of holds reversed». | _Whether the isChildOf fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда path start не равно path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Истинно, когда связанный «path start» является «child at home». | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «start is child at home» установлен. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | Истинно, когда связанный «reasoning» является «child at home of is in». | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «child at home of is in» установлен. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Истинно, когда связанный «reasoning» является «in». | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен; признак «child at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | «object label» связанного «upper». | _The name of the individual the path begins at._ |
| Path End Label | «subject label» связанного «upper». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | Вычисляется как path start label, затем « lives at », затем path end label, затем « through », затем middle label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes makesHomeWith true._ |
| Lower | Определённый атрибут. | _The row that makes hasHome true._ |
| Path Start | «subject» связанного «upper». | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | «object» связанного «upper». | _Where the makesHomeWith fact ends._ |
| Lower Start | «subject» связанного «lower». | _Where the hasHome fact begins._ |
| Path End | «object» связанного «lower». | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «makes home with holds». | _Whether the makesHomeWith fact holds._ |
| Lower Holds | Истинно, когда связанный «lower» имеет «home holds». | _Whether the hasHome fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда выполняется всё следующее: middle равно lower start и path start не равно path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | Истинно, когда связанный «reasoning» является «in». | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «lives at is in» установлен. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | «subject label» связанного «upper». | _The name of the individual the path begins at._ |
| Middle Label | «object label» связанного «upper». | _The name of the individual the path passes through._ |
| Path End Label | «object label» связанного «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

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
| Kind | Определённый атрибут. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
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
| Not in | Определённый атрибут. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Примеры данных</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Типы фактов

- **is parent of links** может ссылаться на один **individual**
- **is friend of links** может ссылаться на один **individual**
- **has home link** может ссылаться на один **individual**
- **is spouse of links** может ссылаться на один **individual**
- **attends link** может ссылаться на один **individual**
- **is ancestor of links** может ссылаться на один **individual**
- **is child at home of links** может ссылаться на один **individual**
- **is spouse at home of links** может ссылаться на один **individual**
- **lives at link** может ссылаться на один **individual**
- **is grandparent of links** может ссылаться на один **individual**
- **is sibling of links** может ссылаться на один **individual**
- **teaches at link** может ссылаться на один **individual**
- **is classmate of links** может ссылаться на один **individual**
- **makes home with link** может ссылаться на один **individual**
- **plays at link** может ссылаться на один **individual**
- **teaches link** может ссылаться на один **individual**
- **is spouse at home of paths** может ссылаться на один **is spouse of links**
- **is grandparent of paths** может ссылаться на один **is parent of links**
- **is child at home of paths** может ссылаться на один **is parent of links**
- **lives at path** может ссылаться на один **makes home with link**
- **lives at path** может ссылаться на один **has home link**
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
- **Makes Home With Closure** — один makes home with link достижим из другого по отношению **makes home with**
  когда второй достижим из первого по одному или нескольким рёбрам **makes home with**
  (от его subject к его object), заявленным напрямую или достигнутым транзитивно.
  - Ребро **заявлено**, когда оно напрямую существует в makes home with links; оно **выведено**,
    когда прямого ребра нет, но оно следует из цепочки заявленных рёбер.
  - **Дистанция в шагах** достижимой пары — длина кратчайшей такой цепочки
    (1 для напрямую заявленного ребра).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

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
| **DR-57 Lives At As Object Count** | Individual: «lives at as object count» — это число записей «lives at links» (individual), которые удовлетворяют условию «at holds». |
| **DR-58 Is House by Domain** | Individual считается «house by domain», если выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: has home as object count больше 0; lives at as object count больше 0; house number имеет значение; или on street имеет значение. |
| **DR-59 House Class is in** | Individual: «house class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-60 Is House** | Individual считается «house», если выполняется всё следующее: признак «house class is in» установлен и выполняется хотя бы одно из следующего: признак «stated house» установлен или признак «house by domain» установлен. |
| **DR-61 Juggles Class is in** | Individual: «juggles class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-62 Is Juggles** | Individual считается «juggles», если выполняется всё следующее: признак «juggles class is in» установлен и выполняется всё следующее: is juggler, затем пустая строка имеет значение и is juggler равно истина. |
| **DR-63 Teacher Class is in** | Individual: «teacher class is in» истинно, когда связанный «reasoning» является «in». |
| **DR-64 Is Teacher** | Individual считается «teacher», если выполняется всё следующее: признак «teacher class is in» установлен и признак «stated teacher» установлен. |
| **DR-65 Is Bandstand Concluded** | Individual считается «bandstand concluded», если выполняется всё следующее: признак «bandstand» установлен и признак «stated bandstand» не установлен. |
| **DR-66 Is Building Concluded** | Individual считается «building concluded», если выполняется всё следующее: признак «building» установлен и признак «stated building» не установлен. |
| **DR-67 Is Child At Home Concluded** | Individual считается «child at home concluded», если выполняется всё следующее: признак «child at home» установлен и признак «stated child at home» не установлен. |
| **DR-68 Is Has No Home Stated Concluded** | Individual считается «has no home stated concluded», если выполняется всё следующее: признак «has no home stated» установлен и признак «stated has no home stated» не установлен. |
| **DR-69 Is House Concluded** | Individual считается «house concluded», если выполняется всё следующее: признак «house» установлен и признак «stated house» не установлен. |
| **DR-70 Is Person Concluded** | Individual считается «person concluded», если выполняется всё следующее: признак «person» установлен и признак «stated person» не установлен. |
| **DR-71 Is School Concluded** | Individual считается «school concluded», если выполняется всё следующее: признак «school» установлен и признак «stated school» не установлен. |
| **DR-72 Is Student Concluded** | Individual считается «student concluded», если выполняется всё следующее: признак «student» установлен и признак «stated student» не установлен. |
| **DR-73 Is Teacher Concluded** | Individual считается «teacher concluded», если выполняется всё следующее: признак «teacher» установлен и признак «stated teacher» не установлен. |
| **DR-74 Disjoint is on** | Individual: «disjoint is on» истинно, когда связанный «reasoning» является «on». |
| **DR-75 Is House and Person** | Individual считается «house and person», если выполняется всё следующее: признак «disjoint is on» установлен; признак «house» установлен; и признак «person» установлен. |
| **DR-76 Is Stated Bandstand and in** | Individual считается «stated bandstand and in», если выполняется всё следующее: признак «stated bandstand» установлен и признак «bandstand class is in» установлен. |
| **DR-77 Is Stated Building and in** | Individual считается «stated building and in», если выполняется всё следующее: признак «stated building» установлен и признак «building class is in» установлен. |
| **DR-78 Is Stated Child At Home and in** | Individual считается «stated child at home and in», если выполняется всё следующее: признак «stated child at home» установлен и признак «child at home class is in» установлен. |
| **DR-79 Is Stated Has No Home Stated and in** | Individual считается «stated has no home stated and in», если выполняется всё следующее: признак «stated has no home stated» установлен и признак «no home stated class is in» установлен. |
| **DR-80 Is Stated House and in** | Individual считается «stated house and in», если выполняется всё следующее: признак «stated house» установлен и признак «house class is in» установлен. |
| **DR-81 Is Stated Person and in** | Individual считается «stated person and in», если выполняется всё следующее: признак «stated person» установлен и признак «person class is in» установлен. |
| **DR-82 Is Stated School and in** | Individual считается «stated school and in», если выполняется всё следующее: признак «stated school» установлен и признак «school class is in» установлен. |
| **DR-83 Is Stated Student and in** | Individual считается «stated student and in», если выполняется всё следующее: признак «stated student» установлен и признак «student class is in» установлен. |
| **DR-84 Is Stated Teacher and in** | Individual считается «stated teacher and in», если выполняется всё следующее: признак «stated teacher» установлен и признак «teacher class is in» установлен. |
| **DR-85 Conclusion Count** | Individual: «conclusion count» вычисляется как число выполняющихся условий из следующих: признак «bandstand concluded» установлен; признак «big school» установлен; признак «big school student» установлен; признак «building concluded» установлен; признак «child at home concluded» установлен; признак «empty building» установлен; признак «has no home stated concluded» установлен; признак «house concluded» установлен; признак «juggles» установлен; признак «not a parent» установлен; признак «person concluded» установлен; признак «school concluded» установлен; признак «student concluded» установлен; и признак «teacher concluded» установлен. |
| **DR-86 Contradiction Count** | Поле «contradiction count» (Individual) определяется по следующему приоритету:<br>1. 1, если признак «house and person» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-87 Stated Count** | Individual: «stated count» вычисляется как число выполняющихся условий из следующих: признак «stated bandstand and in» установлен; признак «stated building and in» установлен; признак «stated child at home and in» установлен; признак «stated has no home stated and in» установлен; признак «stated house and in» установлен; признак «stated person and in» установлен; признак «stated school and in» установлен; признак «stated student and in» установлен; признак «stated teacher and in» установлен; has favorite color имеет значение; has grade level имеет значение; has role имеет значение; house number имеет значение; is juggler, затем пустая строка имеет значение; и on street имеет значение. |
| **DR-88 Name** | Is parent of links: «name» вычисляется как subject label, затем « is parent of », затем object label. |
| **DR-89 Is Child of is in** | Is parent of links: «is child of is in» истинно, когда связанный «reasoning» является «child of is in». |
| **DR-90 Is Parent of is in** | Is parent of links: «is parent of is in» истинно, когда связанный «reasoning» является «parent of is in». |
| **DR-91 Inverse is on** | Is parent of links: «inverse is on» истинно, когда связанный «reasoning» является «on». |
| **DR-92 Is Child of Holds Reversed** | Is parent of links считается «child of holds reversed», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. |
| **DR-93 Is Parent of Holds** | Is parent of links считается «parent of holds», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен или выполняется всё следующее: признак «stated as inverse» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object. |
| **DR-94 Is Ancestor of is in** | Is parent of links: «is ancestor of is in» истинно, когда связанный «reasoning» является «ancestor of is in». |
| **DR-95 Subproperty is on** | Is parent of links: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-96 Is Ancestor of Holds** | Is parent of links считается «ancestor of holds», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «ancestor of is in» установлен; признак «parent of is in» установлен; признак «subproperty is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен; признак «ancestor of is in» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-97 Is Child of is Concluded Reversed** | Is parent of links считается «child of is concluded reversed», если выполняется всё следующее: признак «child of holds reversed» установлен и признак «stated as inverse» не установлен. |
| **DR-98 Is Parent of is Concluded** | Is parent of links считается «parent of is concluded», если выполняется всё следующее: признак «parent of holds» установлен и признак «stated» не установлен. |
| **DR-99 Is Parent of Meets is Spouse of Count** | Is parent of links: «is parent of meets is spouse of count» — это число записей «is spouse of links», связанных с is parent of links. |
| **DR-100 Disjoint is on** | Is parent of links: «disjoint is on» истинно, когда связанный «reasoning» является «on». |
| **DR-101 Is Parent of Clashes is Spouse of** | Is parent of links считается «parent of clashes is spouse of», если выполняется всё следующее: признак «disjoint is on» установлен; признак «parent of holds» установлен; и is parent of meets is spouse of count больше 0. |
| **DR-102 Subject Label** | Is parent of links: «subject label» — это «name» связанного «subject». |
| **DR-103 Object Label** | Is parent of links: «object label» — это «name» связанного «object». |
| **DR-104 Is Child of is Stated and in** | Is parent of links считается «child of is stated and in», если выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. |
| **DR-105 Is Parent of is Stated and in** | Is parent of links считается «parent of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен. |
| **DR-106 Conclusion Count** | Is parent of links: «conclusion count» вычисляется как число выполняющихся условий из следующих: признак «child of is concluded reversed» установлен и признак «parent of is concluded» установлен. |
| **DR-107 Contradiction Count** | Поле «contradiction count» (Is parent of links) определяется по следующему приоритету:<br>1. 1, если признак «parent of clashes is spouse of» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-108 Stated Count** | Is parent of links: «stated count» вычисляется как число выполняющихся условий из следующих: признак «child of is stated and in» установлен и признак «parent of is stated and in» установлен. |
| **DR-109 Name** | Is friend of links: «name» вычисляется как subject label, затем « is friend of », затем object label. |
| **DR-110 Is Friend of is in** | Is friend of links: «is friend of is in» истинно, когда связанный «reasoning» является «friend of is in». |
| **DR-111 Is Friend of Stated Here** | Is friend of links считается «friend of stated here», если выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. |
| **DR-112 Symmetric is on** | Is friend of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-113 Is Friend of Holds Reversed** | Is friend of links считается «friend of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «friend of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | Is friend of links: «is friend of from is friend of links reversed count» — это число записей «is friend of links», связанных с is friend of links. |
| **DR-115 Is Friend of Holds** | Is friend of links считается «friend of holds», если выполняется хотя бы одно из следующего: признак «friend of stated here» установлен или is friend of from is friend of links reversed count больше 0. |
| **DR-116 Is Friend of is Concluded** | Is friend of links считается «friend of is concluded», если выполняется всё следующее: признак «friend of holds» установлен и признак «stated» не установлен. |
| **DR-117 Subject Label** | Is friend of links: «subject label» — это «name» связанного «subject». |
| **DR-118 Object Label** | Is friend of links: «object label» — это «name» связанного «object». |
| **DR-119 Is Friend of is Stated and in** | Is friend of links считается «friend of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. |
| **DR-120 Conclusion Count** | Поле «conclusion count» (Is friend of links) определяется по следующему приоритету:<br>1. 1, если признак «friend of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-121 Stated Count** | Поле «stated count» (Is friend of links) определяется по следующему приоритету:<br>1. 1, если признак «friend of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-122 Name** | Has home link: «name» вычисляется как subject label, затем « has home », затем object label. |
| **DR-123 Has Home is in** | Has home link: «has home is in» истинно, когда связанный «reasoning» имеет «home is in». |
| **DR-124 Has Home Holds** | Has home link считается имеющим «home holds», если выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. |
| **DR-125 Lives At is in** | Has home link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-126 Subproperty is on** | Has home link: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-127 Lives At Holds** | Has home link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен; признак «home is in» установлен; признак «lives at is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-128 Has Home is Concluded** | Has home link считается имеющим «home is concluded», если выполняется всё следующее: признак «home holds» установлен и признак «stated» не установлен. |
| **DR-129 Subject Label** | Has home link: «subject label» — это «name» связанного «subject». |
| **DR-130 Object Label** | Has home link: «object label» — это «name» связанного «object». |
| **DR-131 Has Home is Stated and in** | Has home link считается имеющим «home is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «home is in» установлен. |
| **DR-132 Conclusion Count** | Поле «conclusion count» (Has home link) определяется по следующему приоритету:<br>1. 1, если признак «home is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-133 Stated Count** | Поле «stated count» (Has home link) определяется по следующему приоритету:<br>1. 1, если признак «home is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-134 Name** | Is spouse of links: «name» вычисляется как subject label, затем « is spouse of », затем object label. |
| **DR-135 Is Spouse of is in** | Is spouse of links: «is spouse of is in» истинно, когда связанный «reasoning» является «spouse of is in». |
| **DR-136 Is Spouse of Stated Here** | Is spouse of links считается «spouse of stated here», если выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. |
| **DR-137 Symmetric is on** | Is spouse of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-138 Is Spouse of Holds Reversed** | Is spouse of links считается «spouse of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «spouse of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | Is spouse of links: «is spouse of from is spouse of links reversed count» — это число записей «is spouse of links», связанных с is spouse of links. |
| **DR-140 Is Spouse of Holds** | Is spouse of links считается «spouse of holds», если выполняется хотя бы одно из следующего: признак «spouse of stated here» установлен или is spouse of from is spouse of links reversed count больше 0. |
| **DR-141 Is Spouse of is Concluded** | Is spouse of links считается «spouse of is concluded», если выполняется всё следующее: признак «spouse of holds» установлен и признак «stated» не установлен. |
| **DR-142 Subject Label** | Is spouse of links: «subject label» — это «name» связанного «subject». |
| **DR-143 Object Label** | Is spouse of links: «object label» — это «name» связанного «object». |
| **DR-144 Is Spouse of is Stated and in** | Is spouse of links считается «spouse of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. |
| **DR-145 Conclusion Count** | Поле «conclusion count» (Is spouse of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-146 Stated Count** | Поле «stated count» (Is spouse of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-147 Name** | Attends link: «name» вычисляется как subject label, затем « attends », затем object label. |
| **DR-148 Attends is in** | Attends link: «attends is in» истинно, когда связанный «reasoning» является «in». |
| **DR-149 Attends Holds** | Attends link считается удовлетворяющим условию «holds», если выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. |
| **DR-150 Subject is Student** | Attends link: «subject is student» истинно, когда связанный «subject» является «student». |
| **DR-151 Object is Big School** | Attends link: «object is big school» истинно, когда связанный «object» является «big school». |
| **DR-152 Attends is Concluded** | Attends link считается удовлетворяющим условию «is concluded», если выполняется всё следующее: признак «attends holds» установлен и признак «stated» не установлен. |
| **DR-153 Subject Label** | Attends link: «subject label» — это «name» связанного «subject». |
| **DR-154 Object Label** | Attends link: «object label» — это «name» связанного «object». |
| **DR-155 Attends is Stated and in** | Attends link считается удовлетворяющим условию «is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. |
| **DR-156 Conclusion Count** | Поле «conclusion count» (Attends link) определяется по следующему приоритету:<br>1. 1, если признак «attends is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-157 Stated Count** | Поле «stated count» (Attends link) определяется по следующему приоритету:<br>1. 1, если признак «attends is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-158 Name** | Is ancestor of links: «name» вычисляется как subject label, затем « is ancestor of », затем object label. |
| **DR-159 Is Ancestor of is in** | Is ancestor of links: «is ancestor of is in» истинно, когда связанный «reasoning» является «ancestor of is in». |
| **DR-160 Is Ancestor of Stated Here** | Is ancestor of links считается «ancestor of stated here», если выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | Is ancestor of links: «is ancestor of from is parent of links count» — это число записей «is parent of links», связанных с is ancestor of links. |
| **DR-162 Holds Directly** | Is ancestor of links считается удовлетворяющим условию «directly», если выполняется хотя бы одно из следующего: признак «ancestor of stated here» установлен или is ancestor of from is parent of links count больше 0. |
| **DR-163 Is Ancestor of Reach Count** | Is ancestor of links: «is ancestor of reach count» — это число записей «vw is ancestor of links closure where holds directly», связанных с is ancestor of links. |
| **DR-164 Transitive is on** | Is ancestor of links: «transitive is on» истинно, когда связанный «reasoning» является «on». |
| **DR-165 Is Ancestor of Holds** | Is ancestor of links считается «ancestor of holds», если выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и is ancestor of reach count больше 0. |
| **DR-166 Is Ancestor of is Concluded** | Is ancestor of links считается «ancestor of is concluded», если выполняется всё следующее: признак «ancestor of holds» установлен и признак «stated» не установлен. |
| **DR-167 Subject Label** | Is ancestor of links: «subject label» — это «name» связанного «subject». |
| **DR-168 Object Label** | Is ancestor of links: «object label» — это «name» связанного «object». |
| **DR-169 Is Ancestor of is Stated and in** | Is ancestor of links считается «ancestor of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. |
| **DR-170 Conclusion Count** | Поле «conclusion count» (Is ancestor of links) определяется по следующему приоритету:<br>1. 1, если признак «ancestor of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-171 Stated Count** | Поле «stated count» (Is ancestor of links) определяется по следующему приоритету:<br>1. 1, если признак «ancestor of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-172 Name** | Is child at home of links: «name» вычисляется как subject label, затем « is a child at home of », затем object label. |
| **DR-173 Is Child At Home of is in** | Is child at home of links: «is child at home of is in» истинно, когда связанный «reasoning» является «child at home of is in». |
| **DR-174 Is Child At Home of Stated Here** | Is child at home of links считается «child at home of stated here», если выполняется всё следующее: признак «stated» установлен и признак «child at home of is in» установлен. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | Is child at home of links: «is child at home of from is child at home of paths count» — это число записей «is child at home of paths», связанных с is child at home of links. |
| **DR-176 Is Child At Home of Holds** | Is child at home of links считается «child at home of holds», если выполняется хотя бы одно из следующего: признак «child at home of stated here» установлен или is child at home of from is child at home of paths count больше 0. |
| **DR-177 Makes Home With is in** | Is child at home of links: «makes home with is in» истинно, когда связанный «reasoning» является «in». |
| **DR-178 Subproperty is on** | Is child at home of links: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-179 Makes Home With Holds** | Is child at home of links считается удовлетворяющим условию «home with holds», если выполняется всё следующее: признак «stated» установлен; признак «child at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-180 Is Child At Home of is Concluded** | Is child at home of links считается «child at home of is concluded», если выполняется всё следующее: признак «child at home of holds» установлен и признак «stated» не установлен. |
| **DR-181 Subject Label** | Is child at home of links: «subject label» — это «name» связанного «subject». |
| **DR-182 Object Label** | Is child at home of links: «object label» — это «name» связанного «object». |
| **DR-183 Is Child At Home of is Stated and in** | Is child at home of links считается «child at home of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «child at home of is in» установлен. |
| **DR-184 Conclusion Count** | Поле «conclusion count» (Is child at home of links) определяется по следующему приоритету:<br>1. 1, если признак «child at home of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-185 Stated Count** | Поле «stated count» (Is child at home of links) определяется по следующему приоритету:<br>1. 1, если признак «child at home of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-186 Name** | Is spouse at home of links: «name» вычисляется как subject label, затем « is a spouse at home of », затем object label. |
| **DR-187 Is Spouse At Home of is in** | Is spouse at home of links: «is spouse at home of is in» истинно, когда связанный «reasoning» является «spouse at home of is in». |
| **DR-188 Is Spouse At Home of Stated Here** | Is spouse at home of links считается «spouse at home of stated here», если выполняется всё следующее: признак «stated» установлен и признак «spouse at home of is in» установлен. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | Is spouse at home of links: «is spouse at home of from is spouse at home of paths count» — это число записей «is spouse at home of paths», связанных с is spouse at home of links. |
| **DR-190 Is Spouse At Home of Holds** | Is spouse at home of links считается «spouse at home of holds», если выполняется хотя бы одно из следующего: признак «spouse at home of stated here» установлен или is spouse at home of from is spouse at home of paths count больше 0. |
| **DR-191 Makes Home With is in** | Is spouse at home of links: «makes home with is in» истинно, когда связанный «reasoning» является «in». |
| **DR-192 Subproperty is on** | Is spouse at home of links: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-193 Makes Home With Holds** | Is spouse at home of links считается удовлетворяющим условию «home with holds», если выполняется всё следующее: признак «stated» установлен; признак «spouse at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-194 Is Spouse At Home of is Concluded** | Is spouse at home of links считается «spouse at home of is concluded», если выполняется всё следующее: признак «spouse at home of holds» установлен и признак «stated» не установлен. |
| **DR-195 Subject Label** | Is spouse at home of links: «subject label» — это «name» связанного «subject». |
| **DR-196 Object Label** | Is spouse at home of links: «object label» — это «name» связанного «object». |
| **DR-197 Is Spouse At Home of is Stated and in** | Is spouse at home of links считается «spouse at home of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «spouse at home of is in» установлен. |
| **DR-198 Conclusion Count** | Поле «conclusion count» (Is spouse at home of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse at home of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-199 Stated Count** | Поле «stated count» (Is spouse at home of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse at home of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-200 Name** | Lives at link: «name» вычисляется как subject label, затем « lives at », затем object label. |
| **DR-201 Lives At is in** | Lives at link: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-202 Lives At Stated Here** | Lives at link считается удовлетворяющим условию «at stated here», если выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. |
| **DR-203 Lives At From Has Home Links Count** | Lives at link: «lives at from has home links count» — это число записей «has home links», связанных с lives at link. |
| **DR-204 Lives At From Lives At Paths Count** | Lives at link: «lives at from lives at paths count» — это число записей «lives at paths», связанных с lives at link. |
| **DR-205 Lives At Holds** | Lives at link считается удовлетворяющим условию «at holds», если выполняется хотя бы одно из следующего: признак «lives at stated here» установлен; lives at from has home links count больше 0; или lives at from lives at paths count больше 0. |
| **DR-206 Lives At is Concluded** | Lives at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «lives at holds» установлен и признак «stated» не установлен. |
| **DR-207 Subject Label** | Lives at link: «subject label» — это «name» связанного «subject». |
| **DR-208 Object Label** | Lives at link: «object label» — это «name» связанного «object». |
| **DR-209 Lives At is Stated and in** | Lives at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «lives at is in» установлен. |
| **DR-210 Conclusion Count** | Поле «conclusion count» (Lives at link) определяется по следующему приоритету:<br>1. 1, если признак «lives at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-211 Stated Count** | Поле «stated count» (Lives at link) определяется по следующему приоритету:<br>1. 1, если признак «lives at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-212 Name** | Is grandparent of links: «name» вычисляется как subject label, затем « is grandparent of », затем object label. |
| **DR-213 Is Grandparent of is in** | Is grandparent of links: «is grandparent of is in» истинно, когда связанный «reasoning» является «grandparent of is in». |
| **DR-214 Is Grandparent of Stated Here** | Is grandparent of links считается «grandparent of stated here», если выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | Is grandparent of links: «is grandparent of from is grandparent of paths count» — это число записей «is grandparent of paths», связанных с is grandparent of links. |
| **DR-216 Is Grandparent of Holds** | Is grandparent of links считается «grandparent of holds», если выполняется хотя бы одно из следующего: признак «grandparent of stated here» установлен или is grandparent of from is grandparent of paths count больше 0. |
| **DR-217 Is Grandparent of is Concluded** | Is grandparent of links считается «grandparent of is concluded», если выполняется всё следующее: признак «grandparent of holds» установлен и признак «stated» не установлен. |
| **DR-218 Subject Label** | Is grandparent of links: «subject label» — это «name» связанного «subject». |
| **DR-219 Object Label** | Is grandparent of links: «object label» — это «name» связанного «object». |
| **DR-220 Is Grandparent of is Stated and in** | Is grandparent of links считается «grandparent of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. |
| **DR-221 Conclusion Count** | Поле «conclusion count» (Is grandparent of links) определяется по следующему приоритету:<br>1. 1, если признак «grandparent of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-222 Stated Count** | Поле «stated count» (Is grandparent of links) определяется по следующему приоритету:<br>1. 1, если признак «grandparent of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-223 Name** | Is sibling of links: «name» вычисляется как subject label, затем « is sibling of », затем object label. |
| **DR-224 Is Sibling of is in** | Is sibling of links: «is sibling of is in» истинно, когда связанный «reasoning» является «sibling of is in». |
| **DR-225 Is Sibling of Stated Here** | Is sibling of links считается «sibling of stated here», если выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. |
| **DR-226 Symmetric is on** | Is sibling of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-227 Is Sibling of Holds Reversed** | Is sibling of links считается «sibling of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «sibling of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | Is sibling of links: «is sibling of from is sibling of links reversed count» — это число записей «is sibling of links», связанных с is sibling of links. |
| **DR-229 Is Sibling of Holds** | Is sibling of links считается «sibling of holds», если выполняется хотя бы одно из следующего: признак «sibling of stated here» установлен или is sibling of from is sibling of links reversed count больше 0. |
| **DR-230 Is Sibling of is Concluded** | Is sibling of links считается «sibling of is concluded», если выполняется всё следующее: признак «sibling of holds» установлен и признак «stated» не установлен. |
| **DR-231 Subject Label** | Is sibling of links: «subject label» — это «name» связанного «subject». |
| **DR-232 Object Label** | Is sibling of links: «object label» — это «name» связанного «object». |
| **DR-233 Is Sibling of is Stated and in** | Is sibling of links считается «sibling of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. |
| **DR-234 Conclusion Count** | Поле «conclusion count» (Is sibling of links) определяется по следующему приоритету:<br>1. 1, если признак «sibling of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-235 Stated Count** | Поле «stated count» (Is sibling of links) определяется по следующему приоритету:<br>1. 1, если признак «sibling of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-236 Name** | Teaches at link: «name» вычисляется как subject label, затем « teaches at », затем object label. |
| **DR-237 Teaches At is in** | Teaches at link: «teaches at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-238 Teaches At Stated Here** | Teaches at link считается удовлетворяющим условию «at stated here», если выполняется всё следующее: признак «stated» установлен и признак «teaches at is in» установлен. |
| **DR-239 Teaches At From Teaches At Paths Count** | Teaches at link: «teaches at from teaches at paths count» — это число записей «teaches at paths», связанных с teaches at link. |
| **DR-240 Teaches At Holds** | Teaches at link считается удовлетворяющим условию «at holds», если выполняется хотя бы одно из следующего: признак «teaches at stated here» установлен или teaches at from teaches at paths count больше 0. |
| **DR-241 Teaches At is Concluded** | Teaches at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «teaches at holds» установлен и признак «stated» не установлен. |
| **DR-242 Subject Label** | Teaches at link: «subject label» — это «name» связанного «subject». |
| **DR-243 Object Label** | Teaches at link: «object label» — это «name» связанного «object». |
| **DR-244 Teaches At is Stated and in** | Teaches at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «teaches at is in» установлен. |
| **DR-245 Conclusion Count** | Поле «conclusion count» (Teaches at link) определяется по следующему приоритету:<br>1. 1, если признак «teaches at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-246 Stated Count** | Поле «stated count» (Teaches at link) определяется по следующему приоритету:<br>1. 1, если признак «teaches at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-247 Name** | Is classmate of links: «name» вычисляется как subject label, затем « is classmate of », затем object label. |
| **DR-248 Is Classmate of is in** | Is classmate of links: «is classmate of is in» истинно, когда связанный «reasoning» является «classmate of is in». |
| **DR-249 Is Classmate of Stated Here** | Is classmate of links считается «classmate of stated here», если выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. |
| **DR-250 Symmetric is on** | Is classmate of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-251 Is Classmate of Holds Reversed** | Is classmate of links считается «classmate of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «classmate of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | Is classmate of links: «is classmate of from is classmate of links reversed count» — это число записей «is classmate of links», связанных с is classmate of links. |
| **DR-253 Is Classmate of Holds** | Is classmate of links считается «classmate of holds», если выполняется хотя бы одно из следующего: признак «classmate of stated here» установлен или is classmate of from is classmate of links reversed count больше 0. |
| **DR-254 Is Classmate of is Concluded** | Is classmate of links считается «classmate of is concluded», если выполняется всё следующее: признак «classmate of holds» установлен и признак «stated» не установлен. |
| **DR-255 Subject Label** | Is classmate of links: «subject label» — это «name» связанного «subject». |
| **DR-256 Object Label** | Is classmate of links: «object label» — это «name» связанного «object». |
| **DR-257 Is Classmate of is Stated and in** | Is classmate of links считается «classmate of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. |
| **DR-258 Conclusion Count** | Поле «conclusion count» (Is classmate of links) определяется по следующему приоритету:<br>1. 1, если признак «classmate of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-259 Stated Count** | Поле «stated count» (Is classmate of links) определяется по следующему приоритету:<br>1. 1, если признак «classmate of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-260 Name** | Makes home with link: «name» вычисляется как subject label, затем « makes their home with », затем object label. |
| **DR-261 Makes Home With is in** | Makes home with link: «makes home with is in» истинно, когда связанный «reasoning» является «in». |
| **DR-262 Makes Home With Stated Here** | Makes home with link считается удовлетворяющим условию «home with stated here», если выполняется всё следующее: признак «stated» установлен и признак «makes home with is in» установлен. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | Makes home with link: «makes home with from is child at home of links count» — это число записей «is child at home of links», связанных с makes home with link. |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | Makes home with link: «makes home with from is child at home of paths count» — это число записей «is child at home of paths», связанных с makes home with link. |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | Makes home with link: «makes home with from is spouse at home of links count» — это число записей «is spouse at home of links», связанных с makes home with link. |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | Makes home with link: «makes home with from is spouse at home of paths count» — это число записей «is spouse at home of paths», связанных с makes home with link. |
| **DR-267 Holds Directly** | Makes home with link считается удовлетворяющим условию «directly», если выполняется хотя бы одно из следующего: признак «makes home with stated here» установлен; makes home with from is child at home of links count больше 0; makes home with from is child at home of paths count больше 0; makes home with from is spouse at home of links count больше 0; или makes home with from is spouse at home of paths count больше 0. |
| **DR-268 Makes Home With Reach Count** | Makes home with link: «makes home with reach count» — это число записей «vw makes home with links closure where holds directly», связанных с makes home with link. |
| **DR-269 Transitive is on** | Makes home with link: «transitive is on» истинно, когда связанный «reasoning» является «on». |
| **DR-270 Makes Home With Holds** | Makes home with link считается удовлетворяющим условию «home with holds», если выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и makes home with reach count больше 0. |
| **DR-271 Makes Home With is Concluded** | Makes home with link считается удовлетворяющим условию «home with is concluded», если выполняется всё следующее: признак «makes home with holds» установлен и признак «stated» не установлен. |
| **DR-272 Subject Label** | Makes home with link: «subject label» — это «name» связанного «subject». |
| **DR-273 Object Label** | Makes home with link: «object label» — это «name» связанного «object». |
| **DR-274 Makes Home With is Stated and in** | Makes home with link считается удовлетворяющим условию «home with is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «makes home with is in» установлен. |
| **DR-275 Conclusion Count** | Поле «conclusion count» (Makes home with link) определяется по следующему приоритету:<br>1. 1, если признак «makes home with is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-276 Stated Count** | Поле «stated count» (Makes home with link) определяется по следующему приоритету:<br>1. 1, если признак «makes home with is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-277 Name** | Plays at link: «name» вычисляется как subject label, затем « plays at », затем object label. |
| **DR-278 Plays At is in** | Plays at link: «plays at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-279 Plays At Holds** | Plays at link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. |
| **DR-280 Plays At is Concluded** | Plays at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «plays at holds» установлен и признак «stated» не установлен. |
| **DR-281 Subject Label** | Plays at link: «subject label» — это «name» связанного «subject». |
| **DR-282 Object Label** | Plays at link: «object label» — это «name» связанного «object». |
| **DR-283 Plays At is Stated and in** | Plays at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. |
| **DR-284 Conclusion Count** | Поле «conclusion count» (Plays at link) определяется по следующему приоритету:<br>1. 1, если признак «plays at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-285 Stated Count** | Поле «stated count» (Plays at link) определяется по следующему приоритету:<br>1. 1, если признак «plays at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-286 Name** | Teaches link: «name» вычисляется как subject label, затем « teaches », затем object label. |
| **DR-287 Teaches is in** | Teaches link: «teaches is in» истинно, когда связанный «reasoning» является «in». |
| **DR-288 Teaches Holds** | Teaches link считается удовлетворяющим условию «holds», если выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. |
| **DR-289 Teaches is Concluded** | Teaches link считается удовлетворяющим условию «is concluded», если выполняется всё следующее: признак «teaches holds» установлен и признак «stated» не установлен. |
| **DR-290 Subject Label** | Teaches link: «subject label» — это «name» связанного «subject». |
| **DR-291 Object Label** | Teaches link: «object label» — это «name» связанного «object». |
| **DR-292 Teaches is Stated and in** | Teaches link считается удовлетворяющим условию «is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. |
| **DR-293 Conclusion Count** | Поле «conclusion count» (Teaches link) определяется по следующему приоритету:<br>1. 1, если признак «teaches is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-294 Stated Count** | Поле «stated count» (Teaches link) определяется по следующему приоритету:<br>1. 1, если признак «teaches is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-295 World Now** | Reasoning: «world now» вычисляется как число секунд от clock set at до текущие дата и время умножить на clock speed, округлённое до 0 знаков после запятой секунд после clock instant, если выполняется всё следующее: признак «clock is running» установлен и clock set at имеет значение, во всех остальных случаях — clock instant, если clock instant имеет значение, во всех остальных случаях — нет значения. ⚠︎ механически <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | Reasoning: «attends links conclusion count» — это сумма «conclusion count» по записям «attends links», связанным с reasoning. |
| **DR-297 Attends Links Stated Count** | Reasoning: «attends links stated count» — это сумма «stated count» по записям «attends links», связанным с reasoning. |
| **DR-298 Has Home Links Conclusion Count** | Reasoning: «has home links conclusion count» — это сумма «conclusion count» по записям «has home links», связанным с reasoning. |
| **DR-299 Has Home Links Stated Count** | Reasoning: «has home links stated count» — это сумма «stated count» по записям «has home links», связанным с reasoning. |
| **DR-300 Individuals Conclusion Count** | Reasoning: «individuals conclusion count» — это сумма «conclusion count» по записям «individuals», связанным с reasoning. |
| **DR-301 Individuals Contradiction Count** | Reasoning: «individuals contradiction count» — это сумма «contradiction count» по записям «individuals», связанным с reasoning. |
| **DR-302 Individuals Stated Count** | Reasoning: «individuals stated count» — это сумма «stated count» по записям «individuals», связанным с reasoning. |
| **DR-303 Is Ancestor of Links Conclusion Count** | Reasoning: «is ancestor of links conclusion count» — это сумма «conclusion count» по записям «is ancestor of links», связанным с reasoning. |
| **DR-304 Is Ancestor of Links Stated Count** | Reasoning: «is ancestor of links stated count» — это сумма «stated count» по записям «is ancestor of links», связанным с reasoning. |
| **DR-305 Is Child At Home of Links Conclusion Count** | Reasoning: «is child at home of links conclusion count» — это сумма «conclusion count» по записям «is child at home of links», связанным с reasoning. |
| **DR-306 Is Child At Home of Links Stated Count** | Reasoning: «is child at home of links stated count» — это сумма «stated count» по записям «is child at home of links», связанным с reasoning. |
| **DR-307 Is Classmate of Links Conclusion Count** | Reasoning: «is classmate of links conclusion count» — это сумма «conclusion count» по записям «is classmate of links», связанным с reasoning. |
| **DR-308 Is Classmate of Links Stated Count** | Reasoning: «is classmate of links stated count» — это сумма «stated count» по записям «is classmate of links», связанным с reasoning. |
| **DR-309 Is Friend of Links Conclusion Count** | Reasoning: «is friend of links conclusion count» — это сумма «conclusion count» по записям «is friend of links», связанным с reasoning. |
| **DR-310 Is Friend of Links Stated Count** | Reasoning: «is friend of links stated count» — это сумма «stated count» по записям «is friend of links», связанным с reasoning. |
| **DR-311 Is Grandparent of Links Conclusion Count** | Reasoning: «is grandparent of links conclusion count» — это сумма «conclusion count» по записям «is grandparent of links», связанным с reasoning. |
| **DR-312 Is Grandparent of Links Stated Count** | Reasoning: «is grandparent of links stated count» — это сумма «stated count» по записям «is grandparent of links», связанным с reasoning. |
| **DR-313 Is Parent of Links Conclusion Count** | Reasoning: «is parent of links conclusion count» — это сумма «conclusion count» по записям «is parent of links», связанным с reasoning. |
| **DR-314 Is Parent of Links Contradiction Count** | Reasoning: «is parent of links contradiction count» — это сумма «contradiction count» по записям «is parent of links», связанным с reasoning. |
| **DR-315 Is Parent of Links Stated Count** | Reasoning: «is parent of links stated count» — это сумма «stated count» по записям «is parent of links», связанным с reasoning. |
| **DR-316 Is Sibling of Links Conclusion Count** | Reasoning: «is sibling of links conclusion count» — это сумма «conclusion count» по записям «is sibling of links», связанным с reasoning. |
| **DR-317 Is Sibling of Links Stated Count** | Reasoning: «is sibling of links stated count» — это сумма «stated count» по записям «is sibling of links», связанным с reasoning. |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | Reasoning: «is spouse at home of links conclusion count» — это сумма «conclusion count» по записям «is spouse at home of links», связанным с reasoning. |
| **DR-319 Is Spouse At Home of Links Stated Count** | Reasoning: «is spouse at home of links stated count» — это сумма «stated count» по записям «is spouse at home of links», связанным с reasoning. |
| **DR-320 Is Spouse of Links Conclusion Count** | Reasoning: «is spouse of links conclusion count» — это сумма «conclusion count» по записям «is spouse of links», связанным с reasoning. |
| **DR-321 Is Spouse of Links Stated Count** | Reasoning: «is spouse of links stated count» — это сумма «stated count» по записям «is spouse of links», связанным с reasoning. |
| **DR-322 Lives At Links Conclusion Count** | Reasoning: «lives at links conclusion count» — это сумма «conclusion count» по записям «lives at links», связанным с reasoning. |
| **DR-323 Lives At Links Stated Count** | Reasoning: «lives at links stated count» — это сумма «stated count» по записям «lives at links», связанным с reasoning. |
| **DR-324 Makes Home With Links Conclusion Count** | Reasoning: «makes home with links conclusion count» — это сумма «conclusion count» по записям «makes home with links», связанным с reasoning. |
| **DR-325 Makes Home With Links Stated Count** | Reasoning: «makes home with links stated count» — это сумма «stated count» по записям «makes home with links», связанным с reasoning. |
| **DR-326 Plays At Links Conclusion Count** | Reasoning: «plays at links conclusion count» — это сумма «conclusion count» по записям «plays at links», связанным с reasoning. |
| **DR-327 Plays At Links Stated Count** | Reasoning: «plays at links stated count» — это сумма «stated count» по записям «plays at links», связанным с reasoning. |
| **DR-328 Teaches At Links Conclusion Count** | Reasoning: «teaches at links conclusion count» — это сумма «conclusion count» по записям «teaches at links», связанным с reasoning. |
| **DR-329 Teaches At Links Stated Count** | Reasoning: «teaches at links stated count» — это сумма «stated count» по записям «teaches at links», связанным с reasoning. |
| **DR-330 Teaches Links Conclusion Count** | Reasoning: «teaches links conclusion count» — это сумма «conclusion count» по записям «teaches links», связанным с reasoning. |
| **DR-331 Teaches Links Stated Count** | Reasoning: «teaches links stated count» — это сумма «stated count» по записям «teaches links», связанным с reasoning. |
| **DR-332 Bandstand Member Count** | Reasoning: «bandstand member count» — это число записей «individuals» (reasoning), которые являются «bandstand». |
| **DR-333 Big School Member Count** | Reasoning: «big school member count» — это число записей «individuals» (reasoning), которые являются «big school». |
| **DR-334 Big School Student Member Count** | Reasoning: «big school student member count» — это число записей «individuals» (reasoning), которые являются «big school student». |
| **DR-335 Building Member Count** | Reasoning: «building member count» — это число записей «individuals» (reasoning), которые являются «building». |
| **DR-336 Child At Home Member Count** | Reasoning: «child at home member count» — это число записей «individuals» (reasoning), которые являются «child at home». |
| **DR-337 Empty Building Member Count** | Reasoning: «empty building member count» — это число записей «individuals» (reasoning), которые являются «empty building». |
| **DR-338 Has No Home Stated Member Count** | Reasoning: «has no home stated member count» — это число записей «individuals» (reasoning), которые являются «has no home stated». |
| **DR-339 House Member Count** | Reasoning: «house member count» — это число записей «individuals» (reasoning), которые являются «house». |
| **DR-340 Juggles Member Count** | Reasoning: «juggles member count» — это число записей «individuals» (reasoning), которые являются «juggles». |
| **DR-341 Not a Parent Member Count** | Reasoning: «not a parent member count» — это число записей «individuals» (reasoning), которые являются «not a parent». |
| **DR-342 Person Member Count** | Reasoning: «person member count» — это число записей «individuals» (reasoning), которые являются «person». |
| **DR-343 School Member Count** | Reasoning: «school member count» — это число записей «individuals» (reasoning), которые являются «school». |
| **DR-344 Student Member Count** | Reasoning: «student member count» — это число записей «individuals» (reasoning), которые являются «student». |
| **DR-345 Teacher Member Count** | Reasoning: «teacher member count» — это число записей «individuals» (reasoning), которые являются «teacher». |
| **DR-346 Count of Stated Facts** | Reasoning: «count of stated facts» вычисляется как attends links stated count плюс has home links stated count плюс individuals stated count плюс is ancestor of links stated count плюс is child at home of links stated count плюс is classmate of links stated count плюс is friend of links stated count плюс is grandparent of links stated count плюс is parent of links stated count плюс is sibling of links stated count плюс is spouse at home of links stated count плюс is spouse of links stated count плюс lives at links stated count плюс makes home with links stated count плюс plays at links stated count плюс teaches at links stated count плюс teaches links stated count. |
| **DR-347 Count of Conclusions** | Reasoning: «count of conclusions» вычисляется как attends links conclusion count плюс has home links conclusion count плюс individuals conclusion count плюс is ancestor of links conclusion count плюс is child at home of links conclusion count плюс is classmate of links conclusion count плюс is friend of links conclusion count плюс is grandparent of links conclusion count плюс is parent of links conclusion count плюс is sibling of links conclusion count плюс is spouse at home of links conclusion count плюс is spouse of links conclusion count плюс lives at links conclusion count плюс makes home with links conclusion count плюс plays at links conclusion count плюс teaches at links conclusion count плюс teaches links conclusion count. |
| **DR-348 Count of Contradictions** | Reasoning: «count of contradictions» вычисляется как individuals contradiction count плюс is parent of links contradiction count. |
| **DR-349 Count of Violations** | Reasoning: «count of violations» вычисляется как 0. |
| **DR-350 Is Consistent** | Reasoning считается «consistent», если выполняется всё следующее: count of contradictions равно 0 и count of violations равно 0. |
| **DR-351 Name** | Is spouse at home of paths: «name» вычисляется как path start label, затем « is a spouse at home of », затем path end label. |
| **DR-352 Path Start** | Is spouse at home of paths: «path start» — это «subject» связанного «upper». |
| **DR-353 Path End** | Is spouse at home of paths: «path end» — это «object» связанного «upper». |
| **DR-354 Upper Holds** | Is spouse at home of paths: «upper holds» истинно, когда связанный «upper» является «spouse of holds». |
| **DR-355 Meets** | Is spouse at home of paths считается удовлетворяющим условию «», если path start не равно path end. |
| **DR-356 Chain is on** | Is spouse at home of paths: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-357 Start is Has No Home Stated** | Is spouse at home of paths: «start is has no home stated» истинно, когда связанный «path start» является «has no home stated». |
| **DR-358 Holds** | Is spouse at home of paths считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «start is has no home stated» установлен. |
| **DR-359 Is Spouse At Home of is in** | Is spouse at home of paths: «is spouse at home of is in» истинно, когда связанный «reasoning» является «spouse at home of is in». |
| **DR-360 Is Spouse At Home of Holds** | Is spouse at home of paths считается «spouse at home of holds», если выполняется всё следующее: признак «holds» установлен и признак «spouse at home of is in» установлен. |
| **DR-361 Makes Home With is in** | Is spouse at home of paths: «makes home with is in» истинно, когда связанный «reasoning» является «in». |
| **DR-362 Subproperty is on** | Is spouse at home of paths: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-363 Makes Home With Holds** | Is spouse at home of paths считается удовлетворяющим условию «home with holds», если выполняется всё следующее: признак «holds» установлен; признак «spouse at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. |
| **DR-364 Path Start Label** | Is spouse at home of paths: «path start label» — это «subject label» связанного «upper». |
| **DR-365 Path End Label** | Is spouse at home of paths: «path end label» — это «object label» связанного «upper». |
| **DR-366 Name** | Is grandparent of paths: «name» вычисляется как path start label, затем « is grandparent of », затем path end label, затем « through », затем middle label. |
| **DR-367 Path Start** | Is grandparent of paths: «path start» — это «subject» связанного «upper». |
| **DR-368 Middle** | Is grandparent of paths: «middle» — это «object» связанного «upper». |
| **DR-369 Lower Start** | Is grandparent of paths: «lower start» — это «subject» связанного «lower». |
| **DR-370 Path End** | Is grandparent of paths: «path end» — это «object» связанного «lower». |
| **DR-371 Upper Holds** | Is grandparent of paths: «upper holds» истинно, когда связанный «upper» является «parent of holds». |
| **DR-372 Lower Holds** | Is grandparent of paths: «lower holds» истинно, когда связанный «lower» является «parent of holds». |
| **DR-373 Meets** | Is grandparent of paths считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-374 Chain is on** | Is grandparent of paths: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-375 Holds** | Is grandparent of paths считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. |
| **DR-376 Is Grandparent of is in** | Is grandparent of paths: «is grandparent of is in» истинно, когда связанный «reasoning» является «grandparent of is in». |
| **DR-377 Is Grandparent of Holds** | Is grandparent of paths считается «grandparent of holds», если выполняется всё следующее: признак «holds» установлен и признак «grandparent of is in» установлен. |
| **DR-378 Path Start Label** | Is grandparent of paths: «path start label» — это «subject label» связанного «upper». |
| **DR-379 Middle Label** | Is grandparent of paths: «middle label» — это «object label» связанного «upper». |
| **DR-380 Path End Label** | Is grandparent of paths: «path end label» — это «object label» связанного «lower». |
| **DR-381 Name** | Is child at home of paths: «name» вычисляется как path start label, затем « is a child at home of », затем path end label. |
| **DR-382 Path Start** | Is child at home of paths: «path start» — это «object» связанного «upper». |
| **DR-383 Path End** | Is child at home of paths: «path end» — это «subject» связанного «upper». |
| **DR-384 Upper Holds** | Is child at home of paths: «upper holds» истинно, когда связанный «upper» является «child of holds reversed». |
| **DR-385 Meets** | Is child at home of paths считается удовлетворяющим условию «», если path start не равно path end. |
| **DR-386 Chain is on** | Is child at home of paths: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-387 Start is Child At Home** | Is child at home of paths: «start is child at home» истинно, когда связанный «path start» является «child at home». |
| **DR-388 Holds** | Is child at home of paths считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «start is child at home» установлен. |
| **DR-389 Is Child At Home of is in** | Is child at home of paths: «is child at home of is in» истинно, когда связанный «reasoning» является «child at home of is in». |
| **DR-390 Is Child At Home of Holds** | Is child at home of paths считается «child at home of holds», если выполняется всё следующее: признак «holds» установлен и признак «child at home of is in» установлен. |
| **DR-391 Makes Home With is in** | Is child at home of paths: «makes home with is in» истинно, когда связанный «reasoning» является «in». |
| **DR-392 Subproperty is on** | Is child at home of paths: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-393 Makes Home With Holds** | Is child at home of paths считается удовлетворяющим условию «home with holds», если выполняется всё следующее: признак «holds» установлен; признак «child at home of is in» установлен; признак «makes home with is in» установлен; признак «subproperty is on» установлен; и path start не равно path end. |
| **DR-394 Path Start Label** | Is child at home of paths: «path start label» — это «object label» связанного «upper». |
| **DR-395 Path End Label** | Is child at home of paths: «path end label» — это «subject label» связанного «upper». |
| **DR-396 Name** | Lives at path: «name» вычисляется как path start label, затем « lives at », затем path end label, затем « through », затем middle label. |
| **DR-397 Path Start** | Lives at path: «path start» — это «subject» связанного «upper». |
| **DR-398 Middle** | Lives at path: «middle» — это «object» связанного «upper». |
| **DR-399 Lower Start** | Lives at path: «lower start» — это «subject» связанного «lower». |
| **DR-400 Path End** | Lives at path: «path end» — это «object» связанного «lower». |
| **DR-401 Upper Holds** | Lives at path: «upper holds» истинно, когда связанный «upper» является «makes home with holds». |
| **DR-402 Lower Holds** | Lives at path: «lower holds» истинно, когда связанный «lower» имеет «home holds». |
| **DR-403 Meets** | Lives at path считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-404 Chain is on** | Lives at path: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-405 Holds** | Lives at path считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. |
| **DR-406 Lives At is in** | Lives at path: «lives at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-407 Lives At Holds** | Lives at path считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «holds» установлен и признак «lives at is in» установлен. |
| **DR-408 Path Start Label** | Lives at path: «path start label» — это «subject label» связанного «upper». |
| **DR-409 Middle Label** | Lives at path: «middle label» — это «object label» связанного «upper». |
| **DR-410 Path End Label** | Lives at path: «path end label» — это «object label» связанного «lower». |
| **DR-411 Name** | Teaches at path: «name» вычисляется как path start label, затем « teaches at », затем path end label, затем « through », затем middle label. |
| **DR-412 Path Start** | Teaches at path: «path start» — это «subject» связанного «upper». |
| **DR-413 Middle** | Teaches at path: «middle» — это «object» связанного «upper». |
| **DR-414 Lower Start** | Teaches at path: «lower start» — это «subject» связанного «lower». |
| **DR-415 Path End** | Teaches at path: «path end» — это «object» связанного «lower». |
| **DR-416 Upper Holds** | Teaches at path: «upper holds» истинно, когда связанный «upper» является «teaches holds». |
| **DR-417 Lower Holds** | Teaches at path: «lower holds» истинно, когда связанный «lower» является «attends holds». |
| **DR-418 Meets** | Teaches at path считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-419 Chain is on** | Teaches at path: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-420 Holds** | Teaches at path считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. |
| **DR-421 Teaches At is in** | Teaches at path: «teaches at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-422 Teaches At Holds** | Teaches at path считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «holds» установлен и признак «teaches at is in» установлен. |
| **DR-423 Path Start Label** | Teaches at path: «path start label» — это «subject label» связанного «upper». |
| **DR-424 Middle Label** | Teaches at path: «middle label» — это «object label» связанного «upper». |
| **DR-425 Path End Label** | Teaches at path: «path end label» — это «object label» связанного «lower». |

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
| **Individuals.LivesAtAsObjectCount** | свёртка | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | формула | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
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
| **HasHomeLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | формула | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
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
| **IsChildAtHomeOfLinks.Name** | формула | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | подстановка | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | формула | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | свёртка | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | формула | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | подстановка | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | формула | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | формула | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | формула | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | формула | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | формула | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | формула | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | подстановка | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | формула | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | свёртка | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | формула | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | подстановка | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | формула | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | формула | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | формула | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | формула | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | формула | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | формула | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | формула | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | свёртка | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | свёртка | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | формула | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | формула | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | формула | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | формула | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | формула | `If(LivesAtIsStatedAndIn, 1, 0)` |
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
| **MakesHomeWithLinks.Name** | формула | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | подстановка | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | формула | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | свёртка | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | свёртка | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | свёртка | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | свёртка | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | формула | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | свёртка | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | подстановка | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | формула | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | формула | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | формула | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | формула | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | формула | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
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
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | свёртка | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | свёртка | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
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
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | свёртка | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | свёртка | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | свёртка | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | свёртка | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | свёртка | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | свёртка | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | свёртка | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | свёртка | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | свёртка | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | свёртка | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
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
| **Reasoning.CountOfStatedFacts** | формула | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | формула | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | формула | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | формула | `0` |
| **Reasoning.IsConsistent** | формула | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | формула | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | подстановка | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | подстановка | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | подстановка | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | формула | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | подстановка | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | подстановка | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | формула | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | подстановка | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | формула | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | подстановка | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | подстановка | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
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
| **IsChildAtHomeOfPaths.Name** | формула | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | подстановка | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | подстановка | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | подстановка | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | формула | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | подстановка | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | подстановка | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | формула | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | подстановка | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | формула | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | подстановка | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | подстановка | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | формула | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | подстановка | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | подстановка | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | подстановка | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | подстановка | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | подстановка | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | подстановка | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | формула | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | подстановка | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | формула | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | подстановка | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | подстановка | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | подстановка | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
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
