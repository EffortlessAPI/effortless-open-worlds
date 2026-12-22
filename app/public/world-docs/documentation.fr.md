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
| Is Stated Bandstand | Vrai lorsque une chaîne vide. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Vrai lorsque une chaîne vide. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Vrai lorsque une chaîne vide. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Vrai lorsque une chaîne vide. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Vrai lorsque une chaîne vide. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Vrai lorsque une chaîne vide. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Un attribut défini. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Un attribut défini. | _hasAddress._ |
| Has Favorite Color | Un attribut défini. | _hasFavoriteColor._ |
| Has Grade Level | Un attribut défini. | _hasGradeLevel._ |
| Has Role | Un attribut défini. | _hasRole._ |
| Is Juggler | Vrai lorsque une chaîne vide. | _isJuggler._ |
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
| Empty Building Count | Le nombre de attends links de l'individual qui satisfont : holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Vrai lorsque tout ce qui suit est vrai : l'indicateur « empty building class is in » est activé et tout ce qui suit est vrai : l'indicateur « building » est activé et l'empty building count est 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Friend of As Subject Count | Le nombre de is friend of links de l'individual qui sont friend of holds. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Le nombre de is parent of links de l'individual qui sont parent of holds. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Le nombre de is sibling of links de l'individual qui sont sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Le nombre de is spouse of links de l'individual qui sont spouse of holds. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Friend of As Object Count | Le nombre de is friend of links de l'individual qui sont friend of holds. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Le nombre de is parent of links de l'individual qui sont parent of holds. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'is friend of as subject count est supérieur à 0; l'is parent of as subject count est supérieur à 0; l'is sibling of as subject count est supérieur à 0; l'is spouse of as subject count est supérieur à 0; l'is friend of as object count est supérieur à 0; l'is parent of as object count est supérieur à 0; l'has address a une valeur; l'has favorite color a une valeur; ou l'is juggler, suivi de une chaîne vide a une valeur. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « student » est activé. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Person is part of the ontology._ |
| Is Person | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated person » est activé; l'indicateur « person by domain » est activé; ou l'indicateur « person by subclass » est activé. | _TRUE when this individual is a Person: stated, or concluded._ |
| Teacher Class is in | Vrai lorsque le reasoning lié est in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Vrai lorsque tout ce qui suit est vrai : l'indicateur « teacher class is in » est activé et l'indicateur « stated teacher » est activé. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « bandstand » est activé et l'indicateur « stated bandstand » n'est pas activé. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « building » est activé et l'indicateur « stated building » n'est pas activé. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person » est activé et l'indicateur « stated person » n'est pas activé. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « school » est activé et l'indicateur « stated school » n'est pas activé. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « student » est activé et l'indicateur « stated student » n'est pas activé. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « teacher » est activé et l'indicateur « stated teacher » n'est pas activé. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Is Stated Bandstand and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated bandstand » est activé et l'indicateur « bandstand class is in » est activé. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated building » est activé et l'indicateur « building class is in » est activé. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Person and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated person » est activé et l'indicateur « person class is in » est activé. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated school » est activé et l'indicateur « school class is in » est activé. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated student » est activé et l'indicateur « student class is in » est activé. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Vrai lorsque tout ce qui suit est vrai : l'indicateur « stated teacher » est activé et l'indicateur « teacher class is in » est activé. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « bandstand concluded » est activé; l'indicateur « big school » est activé; l'indicateur « big school student » est activé; l'indicateur « building concluded » est activé; l'indicateur « empty building » est activé; l'indicateur « person concluded » est activé; l'indicateur « school concluded » est activé; l'indicateur « student concluded » est activé; et l'indicateur « teacher concluded » est activé. | _How many conclusions are counted on this row._ |
| Stated Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « stated bandstand and in » est activé; l'indicateur « stated building and in » est activé; l'indicateur « stated person and in » est activé; l'indicateur « stated school and in » est activé; l'indicateur « stated student and in » est activé; l'indicateur « stated teacher and in » est activé; l'has address a une valeur; l'has favorite color a une valeur; l'has grade level a une valeur; l'has role a une valeur; et l'is juggler, suivi de une chaîne vide a une valeur. | _How many facts this row states._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | 4 | true | — | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | true | — | — | true | — | true | — | — | false | false | false | false | false | false | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | world:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | 0 | true | — | 0 | 0 | 0 | 1 | 0 | 0 | true | false | true | true | true | — | — | — | true | — | — | — | false | false | false | false | false | false | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | world:bremen-musician-town | 3 Market Sq | — | 3 | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | 0 | true | — | 2 | 0 | 1 | 0 | 2 | 1 | true | true | true | true | true | — | — | — | true | — | true | — | false | false | false | false | false | false | 3 | 2 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is parent of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Vrai lorsque une chaîne vide. | — |
| Is Stated As Inverse | Vrai lorsque une chaîne vide. | — |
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
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is spouse of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is grandparent of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is ancestor of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « is classmate of », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calculé comme le subject label, suivi de « plays at », suivi de l'object label. | _The row in words._ |
| Subject | Un attribut défini. | — |
| Object | Un attribut défini. | — |
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| Is Stated | Vrai lorsque une chaîne vide. | — |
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
| Is Symmetric | Vrai lorsque une chaîne vide. | — |
| Is Transitive | Vrai lorsque une chaîne vide. | — |
| Is Functional | Vrai lorsque une chaîne vide. | — |
| Is Irreflexive | Vrai lorsque une chaîne vide. | — |
| Is Asymmetric | Vrai lorsque une chaîne vide. | — |
| Sub Property of | Un attribut défini. | — |
| Disjoint With | Un attribut défini. | — |
| Chain of | Un attribut défini. | — |
| Domain Class | Un attribut défini. | — |
| Range Class | Un attribut défini. | — |

