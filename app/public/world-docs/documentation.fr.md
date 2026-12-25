# 📘 Effortless Open Worlds, with a rulebook underneath — Documentation

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Règles métier déclaratives générées à partir du livre de règles. Chaque énoncé
> exprime une vérité du domaine métier — ce n'est ni une procédure ni un impératif.
> Les formules du livre de règles sont l'unique source de vérité ; ce document en
> est la lecture en langage clair.

## 1 Vocabulaire métier

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Déterminé par priorité : l'individual ID si le label est vide ; dans tous les autres cas, le label. | _The individual's label, or its id when it has none._ |
| Label | Un attribut défini. | _Its rdfs:label._ |
| Is Stated Bandstand | Un attribut défini. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Un attribut défini. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Un attribut défini. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Un attribut défini. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Un attribut défini. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Un attribut défini. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Un attribut défini. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Un attribut défini. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Un attribut défini. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Un attribut défini. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Un attribut défini. | _hasFavoriteColor._ |
| Has Grade Level | Un attribut défini. | _hasGradeLevel._ |
| Has Role | Un attribut défini. | _hasRole._ |
| House Number | Un attribut défini. | _houseNumber._ |
| Is Juggler | Un attribut défini. | _isJuggler._ |
| On Street | Un attribut défini. | _onStreet._ |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Vrai lorsque tout ce qui suit est vrai : l'indicateur « bandstand class is in » est activé et l'indicateur « stated bandstand » est activé. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Le nombre de attends links de l'individual qui satisfont : holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et l'attends as object count est supérieur à 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class School is part of the ontology._ |
| Is School | Vrai lorsque tout ce qui suit est vrai : l'indicateur « school class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated school » est activé ou l'indicateur « school by domain » est activé. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Le nombre de attends links de l'individual qui satisfont : holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'attends as subject count est supérieur à 0; l'has grade level a une valeur; ou l'has role a une valeur. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Student is part of the ontology._ |
| Is Student | Vrai lorsque tout ce qui suit est vrai : l'indicateur « student class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated student » est activé ou l'indicateur « student by domain » est activé. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Repris du reasoning lié. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Le nombre de attends links de l'individual qui satisfont : holds et sont subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Vrai lorsque tout ce qui suit est vrai : l'indicateur « big school class is in » est activé et tout ce qui suit est vrai : l'indicateur « school » est activé et le big school count est au moins le big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Le nombre de attends links de l'individual qui satisfont : holds et sont object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Vrai lorsque tout ce qui suit est vrai : l'indicateur « big school student class is in » est activé et le big school student count est supérieur à 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « school » est activé. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Building is part of the ontology._ |
| Is Building | Vrai lorsque tout ce qui suit est vrai : l'indicateur « building class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated building » est activé ou l'indicateur « building by subclass » est activé. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Vrai lorsque tout ce qui suit est vrai : l'indicateur « child at home class is in » est activé et l'indicateur « stated child at home » est activé. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « child at home itself » est activé. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Vrai lorsque le reasoning lié a un no home stated class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Vrai lorsque tout ce qui suit est vrai : l'indicateur « no home stated class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated has no home stated » est activé ou l'indicateur « has no home stated by subclass » est activé. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Le nombre de has home links de l'individual qui ont home holds. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Le nombre de is ancestor of links de l'individual qui sont ancestor of holds. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Le nombre de is friend of links de l'individual qui sont friend of holds. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Le nombre de is parent of links de l'individual qui sont parent of holds. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Le nombre de is sibling of links de l'individual qui sont sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Le nombre de is spouse of links de l'individual qui sont spouse of holds. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Le nombre de is ancestor of links de l'individual qui sont ancestor of holds. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Le nombre de is friend of links de l'individual qui sont friend of holds. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Le nombre de is parent of links de l'individual qui sont parent of holds. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'has home as subject count est supérieur à 0; l'is ancestor of as subject count est supérieur à 0; l'is friend of as subject count est supérieur à 0; l'is parent of as subject count est supérieur à 0; l'is sibling of as subject count est supérieur à 0; l'is spouse of as subject count est supérieur à 0; l'is ancestor of as object count est supérieur à 0; l'is friend of as object count est supérieur à 0; l'is parent of as object count est supérieur à 0; l'has favorite color a une valeur; ou l'is juggler, suivi de une chaîne vide a une valeur. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « child at home itself » est activé. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Vrai lorsque tout ce qui suit est vrai : l'indicateur « not a parent class is in » est activé et l'indicateur « not a parent by subclass » est activé. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et au moins une des conditions suivantes est vraie : l'indicateur « has no home stated itself » est activé; l'indicateur « not a parent itself » est activé; ou l'indicateur « student » est activé. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Person is part of the ontology._ |
| Is Person | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated person » est activé; l'indicateur « person by domain » est activé; ou l'indicateur « person by subclass » est activé. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Le nombre de has home links de l'individual qui ont home holds. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person » est activé et l'has no home stated count est 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Vrai lorsque tout ce qui suit est vrai : l'indicateur « no home stated class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « has no home stated itself » est activé ou l'indicateur « has no home stated by definition » est activé. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Le nombre de is parent of links de l'individual qui sont parent of holds. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person » est activé et le not a parent count est 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Vrai lorsque tout ce qui suit est vrai : l'indicateur « not a parent class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « not a parent itself » est activé ou l'indicateur « not a parent by definition » est activé. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Vrai lorsque tout ce qui suit est vrai : l'indicateur « has no home stated » est activé et l'indicateur « not a parent » est activé. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Vrai lorsque tout ce qui suit est vrai : l'indicateur « child at home class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « child at home itself » est activé ou l'indicateur « child at home by definition » est activé. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Le nombre de attends links de l'individual qui satisfont : holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Vrai lorsque tout ce qui suit est vrai : l'indicateur « empty building class is in » est activé et tout ce qui suit est vrai : l'indicateur « building » est activé et l'empty building count est 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Le nombre de has home links de l'individual qui ont home holds. | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | Le nombre de lives at links de l'individual qui satisfont : at holds. | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'has home as object count est supérieur à 0; le lives at as object count est supérieur à 0; l'house number a une valeur; ou l'on street a une valeur. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class House is part of the ontology._ |
| Is House | Vrai lorsque tout ce qui suit est vrai : l'indicateur « house class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated house » est activé ou l'indicateur « house by domain » est activé. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Vrai lorsque tout ce qui suit est vrai : l'indicateur « juggles class is in » est activé et tout ce qui suit est vrai : l'is juggler, suivi de une chaîne vide a une valeur et l'is juggler est vrai. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Vrai lorsque tout ce qui suit est vrai : l'indicateur « teacher class is in » est activé et l'indicateur « stated teacher » est activé. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « bandstand » est activé et l'indicateur « stated bandstand » n'est pas activé. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « building » est activé et l'indicateur « stated building » n'est pas activé. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « child at home » est activé et l'indicateur « stated child at home » n'est pas activé. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « has no home stated » est activé et l'indicateur « stated has no home stated » n'est pas activé. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « house » est activé et l'indicateur « stated house » n'est pas activé. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person » est activé et l'indicateur « stated person » n'est pas activé. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « school » est activé et l'indicateur « stated school » n'est pas activé. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « student » est activé et l'indicateur « stated student » n'est pas activé. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « teacher » est activé et l'indicateur « stated teacher » n'est pas activé. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Vrai lorsque tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « house » est activé; et l'indicateur « person » est activé. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated bandstand » est activé et l'indicateur « bandstand class is in » est activé. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated building » est activé et l'indicateur « building class is in » est activé. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated child at home » est activé et l'indicateur « child at home class is in » est activé. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated has no home stated » est activé et l'indicateur « no home stated class is in » est activé. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated house » est activé et l'indicateur « house class is in » est activé. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated person » est activé et l'indicateur « person class is in » est activé. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated school » est activé et l'indicateur « school class is in » est activé. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated student » est activé et l'indicateur « student class is in » est activé. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated teacher » est activé et l'indicateur « teacher class is in » est activé. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « bandstand concluded » est activé; l'indicateur « big school » est activé; l'indicateur « big school student » est activé; l'indicateur « building concluded » est activé; l'indicateur « child at home concluded » est activé; l'indicateur « empty building » est activé; l'indicateur « has no home stated concluded » est activé; l'indicateur « house concluded » est activé; l'indicateur « juggles » est activé; l'indicateur « not a parent » est activé; l'indicateur « person concluded » est activé; l'indicateur « school concluded » est activé; l'indicateur « student concluded » est activé; et l'indicateur « teacher concluded » est activé. | _How many conclusions are counted on this row._ |
| Contradiction Count | Déterminé par priorité : 1 si l'indicateur « house and person » est activé ; dans tous les autres cas, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « stated bandstand and in » est activé; l'indicateur « stated building and in » est activé; l'indicateur « stated child at home and in » est activé; l'indicateur « stated has no home stated and in » est activé; l'indicateur « stated house and in » est activé; l'indicateur « stated person and in » est activé; l'indicateur « stated school and in » est activé; l'indicateur « stated student and in » est activé; l'indicateur « stated teacher and in » est activé; l'has favorite color a une valeur; l'has grade level a une valeur; l'has role a une valeur; l'house number a une valeur; l'is juggler, suivi de une chaîne vide a une valeur; et l'on street a une valeur. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is parent of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Is Stated As Inverse | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Vrai lorsque le reasoning lié est un child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Vrai lorsque le reasoning lié est un parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Vrai lorsque au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; et le subject n'est pas l'object ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé et l'indicateur « child of is in » est activé. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « parent of is in » est activé ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Vrai lorsque le reasoning lié est un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « ancestor of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé; l'indicateur « ancestor of is in » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Vrai lorsque tout ce qui suit est vrai : l'indicateur « child of holds reversed » est activé et l'indicateur « stated as inverse » n'est pas activé. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Le nombre de is spouse of links liés à l'is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Vrai lorsque tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « parent of holds » est activé; et l'is parent of meets is spouse of count est supérieur à 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Le name du subject lié de l'is parent of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé et l'indicateur « child of is in » est activé. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « parent of is in » est activé. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « child of is concluded reversed » est activé et l'indicateur « parent of is concluded » est activé. | _How many conclusions are counted on this row._ |
| Contradiction Count | Déterminé par priorité : 1 si l'indicateur « parent of clashes is spouse of » est activé ; dans tous les autres cas, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « child of is stated and in » est activé et l'indicateur « parent of is stated and in » est activé. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is friend of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Vrai lorsque le reasoning lié est un friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « friend of is in » est activé. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « friend of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Le nombre de is friend of links liés à l'is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « friend of stated here » est activé ou l'is friend of from is friend of links reversed count est supérieur à 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « friend of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is friend of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « friend of is in » est activé. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « friend of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « friend of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « has home », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Vrai lorsque le reasoning lié a un home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « home is in » est activé. | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | Vrai lorsque le reasoning lié est in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « home is in » est activé; l'indicateur « lives at is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « home holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'has home link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'has home link. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « home is in » est activé. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « home is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « home is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is spouse of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Vrai lorsque le reasoning lié est un spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse of is in » est activé. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « spouse of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Le nombre de is spouse of links liés à l'is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « spouse of stated here » est activé ou l'is spouse of from is spouse of links reversed count est supérieur à 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « spouse of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse of is in » est activé. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « spouse of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « spouse of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « attends », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Vrai lorsque le reasoning lié est in. | _Whether attends is part of the ontology._ |
| Attends Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « attends is in » est activé. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Vrai lorsque le subject lié est un student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Vrai lorsque le object lié est un big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « attends holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'attends link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « attends is in » est activé. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « attends is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « attends is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is ancestor of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Vrai lorsque le reasoning lié est un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « ancestor of is in » est activé. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Le nombre de is parent of links liés à l'is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « ancestor of stated here » est activé ou l'is ancestor of from is parent of links count est supérieur à 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Un attribut défini. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Le nombre de vw is ancestor of links closure where holds directly liés à l'is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou tout ce qui suit est vrai : l'indicateur « transitive is on » est activé et l'is ancestor of reach count est supérieur à 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « ancestor of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « ancestor of is in » est activé. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « ancestor of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « ancestor of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is a child at home of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | Vrai lorsque le reasoning lié est un child at home of is in. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « child at home of is in » est activé. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | Le nombre de is child at home of paths liés à l'is child at home of links. | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « child at home of stated here » est activé ou l'is child at home of from is child at home of paths count est supérieur à 0. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Vrai lorsque le reasoning lié est in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « child at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « child at home of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is child at home of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is child at home of links. | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « child at home of is in » est activé. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « child at home of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « child at home of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is a spouse at home of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | Vrai lorsque le reasoning lié est un spouse at home of is in. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse at home of is in » est activé. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | Le nombre de is spouse at home of paths liés à l'is spouse at home of links. | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « spouse at home of stated here » est activé ou l'is spouse at home of from is spouse at home of paths count est supérieur à 0. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Vrai lorsque le reasoning lié est in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « spouse at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « spouse at home of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is spouse at home of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is spouse at home of links. | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse at home of is in » est activé. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « spouse at home of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « spouse at home of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « lives at », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Vrai lorsque le reasoning lié est in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « lives at is in » est activé. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Le nombre de has home links liés à le lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | Le nombre de lives at paths liés à le lives at link. | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « lives at stated here » est activé; le lives at from has home links count est supérieur à 0; ou le lives at from lives at paths count est supérieur à 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « lives at holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié du lives at link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié du lives at link. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « lives at is in » est activé. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « lives at is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « lives at is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is grandparent of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Vrai lorsque le reasoning lié est un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « grandparent of is in » est activé. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Le nombre de is grandparent of paths liés à l'is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « grandparent of stated here » est activé ou l'is grandparent of from is grandparent of paths count est supérieur à 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « grandparent of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « grandparent of is in » est activé. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « grandparent of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « grandparent of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is sibling of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Vrai lorsque le reasoning lié est un sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « sibling of is in » est activé. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « sibling of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Le nombre de is sibling of links liés à l'is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « sibling of stated here » est activé ou l'is sibling of from is sibling of links reversed count est supérieur à 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « sibling of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « sibling of is in » est activé. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « sibling of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « sibling of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « teaches at », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Vrai lorsque le reasoning lié est in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches at is in » est activé. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Le nombre de teaches at paths liés à le teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « teaches at stated here » est activé ou le teaches at from teaches at paths count est supérieur à 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « teaches at holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié du teaches at link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié du teaches at link. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches at is in » est activé. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « teaches at is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « teaches at is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is classmate of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Vrai lorsque le reasoning lié est un classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « classmate of is in » est activé. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « classmate of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Le nombre de is classmate of links liés à l'is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « classmate of stated here » est activé ou l'is classmate of from is classmate of links reversed count est supérieur à 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « classmate of holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié de l'is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié de l'is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « classmate of is in » est activé. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « classmate of is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « classmate of is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « makes their home with », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | Vrai lorsque le reasoning lié est in. | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « makes home with is in » est activé. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | Le nombre de is child at home of links liés à le makes home with link. | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | Le nombre de is child at home of paths liés à le makes home with link. | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | Le nombre de is spouse at home of links liés à le makes home with link. | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | Le nombre de is spouse at home of paths liés à le makes home with link. | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « makes home with stated here » est activé; le makes home with from is child at home of links count est supérieur à 0; le makes home with from is child at home of paths count est supérieur à 0; le makes home with from is spouse at home of links count est supérieur à 0; ou le makes home with from is spouse at home of paths count est supérieur à 0. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | Un attribut défini. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | Le nombre de vw makes home with links closure where holds directly liés à le makes home with link. | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou tout ce qui suit est vrai : l'indicateur « transitive is on » est activé et le makes home with reach count est supérieur à 0. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « makes home with holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié du makes home with link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié du makes home with link. | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « makes home with is in » est activé. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « makes home with is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « makes home with is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « plays at », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Vrai lorsque le reasoning lié est in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « plays at is in » est activé. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « plays at holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié du plays at link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié du plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « plays at is in » est activé. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « plays at is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « plays at is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « teaches », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Un attribut défini. | — |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Vrai lorsque le reasoning lié est in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches is in » est activé. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « teaches holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Le name du subject lié du teaches link. | _The name of the individual the row begins at._ |
| Object Label | Le name du object lié du teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches is in » est activé. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Déterminé par priorité : 1 si l'indicateur « teaches is concluded » est activé ; dans tous les autres cas, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Déterminé par priorité : 1 si l'indicateur « teaches is stated and in » est activé ; dans tous les autres cas, 0. | _How many facts this row states._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Table** | Un ERB table est identifié par son table name. | — |
| Table Name | Un attribut défini. | — |
| Ontology Role | Un attribut défini. | — |
| Ontology Label | Un attribut défini. | — |
| Rdfs Label | Un attribut défini. | — |
| Subject Field | Un attribut défini. | — |
| Object Field | Un attribut défini. | — |
| Value Field | Un attribut défini. | — |
| Stated Field | Un attribut défini. | — |
| Inverse Label | Un attribut défini. | — |
| Inverse Rdfs Label | Un attribut défini. | — |
| Inverse Stated Field | Un attribut défini. | — |
| Is Symmetric | Un attribut défini. | — |
| Is Transitive | Un attribut défini. | — |
| Is Functional | Un attribut défini. | — |
| Is Irreflexive | Un attribut défini. | — |
| Is Asymmetric | Un attribut défini. | — |
| Sub Property of | Un attribut défini. | — |
| Disjoint With | Un attribut défini. | — |
| Chain of | Un attribut défini. | — |
| Chain From | Un attribut défini. | — |
| Domain Class | Un attribut défini. | — |
| Range Class | Un attribut défini. | — |

<details open>
<summary>Données d'exemple</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Field** | Un ERB field est identifié par son ERB table. | — |
| ERB Table | Un attribut défini. | — |
| Field Name | Un attribut défini. | — |
| Ontology Role | Un attribut défini. | — |
| Ontology Label | Un attribut défini. | — |
| Type of | Un attribut défini. | — |
| Rdfs Label | Un attribut défini. | — |
| Disjoint Classes | Un attribut défini. | — |
| Rows are Distinct | Un attribut défini. | — |
| Is Functional | Un attribut défini. | — |
| Is Symmetric | Un attribut défini. | — |
| Is Transitive | Un attribut défini. | — |
| Is Irreflexive | Un attribut défini. | — |
| Is Asymmetric | Un attribut défini. | — |
| Sub Property of | Un attribut défini. | — |
| Disjoint With | Un attribut défini. | — |
| Domain Class | Un attribut défini. | — |
| Range Class | Un attribut défini. | — |
| Intersection of | Un attribut défini. | — |
| On Property | Un attribut défini. | — |
| On Inverse | Un attribut défini. | — |
| Has Value | Un attribut défini. | — |
| Some Values From | Un attribut défini. | — |
| Min Count | Un attribut défini. | — |
| On Class | Un attribut défini. | — |

<details open>
<summary>Données d'exemple</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Un attribut défini. | — |
| Predicate | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Object is Literal | Un attribut défini. | — |
| Datatype | Un attribut défini. | — |
| Turtle | Un attribut défini. | — |

<details open>
<summary>Données d'exemple</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Vocabulary** | Un vocabulary est identifié par son label. | — |
| Label | Un attribut défini. | — |
| Namespace | Un attribut défini. | — |

<details open>
<summary>Données d'exemple</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Vocabulary Link** | Un vocabulary link est identifié par son thing. | — |
| Thing | Un attribut défini. | — |
| Property | Un attribut défini. | — |
| Relation | Un attribut défini. | — |
| Vocabulary | Un attribut défini. | — |
| Local Name | Un attribut défini. | — |
| Outside Label | Un attribut défini. | — |