<details open>
<summary>Données d'exemple</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | Person | Person |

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
| Rows are Distinct | Vrai lorsque une chaîne vide. | — |
| Is Functional | Vrai lorsque une chaîne vide. | — |
| Is Symmetric | Vrai lorsque une chaîne vide. | — |
| Is Transitive | Vrai lorsque une chaîne vide. | — |
| Is Irreflexive | Vrai lorsque une chaîne vide. | — |
| Is Asymmetric | Vrai lorsque une chaîne vide. | — |
| Sub Property of | Un attribut défini. | — |
| Disjoint With | Un attribut défini. | — |
| Domain Class | Un attribut défini. | — |
| Range Class | Un attribut défini. | — |
| Intersection of | Un attribut défini. | — |
| On Property | Un attribut défini. | — |
| On Inverse | Vrai lorsque une chaîne vide. | — |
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
| Object is Literal | Vrai lorsque une chaîne vide. | — |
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
| Inverse is on | Vrai lorsque une chaîne vide. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Vrai lorsque une chaîne vide. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Vrai lorsque une chaîne vide. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Vrai lorsque une chaîne vide. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Vrai lorsque une chaîne vide. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Vrai lorsque une chaîne vide. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Vrai lorsque une chaîne vide. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Vrai lorsque une chaîne vide. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Vrai lorsque une chaîne vide. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Vrai lorsque une chaîne vide. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Vrai lorsque une chaîne vide. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Vrai lorsque une chaîne vide. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Vrai lorsque une chaîne vide. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Vrai lorsque une chaîne vide. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Vrai lorsque une chaîne vide. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Vrai lorsque une chaîne vide. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Vrai lorsque une chaîne vide. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Vrai lorsque une chaîne vide. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Vrai lorsque une chaîne vide. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Vrai lorsque une chaîne vide. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Vrai lorsque une chaîne vide. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Vrai lorsque une chaîne vide. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Vrai lorsque une chaîne vide. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Empty Building Class is in | Vrai lorsque une chaîne vide. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Person Class is in | Vrai lorsque une chaîne vide. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Vrai lorsque une chaîne vide. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Vrai lorsque une chaîne vide. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Vrai lorsque une chaîne vide. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Un attribut défini. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Un attribut défini. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Vrai lorsque une chaîne vide. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Un attribut défini. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Calculé comme le nombre de secondes de le clock set at à la date et l'heure actuelles multiplié par le clock speed arrondi à 0 décimale(s) secondes après le clock instant si tout ce qui suit est vrai : l'indicateur « clock is running » est activé et le clock set at a une valeur, dans tous les autres cas le clock instant si le clock instant a une valeur, dans tous les autres cas aucune valeur. ⚠︎ mécanique <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Un attribut défini. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Le total de conclusion count sur les attends links liés à le reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Le total de stated count sur les attends links liés à le reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Le total de conclusion count sur les individuals liés à le reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Le total de stated count sur les individuals liés à le reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Le total de conclusion count sur les is ancestor of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Le total de stated count sur les is ancestor of links liés à le reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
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
| Is Spouse of Links Conclusion Count | Le total de conclusion count sur les is spouse of links liés à le reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Le total de stated count sur les is spouse of links liés à le reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Le total de conclusion count sur les plays at links liés à le reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Le total de stated count sur les plays at links liés à le reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Le total de conclusion count sur les teaches links liés à le reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Le total de stated count sur les teaches links liés à le reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Le nombre de individuals du reasoning qui sont bandstand. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Le nombre de individuals du reasoning qui sont big school. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Le nombre de individuals du reasoning qui sont big school student. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Le nombre de individuals du reasoning qui sont building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Empty Building Member Count | Le nombre de individuals du reasoning qui sont empty building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Person Member Count | Le nombre de individuals du reasoning qui sont person. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Le nombre de individuals du reasoning qui sont school. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Le nombre de individuals du reasoning qui sont student. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Le nombre de individuals du reasoning qui sont teacher. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Calculé comme l'attends links stated count plus l'individuals stated count plus l'is ancestor of links stated count plus l'is classmate of links stated count plus l'is friend of links stated count plus l'is grandparent of links stated count plus l'is parent of links stated count plus l'is sibling of links stated count plus l'is spouse of links stated count plus le plays at links stated count plus le teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calculé comme l'attends links conclusion count plus l'individuals conclusion count plus l'is ancestor of links conclusion count plus l'is classmate of links conclusion count plus l'is friend of links conclusion count plus l'is grandparent of links conclusion count plus l'is parent of links conclusion count plus l'is sibling of links conclusion count plus l'is spouse of links conclusion count plus le plays at links conclusion count plus le teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Identique à is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calculé comme 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Vrai lorsque tout ce qui suit est vrai : le count of contradictions est 0 et le count of violations est 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Données d'exemple</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Empty Building Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Empty Building Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | false | true | false | true | false | true | true | true | false | false | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | — | 3 | 0 | 4 | 18 | 15 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 8 | 1 | 4 | 1 | 28 | 27 | 0 | 0 | true |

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
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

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
| On Inverse | Vrai lorsque une chaîne vide. | _TRUE when the property is read backwards._ |
| Has Value | Un attribut défini. | _The value, or the individual, the property must have._ |
| Some Values From | Un attribut défini. | _The class at least one of the property's values must be of._ |
| Min Count | Un attribut défini. | _The least number of the property's values._ |
| Min Count From | Un attribut défini. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Un attribut défini. | _The class the counted values must be of._ |
| Max Count | Un attribut défini. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Vrai lorsque une chaîne vide. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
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
- un **is spouse of links** peut référencer un **individual**
- un **attends link** peut référencer un **individual**
- un **is grandparent of links** peut référencer un **individual**
- un **is sibling of links** peut référencer un **individual**
- un **is ancestor of links** peut référencer un **individual**
- un **is classmate of links** peut référencer un **individual**
- un **plays at link** peut référencer un **individual**
- un **teaches link** peut référencer un **individual**
- un **is grandparent of paths** peut référencer un **is parent of links**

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
| **DR-24 Empty Building Count** | Un individual : empty building count est le nombre de attends links de l'individual qui satisfont : holds. |
| **DR-25 Empty Building Class is in** | Un individual : empty building class is in est vrai lorsque le reasoning lié est in. |
| **DR-26 Is Empty Building** | Un individual est considéré comme empty building si tout ce qui suit est vrai : l'indicateur « empty building class is in » est activé et tout ce qui suit est vrai : l'indicateur « building » est activé et l'empty building count est 0. |
| **DR-27 Is Friend of As Subject Count** | Un individual : is friend of as subject count est le nombre de is friend of links de l'individual qui sont friend of holds. |
| **DR-28 Is Parent of As Subject Count** | Un individual : is parent of as subject count est le nombre de is parent of links de l'individual qui sont parent of holds. |
| **DR-29 Is Sibling of As Subject Count** | Un individual : is sibling of as subject count est le nombre de is sibling of links de l'individual qui sont sibling of holds. |
| **DR-30 Is Spouse of As Subject Count** | Un individual : is spouse of as subject count est le nombre de is spouse of links de l'individual qui sont spouse of holds. |
| **DR-31 Is Friend of As Object Count** | Un individual : is friend of as object count est le nombre de is friend of links de l'individual qui sont friend of holds. |
| **DR-32 Is Parent of As Object Count** | Un individual : is parent of as object count est le nombre de is parent of links de l'individual qui sont parent of holds. |
| **DR-33 Is Person by Domain** | Un individual est considéré comme un person by domain si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et au moins une des conditions suivantes est vraie : l'is friend of as subject count est supérieur à 0; l'is parent of as subject count est supérieur à 0; l'is sibling of as subject count est supérieur à 0; l'is spouse of as subject count est supérieur à 0; l'is friend of as object count est supérieur à 0; l'is parent of as object count est supérieur à 0; l'has address a une valeur; l'has favorite color a une valeur; ou l'is juggler, suivi de une chaîne vide a une valeur. |
| **DR-34 Is Person by Subclass** | Un individual est considéré comme un person by subclass si tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « student » est activé. |
| **DR-35 Person Class is in** | Un individual : person class is in est vrai lorsque le reasoning lié est in. |
| **DR-36 Is Person** | Un individual est considéré comme un person si tout ce qui suit est vrai : l'indicateur « person class is in » est activé et au moins une des conditions suivantes est vraie : l'indicateur « stated person » est activé; l'indicateur « person by domain » est activé; ou l'indicateur « person by subclass » est activé. |
| **DR-37 Teacher Class is in** | Un individual : teacher class is in est vrai lorsque le reasoning lié est in. |
| **DR-38 Is Teacher** | Un individual est considéré comme un teacher si tout ce qui suit est vrai : l'indicateur « teacher class is in » est activé et l'indicateur « stated teacher » est activé. |
| **DR-39 Is Bandstand Concluded** | Un individual est considéré comme bandstand concluded si tout ce qui suit est vrai : l'indicateur « bandstand » est activé et l'indicateur « stated bandstand » n'est pas activé. |
| **DR-40 Is Building Concluded** | Un individual est considéré comme building concluded si tout ce qui suit est vrai : l'indicateur « building » est activé et l'indicateur « stated building » n'est pas activé. |
| **DR-41 Is Person Concluded** | Un individual est considéré comme person concluded si tout ce qui suit est vrai : l'indicateur « person » est activé et l'indicateur « stated person » n'est pas activé. |
| **DR-42 Is School Concluded** | Un individual est considéré comme school concluded si tout ce qui suit est vrai : l'indicateur « school » est activé et l'indicateur « stated school » n'est pas activé. |
| **DR-43 Is Student Concluded** | Un individual est considéré comme student concluded si tout ce qui suit est vrai : l'indicateur « student » est activé et l'indicateur « stated student » n'est pas activé. |
| **DR-44 Is Teacher Concluded** | Un individual est considéré comme teacher concluded si tout ce qui suit est vrai : l'indicateur « teacher » est activé et l'indicateur « stated teacher » n'est pas activé. |
| **DR-45 Is Stated Bandstand and in** | Un individual est considéré comme un stated bandstand and in si tout ce qui suit est vrai : l'indicateur « stated bandstand » est activé et l'indicateur « bandstand class is in » est activé. |
| **DR-46 Is Stated Building and in** | Un individual est considéré comme un stated building and in si tout ce qui suit est vrai : l'indicateur « stated building » est activé et l'indicateur « building class is in » est activé. |
| **DR-47 Is Stated Person and in** | Un individual est considéré comme un stated person and in si tout ce qui suit est vrai : l'indicateur « stated person » est activé et l'indicateur « person class is in » est activé. |
| **DR-48 Is Stated School and in** | Un individual est considéré comme un stated school and in si tout ce qui suit est vrai : l'indicateur « stated school » est activé et l'indicateur « school class is in » est activé. |
| **DR-49 Is Stated Student and in** | Un individual est considéré comme un stated student and in si tout ce qui suit est vrai : l'indicateur « stated student » est activé et l'indicateur « student class is in » est activé. |
| **DR-50 Is Stated Teacher and in** | Un individual est considéré comme un stated teacher and in si tout ce qui suit est vrai : l'indicateur « stated teacher » est activé et l'indicateur « teacher class is in » est activé. |
| **DR-51 Conclusion Count** | Un individual : conclusion count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « bandstand concluded » est activé; l'indicateur « big school » est activé; l'indicateur « big school student » est activé; l'indicateur « building concluded » est activé; l'indicateur « empty building » est activé; l'indicateur « person concluded » est activé; l'indicateur « school concluded » est activé; l'indicateur « student concluded » est activé; et l'indicateur « teacher concluded » est activé. |
| **DR-52 Stated Count** | Un individual : stated count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « stated bandstand and in » est activé; l'indicateur « stated building and in » est activé; l'indicateur « stated person and in » est activé; l'indicateur « stated school and in » est activé; l'indicateur « stated student and in » est activé; l'indicateur « stated teacher and in » est activé; l'has address a une valeur; l'has favorite color a une valeur; l'has grade level a une valeur; l'has role a une valeur; et l'is juggler, suivi de une chaîne vide a une valeur. |
| **DR-53 Name** | Un is parent of links : name est calculé comme le subject label, suivi de « is parent of », suivi de l'object label. |
| **DR-54 Is Child of is in** | Un is parent of links : is child of is in est vrai lorsque le reasoning lié est un child of is in. |
| **DR-55 Is Parent of is in** | Un is parent of links : is parent of is in est vrai lorsque le reasoning lié est un parent of is in. |
| **DR-56 Inverse is on** | Un is parent of links : inverse is on est vrai lorsque le reasoning lié est on. |
| **DR-57 Is Child of Holds Reversed** | Un is parent of links est considéré comme child of holds reversed si au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; et le subject n'est pas l'object ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé et l'indicateur « child of is in » est activé. |
| **DR-58 Is Parent of Holds** | Un is parent of links est considéré comme un parent of holds si au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « parent of is in » est activé ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; et le subject n'est pas l'object. |
| **DR-59 Is Ancestor of is in** | Un is parent of links : is ancestor of is in est vrai lorsque le reasoning lié est un ancestor of is in. |
| **DR-60 Subproperty is on** | Un is parent of links : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-61 Is Ancestor of Holds** | Un is parent of links est considéré comme un ancestor of holds si au moins une des conditions suivantes est vraie : tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « ancestor of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object ou tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé; l'indicateur « ancestor of is in » est activé; l'indicateur « child of is in » est activé; l'indicateur « parent of is in » est activé; l'indicateur « inverse is on » est activé; l'indicateur « subproperty is on » est activé; et le subject n'est pas l'object. |
| **DR-62 Is Child of is Concluded Reversed** | Un is parent of links est considéré comme child of is concluded reversed si tout ce qui suit est vrai : l'indicateur « child of holds reversed » est activé et l'indicateur « stated as inverse » n'est pas activé. |
| **DR-63 Is Parent of is Concluded** | Un is parent of links est considéré comme parent of is concluded si tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-64 Is Parent of Meets is Spouse of Count** | Un is parent of links : is parent of meets is spouse of count est le nombre de is spouse of links liés à l'is parent of links. |
| **DR-65 Disjoint is on** | Un is parent of links : disjoint is on est vrai lorsque le reasoning lié est on. |
| **DR-66 Is Parent of Clashes is Spouse of** | Un is parent of links est considéré comme un parent of clashes is spouse of si tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « parent of holds » est activé; et l'is parent of meets is spouse of count est supérieur à 0. |
| **DR-67 Subject Label** | Un is parent of links : subject label est le name du subject lié. |
| **DR-68 Object Label** | Un is parent of links : object label est le name du object lié. |
| **DR-69 Is Child of is Stated and in** | Un is parent of links est considéré comme un child of is stated and in si tout ce qui suit est vrai : l'indicateur « stated as inverse » est activé et l'indicateur « child of is in » est activé. |
| **DR-70 Is Parent of is Stated and in** | Un is parent of links est considéré comme un parent of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « parent of is in » est activé. |
| **DR-71 Conclusion Count** | Un is parent of links : conclusion count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « child of is concluded reversed » est activé et l'indicateur « parent of is concluded » est activé. |
| **DR-72 Contradiction Count** | Le champ « contradiction count » de l'is parent of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « parent of clashes is spouse of » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-73 Stated Count** | Un is parent of links : stated count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « child of is stated and in » est activé et l'indicateur « parent of is stated and in » est activé. |
| **DR-74 Name** | Un is friend of links : name est calculé comme le subject label, suivi de « is friend of », suivi de l'object label. |
| **DR-75 Is Friend of is in** | Un is friend of links : is friend of is in est vrai lorsque le reasoning lié est un friend of is in. |
| **DR-76 Is Friend of Stated Here** | Un is friend of links est considéré comme un friend of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « friend of is in » est activé. |
| **DR-77 Symmetric is on** | Un is friend of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-78 Is Friend of Holds Reversed** | Un is friend of links est considéré comme friend of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « friend of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-79 Is Friend of From is Friend of Links Reversed Count** | Un is friend of links : is friend of from is friend of links reversed count est le nombre de is friend of links liés à l'is friend of links. |
| **DR-80 Is Friend of Holds** | Un is friend of links est considéré comme un friend of holds si au moins une des conditions suivantes est vraie : l'indicateur « friend of stated here » est activé ou l'is friend of from is friend of links reversed count est supérieur à 0. |
| **DR-81 Is Friend of is Concluded** | Un is friend of links est considéré comme friend of is concluded si tout ce qui suit est vrai : l'indicateur « friend of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-82 Subject Label** | Un is friend of links : subject label est le name du subject lié. |
| **DR-83 Object Label** | Un is friend of links : object label est le name du object lié. |
| **DR-84 Is Friend of is Stated and in** | Un is friend of links est considéré comme un friend of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « friend of is in » est activé. |
| **DR-85 Conclusion Count** | Le champ « conclusion count » de l'is friend of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « friend of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-86 Stated Count** | Le champ « stated count » de l'is friend of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « friend of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-87 Name** | Un is spouse of links : name est calculé comme le subject label, suivi de « is spouse of », suivi de l'object label. |
| **DR-88 Is Spouse of is in** | Un is spouse of links : is spouse of is in est vrai lorsque le reasoning lié est un spouse of is in. |
| **DR-89 Is Spouse of Stated Here** | Un is spouse of links est considéré comme un spouse of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse of is in » est activé. |
| **DR-90 Symmetric is on** | Un is spouse of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-91 Is Spouse of Holds Reversed** | Un is spouse of links est considéré comme spouse of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « spouse of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-92 Is Spouse of From is Spouse of Links Reversed Count** | Un is spouse of links : is spouse of from is spouse of links reversed count est le nombre de is spouse of links liés à l'is spouse of links. |
| **DR-93 Is Spouse of Holds** | Un is spouse of links est considéré comme un spouse of holds si au moins une des conditions suivantes est vraie : l'indicateur « spouse of stated here » est activé ou l'is spouse of from is spouse of links reversed count est supérieur à 0. |
| **DR-94 Is Spouse of is Concluded** | Un is spouse of links est considéré comme spouse of is concluded si tout ce qui suit est vrai : l'indicateur « spouse of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-95 Subject Label** | Un is spouse of links : subject label est le name du subject lié. |
| **DR-96 Object Label** | Un is spouse of links : object label est le name du object lié. |
| **DR-97 Is Spouse of is Stated and in** | Un is spouse of links est considéré comme un spouse of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « spouse of is in » est activé. |
| **DR-98 Conclusion Count** | Le champ « conclusion count » de l'is spouse of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « spouse of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-99 Stated Count** | Le champ « stated count » de l'is spouse of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « spouse of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-100 Name** | Un attends link : name est calculé comme le subject label, suivi de « attends », suivi de l'object label. |
| **DR-101 Attends is in** | Un attends link : attends is in est vrai lorsque le reasoning lié est in. |
| **DR-102 Attends Holds** | Un attends link est considéré comme satisfaisant : holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « attends is in » est activé. |
| **DR-103 Subject is Student** | Un attends link : subject is student est vrai lorsque le subject lié est un student. |
| **DR-104 Object is Big School** | Un attends link : object is big school est vrai lorsque le object lié est un big school. |
| **DR-105 Attends is Concluded** | Un attends link est considéré comme satisfaisant : is concluded si tout ce qui suit est vrai : l'indicateur « attends holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-106 Subject Label** | Un attends link : subject label est le name du subject lié. |
| **DR-107 Object Label** | Un attends link : object label est le name du object lié. |
| **DR-108 Attends is Stated and in** | Un attends link est considéré comme satisfaisant : is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « attends is in » est activé. |
| **DR-109 Conclusion Count** | Le champ « conclusion count » de l'attends link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « attends is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-110 Stated Count** | Le champ « stated count » de l'attends link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « attends is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-111 Name** | Un is grandparent of links : name est calculé comme le subject label, suivi de « is grandparent of », suivi de l'object label. |
| **DR-112 Is Grandparent of is in** | Un is grandparent of links : is grandparent of is in est vrai lorsque le reasoning lié est un grandparent of is in. |
| **DR-113 Is Grandparent of Stated Here** | Un is grandparent of links est considéré comme un grandparent of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « grandparent of is in » est activé. |
| **DR-114 Is Grandparent of From is Grandparent of Paths Count** | Un is grandparent of links : is grandparent of from is grandparent of paths count est le nombre de is grandparent of paths liés à l'is grandparent of links. |
| **DR-115 Is Grandparent of Holds** | Un is grandparent of links est considéré comme un grandparent of holds si au moins une des conditions suivantes est vraie : l'indicateur « grandparent of stated here » est activé ou l'is grandparent of from is grandparent of paths count est supérieur à 0. |
| **DR-116 Is Grandparent of is Concluded** | Un is grandparent of links est considéré comme grandparent of is concluded si tout ce qui suit est vrai : l'indicateur « grandparent of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-117 Subject Label** | Un is grandparent of links : subject label est le name du subject lié. |
| **DR-118 Object Label** | Un is grandparent of links : object label est le name du object lié. |
| **DR-119 Is Grandparent of is Stated and in** | Un is grandparent of links est considéré comme un grandparent of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « grandparent of is in » est activé. |
| **DR-120 Conclusion Count** | Le champ « conclusion count » de l'is grandparent of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « grandparent of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-121 Stated Count** | Le champ « stated count » de l'is grandparent of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « grandparent of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-122 Name** | Un is sibling of links : name est calculé comme le subject label, suivi de « is sibling of », suivi de l'object label. |
| **DR-123 Is Sibling of is in** | Un is sibling of links : is sibling of is in est vrai lorsque le reasoning lié est un sibling of is in. |
| **DR-124 Is Sibling of Stated Here** | Un is sibling of links est considéré comme un sibling of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « sibling of is in » est activé. |
| **DR-125 Symmetric is on** | Un is sibling of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-126 Is Sibling of Holds Reversed** | Un is sibling of links est considéré comme sibling of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « sibling of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-127 Is Sibling of From is Sibling of Links Reversed Count** | Un is sibling of links : is sibling of from is sibling of links reversed count est le nombre de is sibling of links liés à l'is sibling of links. |
| **DR-128 Is Sibling of Holds** | Un is sibling of links est considéré comme un sibling of holds si au moins une des conditions suivantes est vraie : l'indicateur « sibling of stated here » est activé ou l'is sibling of from is sibling of links reversed count est supérieur à 0. |
| **DR-129 Is Sibling of is Concluded** | Un is sibling of links est considéré comme sibling of is concluded si tout ce qui suit est vrai : l'indicateur « sibling of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-130 Subject Label** | Un is sibling of links : subject label est le name du subject lié. |
| **DR-131 Object Label** | Un is sibling of links : object label est le name du object lié. |
| **DR-132 Is Sibling of is Stated and in** | Un is sibling of links est considéré comme un sibling of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « sibling of is in » est activé. |
| **DR-133 Conclusion Count** | Le champ « conclusion count » de l'is sibling of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « sibling of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-134 Stated Count** | Le champ « stated count » de l'is sibling of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « sibling of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-135 Name** | Un is ancestor of links : name est calculé comme le subject label, suivi de « is ancestor of », suivi de l'object label. |
| **DR-136 Is Ancestor of is in** | Un is ancestor of links : is ancestor of is in est vrai lorsque le reasoning lié est un ancestor of is in. |
| **DR-137 Is Ancestor of Stated Here** | Un is ancestor of links est considéré comme un ancestor of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « ancestor of is in » est activé. |
| **DR-138 Is Ancestor of From is Parent of Links Count** | Un is ancestor of links : is ancestor of from is parent of links count est le nombre de is parent of links liés à l'is ancestor of links. |
| **DR-139 Holds Directly** | Un is ancestor of links est considéré comme satisfaisant : directly si au moins une des conditions suivantes est vraie : l'indicateur « ancestor of stated here » est activé ou l'is ancestor of from is parent of links count est supérieur à 0. |
| **DR-140 Is Ancestor of Reach Count** | Un is ancestor of links : is ancestor of reach count est le nombre de vw is ancestor of links closure where holds directly liés à l'is ancestor of links. |
| **DR-141 Transitive is on** | Un is ancestor of links : transitive is on est vrai lorsque le reasoning lié est on. |
| **DR-142 Is Ancestor of Holds** | Un is ancestor of links est considéré comme un ancestor of holds si au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou tout ce qui suit est vrai : l'indicateur « transitive is on » est activé et l'is ancestor of reach count est supérieur à 0. |
| **DR-143 Is Ancestor of is Concluded** | Un is ancestor of links est considéré comme ancestor of is concluded si tout ce qui suit est vrai : l'indicateur « ancestor of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-144 Subject Label** | Un is ancestor of links : subject label est le name du subject lié. |
| **DR-145 Object Label** | Un is ancestor of links : object label est le name du object lié. |
| **DR-146 Is Ancestor of is Stated and in** | Un is ancestor of links est considéré comme un ancestor of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « ancestor of is in » est activé. |
| **DR-147 Conclusion Count** | Le champ « conclusion count » de l'is ancestor of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « ancestor of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-148 Stated Count** | Le champ « stated count » de l'is ancestor of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « ancestor of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-149 Name** | Un is classmate of links : name est calculé comme le subject label, suivi de « is classmate of », suivi de l'object label. |
| **DR-150 Is Classmate of is in** | Un is classmate of links : is classmate of is in est vrai lorsque le reasoning lié est un classmate of is in. |
| **DR-151 Is Classmate of Stated Here** | Un is classmate of links est considéré comme un classmate of stated here si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « classmate of is in » est activé. |
| **DR-152 Symmetric is on** | Un is classmate of links : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-153 Is Classmate of Holds Reversed** | Un is classmate of links est considéré comme classmate of holds reversed si tout ce qui suit est vrai : l'indicateur « stated » est activé; l'indicateur « classmate of is in » est activé; l'indicateur « symmetric is on » est activé; et le subject n'est pas l'object. |
| **DR-154 Is Classmate of From is Classmate of Links Reversed Count** | Un is classmate of links : is classmate of from is classmate of links reversed count est le nombre de is classmate of links liés à l'is classmate of links. |
| **DR-155 Is Classmate of Holds** | Un is classmate of links est considéré comme un classmate of holds si au moins une des conditions suivantes est vraie : l'indicateur « classmate of stated here » est activé ou l'is classmate of from is classmate of links reversed count est supérieur à 0. |
| **DR-156 Is Classmate of is Concluded** | Un is classmate of links est considéré comme classmate of is concluded si tout ce qui suit est vrai : l'indicateur « classmate of holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-157 Subject Label** | Un is classmate of links : subject label est le name du subject lié. |
| **DR-158 Object Label** | Un is classmate of links : object label est le name du object lié. |
| **DR-159 Is Classmate of is Stated and in** | Un is classmate of links est considéré comme un classmate of is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « classmate of is in » est activé. |
| **DR-160 Conclusion Count** | Le champ « conclusion count » de l'is classmate of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « classmate of is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-161 Stated Count** | Le champ « stated count » de l'is classmate of links est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « classmate of is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-162 Name** | Un plays at link : name est calculé comme le subject label, suivi de « plays at », suivi de l'object label. |
| **DR-163 Plays At is in** | Un plays at link : plays at is in est vrai lorsque le reasoning lié est in. |
| **DR-164 Plays At Holds** | Un plays at link est considéré comme satisfaisant : at holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « plays at is in » est activé. |
| **DR-165 Plays At is Concluded** | Un plays at link est considéré comme satisfaisant : at is concluded si tout ce qui suit est vrai : l'indicateur « plays at holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-166 Subject Label** | Un plays at link : subject label est le name du subject lié. |
| **DR-167 Object Label** | Un plays at link : object label est le name du object lié. |
| **DR-168 Plays At is Stated and in** | Un plays at link est considéré comme satisfaisant : at is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « plays at is in » est activé. |
| **DR-169 Conclusion Count** | Le champ « conclusion count » du plays at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « plays at is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-170 Stated Count** | Le champ « stated count » du plays at link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « plays at is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-171 Name** | Un teaches link : name est calculé comme le subject label, suivi de « teaches », suivi de l'object label. |
| **DR-172 Teaches is in** | Un teaches link : teaches is in est vrai lorsque le reasoning lié est in. |
| **DR-173 Teaches Holds** | Un teaches link est considéré comme satisfaisant : holds si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches is in » est activé. |
| **DR-174 Teaches is Concluded** | Un teaches link est considéré comme satisfaisant : is concluded si tout ce qui suit est vrai : l'indicateur « teaches holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-175 Subject Label** | Un teaches link : subject label est le name du subject lié. |
| **DR-176 Object Label** | Un teaches link : object label est le name du object lié. |
| **DR-177 Teaches is Stated and in** | Un teaches link est considéré comme satisfaisant : is stated and in si tout ce qui suit est vrai : l'indicateur « stated » est activé et l'indicateur « teaches is in » est activé. |
| **DR-178 Conclusion Count** | Le champ « conclusion count » du teaches link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « teaches is concluded » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-179 Stated Count** | Le champ « stated count » du teaches link est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « teaches is stated and in » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-180 World Now** | Un reasoning : world now est calculé comme le nombre de secondes de le clock set at à la date et l'heure actuelles multiplié par le clock speed arrondi à 0 décimale(s) secondes après le clock instant si tout ce qui suit est vrai : l'indicateur « clock is running » est activé et le clock set at a une valeur, dans tous les autres cas le clock instant si le clock instant a une valeur, dans tous les autres cas aucune valeur. ⚠︎ mécanique <!-- rulespeak:reword --> |
| **DR-181 Attends Links Conclusion Count** | Un reasoning : attends links conclusion count est le total de conclusion count sur les attends links liés à le reasoning. |
| **DR-182 Attends Links Stated Count** | Un reasoning : attends links stated count est le total de stated count sur les attends links liés à le reasoning. |
| **DR-183 Individuals Conclusion Count** | Un reasoning : individuals conclusion count est le total de conclusion count sur les individuals liés à le reasoning. |
| **DR-184 Individuals Stated Count** | Un reasoning : individuals stated count est le total de stated count sur les individuals liés à le reasoning. |
| **DR-185 Is Ancestor of Links Conclusion Count** | Un reasoning : is ancestor of links conclusion count est le total de conclusion count sur les is ancestor of links liés à le reasoning. |
| **DR-186 Is Ancestor of Links Stated Count** | Un reasoning : is ancestor of links stated count est le total de stated count sur les is ancestor of links liés à le reasoning. |
| **DR-187 Is Classmate of Links Conclusion Count** | Un reasoning : is classmate of links conclusion count est le total de conclusion count sur les is classmate of links liés à le reasoning. |
| **DR-188 Is Classmate of Links Stated Count** | Un reasoning : is classmate of links stated count est le total de stated count sur les is classmate of links liés à le reasoning. |
| **DR-189 Is Friend of Links Conclusion Count** | Un reasoning : is friend of links conclusion count est le total de conclusion count sur les is friend of links liés à le reasoning. |
| **DR-190 Is Friend of Links Stated Count** | Un reasoning : is friend of links stated count est le total de stated count sur les is friend of links liés à le reasoning. |
| **DR-191 Is Grandparent of Links Conclusion Count** | Un reasoning : is grandparent of links conclusion count est le total de conclusion count sur les is grandparent of links liés à le reasoning. |
| **DR-192 Is Grandparent of Links Stated Count** | Un reasoning : is grandparent of links stated count est le total de stated count sur les is grandparent of links liés à le reasoning. |
| **DR-193 Is Parent of Links Conclusion Count** | Un reasoning : is parent of links conclusion count est le total de conclusion count sur les is parent of links liés à le reasoning. |
| **DR-194 Is Parent of Links Contradiction Count** | Un reasoning : is parent of links contradiction count est le total de contradiction count sur les is parent of links liés à le reasoning. |
| **DR-195 Is Parent of Links Stated Count** | Un reasoning : is parent of links stated count est le total de stated count sur les is parent of links liés à le reasoning. |
| **DR-196 Is Sibling of Links Conclusion Count** | Un reasoning : is sibling of links conclusion count est le total de conclusion count sur les is sibling of links liés à le reasoning. |
| **DR-197 Is Sibling of Links Stated Count** | Un reasoning : is sibling of links stated count est le total de stated count sur les is sibling of links liés à le reasoning. |
| **DR-198 Is Spouse of Links Conclusion Count** | Un reasoning : is spouse of links conclusion count est le total de conclusion count sur les is spouse of links liés à le reasoning. |
| **DR-199 Is Spouse of Links Stated Count** | Un reasoning : is spouse of links stated count est le total de stated count sur les is spouse of links liés à le reasoning. |
| **DR-200 Plays At Links Conclusion Count** | Un reasoning : plays at links conclusion count est le total de conclusion count sur les plays at links liés à le reasoning. |
| **DR-201 Plays At Links Stated Count** | Un reasoning : plays at links stated count est le total de stated count sur les plays at links liés à le reasoning. |
| **DR-202 Teaches Links Conclusion Count** | Un reasoning : teaches links conclusion count est le total de conclusion count sur les teaches links liés à le reasoning. |
| **DR-203 Teaches Links Stated Count** | Un reasoning : teaches links stated count est le total de stated count sur les teaches links liés à le reasoning. |
| **DR-204 Bandstand Member Count** | Un reasoning : bandstand member count est le nombre de individuals du reasoning qui sont bandstand. |
| **DR-205 Big School Member Count** | Un reasoning : big school member count est le nombre de individuals du reasoning qui sont big school. |
| **DR-206 Big School Student Member Count** | Un reasoning : big school student member count est le nombre de individuals du reasoning qui sont big school student. |
| **DR-207 Building Member Count** | Un reasoning : building member count est le nombre de individuals du reasoning qui sont building. |
| **DR-208 Empty Building Member Count** | Un reasoning : empty building member count est le nombre de individuals du reasoning qui sont empty building. |
| **DR-209 Person Member Count** | Un reasoning : person member count est le nombre de individuals du reasoning qui sont person. |
| **DR-210 School Member Count** | Un reasoning : school member count est le nombre de individuals du reasoning qui sont school. |
| **DR-211 Student Member Count** | Un reasoning : student member count est le nombre de individuals du reasoning qui sont student. |
| **DR-212 Teacher Member Count** | Un reasoning : teacher member count est le nombre de individuals du reasoning qui sont teacher. |
| **DR-213 Count of Stated Facts** | Un reasoning : count of stated facts est calculé comme l'attends links stated count plus l'individuals stated count plus l'is ancestor of links stated count plus l'is classmate of links stated count plus l'is friend of links stated count plus l'is grandparent of links stated count plus l'is parent of links stated count plus l'is sibling of links stated count plus l'is spouse of links stated count plus le plays at links stated count plus le teaches links stated count. |
| **DR-214 Count of Conclusions** | Un reasoning : count of conclusions est calculé comme l'attends links conclusion count plus l'individuals conclusion count plus l'is ancestor of links conclusion count plus l'is classmate of links conclusion count plus l'is friend of links conclusion count plus l'is grandparent of links conclusion count plus l'is parent of links conclusion count plus l'is sibling of links conclusion count plus l'is spouse of links conclusion count plus le plays at links conclusion count plus le teaches links conclusion count. |
| **DR-215 Count of Contradictions** | Un reasoning : count of contradictions est identique à is parent of links contradiction count. |
| **DR-216 Count of Violations** | Un reasoning : count of violations est calculé comme 0. |
| **DR-217 Is Consistent** | Un reasoning est considéré comme consistent si tout ce qui suit est vrai : le count of contradictions est 0 et le count of violations est 0. |
| **DR-218 Name** | Un is grandparent of paths : name est calculé comme le path start label, suivi de « is grandparent of », suivi de le path end label, suivi de « through », suivi de le middle label. |
| **DR-219 Path Start** | Un is grandparent of paths : path start est le subject du upper lié. |
| **DR-220 Middle** | Un is grandparent of paths : middle est le object du upper lié. |
| **DR-221 Lower Start** | Un is grandparent of paths : lower start est le subject du lower lié. |
| **DR-222 Path End** | Un is grandparent of paths : path end est le object du lower lié. |
| **DR-223 Upper Holds** | Un is grandparent of paths : upper holds est vrai lorsque le upper lié est un parent of holds. |
| **DR-224 Lower Holds** | Un is grandparent of paths : lower holds est vrai lorsque le lower lié est un parent of holds. |
| **DR-225 Meets** | Un is grandparent of paths est considéré comme satisfaisant : si tout ce qui suit est vrai : le middle est le lower start et le path start n'est pas le path end. |
| **DR-226 Chain is on** | Un is grandparent of paths : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-227 Holds** | Un is grandparent of paths est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « meets » est activé; l'indicateur « chain is on » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. |
| **DR-228 Is Grandparent of is in** | Un is grandparent of paths : is grandparent of is in est vrai lorsque le reasoning lié est un grandparent of is in. |
| **DR-229 Is Grandparent of Holds** | Un is grandparent of paths est considéré comme un grandparent of holds si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « grandparent of is in » est activé. |
| **DR-230 Path Start Label** | Un is grandparent of paths : path start label est le subject label du upper lié. |
| **DR-231 Middle Label** | Un is grandparent of paths : middle label est le object label du upper lié. |
| **DR-232 Path End Label** | Un is grandparent of paths : path end label est le object label du lower lié. |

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
| **Individuals.EmptyBuildingCount** | agrégat | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | recherche | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formule | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.IsFriendOfAsSubjectCount** | agrégat | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | agrégat | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | agrégat | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | agrégat | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsFriendOfAsObjectCount** | agrégat | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | agrégat | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formule | `And(DomainRangeIsOn, Or(IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | formule | `And(SubclassIsOn, IsStudent)` |
| **Individuals.PersonClassIsIn** | recherche | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formule | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.TeacherClassIsIn** | recherche | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | formule | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | formule | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formule | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | formule | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formule | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formule | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formule | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.IsStatedBandstandAndIn** | formule | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | formule | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | formule | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | formule | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | formule | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | formule | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | formule | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | formule | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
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
| **Reasoning.IndividualsConclusionCount** | agrégat | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agrégat | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agrégat | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agrégat | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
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
| **Reasoning.IsSpouseOfLinksConclusionCount** | agrégat | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agrégat | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agrégat | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agrégat | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agrégat | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agrégat | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formule | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formule | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formule | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formule | `0` |
| **Reasoning.IsConsistent** | formule | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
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

---

> **RuleSpeak®** — la notation déclarative de règles métier créée par **Ronald G. Ross**, selon les conventions de **SBVR** — arrive bientôt. D’ici là, cette page présente la documentation habituelle. [www.RonRoss.info](https://www.RonRoss.info)