<details open>
<summary>Données d'exemple</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Un attribut défini. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Un attribut défini. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Un attribut défini. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Un attribut défini. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Un attribut défini. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Un attribut défini. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Un attribut défini. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Un attribut défini. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Un attribut défini. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Un attribut défini. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Un attribut défini. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | Un attribut défini. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Un attribut défini. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Un attribut défini. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Un attribut défini. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Un attribut défini. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Un attribut défini. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Un attribut défini. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | Un attribut défini. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Un attribut défini. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Un attribut défini. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | Un attribut défini. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Un attribut défini. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Un attribut défini. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Un attribut défini. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Un attribut défini. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Un attribut défini. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Un attribut défini. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Un attribut défini. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Un attribut défini. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Un attribut défini. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Un attribut défini. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Un attribut défini. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Un attribut défini. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Un attribut défini. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Un attribut défini. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Un attribut défini. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Un attribut défini. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Un attribut défini. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Un attribut défini. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Un attribut défini. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Un attribut défini. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Un attribut défini. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Calculé comme le nombre de secondes de le clock set at à la date et l'heure actuelles multiplié par le clock speed arrondi à 0 décimale(s) secondes après le clock instant si tout ce qui suit est vrai : l'indicateur « clock is running » est activé et le clock set at a une valeur, dans tous les autres cas le clock instant si le clock instant a une valeur, dans tous les autres cas aucune valeur. ⚠︎ mécanique <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Un attribut défini. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Le total de conclusion count sur les attends links liés à le reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Le total de stated count sur les attends links liés à le reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Le total de conclusion count sur les has home links liés à le reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Le total de stated count sur les has home links liés à le reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Le total de conclusion count sur les individuals liés à le reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Le total de contradiction count sur les individuals liés à le reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Le total de stated count sur les individuals liés à le reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Le total de conclusion count sur les is ancestor of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Le total de stated count sur les is ancestor of links liés à le reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | Le total de conclusion count sur les is child at home of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | Le total de stated count sur les is child at home of links liés à le reasoning. | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | Le total de conclusion count sur les is classmate of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Le total de stated count sur les is classmate of links liés à le reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Le total de conclusion count sur les is friend of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Le total de stated count sur les is friend of links liés à le reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Le total de conclusion count sur les is grandparent of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Le total de stated count sur les is grandparent of links liés à le reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Le total de conclusion count sur les is parent of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Le total de contradiction count sur les is parent of links liés à le reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Le total de stated count sur les is parent of links liés à le reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Le total de conclusion count sur les is sibling of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Le total de stated count sur les is sibling of links liés à le reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | Le total de conclusion count sur les is spouse at home of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | Le total de stated count sur les is spouse at home of links liés à le reasoning. | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | Le total de conclusion count sur les is spouse of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Le total de stated count sur les is spouse of links liés à le reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | Le total de conclusion count sur les lives at links liés à le reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Le total de stated count sur les lives at links liés à le reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | Le total de conclusion count sur les makes home with links liés à le reasoning. | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | Le total de stated count sur les makes home with links liés à le reasoning. | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | Le total de conclusion count sur les plays at links liés à le reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Le total de stated count sur les plays at links liés à le reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | Le total de conclusion count sur les teaches at links liés à le reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Le total de stated count sur les teaches at links liés à le reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Le total de conclusion count sur les teaches links liés à le reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Le total de stated count sur les teaches links liés à le reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Le nombre de individuals du reasoning qui sont bandstand. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Le nombre de individuals du reasoning qui sont big school. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Le nombre de individuals du reasoning qui sont big school student. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Le nombre de individuals du reasoning qui sont building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Le nombre de individuals du reasoning qui sont child at home. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Le nombre de individuals du reasoning qui sont empty building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Le nombre de individuals du reasoning qui sont has no home stated. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Le nombre de individuals du reasoning qui sont house. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Le nombre de individuals du reasoning qui sont juggles. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Le nombre de individuals du reasoning qui sont not a parent. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Le nombre de individuals du reasoning qui sont person. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Le nombre de individuals du reasoning qui sont school. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Le nombre de individuals du reasoning qui sont student. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Le nombre de individuals du reasoning qui sont teacher. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Calculé comme l'attends links stated count plus l'has home links stated count plus l'individuals stated count plus l'is ancestor of links stated count plus l'is child at home of links stated count plus l'is classmate of links stated count plus l'is friend of links stated count plus l'is grandparent of links stated count plus l'is parent of links stated count plus l'is sibling of links stated count plus l'is spouse at home of links stated count plus l'is spouse of links stated count plus le lives at links stated count plus le makes home with links stated count plus le plays at links stated count plus le teaches at links stated count plus le teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calculé comme l'attends links conclusion count plus l'has home links conclusion count plus l'individuals conclusion count plus l'is ancestor of links conclusion count plus l'is child at home of links conclusion count plus l'is classmate of links conclusion count plus l'is friend of links conclusion count plus l'is grandparent of links conclusion count plus l'is parent of links conclusion count plus l'is sibling of links conclusion count plus l'is spouse at home of links conclusion count plus l'is spouse of links conclusion count plus le lives at links conclusion count plus le makes home with links conclusion count plus le plays at links conclusion count plus le teaches at links conclusion count plus le teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Calculé comme l'individuals contradiction count plus l'is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calculé comme 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Vrai lorsque tout ce qui suit est vrai : le count of contradictions est 0 et le count of violations est 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Données d'exemple</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:51:00+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | Calculé comme le path start label, suivi de « is a spouse at home of », suivi de le path end label. | _The row in words._ |
| Upper | Un attribut défini. | _The row that makes isSpouseOf true._ |
| Path Start | Le subject du upper lié de l'is spouse at home of paths. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | Le object du upper lié de l'is spouse at home of paths. | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | Vrai lorsque le upper lié est un spouse of holds. | _Whether the isSpouseOf fact holds._ |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vrai lorsque le path start n'est pas le path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Vrai lorsque le path start lié est has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « start is has no home stated » est activé. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | Vrai lorsque le reasoning lié est un spouse at home of is in. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « spouse at home of is in » est activé. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Vrai lorsque le reasoning lié est in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé; l'indicateur « spouse at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le path start n'est pas le path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Le subject label du upper lié de l'is spouse at home of paths. | _The name of the individual the path begins at._ |
| Path End Label | Le object label du upper lié de l'is spouse at home of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calculé comme le path start label, suivi de « is grandparent of », suivi de le path end label, suivi de « through », suivi de le middle label. | _The row in words._ |
| Upper | Un attribut défini. | _The row that makes isParentOf true._ |
| Lower | Un attribut défini. | _The row that makes isParentOf true._ |
| Path Start | Le subject du upper lié de l'is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Le object du upper lié de l'is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | Le subject du lower lié de l'is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | Le object du lower lié de l'is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Vrai lorsque le upper lié est un parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Vrai lorsque le lower lié est un parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vrai lorsque tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Vrai lorsque le reasoning lié est un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « grandparent of is in » est activé. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | Le subject label du upper lié de l'is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | Le object label du upper lié de l'is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | Le object label du lower lié de l'is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | Calculé comme le path start label, suivi de « is a child at home of », suivi de le path end label. | _The row in words._ |
| Upper | Un attribut défini. | _The row that makes isChildOf true._ |
| Path Start | Le object du upper lié de l'is child at home of paths. | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | Le subject du upper lié de l'is child at home of paths. | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | Vrai lorsque le upper lié est child of holds reversed. | _Whether the isChildOf fact holds._ |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vrai lorsque le path start n'est pas le path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Vrai lorsque le path start lié est un child at home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « start is child at home » est activé. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | Vrai lorsque le reasoning lié est un child at home of is in. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « child at home of is in » est activé. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Vrai lorsque le reasoning lié est in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé; l'indicateur « child at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le path start n'est pas le path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Le object label du upper lié de l'is child at home of paths. | _The name of the individual the path begins at._ |
| Path End Label | Le subject label du upper lié de l'is child at home of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | Calculé comme le path start label, suivi de « lives at », suivi de le path end label, suivi de « through », suivi de le middle label. | _The row in words._ |
| Upper | Un attribut défini. | _The row that makes makesHomeWith true._ |
| Lower | Un attribut défini. | _The row that makes hasHome true._ |
| Path Start | Le subject du upper lié du lives at path. | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | Le object du upper lié du lives at path. | _Where the makesHomeWith fact ends._ |
| Lower Start | Le subject du lower lié du lives at path. | _Where the hasHome fact begins._ |
| Path End | Le object du lower lié du lives at path. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Vrai lorsque le upper lié est makes home with holds. | _Whether the makesHomeWith fact holds._ |
| Lower Holds | Vrai lorsque le lower lié a un home holds. | _Whether the hasHome fact holds._ |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vrai lorsque tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | Vrai lorsque le reasoning lié est in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « lives at is in » est activé. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | Le subject label du upper lié du lives at path. | _The name of the individual the path begins at._ |
| Middle Label | Le object label du upper lié du lives at path. | _The name of the individual the path passes through._ |
| Path End Label | Le object label du lower lié du lives at path. | _The name of the individual the path ends at._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Calculé comme le path start label, suivi de « teaches at », suivi de le path end label, suivi de « through », suivi de le middle label. | _The row in words._ |
| Upper | Un attribut défini. | _The row that makes teaches true._ |
| Lower | Un attribut défini. | _The row that makes attends true._ |
| Path Start | Le subject du upper lié du teaches at path. | _Where the path begins: who the teaches fact is said of._ |
| Middle | Le object du upper lié du teaches at path. | _Where the teaches fact ends._ |
| Lower Start | Le subject du lower lié du teaches at path. | _Where the attends fact begins._ |
| Path End | Le object du lower lié du teaches at path. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Vrai lorsque le upper lié est teaches holds. | _Whether the teaches fact holds._ |
| Lower Holds | Vrai lorsque le lower lié est attends holds. | _Whether the attends fact holds._ |
| Reasoning | Un attribut défini. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vrai lorsque tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vrai lorsque le reasoning lié est on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Vrai lorsque le reasoning lié est in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « teaches at is in » est activé. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | Le subject label du upper lié du teaches at path. | _The name of the individual the path begins at._ |
| Middle Label | Le object label du upper lié du teaches at path. | _The name of the individual the path passes through._ |
| Path End Label | Le object label du lower lié du teaches at path. | _The name of the individual the path ends at._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Un attribut défini. | _link (a property's fact) or class (a membership)._ |
| Term | Un attribut défini. | _The property or the class._ |
| Words | Un attribut défini. | _The term in words: its label where the ontology gives one._ |
| Table Name | Un attribut défini. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Un attribut défini. | _The field holding who the fact is said of._ |
| Object Field | Un attribut défini. | _The field holding what it links to; none for a class._ |
| Holds Field | Un attribut défini. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Un attribut défini. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Un attribut défini. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Un attribut défini. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Données d'exemple</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Un attribut défini. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Un attribut défini. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Un attribut défini. | _The table whose rows can fail it._ |
| Subject Field | Un attribut défini. | _The field holding the first individual._ |
| Object Field | Un attribut défini. | _The field holding the second; none for classes._ |
| Flag Field | Un attribut défini. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Données d'exemple</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Un attribut défini. | _What it says._ |
| Why | Un attribut défini. | _Why no formula reads it._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Un attribut défini. | _The class in words._ |
| Intersection of | Un attribut défini. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Un attribut défini. | _The property the definition asks about._ |
| On Inverse | Un attribut défini. | _TRUE when the property is read backwards._ |
| Has Value | Un attribut défini. | _The value, or the individual, the property must have._ |
| Some Values From | Un attribut défini. | _The class at least one of the property's values must be of._ |
| Min Count | Un attribut défini. | _The least number of the property's values._ |
| Min Count From | Un attribut défini. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Un attribut défini. | _The class the counted values must be of._ |
| Max Count | Un attribut défini. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Un attribut défini. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Un attribut défini. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Un attribut défini. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Un attribut défini. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Un attribut défini. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Données d'exemple</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Types de faits

- un **is parent of links** peut référencer un **individual**
- un **is friend of links** peut référencer un **individual**
- un **has home link** peut référencer un **individual**
- un **is spouse of links** peut référencer un **individual**
- un **attends link** peut référencer un **individual**
- un **is ancestor of links** peut référencer un **individual**
- un **is child at home of links** peut référencer un **individual**
- un **is spouse at home of links** peut référencer un **individual**
- un **lives at link** peut référencer un **individual**
- un **is grandparent of links** peut référencer un **individual**
- un **is sibling of links** peut référencer un **individual**
- un **teaches at link** peut référencer un **individual**
- un **is classmate of links** peut référencer un **individual**
- un **makes home with link** peut référencer un **individual**
- un **plays at link** peut référencer un **individual**
- un **teaches link** peut référencer un **individual**
- un **is spouse at home of paths** peut référencer un **is spouse of links**
- un **is grandparent of paths** peut référencer un **is parent of links**
- un **is child at home of paths** peut référencer un **is parent of links**
- un **lives at path** peut référencer un **makes home with link**
- un **lives at path** peut référencer un **has home link**
- un **teaches at path** peut référencer un **teaches link**
- un **teaches at path** peut référencer un **attends link**

## 2b Règles d'atteignabilité

_Une règle d'atteignabilité est une clôture transitive : des relations valables non
seulement directement mais par toute chaîne de la même relation. Les arêtes affirmées
sont l'unique source de vérité ; les arêtes inférées en sont les conséquences nécessaires._

- **Is Ancestor of Closure** — un is ancestor of links est atteignable depuis un autre par la relation **is ancestor of**
  lorsque le second peut être atteint depuis le premier en suivant une ou plusieurs arêtes **is ancestor of**
  (de son subject vers son object), qu'elle soit affirmée directement ou atteinte transitivement.
  - Une arête est **affirmée** lorsqu'elle existe directement dans is ancestor of links ; elle est **inférée**
    lorsqu'aucune arête directe ne l'énonce mais qu'elle découle d'une chaîne d'arêtes affirmées.
  - La **distance en sauts** d'une paire atteignable est la longueur de la plus courte chaîne
    (1 pour une arête affirmée directement).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — un makes home with link est atteignable depuis un autre par la relation **makes home with**
  lorsque le second peut être atteint depuis le premier en suivant une ou plusieurs arêtes **makes home with**
  (de son subject vers son object), qu'elle soit affirmée directement ou atteinte transitivement.
  - Une arête est **affirmée** lorsqu'elle existe directement dans makes home with links ; elle est **inférée**
    lorsqu'aucune arête directe ne l'énonce mais qu'elle découle d'une chaîne d'arêtes affirmées.
  - La **distance en sauts** d'une paire atteignable est la longueur de la plus courte chaîne
    (1 pour une arête affirmée directement).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 Règles opératives

_Pas encore de règles opératives. Les champs obligatoires et les clés étrangères impliquent
automatiquement des règles `doit` structurelles ; pour déclarer des obligations sémantiques
(`doit` / `ne doit pas` / `devrait`), ajoutez une table **Constraints** dont les lignes
pointent vers des champs booléens calculés. Voir le README de l'outil._

## 4 Règles définitionnelles

_Tous les énoncés expriment des vérités du domaine métier ; ce ne sont ni des procédures
ni des impératifs. « si et seulement si » est évité au profit de « seulement si », afin
qu'une nécessité unidirectionnelle ne soit pas confondue avec une équivalence. Une puce
**⚠︎ mécanique** signale une règle dont la formulation déterministe est fidèle mais
lourde — un signal pour une reformulation optionnelle, pas un défaut._

| ID | Règle déclarative |
|----|------------------|
| **DR-1 Name** | Le champ « name » de l'individual est déterminé selon la priorité suivante :<br>1. l'individual ID, si le label est vide ;<br>2. dans tous les autres cas, le label. |
| **DR-2 Bandstand Class is in** | Un individual : bandstand class is in est vrai lorsque le reasoning lié est in. |
| **DR-3 Is Bandstand** | Un individual est considéré comme un bandstand si tout ce qui suit est vrai : l'indicateur « bandstand class is in » est activé et l'indicateur « stated bandstand » est activé. |
| **DR-4 Attends As Object Count** | Un individual : attends as object count est le nombre de attends links de l'individual qui satisfont : holds. |
| **DR-5 Domain Range is on** | Un individual : domain range is on est vrai lorsque le reasoning lié est on. |
| **DR-6 Is School by Domain** | Un individual est considéré comme un school by domain si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et l'attends as object count est supérieur à 0. |
| **DR-7 School Class is in** | Un individual : school class is in est vrai lorsque le reasoning lié est in. |
| **DR-8 Is School** | Un individual est considéré comme un school si tout ce qui suit est vrai : l'indicateur « school class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated school » est activé ou l'indicateur « school by domain » est activé. |
| **DR-9 Attends As Subject Count** | Un individual : attends as subject count est le nombre de attends links de l'individual qui satisfont : holds. |
| **DR-10 Is Student by Domain** | Un individual est considéré comme un student by domain si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'attends as subject count est supérieur à 0; l'has grade level a une valeur; ou l'has role a une valeur. |
| **DR-11 Student Class is in** | Un individual : student class is in est vrai lorsque le reasoning lié est in. |
| **DR-12 Is Student** | Un individual est considéré comme un student si tout ce qui suit est vrai : l'indicateur « student class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated student » est activé ou l'indicateur « student by domain » est activé. |
| **DR-13 Big School Min Size** | Un individual : big school min size — repris du reasoning lié. |
| **DR-14 Big School Count** | Un individual : big school count est le nombre de attends links de l'individual qui satisfont : holds et sont subject is student. |
| **DR-15 Big School Class is in** | Un individual : big school class is in est vrai lorsque le reasoning lié est in. |
| **DR-16 Is Big School** | Un individual est considéré comme un big school si tout ce qui suit est vrai : l'indicateur « big school class is in » est activé et tout ce qui suit est vrai : l'indicateur « school » est activé et le big school count est au moins le big school min size. |
| **DR-17 Big School Student Count** | Un individual : big school student count est le nombre de attends links de l'individual qui satisfont : holds et sont object is big school. |
| **DR-18 Big School Student Class is in** | Un individual : big school student class is in est vrai lorsque le reasoning lié est in. |
| **DR-19 Is Big School Student** | Un individual est considéré comme un big school student si tout ce qui suit est vrai : l'indicateur « big school student class is in » est activé et le big school student count est supérieur à 0. |
| **DR-20 Subclass is on** | Un individual : subclass is on est vrai lorsque le reasoning lié est on. |
| **DR-21 Is Building by Subclass** | Un individual est considéré comme un building by subclass si tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « school » est activé. |
| **DR-22 Building Class is in** | Un individual : building class is in est vrai lorsque le reasoning lié est in. |
| **DR-23 Is Building** | Un individual est considéré comme building si tout ce qui suit est vrai : l'indicateur « building class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated building » est activé ou l'indicateur « building by subclass » est activé. |
| **DR-24 Child At Home Class is in** | Un individual : child at home class is in est vrai lorsque le reasoning lié est in. |
| **DR-25 Is Child At Home Itself** | Un individual est considéré comme un child at home itself si tout ce qui suit est vrai : l'indicateur « child at home class is in » est activé et l'indicateur « stated child at home » est activé. |
| **DR-26 Is Has No Home Stated by Subclass** | Un individual est considéré comme un has no home stated by subclass si tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « child at home itself » est activé. |
| **DR-27 Has No Home Stated Class is in** | Un individual : has no home stated class is in est vrai lorsque le reasoning lié a un no home stated class is in. |
| **DR-28 Is Has No Home Stated Itself** | Un individual est considéré comme un has no home stated itself si tout ce qui suit est vrai : l'indicateur « no home stated class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated has no home stated » est activé ou l'indicateur « has no home stated by subclass » est activé. |
| **DR-29 Has Home As Subject Count** | Un individual : has home as subject count est le nombre de has home links de l'individual qui ont home holds. |
| **DR-30 Is Ancestor of As Subject Count** | Un individual : is ancestor of as subject count est le nombre de is ancestor of links de l'individual qui sont ancestor of holds. |
| **DR-31 Is Friend of As Subject Count** | Un individual : is friend of as subject count est le nombre de is friend of links de l'individual qui sont friend of holds. |
| **DR-32 Is Parent of As Subject Count** | Un individual : is parent of as subject count est le nombre de is parent of links de l'individual qui sont parent of holds. |
| **DR-33 Is Sibling of As Subject Count** | Un individual : is sibling of as subject count est le nombre de is sibling of links de l'individual qui sont sibling of holds. |
| **DR-34 Is Spouse of As Subject Count** | Un individual : is spouse of as subject count est le nombre de is spouse of links de l'individual qui sont spouse of holds. |
| **DR-35 Is Ancestor of As Object Count** | Un individual : is ancestor of as object count est le nombre de is ancestor of links de l'individual qui sont ancestor of holds. |
| **DR-36 Is Friend of As Object Count** | Un individual : is friend of as object count est le nombre de is friend of links de l'individual qui sont friend of holds. |
| **DR-37 Is Parent of As Object Count** | Un individual : is parent of as object count est le nombre de is parent of links de l'individual qui sont parent of holds. |
| **DR-38 Is Person by Domain** | Un individual est considéré comme un person by domain si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'has home as subject count est supérieur à 0; l'is ancestor of as subject count est supérieur à 0; l'is friend of as subject count est supérieur à 0; l'is parent of as subject count est supérieur à 0; l'is sibling of as subject count est supérieur à 0; l'is spouse of as subject count est supérieur à 0; l'is ancestor of as object count est supérieur à 0; l'is friend of as object count est supérieur à 0; l'is parent of as object count est supérieur à 0; l'has favorite color a une valeur; ou l'is juggler, suivi de une chaîne vide a une valeur. |
| **DR-39 Is Not a Parent by Subclass** | Un individual est considéré comme un not a parent by subclass si tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « child at home itself » est activé. |
| **DR-40 Not a Parent Class is in** | Un individual : not a parent class is in est vrai lorsque le reasoning lié est in. |
| **DR-41 Is Not a Parent Itself** | Un individual est considéré comme un not a parent itself si tout ce qui suit est vrai : l'indicateur « not a parent class is in » est activé et l'indicateur « not a parent by subclass » est activé. |
| **DR-42 Is Person by Subclass** | Un individual est considéré comme un person by subclass si tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et au moins une des conditions suivantes est vraie : l'indicateur « has no home stated itself » est activé; l'indicateur « not a parent itself » est activé; ou l'indicateur « student » est activé. |
| **DR-43 Person Class is in** | Un individual : person class is in est vrai lorsque le reasoning lié est in. |
| **DR-44 Is Person** | Un individual est considéré comme un person si tout ce qui suit est vrai : l'indicateur « person class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated person » est activé; l'indicateur « person by domain » est activé; ou l'indicateur « person by subclass » est activé. |
| **DR-45 Has No Home Stated Count** | Un individual : has no home stated count est le nombre de has home links de l'individual qui ont home holds. |
| **DR-46 Is Has No Home Stated by Definition** | Un individual est considéré comme une has no home stated by definition si tout ce qui suit est vrai : l'indicateur « person » est activé et l'has no home stated count est 0. |
| **DR-47 Is Has No Home Stated** | Un individual est considéré comme has no home stated si tout ce qui suit est vrai : l'indicateur « no home stated class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « has no home stated itself » est activé ou l'indicateur « has no home stated by definition » est activé. |
| **DR-48 Not a Parent Count** | Un individual : not a parent count est le nombre de is parent of links de l'individual qui sont parent of holds. |
| **DR-49 Is Not a Parent by Definition** | Un individual est considéré comme une not a parent by definition si tout ce qui suit est vrai : l'indicateur « person » est activé et le not a parent count est 0. |
| **DR-50 Is Not a Parent** | Un individual est considéré comme un not a parent si tout ce qui suit est vrai : l'indicateur « not a parent class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « not a parent itself » est activé ou l'indicateur « not a parent by definition » est activé. |
| **DR-51 Is Child At Home by Definition** | Un individual est considéré comme une child at home by definition si tout ce qui suit est vrai : l'indicateur « has no home stated » est activé et l'indicateur « not a parent » est activé. |
| **DR-52 Is Child At Home** | Un individual est considéré comme un child at home si tout ce qui suit est vrai : l'indicateur « child at home class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « child at home itself » est activé ou l'indicateur « child at home by definition » est activé. |
| **DR-53 Empty Building Count** | Un individual : empty building count est le nombre de attends links de l'individual qui satisfont : holds. |
| **DR-54 Empty Building Class is in** | Un individual : empty building class is in est vrai lorsque le reasoning lié est in. |
| **DR-55 Is Empty Building** | Un individual est considéré comme empty building si tout ce qui suit est vrai : l'indicateur « empty building class is in » est activé et tout ce qui suit est vrai : l'indicateur « building » est activé et l'empty building count est 0. |
| **DR-56 Has Home As Object Count** | Un individual : has home as object count est le nombre de has home links de l'individual qui ont home holds. |
| **DR-57 Lives At As Object Count** | Un individual : lives at as object count est le nombre de lives at links de l'individual qui satisfont : at holds. |
| **DR-58 Is House by Domain** | Un individual est considéré comme un house by domain si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'has home as object count est supérieur à 0; le lives at as object count est supérieur à 0; l'house number a une valeur; ou l'on street a une valeur. |
| **DR-59 House Class is in** | Un individual : house class is in est vrai lorsque le reasoning lié est in. |
| **DR-60 Is House** | Un individual est considéré comme un house si tout ce qui suit est vrai : l'indicateur « house class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated house » est activé ou l'indicateur « house by domain » est activé. |
| **DR-61 Juggles Class is in** | Un individual : juggles class is in est vrai lorsque le reasoning lié est in. |
| **DR-62 Is Juggles** | Un individual est considéré comme un juggles si tout ce qui suit est vrai : l'indicateur « juggles class is in » est activé et tout ce qui suit est vrai : l'is juggler, suivi de une chaîne vide a une valeur et l'is juggler est vrai. |
| **DR-63 Teacher Class is in** | Un individual : teacher class is in est vrai lorsque le reasoning lié est in. |
| **DR-64 Is Teacher** | Un individual est considéré comme un teacher si tout ce qui suit est vrai : l'indicateur « teacher class is in » est activé et l'indicateur « stated teacher » est activé. |
| **DR-65 Is Bandstand Concluded** | Un individual est considéré comme bandstand concluded si tout ce qui suit est vrai : l'indicateur « bandstand » est activé et l'indicateur « stated bandstand » n'est pas activé. |
| **DR-66 Is Building Concluded** | Un individual est considéré comme building concluded si tout ce qui suit est vrai : l'indicateur « building » est activé et l'indicateur « stated building » n'est pas activé. |
| **DR-67 Is Child At Home Concluded** | Un individual est considéré comme child at home concluded si tout ce qui suit est vrai : l'indicateur « child at home » est activé et l'indicateur « stated child at home » n'est pas activé. |
| **DR-68 Is Has No Home Stated Concluded** | Un individual est considéré comme has no home stated concluded si tout ce qui suit est vrai : l'indicateur « has no home stated » est activé et l'indicateur « stated has no home stated » n'est pas activé. |
| **DR-69 Is House Concluded** | Un individual est considéré comme house concluded si tout ce qui suit est vrai : l'indicateur « house » est activé et l'indicateur « stated house » n'est pas activé. |
| **DR-70 Is Person Concluded** | Un individual est considéré comme person concluded si tout ce qui suit est vrai : l'indicateur « person » est activé et l'indicateur « stated person » n'est pas activé. |
| **DR-71 Is School Concluded** | Un individual est considéré comme school concluded si tout ce qui suit est vrai : l'indicateur « school » est activé et l'indicateur « stated school » n'est pas activé. |
| **DR-72 Is Student Concluded** | Un individual est considéré comme student concluded si tout ce qui suit est vrai : l'indicateur « student » est activé et l'indicateur « stated student » n'est pas activé. |
| **DR-73 Is Teacher Concluded** | Un individual est considéré comme teacher concluded si tout ce qui suit est vrai : l'indicateur « teacher » est activé et l'indicateur « stated teacher » n'est pas activé. |
| **DR-74 Disjoint is on** | Un individual : disjoint is on est vrai lorsque le reasoning lié est on. |
| **DR-75 Is House and Person** | Un individual est considéré comme un house and person si tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « house » est activé; et l'indicateur « person » est activé. |
| **DR-76 Is Stated Bandstand and in** | Un individual est considéré comme un stated bandstand and in si tout ce qui suit est vrai : l'indicateur « stated bandstand » est activé et l'indicateur « bandstand class is in » est activé. |
| **DR-77 Is Stated Building and in** | Un individual est considéré comme un stated building and in si tout ce qui suit est vrai : l'indicateur « stated building » est activé et l'indicateur « building class is in » est activé. |
| **DR-78 Is Stated Child At Home and in** | Un individual est considéré comme un stated child at home and in si tout ce qui suit est vrai : l'indicateur « stated child at home » est activé et l'indicateur « child at home class is in » est activé. |
| **DR-79 Is Stated Has No Home Stated and in** | Un individual est considéré comme un stated has no home stated and in si tout ce qui suit est vrai : l'indicateur « stated has no home stated » est activé et l'indicateur « no home stated class is in » est activé. |
| **DR-80 Is Stated House and in** | Un individual est considéré comme un stated house and in si tout ce qui suit est vrai : l'indicateur « stated house » est activé et l'indicateur « house class is in » est activé. |
| **DR-81 Is Stated Person and in** | Un individual est considéré comme un stated person and in si tout ce qui suit est vrai : l'indicateur « stated person » est activé et l'indicateur « person class is in » est activé. |
| **DR-82 Is Stated School and in** | Un individual est considéré comme un stated school and in si tout ce qui suit est vrai : l'indicateur « stated school » est activé et l'indicateur « school class is in » est activé. |
| **DR-83 Is Stated Student and in** | Un individual est considéré comme un stated student and in si tout ce qui suit est vrai : l'indicateur « stated student » est activé et l'indicateur « student class is in » est activé. |
| **DR-84 Is Stated Teacher and in** | Un individual est considéré comme un stated teacher and in si tout ce qui suit est vrai : l'indicateur « stated teacher » est activé et l'indicateur « teacher class is in » est activé. |
| **DR-85 Conclusion Count** | Un individual : conclusion count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « bandstand concluded » est activé; l'indicateur « big school » est activé; l'indicateur « big school student » est activé; l'indicateur « building concluded » est activé; l'indicateur « child at home concluded » est activé; l'indicateur « empty building » est activé; l'indicateur « has no home stated concluded » est activé; l'indicateur « house concluded » est activé; l'indicateur « juggles » est activé; l'indicateur « not a parent » est activé; l'indicateur « person concluded » est activé; l'indicateur « school concluded » est activé; l'indicateur « student concluded » est activé; et l'indicateur « teacher concluded » est activé. |
| **DR-86 Contradiction Count** | Le champ « contradiction count » de l'individual est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « house and person » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-87 Stated Count** | Un individual : stated count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « stated bandstand and in » est activé; l'indicateur « stated building and in » est activé; l'indicateur « stated child at home and in » est activé; l'indicateur « stated has no home stated and in » est activé; l'indicateur « stated house and in » est activé; l'indicateur « stated person and in » est activé; l'indicateur « stated school and in » est activé; l'indicateur « stated student and in » est activé; l'indicateur « stated teacher and in » est activé; l'has favorite color a une valeur; l'has grade level a une valeur; l'has role a une valeur; l'house number a une valeur; l'is juggler, suivi de une chaîne vide a une valeur; et l'on street a une valeur. |
| **DR-88 Name** | Un is parent of links : name est calculé comme le subject label, suivi de « is parent of », suivi de l'object label. |
| **DR-89 Is Child of is in** | Un is parent of links : is child of is in est vrai lorsque le reasoning lié est un child of is in. |
| **DR-90 Is Parent of is in** | Un is parent of links : is parent of is in est vrai lorsque le reasoning lié est un parent of is in. |
| **DR-91 Inverse is on** | Un is parent of links : inverse is on est vrai lorsque le reasoning lié est on. |
| **DR-92 Is Child of Holds Reversed** | Un is parent of links est considéré comme child of holds reversed si au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; et le subject n'est pas l'object ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé et l'indicateur « child of is in » est activé. |
| **DR-93 Is Parent of Holds** | Un is parent of links est considéré comme un parent of holds si au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « parent of is in » est activé ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; et le subject n'est pas l'object. |
| **DR-94 Is Ancestor of is in** | Un is parent of links : is ancestor of is in est vrai lorsque le reasoning lié est un ancestor of is in. |
| **DR-95 Subproperty is on** | Un is parent of links : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-96 Is Ancestor of Holds** | Un is parent of links est considéré comme un ancestor of holds si au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « ancestor of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé; l'indicateur « ancestor of is in » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. |
| **DR-97 Is Child of is Concluded Reversed** | Un is parent of links est considéré comme child of is concluded reversed si tout ce qui suit est vrai : l'indicateur « child of holds reversed » est activé et l'indicateur « stated as inverse » n'est pas activé. |
| **DR-98 Is Parent of is Concluded** | Un is parent of links est considéré comme parent of is concluded si tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-99 Is Parent of Meets is Spouse of Count** | Un is parent of links : is parent of meets is spouse of count est le nombre de is spouse of links liés à l'is parent of links. |
| **DR-100 Disjoint is on** | Un is parent of links : disjoint is on est vrai lorsque le reasoning lié est on. |
| **DR-101 Is Parent of Clashes is Spouse of** | Un is parent of links est considéré comme un parent of clashes is spouse of si tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « parent of holds » est activé; et l'is parent of meets is spouse of count est supérieur à 0. |
| **DR-102 Subject Label** | Un is parent of links : subject label est le name du subject lié. |
| **DR-103 Object Label** | Un is parent of links : object label est le name du object lié. |
| **DR-104 Is Child of is Stated and in** | Un is parent of links est considéré comme un child of is stated and in si tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé et l'indicateur « child of is in » est activé. |
| **DR-105 Is Parent of is Stated and in** | Un is parent of links est considéré comme un parent of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « parent of is in » est activé. |
| **DR-106 Conclusion Count** | Un is parent of links : conclusion count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « child of is concluded reversed » est activé et l'indicateur « parent of is concluded » est activé. |
| **DR-107 Contradiction Count** | Le champ « contradiction count » de l'is parent of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « parent of clashes is spouse of » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-108 Stated Count** | Un is parent of links : stated count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « child of is stated and in » est activé et l'indicateur « parent of is stated and in » est activé. |
| **DR-109 Name** | Un is friend of links : name est calculé comme le subject label, suivi de « is friend of », suivi de l'object label. |
| **DR-110 Is Friend of is in** | Un is friend of links : is friend of is in est vrai lorsque le reasoning lié est un friend of is in. |
| **DR-111 Is Friend of Stated Here** | Un is friend of links est considéré comme un friend of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « friend of is in » est activé. |
| **DR-112 Symmetric is on** | Un is friend of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-113 Is Friend of Holds Reversed** | Un is friend of links est considéré comme friend of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « friend of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | Un is friend of links : is friend of from is friend of links reversed count est le nombre de is friend of links liés à l'is friend of links. |
| **DR-115 Is Friend of Holds** | Un is friend of links est considéré comme un friend of holds si au moins une des conditions suivantes est vraie : l'indicateur « friend of stated here » est activé ou l'is friend of from is friend of links reversed count est supérieur à 0. |
| **DR-116 Is Friend of is Concluded** | Un is friend of links est considéré comme friend of is concluded si tout ce qui suit est vrai : l'indicateur « friend of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-117 Subject Label** | Un is friend of links : subject label est le name du subject lié. |
| **DR-118 Object Label** | Un is friend of links : object label est le name du object lié. |
| **DR-119 Is Friend of is Stated and in** | Un is friend of links est considéré comme un friend of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « friend of is in » est activé. |
| **DR-120 Conclusion Count** | Le champ « conclusion count » de l'is friend of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « friend of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-121 Stated Count** | Le champ « stated count » de l'is friend of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « friend of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-122 Name** | Un has home link : name est calculé comme le subject label, suivi de « has home », suivi de l'object label. |
| **DR-123 Has Home is in** | Un has home link : has home is in est vrai lorsque le reasoning lié a un home is in. |
| **DR-124 Has Home Holds** | Un has home link est considéré comme disposant de un home holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « home is in » est activé. |
| **DR-125 Lives At is in** | Un has home link : lives at is in est vrai lorsque le reasoning lié est in. |
| **DR-126 Subproperty is on** | Un has home link : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-127 Lives At Holds** | Un has home link est considéré comme satisfaisant : at holds si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « home is in » est activé; l'indicateur « lives at is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. |
| **DR-128 Has Home is Concluded** | Un has home link est considéré comme disposant de un home is concluded si tout ce qui suit est vrai : l'indicateur « home holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-129 Subject Label** | Un has home link : subject label est le name du subject lié. |
| **DR-130 Object Label** | Un has home link : object label est le name du object lié. |
| **DR-131 Has Home is Stated and in** | Un has home link est considéré comme disposant de un home is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « home is in » est activé. |
| **DR-132 Conclusion Count** | Le champ « conclusion count » de l'has home link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « home is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-133 Stated Count** | Le champ « stated count » de l'has home link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « home is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-134 Name** | Un is spouse of links : name est calculé comme le subject label, suivi de « is spouse of », suivi de l'object label. |
| **DR-135 Is Spouse of is in** | Un is spouse of links : is spouse of is in est vrai lorsque le reasoning lié est un spouse of is in. |
| **DR-136 Is Spouse of Stated Here** | Un is spouse of links est considéré comme un spouse of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse of is in » est activé. |
| **DR-137 Symmetric is on** | Un is spouse of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-138 Is Spouse of Holds Reversed** | Un is spouse of links est considéré comme spouse of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « spouse of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | Un is spouse of links : is spouse of from is spouse of links reversed count est le nombre de is spouse of links liés à l'is spouse of links. |
| **DR-140 Is Spouse of Holds** | Un is spouse of links est considéré comme un spouse of holds si au moins une des conditions suivantes est vraie : l'indicateur « spouse of stated here » est activé ou l'is spouse of from is spouse of links reversed count est supérieur à 0. |
| **DR-141 Is Spouse of is Concluded** | Un is spouse of links est considéré comme spouse of is concluded si tout ce qui suit est vrai : l'indicateur « spouse of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-142 Subject Label** | Un is spouse of links : subject label est le name du subject lié. |
| **DR-143 Object Label** | Un is spouse of links : object label est le name du object lié. |
| **DR-144 Is Spouse of is Stated and in** | Un is spouse of links est considéré comme un spouse of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse of is in » est activé. |
| **DR-145 Conclusion Count** | Le champ « conclusion count » de l'is spouse of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « spouse of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-146 Stated Count** | Le champ « stated count » de l'is spouse of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « spouse of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-147 Name** | Un attends link : name est calculé comme le subject label, suivi de « attends », suivi de l'object label. |
| **DR-148 Attends is in** | Un attends link : attends is in est vrai lorsque le reasoning lié est in. |
| **DR-149 Attends Holds** | Un attends link est considéré comme satisfaisant : holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « attends is in » est activé. |
| **DR-150 Subject is Student** | Un attends link : subject is student est vrai lorsque le subject lié est un student. |
| **DR-151 Object is Big School** | Un attends link : object is big school est vrai lorsque le object lié est un big school. |
| **DR-152 Attends is Concluded** | Un attends link est considéré comme satisfaisant : is concluded si tout ce qui suit est vrai : l'indicateur « attends holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-153 Subject Label** | Un attends link : subject label est le name du subject lié. |
| **DR-154 Object Label** | Un attends link : object label est le name du object lié. |
| **DR-155 Attends is Stated and in** | Un attends link est considéré comme satisfaisant : is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « attends is in » est activé. |
| **DR-156 Conclusion Count** | Le champ « conclusion count » de l'attends link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « attends is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-157 Stated Count** | Le champ « stated count » de l'attends link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « attends is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-158 Name** | Un is ancestor of links : name est calculé comme le subject label, suivi de « is ancestor of », suivi de l'object label. |
| **DR-159 Is Ancestor of is in** | Un is ancestor of links : is ancestor of is in est vrai lorsque le reasoning lié est un ancestor of is in. |
| **DR-160 Is Ancestor of Stated Here** | Un is ancestor of links est considéré comme un ancestor of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « ancestor of is in » est activé. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | Un is ancestor of links : is ancestor of from is parent of links count est le nombre de is parent of links liés à l'is ancestor of links. |
| **DR-162 Holds Directly** | Un is ancestor of links est considéré comme satisfaisant : directly si au moins une des conditions suivantes est vraie : l'indicateur « ancestor of stated here » est activé ou l'is ancestor of from is parent of links count est supérieur à 0. |
| **DR-163 Is Ancestor of Reach Count** | Un is ancestor of links : is ancestor of reach count est le nombre de vw is ancestor of links closure where holds directly liés à l'is ancestor of links. |
| **DR-164 Transitive is on** | Un is ancestor of links : transitive is on est vrai lorsque le reasoning lié est on. |
| **DR-165 Is Ancestor of Holds** | Un is ancestor of links est considéré comme un ancestor of holds si au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou tout ce qui suit est vrai : l'indicateur « transitive is on » est activé et l'is ancestor of reach count est supérieur à 0. |
| **DR-166 Is Ancestor of is Concluded** | Un is ancestor of links est considéré comme ancestor of is concluded si tout ce qui suit est vrai : l'indicateur « ancestor of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-167 Subject Label** | Un is ancestor of links : subject label est le name du subject lié. |
| **DR-168 Object Label** | Un is ancestor of links : object label est le name du object lié. |
| **DR-169 Is Ancestor of is Stated and in** | Un is ancestor of links est considéré comme un ancestor of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « ancestor of is in » est activé. |
| **DR-170 Conclusion Count** | Le champ « conclusion count » de l'is ancestor of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « ancestor of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-171 Stated Count** | Le champ « stated count » de l'is ancestor of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « ancestor of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-172 Name** | Un is child at home of links : name est calculé comme le subject label, suivi de « is a child at home of », suivi de l'object label. |
| **DR-173 Is Child At Home of is in** | Un is child at home of links : is child at home of is in est vrai lorsque le reasoning lié est un child at home of is in. |
| **DR-174 Is Child At Home of Stated Here** | Un is child at home of links est considéré comme un child at home of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « child at home of is in » est activé. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | Un is child at home of links : is child at home of from is child at home of paths count est le nombre de is child at home of paths liés à l'is child at home of links. |
| **DR-176 Is Child At Home of Holds** | Un is child at home of links est considéré comme un child at home of holds si au moins une des conditions suivantes est vraie : l'indicateur « child at home of stated here » est activé ou l'is child at home of from is child at home of paths count est supérieur à 0. |
| **DR-177 Makes Home With is in** | Un is child at home of links : makes home with is in est vrai lorsque le reasoning lié est in. |
| **DR-178 Subproperty is on** | Un is child at home of links : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-179 Makes Home With Holds** | Un is child at home of links est considéré comme satisfaisant : home with holds si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « child at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. |
| **DR-180 Is Child At Home of is Concluded** | Un is child at home of links est considéré comme child at home of is concluded si tout ce qui suit est vrai : l'indicateur « child at home of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-181 Subject Label** | Un is child at home of links : subject label est le name du subject lié. |
| **DR-182 Object Label** | Un is child at home of links : object label est le name du object lié. |
| **DR-183 Is Child At Home of is Stated and in** | Un is child at home of links est considéré comme un child at home of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « child at home of is in » est activé. |
| **DR-184 Conclusion Count** | Le champ « conclusion count » de l'is child at home of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « child at home of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-185 Stated Count** | Le champ « stated count » de l'is child at home of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « child at home of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-186 Name** | Un is spouse at home of links : name est calculé comme le subject label, suivi de « is a spouse at home of », suivi de l'object label. |
| **DR-187 Is Spouse At Home of is in** | Un is spouse at home of links : is spouse at home of is in est vrai lorsque le reasoning lié est un spouse at home of is in. |
| **DR-188 Is Spouse At Home of Stated Here** | Un is spouse at home of links est considéré comme un spouse at home of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse at home of is in » est activé. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | Un is spouse at home of links : is spouse at home of from is spouse at home of paths count est le nombre de is spouse at home of paths liés à l'is spouse at home of links. |
| **DR-190 Is Spouse At Home of Holds** | Un is spouse at home of links est considéré comme un spouse at home of holds si au moins une des conditions suivantes est vraie : l'indicateur « spouse at home of stated here » est activé ou l'is spouse at home of from is spouse at home of paths count est supérieur à 0. |
| **DR-191 Makes Home With is in** | Un is spouse at home of links : makes home with is in est vrai lorsque le reasoning lié est in. |
| **DR-192 Subproperty is on** | Un is spouse at home of links : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-193 Makes Home With Holds** | Un is spouse at home of links est considéré comme satisfaisant : home with holds si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « spouse at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. |
| **DR-194 Is Spouse At Home of is Concluded** | Un is spouse at home of links est considéré comme spouse at home of is concluded si tout ce qui suit est vrai : l'indicateur « spouse at home of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-195 Subject Label** | Un is spouse at home of links : subject label est le name du subject lié. |
| **DR-196 Object Label** | Un is spouse at home of links : object label est le name du object lié. |
| **DR-197 Is Spouse At Home of is Stated and in** | Un is spouse at home of links est considéré comme un spouse at home of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse at home of is in » est activé. |
| **DR-198 Conclusion Count** | Le champ « conclusion count » de l'is spouse at home of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « spouse at home of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-199 Stated Count** | Le champ « stated count » de l'is spouse at home of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « spouse at home of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-200 Name** | Un lives at link : name est calculé comme le subject label, suivi de « lives at », suivi de l'object label. |
| **DR-201 Lives At is in** | Un lives at link : lives at is in est vrai lorsque le reasoning lié est in. |
| **DR-202 Lives At Stated Here** | Un lives at link est considéré comme satisfaisant : at stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « lives at is in » est activé. |
| **DR-203 Lives At From Has Home Links Count** | Un lives at link : lives at from has home links count est le nombre de has home links liés à le lives at link. |
| **DR-204 Lives At From Lives At Paths Count** | Un lives at link : lives at from lives at paths count est le nombre de lives at paths liés à le lives at link. |
| **DR-205 Lives At Holds** | Un lives at link est considéré comme satisfaisant : at holds si au moins une des conditions suivantes est vraie : l'indicateur « lives at stated here » est activé; le lives at from has home links count est supérieur à 0; ou le lives at from lives at paths count est supérieur à 0. |
| **DR-206 Lives At is Concluded** | Un lives at link est considéré comme satisfaisant : at is concluded si tout ce qui suit est vrai : l'indicateur « lives at holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-207 Subject Label** | Un lives at link : subject label est le name du subject lié. |
| **DR-208 Object Label** | Un lives at link : object label est le name du object lié. |
| **DR-209 Lives At is Stated and in** | Un lives at link est considéré comme satisfaisant : at is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « lives at is in » est activé. |
| **DR-210 Conclusion Count** | Le champ « conclusion count » du lives at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « lives at is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-211 Stated Count** | Le champ « stated count » du lives at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « lives at is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-212 Name** | Un is grandparent of links : name est calculé comme le subject label, suivi de « is grandparent of », suivi de l'object label. |
| **DR-213 Is Grandparent of is in** | Un is grandparent of links : is grandparent of is in est vrai lorsque le reasoning lié est un grandparent of is in. |
| **DR-214 Is Grandparent of Stated Here** | Un is grandparent of links est considéré comme un grandparent of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « grandparent of is in » est activé. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | Un is grandparent of links : is grandparent of from is grandparent of paths count est le nombre de is grandparent of paths liés à l'is grandparent of links. |
| **DR-216 Is Grandparent of Holds** | Un is grandparent of links est considéré comme un grandparent of holds si au moins une des conditions suivantes est vraie : l'indicateur « grandparent of stated here » est activé ou l'is grandparent of from is grandparent of paths count est supérieur à 0. |
| **DR-217 Is Grandparent of is Concluded** | Un is grandparent of links est considéré comme grandparent of is concluded si tout ce qui suit est vrai : l'indicateur « grandparent of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-218 Subject Label** | Un is grandparent of links : subject label est le name du subject lié. |
| **DR-219 Object Label** | Un is grandparent of links : object label est le name du object lié. |
| **DR-220 Is Grandparent of is Stated and in** | Un is grandparent of links est considéré comme un grandparent of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « grandparent of is in » est activé. |
| **DR-221 Conclusion Count** | Le champ « conclusion count » de l'is grandparent of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « grandparent of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-222 Stated Count** | Le champ « stated count » de l'is grandparent of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « grandparent of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-223 Name** | Un is sibling of links : name est calculé comme le subject label, suivi de « is sibling of », suivi de l'object label. |
| **DR-224 Is Sibling of is in** | Un is sibling of links : is sibling of is in est vrai lorsque le reasoning lié est un sibling of is in. |
| **DR-225 Is Sibling of Stated Here** | Un is sibling of links est considéré comme un sibling of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « sibling of is in » est activé. |
| **DR-226 Symmetric is on** | Un is sibling of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-227 Is Sibling of Holds Reversed** | Un is sibling of links est considéré comme sibling of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « sibling of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | Un is sibling of links : is sibling of from is sibling of links reversed count est le nombre de is sibling of links liés à l'is sibling of links. |
| **DR-229 Is Sibling of Holds** | Un is sibling of links est considéré comme un sibling of holds si au moins une des conditions suivantes est vraie : l'indicateur « sibling of stated here » est activé ou l'is sibling of from is sibling of links reversed count est supérieur à 0. |
| **DR-230 Is Sibling of is Concluded** | Un is sibling of links est considéré comme sibling of is concluded si tout ce qui suit est vrai : l'indicateur « sibling of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-231 Subject Label** | Un is sibling of links : subject label est le name du subject lié. |
| **DR-232 Object Label** | Un is sibling of links : object label est le name du object lié. |
| **DR-233 Is Sibling of is Stated and in** | Un is sibling of links est considéré comme un sibling of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « sibling of is in » est activé. |
| **DR-234 Conclusion Count** | Le champ « conclusion count » de l'is sibling of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « sibling of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-235 Stated Count** | Le champ « stated count » de l'is sibling of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « sibling of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-236 Name** | Un teaches at link : name est calculé comme le subject label, suivi de « teaches at », suivi de l'object label. |
| **DR-237 Teaches At is in** | Un teaches at link : teaches at is in est vrai lorsque le reasoning lié est in. |
| **DR-238 Teaches At Stated Here** | Un teaches at link est considéré comme satisfaisant : at stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches at is in » est activé. |
| **DR-239 Teaches At From Teaches At Paths Count** | Un teaches at link : teaches at from teaches at paths count est le nombre de teaches at paths liés à le teaches at link. |
| **DR-240 Teaches At Holds** | Un teaches at link est considéré comme satisfaisant : at holds si au moins une des conditions suivantes est vraie : l'indicateur « teaches at stated here » est activé ou le teaches at from teaches at paths count est supérieur à 0. |
| **DR-241 Teaches At is Concluded** | Un teaches at link est considéré comme satisfaisant : at is concluded si tout ce qui suit est vrai : l'indicateur « teaches at holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-242 Subject Label** | Un teaches at link : subject label est le name du subject lié. |
| **DR-243 Object Label** | Un teaches at link : object label est le name du object lié. |
| **DR-244 Teaches At is Stated and in** | Un teaches at link est considéré comme satisfaisant : at is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches at is in » est activé. |
| **DR-245 Conclusion Count** | Le champ « conclusion count » du teaches at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « teaches at is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-246 Stated Count** | Le champ « stated count » du teaches at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « teaches at is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-247 Name** | Un is classmate of links : name est calculé comme le subject label, suivi de « is classmate of », suivi de l'object label. |
| **DR-248 Is Classmate of is in** | Un is classmate of links : is classmate of is in est vrai lorsque le reasoning lié est un classmate of is in. |
| **DR-249 Is Classmate of Stated Here** | Un is classmate of links est considéré comme un classmate of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « classmate of is in » est activé. |
| **DR-250 Symmetric is on** | Un is classmate of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-251 Is Classmate of Holds Reversed** | Un is classmate of links est considéré comme classmate of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « classmate of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | Un is classmate of links : is classmate of from is classmate of links reversed count est le nombre de is classmate of links liés à l'is classmate of links. |
| **DR-253 Is Classmate of Holds** | Un is classmate of links est considéré comme un classmate of holds si au moins une des conditions suivantes est vraie : l'indicateur « classmate of stated here » est activé ou l'is classmate of from is classmate of links reversed count est supérieur à 0. |
| **DR-254 Is Classmate of is Concluded** | Un is classmate of links est considéré comme classmate of is concluded si tout ce qui suit est vrai : l'indicateur « classmate of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-255 Subject Label** | Un is classmate of links : subject label est le name du subject lié. |
| **DR-256 Object Label** | Un is classmate of links : object label est le name du object lié. |
| **DR-257 Is Classmate of is Stated and in** | Un is classmate of links est considéré comme un classmate of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « classmate of is in » est activé. |
| **DR-258 Conclusion Count** | Le champ « conclusion count » de l'is classmate of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « classmate of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-259 Stated Count** | Le champ « stated count » de l'is classmate of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « classmate of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-260 Name** | Un makes home with link : name est calculé comme le subject label, suivi de « makes their home with », suivi de l'object label. |
| **DR-261 Makes Home With is in** | Un makes home with link : makes home with is in est vrai lorsque le reasoning lié est in. |
| **DR-262 Makes Home With Stated Here** | Un makes home with link est considéré comme satisfaisant : home with stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « makes home with is in » est activé. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | Un makes home with link : makes home with from is child at home of links count est le nombre de is child at home of links liés à le makes home with link. |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | Un makes home with link : makes home with from is child at home of paths count est le nombre de is child at home of paths liés à le makes home with link. |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | Un makes home with link : makes home with from is spouse at home of links count est le nombre de is spouse at home of links liés à le makes home with link. |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | Un makes home with link : makes home with from is spouse at home of paths count est le nombre de is spouse at home of paths liés à le makes home with link. |
| **DR-267 Holds Directly** | Un makes home with link est considéré comme satisfaisant : directly si au moins une des conditions suivantes est vraie : l'indicateur « makes home with stated here » est activé; le makes home with from is child at home of links count est supérieur à 0; le makes home with from is child at home of paths count est supérieur à 0; le makes home with from is spouse at home of links count est supérieur à 0; ou le makes home with from is spouse at home of paths count est supérieur à 0. |
| **DR-268 Makes Home With Reach Count** | Un makes home with link : makes home with reach count est le nombre de vw makes home with links closure where holds directly liés à le makes home with link. |
| **DR-269 Transitive is on** | Un makes home with link : transitive is on est vrai lorsque le reasoning lié est on. |
| **DR-270 Makes Home With Holds** | Un makes home with link est considéré comme satisfaisant : home with holds si au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou tout ce qui suit est vrai : l'indicateur « transitive is on » est activé et le makes home with reach count est supérieur à 0. |
| **DR-271 Makes Home With is Concluded** | Un makes home with link est considéré comme satisfaisant : home with is concluded si tout ce qui suit est vrai : l'indicateur « makes home with holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-272 Subject Label** | Un makes home with link : subject label est le name du subject lié. |
| **DR-273 Object Label** | Un makes home with link : object label est le name du object lié. |
| **DR-274 Makes Home With is Stated and in** | Un makes home with link est considéré comme satisfaisant : home with is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « makes home with is in » est activé. |
| **DR-275 Conclusion Count** | Le champ « conclusion count » du makes home with link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « makes home with is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-276 Stated Count** | Le champ « stated count » du makes home with link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « makes home with is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-277 Name** | Un plays at link : name est calculé comme le subject label, suivi de « plays at », suivi de l'object label. |
| **DR-278 Plays At is in** | Un plays at link : plays at is in est vrai lorsque le reasoning lié est in. |
| **DR-279 Plays At Holds** | Un plays at link est considéré comme satisfaisant : at holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « plays at is in » est activé. |
| **DR-280 Plays At is Concluded** | Un plays at link est considéré comme satisfaisant : at is concluded si tout ce qui suit est vrai : l'indicateur « plays at holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-281 Subject Label** | Un plays at link : subject label est le name du subject lié. |
| **DR-282 Object Label** | Un plays at link : object label est le name du object lié. |
| **DR-283 Plays At is Stated and in** | Un plays at link est considéré comme satisfaisant : at is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « plays at is in » est activé. |
| **DR-284 Conclusion Count** | Le champ « conclusion count » du plays at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « plays at is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-285 Stated Count** | Le champ « stated count » du plays at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « plays at is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-286 Name** | Un teaches link : name est calculé comme le subject label, suivi de « teaches », suivi de l'object label. |
| **DR-287 Teaches is in** | Un teaches link : teaches is in est vrai lorsque le reasoning lié est in. |
| **DR-288 Teaches Holds** | Un teaches link est considéré comme satisfaisant : holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches is in » est activé. |
| **DR-289 Teaches is Concluded** | Un teaches link est considéré comme satisfaisant : is concluded si tout ce qui suit est vrai : l'indicateur « teaches holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-290 Subject Label** | Un teaches link : subject label est le name du subject lié. |
| **DR-291 Object Label** | Un teaches link : object label est le name du object lié. |
| **DR-292 Teaches is Stated and in** | Un teaches link est considéré comme satisfaisant : is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches is in » est activé. |
| **DR-293 Conclusion Count** | Le champ « conclusion count » du teaches link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « teaches is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-294 Stated Count** | Le champ « stated count » du teaches link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « teaches is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-295 World Now** | Un reasoning : world now est calculé comme le nombre de secondes de le clock set at à la date et l'heure actuelles multiplié par le clock speed arrondi à 0 décimale(s) secondes après le clock instant si tout ce qui suit est vrai : l'indicateur « clock is running » est activé et le clock set at a une valeur, dans tous les autres cas le clock instant si le clock instant a une valeur, dans tous les autres cas aucune valeur. ⚠︎ mécanique <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | Un reasoning : attends links conclusion count est le total de conclusion count sur les attends links liés à le reasoning. |
| **DR-297 Attends Links Stated Count** | Un reasoning : attends links stated count est le total de stated count sur les attends links liés à le reasoning. |
| **DR-298 Has Home Links Conclusion Count** | Un reasoning : has home links conclusion count est le total de conclusion count sur les has home links liés à le reasoning. |
| **DR-299 Has Home Links Stated Count** | Un reasoning : has home links stated count est le total de stated count sur les has home links liés à le reasoning. |
| **DR-300 Individuals Conclusion Count** | Un reasoning : individuals conclusion count est le total de conclusion count sur les individuals liés à le reasoning. |
| **DR-301 Individuals Contradiction Count** | Un reasoning : individuals contradiction count est le total de contradiction count sur les individuals liés à le reasoning. |
| **DR-302 Individuals Stated Count** | Un reasoning : individuals stated count est le total de stated count sur les individuals liés à le reasoning. |
| **DR-303 Is Ancestor of Links Conclusion Count** | Un reasoning : is ancestor of links conclusion count est le total de conclusion count sur les is ancestor of links liés à le reasoning. |
| **DR-304 Is Ancestor of Links Stated Count** | Un reasoning : is ancestor of links stated count est le total de stated count sur les is ancestor of links liés à le reasoning. |
| **DR-305 Is Child At Home of Links Conclusion Count** | Un reasoning : is child at home of links conclusion count est le total de conclusion count sur les is child at home of links liés à le reasoning. |
| **DR-306 Is Child At Home of Links Stated Count** | Un reasoning : is child at home of links stated count est le total de stated count sur les is child at home of links liés à le reasoning. |
| **DR-307 Is Classmate of Links Conclusion Count** | Un reasoning : is classmate of links conclusion count est le total de conclusion count sur les is classmate of links liés à le reasoning. |
| **DR-308 Is Classmate of Links Stated Count** | Un reasoning : is classmate of links stated count est le total de stated count sur les is classmate of links liés à le reasoning. |
| **DR-309 Is Friend of Links Conclusion Count** | Un reasoning : is friend of links conclusion count est le total de conclusion count sur les is friend of links liés à le reasoning. |
| **DR-310 Is Friend of Links Stated Count** | Un reasoning : is friend of links stated count est le total de stated count sur les is friend of links liés à le reasoning. |
| **DR-311 Is Grandparent of Links Conclusion Count** | Un reasoning : is grandparent of links conclusion count est le total de conclusion count sur les is grandparent of links liés à le reasoning. |
| **DR-312 Is Grandparent of Links Stated Count** | Un reasoning : is grandparent of links stated count est le total de stated count sur les is grandparent of links liés à le reasoning. |
| **DR-313 Is Parent of Links Conclusion Count** | Un reasoning : is parent of links conclusion count est le total de conclusion count sur les is parent of links liés à le reasoning. |
| **DR-314 Is Parent of Links Contradiction Count** | Un reasoning : is parent of links contradiction count est le total de contradiction count sur les is parent of links liés à le reasoning. |
| **DR-315 Is Parent of Links Stated Count** | Un reasoning : is parent of links stated count est le total de stated count sur les is parent of links liés à le reasoning. |
| **DR-316 Is Sibling of Links Conclusion Count** | Un reasoning : is sibling of links conclusion count est le total de conclusion count sur les is sibling of links liés à le reasoning. |
| **DR-317 Is Sibling of Links Stated Count** | Un reasoning : is sibling of links stated count est le total de stated count sur les is sibling of links liés à le reasoning. |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | Un reasoning : is spouse at home of links conclusion count est le total de conclusion count sur les is spouse at home of links liés à le reasoning. |
| **DR-319 Is Spouse At Home of Links Stated Count** | Un reasoning : is spouse at home of links stated count est le total de stated count sur les is spouse at home of links liés à le reasoning. |
| **DR-320 Is Spouse of Links Conclusion Count** | Un reasoning : is spouse of links conclusion count est le total de conclusion count sur les is spouse of links liés à le reasoning. |
| **DR-321 Is Spouse of Links Stated Count** | Un reasoning : is spouse of links stated count est le total de stated count sur les is spouse of links liés à le reasoning. |
| **DR-322 Lives At Links Conclusion Count** | Un reasoning : lives at links conclusion count est le total de conclusion count sur les lives at links liés à le reasoning. |
| **DR-323 Lives At Links Stated Count** | Un reasoning : lives at links stated count est le total de stated count sur les lives at links liés à le reasoning. |
| **DR-324 Makes Home With Links Conclusion Count** | Un reasoning : makes home with links conclusion count est le total de conclusion count sur les makes home with links liés à le reasoning. |
| **DR-325 Makes Home With Links Stated Count** | Un reasoning : makes home with links stated count est le total de stated count sur les makes home with links liés à le reasoning. |
| **DR-326 Plays At Links Conclusion Count** | Un reasoning : plays at links conclusion count est le total de conclusion count sur les plays at links liés à le reasoning. |
| **DR-327 Plays At Links Stated Count** | Un reasoning : plays at links stated count est le total de stated count sur les plays at links liés à le reasoning. |
| **DR-328 Teaches At Links Conclusion Count** | Un reasoning : teaches at links conclusion count est le total de conclusion count sur les teaches at links liés à le reasoning. |
| **DR-329 Teaches At Links Stated Count** | Un reasoning : teaches at links stated count est le total de stated count sur les teaches at links liés à le reasoning. |
| **DR-330 Teaches Links Conclusion Count** | Un reasoning : teaches links conclusion count est le total de conclusion count sur les teaches links liés à le reasoning. |
| **DR-331 Teaches Links Stated Count** | Un reasoning : teaches links stated count est le total de stated count sur les teaches links liés à le reasoning. |
| **DR-332 Bandstand Member Count** | Un reasoning : bandstand member count est le nombre de individuals du reasoning qui sont bandstand. |
| **DR-333 Big School Member Count** | Un reasoning : big school member count est le nombre de individuals du reasoning qui sont big school. |
| **DR-334 Big School Student Member Count** | Un reasoning : big school student member count est le nombre de individuals du reasoning qui sont big school student. |
| **DR-335 Building Member Count** | Un reasoning : building member count est le nombre de individuals du reasoning qui sont building. |
| **DR-336 Child At Home Member Count** | Un reasoning : child at home member count est le nombre de individuals du reasoning qui sont child at home. |
| **DR-337 Empty Building Member Count** | Un reasoning : empty building member count est le nombre de individuals du reasoning qui sont empty building. |
| **DR-338 Has No Home Stated Member Count** | Un reasoning : has no home stated member count est le nombre de individuals du reasoning qui sont has no home stated. |
| **DR-339 House Member Count** | Un reasoning : house member count est le nombre de individuals du reasoning qui sont house. |
| **DR-340 Juggles Member Count** | Un reasoning : juggles member count est le nombre de individuals du reasoning qui sont juggles. |
| **DR-341 Not a Parent Member Count** | Un reasoning : not a parent member count est le nombre de individuals du reasoning qui sont not a parent. |
| **DR-342 Person Member Count** | Un reasoning : person member count est le nombre de individuals du reasoning qui sont person. |
| **DR-343 School Member Count** | Un reasoning : school member count est le nombre de individuals du reasoning qui sont school. |
| **DR-344 Student Member Count** | Un reasoning : student member count est le nombre de individuals du reasoning qui sont student. |
| **DR-345 Teacher Member Count** | Un reasoning : teacher member count est le nombre de individuals du reasoning qui sont teacher. |
| **DR-346 Count of Stated Facts** | Un reasoning : count of stated facts est calculé comme l'attends links stated count plus l'has home links stated count plus l'individuals stated count plus l'is ancestor of links stated count plus l'is child at home of links stated count plus l'is classmate of links stated count plus l'is friend of links stated count plus l'is grandparent of links stated count plus l'is parent of links stated count plus l'is sibling of links stated count plus l'is spouse at home of links stated count plus l'is spouse of links stated count plus le lives at links stated count plus le makes home with links stated count plus le plays at links stated count plus le teaches at links stated count plus le teaches links stated count. |
| **DR-347 Count of Conclusions** | Un reasoning : count of conclusions est calculé comme l'attends links conclusion count plus l'has home links conclusion count plus l'individuals conclusion count plus l'is ancestor of links conclusion count plus l'is child at home of links conclusion count plus l'is classmate of links conclusion count plus l'is friend of links conclusion count plus l'is grandparent of links conclusion count plus l'is parent of links conclusion count plus l'is sibling of links conclusion count plus l'is spouse at home of links conclusion count plus l'is spouse of links conclusion count plus le lives at links conclusion count plus le makes home with links conclusion count plus le plays at links conclusion count plus le teaches at links conclusion count plus le teaches links conclusion count. |
| **DR-348 Count of Contradictions** | Un reasoning : count of contradictions est calculé comme l'individuals contradiction count plus l'is parent of links contradiction count. |
| **DR-349 Count of Violations** | Un reasoning : count of violations est calculé comme 0. |
| **DR-350 Is Consistent** | Un reasoning est considéré comme consistent si tout ce qui suit est vrai : le count of contradictions est 0 et le count of violations est 0. |
| **DR-351 Name** | Un is spouse at home of paths : name est calculé comme le path start label, suivi de « is a spouse at home of », suivi de le path end label. |
| **DR-352 Path Start** | Un is spouse at home of paths : path start est le subject du upper lié. |
| **DR-353 Path End** | Un is spouse at home of paths : path end est le object du upper lié. |
| **DR-354 Upper Holds** | Un is spouse at home of paths : upper holds est vrai lorsque le upper lié est un spouse of holds. |
| **DR-355 Meets** | Un is spouse at home of paths est considéré comme satisfaisant : si le path start n'est pas le path end. |
| **DR-356 Chain is on** | Un is spouse at home of paths : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-357 Start is Has No Home Stated** | Un is spouse at home of paths : start is has no home stated est vrai lorsque le path start lié est has no home stated. |
| **DR-358 Holds** | Un is spouse at home of paths est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « start is has no home stated » est activé. |
| **DR-359 Is Spouse At Home of is in** | Un is spouse at home of paths : is spouse at home of is in est vrai lorsque le reasoning lié est un spouse at home of is in. |
| **DR-360 Is Spouse At Home of Holds** | Un is spouse at home of paths est considéré comme un spouse at home of holds si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « spouse at home of is in » est activé. |
| **DR-361 Makes Home With is in** | Un is spouse at home of paths : makes home with is in est vrai lorsque le reasoning lié est in. |
| **DR-362 Subproperty is on** | Un is spouse at home of paths : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-363 Makes Home With Holds** | Un is spouse at home of paths est considéré comme satisfaisant : home with holds si tout ce qui suit est vrai : l'indicateur « holds » est activé; l'indicateur « spouse at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le path start n'est pas le path end. |
| **DR-364 Path Start Label** | Un is spouse at home of paths : path start label est le subject label du upper lié. |
| **DR-365 Path End Label** | Un is spouse at home of paths : path end label est le object label du upper lié. |
| **DR-366 Name** | Un is grandparent of paths : name est calculé comme le path start label, suivi de « is grandparent of », suivi de le path end label, suivi de « through », suivi de le middle label. |
| **DR-367 Path Start** | Un is grandparent of paths : path start est le subject du upper lié. |
| **DR-368 Middle** | Un is grandparent of paths : middle est le object du upper lié. |
| **DR-369 Lower Start** | Un is grandparent of paths : lower start est le subject du lower lié. |
| **DR-370 Path End** | Un is grandparent of paths : path end est le object du lower lié. |
| **DR-371 Upper Holds** | Un is grandparent of paths : upper holds est vrai lorsque le upper lié est un parent of holds. |
| **DR-372 Lower Holds** | Un is grandparent of paths : lower holds est vrai lorsque le lower lié est un parent of holds. |
| **DR-373 Meets** | Un is grandparent of paths est considéré comme satisfaisant : si tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. |
| **DR-374 Chain is on** | Un is grandparent of paths : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-375 Holds** | Un is grandparent of paths est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. |
| **DR-376 Is Grandparent of is in** | Un is grandparent of paths : is grandparent of is in est vrai lorsque le reasoning lié est un grandparent of is in. |
| **DR-377 Is Grandparent of Holds** | Un is grandparent of paths est considéré comme un grandparent of holds si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « grandparent of is in » est activé. |
| **DR-378 Path Start Label** | Un is grandparent of paths : path start label est le subject label du upper lié. |
| **DR-379 Middle Label** | Un is grandparent of paths : middle label est le object label du upper lié. |
| **DR-380 Path End Label** | Un is grandparent of paths : path end label est le object label du lower lié. |
| **DR-381 Name** | Un is child at home of paths : name est calculé comme le path start label, suivi de « is a child at home of », suivi de le path end label. |
| **DR-382 Path Start** | Un is child at home of paths : path start est le object du upper lié. |
| **DR-383 Path End** | Un is child at home of paths : path end est le subject du upper lié. |
| **DR-384 Upper Holds** | Un is child at home of paths : upper holds est vrai lorsque le upper lié est child of holds reversed. |
| **DR-385 Meets** | Un is child at home of paths est considéré comme satisfaisant : si le path start n'est pas le path end. |
| **DR-386 Chain is on** | Un is child at home of paths : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-387 Start is Child At Home** | Un is child at home of paths : start is child at home est vrai lorsque le path start lié est un child at home. |
| **DR-388 Holds** | Un is child at home of paths est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « start is child at home » est activé. |
| **DR-389 Is Child At Home of is in** | Un is child at home of paths : is child at home of is in est vrai lorsque le reasoning lié est un child at home of is in. |
| **DR-390 Is Child At Home of Holds** | Un is child at home of paths est considéré comme un child at home of holds si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « child at home of is in » est activé. |
| **DR-391 Makes Home With is in** | Un is child at home of paths : makes home with is in est vrai lorsque le reasoning lié est in. |
| **DR-392 Subproperty is on** | Un is child at home of paths : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-393 Makes Home With Holds** | Un is child at home of paths est considéré comme satisfaisant : home with holds si tout ce qui suit est vrai : l'indicateur « holds » est activé; l'indicateur « child at home of is in » est activé; l'indicateur « makes home with is in » est activé; l'indicateur « subproperty is on » est activé; et le path start n'est pas le path end. |
| **DR-394 Path Start Label** | Un is child at home of paths : path start label est le object label du upper lié. |
| **DR-395 Path End Label** | Un is child at home of paths : path end label est le subject label du upper lié. |
| **DR-396 Name** | Un lives at path : name est calculé comme le path start label, suivi de « lives at », suivi de le path end label, suivi de « through », suivi de le middle label. |
| **DR-397 Path Start** | Un lives at path : path start est le subject du upper lié. |
| **DR-398 Middle** | Un lives at path : middle est le object du upper lié. |
| **DR-399 Lower Start** | Un lives at path : lower start est le subject du lower lié. |
| **DR-400 Path End** | Un lives at path : path end est le object du lower lié. |
| **DR-401 Upper Holds** | Un lives at path : upper holds est vrai lorsque le upper lié est makes home with holds. |
| **DR-402 Lower Holds** | Un lives at path : lower holds est vrai lorsque le lower lié a un home holds. |
| **DR-403 Meets** | Un lives at path est considéré comme satisfaisant : si tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. |
| **DR-404 Chain is on** | Un lives at path : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-405 Holds** | Un lives at path est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. |
| **DR-406 Lives At is in** | Un lives at path : lives at is in est vrai lorsque le reasoning lié est in. |
| **DR-407 Lives At Holds** | Un lives at path est considéré comme satisfaisant : at holds si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « lives at is in » est activé. |
| **DR-408 Path Start Label** | Un lives at path : path start label est le subject label du upper lié. |
| **DR-409 Middle Label** | Un lives at path : middle label est le object label du upper lié. |
| **DR-410 Path End Label** | Un lives at path : path end label est le object label du lower lié. |
| **DR-411 Name** | Un teaches at path : name est calculé comme le path start label, suivi de « teaches at », suivi de le path end label, suivi de « through », suivi de le middle label. |
| **DR-412 Path Start** | Un teaches at path : path start est le subject du upper lié. |
| **DR-413 Middle** | Un teaches at path : middle est le object du upper lié. |
| **DR-414 Lower Start** | Un teaches at path : lower start est le subject du lower lié. |
| **DR-415 Path End** | Un teaches at path : path end est le object du lower lié. |
| **DR-416 Upper Holds** | Un teaches at path : upper holds est vrai lorsque le upper lié est teaches holds. |
| **DR-417 Lower Holds** | Un teaches at path : lower holds est vrai lorsque le lower lié est attends holds. |
| **DR-418 Meets** | Un teaches at path est considéré comme satisfaisant : si tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. |
| **DR-419 Chain is on** | Un teaches at path : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-420 Holds** | Un teaches at path est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. |
| **DR-421 Teaches At is in** | Un teaches at path : teaches at is in est vrai lorsque le reasoning lié est in. |
| **DR-422 Teaches At Holds** | Un teaches at path est considéré comme satisfaisant : at holds si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « teaches at is in » est activé. |
| **DR-423 Path Start Label** | Un teaches at path : path start label est le subject label du upper lié. |
| **DR-424 Middle Label** | Un teaches at path : middle label est le object label du upper lié. |
| **DR-425 Path End Label** | Un teaches at path : path end label est le object label du lower lié. |

## 5 Traçabilité vers le schéma

_La colonne expression est la définition de la règle en notation Documentation —
la même logique que stocke le livre de règles, écrite pour un lecteur métier._

| Élément du schéma | Type | Expression |
|----------------|------|------------|
| **Individuals.Name** | formule | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | recherche | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | formule | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | agrégat | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | recherche | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formule | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | recherche | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | formule | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | agrégat | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formule | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | recherche | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | formule | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | recherche | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agrégat | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | recherche | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | formule | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | agrégat | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | recherche | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | formule | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | recherche | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formule | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | recherche | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | formule | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | recherche | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | formule | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | formule | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | recherche | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | formule | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | agrégat | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | agrégat | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | agrégat | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | agrégat | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | agrégat | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | agrégat | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | agrégat | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | agrégat | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | agrégat | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formule | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | formule | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | recherche | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | formule | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | formule | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | recherche | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formule | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | agrégat | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | formule | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | formule | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | agrégat | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | formule | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | formule | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | formule | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | formule | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | agrégat | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | recherche | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formule | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | agrégat | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | agrégat | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | formule | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | recherche | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | formule | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | recherche | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | formule | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | recherche | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | formule | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | formule | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formule | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | formule | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | formule | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | formule | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | formule | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formule | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formule | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formule | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | recherche | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | formule | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | formule | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | formule | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | formule | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | formule | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | formule | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | formule | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | formule | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | formule | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | formule | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | formule | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | formule | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | formule | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formule | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | recherche | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | recherche | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | recherche | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formule | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formule | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | recherche | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formule | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formule | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formule | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agrégat | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | recherche | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formule | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formule | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formule | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formule | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formule | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formule | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formule | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | recherche | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formule | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formule | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agrégat | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formule | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formule | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formule | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formule | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formule | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | formule | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | recherche | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | formule | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | recherche | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | formule | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | formule | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | formule | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | formule | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | formule | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formule | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | recherche | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formule | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formule | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agrégat | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formule | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formule | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formule | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formule | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formule | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formule | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | recherche | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formule | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | recherche | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | recherche | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formule | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formule | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formule | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formule | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formule | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | recherche | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formule | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agrégat | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | formule | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agrégat | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | recherche | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formule | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formule | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formule | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formule | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formule | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | formule | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | recherche | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | formule | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | agrégat | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | formule | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | recherche | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | formule | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | formule | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | formule | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | formule | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | formule | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | formule | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | recherche | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | formule | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | agrégat | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | formule | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | recherche | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | formule | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | formule | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | formule | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | formule | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | formule | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | formule | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | recherche | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | formule | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | agrégat | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | agrégat | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | formule | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | formule | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | formule | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | formule | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | formule | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formule | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | recherche | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formule | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agrégat | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formule | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formule | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formule | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formule | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formule | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formule | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | recherche | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formule | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formule | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agrégat | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formule | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formule | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formule | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formule | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formule | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | formule | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | recherche | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | formule | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | agrégat | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | formule | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | formule | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | formule | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | formule | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | formule | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formule | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | recherche | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formule | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formule | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agrégat | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formule | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formule | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formule | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formule | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formule | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | formule | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | recherche | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | formule | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | agrégat | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | agrégat | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | agrégat | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | agrégat | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | formule | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | agrégat | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | recherche | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | formule | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | formule | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | formule | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | formule | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | formule | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formule | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | recherche | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formule | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formule | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formule | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formule | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formule | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formule | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | recherche | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formule | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formule | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | recherche | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | recherche | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formule | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formule | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formule | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | formule | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | agrégat | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | agrégat | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | agrégat | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | agrégat | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | agrégat | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | agrégat | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agrégat | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agrégat | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agrégat | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | agrégat | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | agrégat | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | agrégat | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | agrégat | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | agrégat | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | agrégat | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | agrégat | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | agrégat | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | agrégat | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | agrégat | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | agrégat | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | agrégat | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | agrégat | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | agrégat | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | agrégat | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | agrégat | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agrégat | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | agrégat | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | agrégat | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | agrégat | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | agrégat | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agrégat | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agrégat | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | agrégat | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | agrégat | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agrégat | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agrégat | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formule | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formule | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formule | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formule | `0` |
| **Reasoning.IsConsistent** | formule | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | formule | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | recherche | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | recherche | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | recherche | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | formule | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | recherche | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | recherche | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | recherche | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | formule | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | recherche | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | formule | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | recherche | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | recherche | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | formule | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | recherche | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | recherche | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | recherche | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | recherche | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | recherche | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | recherche | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | recherche | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | recherche | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formule | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | recherche | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | recherche | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | recherche | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | formule | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | recherche | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | recherche | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | recherche | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | formule | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | recherche | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | recherche | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | recherche | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | formule | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | recherche | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | formule | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | recherche | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | recherche | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | formule | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | recherche | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | recherche | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | recherche | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | recherche | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | recherche | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | recherche | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | recherche | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | recherche | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | formule | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | recherche | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | recherche | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | recherche | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | formule | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | recherche | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | recherche | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | recherche | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | recherche | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | recherche | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | recherche | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | recherche | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | recherche | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | formule | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | recherche | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | recherche | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | recherche | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — la notation déclarative de règles métier créée par **Ronald G. Ross**, selon les conventions de **SBVR** — arrive bientôt. D’ici là, cette page présente la documentation habituelle. [www.RonRoss.info](https://www.RonRoss.info)
