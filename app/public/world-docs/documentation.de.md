# 📘 Effortless Open Worlds, with a rulebook underneath — Dokumentation

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Deklarative Geschäftsregeln, aus dem Regelbuch gerendert. Jede Aussage
> unten drückt eine Wahrheit der Geschäftsdomäne aus — sie ist weder eine
> Prozedur noch ein Imperativ. Die Formeln des Regelbuchs sind die einzige
> Quelle der Wahrheit; dieses Dokument ist ihre klarsprachliche Lesart.

## 1 Geschäftsvokabular

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Nach Priorität bestimmt: der Individual ID, wenn der Label leer ist; andernfalls der Label. | _The individual's label, or its id when it has none._ |
| Label | Ein definiertes Attribut. | _Its rdfs:label._ |
| Is Stated Bandstand | Ein definiertes Attribut. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Ein definiertes Attribut. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Ein definiertes Attribut. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Ein definiertes Attribut. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Ein definiertes Attribut. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Ein definiertes Attribut. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Ein definiertes Attribut. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Ein definiertes Attribut. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Ein definiertes Attribut. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Ein definiertes Attribut. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Ein definiertes Attribut. | _hasFavoriteColor._ |
| Has Grade Level | Ein definiertes Attribut. | _hasGradeLevel._ |
| Has Role | Ein definiertes Attribut. | _hasRole._ |
| House Number | Ein definiertes Attribut. | _houseNumber._ |
| Is Juggler | Ein definiertes Attribut. | _isJuggler._ |
| On Street | Ein definiertes Attribut. | _onStreet._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Wahr, wenn alles Folgende gilt: das Kennzeichen „Bandstand Class is in“ gesetzt ist und das Kennzeichen „Is Stated Bandstand“ gesetzt ist. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und der Attends As Object Count größer ist als 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class School is part of the ontology._ |
| Is School | Wahr, wenn alles Folgende gilt: das Kennzeichen „School Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated School“ gesetzt ist oder das Kennzeichen „Is School by Domain“ gesetzt ist. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Attends As Subject Count größer ist als 0; der Has Grade Level einen Wert hat; oder die Has Role einen Wert hat. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class Student is part of the ontology._ |
| Is Student | Wahr, wenn alles Folgende gilt: das Kennzeichen „Student Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Student“ gesetzt ist oder das Kennzeichen „Is Student by Domain“ gesetzt ist. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Aus dem zugehörigen Reasoning übernommen. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen und Subject is Student sind. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Wahr, wenn alles Folgende gilt: das Kennzeichen „Big School Class is in“ gesetzt ist und alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Big School Count mindestens die Big School Min Size ist. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen und Object is Big School sind. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Wahr, wenn alles Folgende gilt: das Kennzeichen „Big School Student Class is in“ gesetzt ist und der Big School Student Count größer ist als 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is School“ gesetzt ist. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class Building is part of the ontology._ |
| Is Building | Wahr, wenn alles Folgende gilt: das Kennzeichen „Building Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Building“ gesetzt ist oder das Kennzeichen „Is Building by Subclass“ gesetzt ist. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Wahr, wenn alles Folgende gilt: das Kennzeichen „Child At Home Class is in“ gesetzt ist und das Kennzeichen „Is Stated Child At Home“ gesetzt ist. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Child At Home Itself“ gesetzt ist. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Wahr, wenn der zugehörige Reasoning des Individual hat einen No Home Stated Class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Wahr, wenn alles Folgende gilt: das Kennzeichen „Has No Home Stated Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Has No Home Stated“ gesetzt ist oder das Kennzeichen „Is Has No Home Stated by Subclass“ gesetzt ist. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Die Anzahl der Has Home Links des Individual, die Home Holds haben. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Die Anzahl der Is Ancestor of Links des Individual, die ancestor of holds sind. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Die Anzahl der Is Friend of Links des Individual, die friend of holds sind. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Die Anzahl der Is Parent of Links des Individual, die parent of holds sind. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Die Anzahl der Is Sibling of Links des Individual, die sibling of holds sind. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Die Anzahl der Is Spouse of Links des Individual, die spouse of holds sind. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Die Anzahl der Is Ancestor of Links des Individual, die ancestor of holds sind. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Die Anzahl der Is Friend of Links des Individual, die friend of holds sind. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Die Anzahl der Is Parent of Links des Individual, die parent of holds sind. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Has Home As Subject Count größer ist als 0; der Is Ancestor of As Subject Count größer ist als 0; der Is Friend of As Subject Count größer ist als 0; der Is Parent of As Subject Count größer ist als 0; der Is Sibling of As Subject Count größer ist als 0; der Is Spouse of As Subject Count größer ist als 0; der Is Ancestor of As Object Count größer ist als 0; der Is Friend of As Object Count größer ist als 0; der Is Parent of As Object Count größer ist als 0; der Has Favorite Color einen Wert hat; oder der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Child At Home Itself“ gesetzt ist. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Wahr, wenn alles Folgende gilt: das Kennzeichen „Not a Parent Class is in“ gesetzt ist und das Kennzeichen „Is Not a Parent by Subclass“ gesetzt ist. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Has No Home Stated Itself“ gesetzt ist; das Kennzeichen „Is Not a Parent Itself“ gesetzt ist; oder das Kennzeichen „Is Student“ gesetzt ist. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class Person is part of the ontology._ |
| Is Person | Wahr, wenn alles Folgende gilt: das Kennzeichen „Person Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Person“ gesetzt ist; das Kennzeichen „Is Person by Domain“ gesetzt ist; oder das Kennzeichen „Is Person by Subclass“ gesetzt ist. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Die Anzahl der Has Home Links des Individual, die Home Holds haben. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und der Has No Home Stated Count 0 ist. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Wahr, wenn alles Folgende gilt: das Kennzeichen „Has No Home Stated Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Has No Home Stated Itself“ gesetzt ist oder das Kennzeichen „Is Has No Home Stated by Definition“ gesetzt ist. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Die Anzahl der Is Parent of Links des Individual, die parent of holds sind. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und der Not a Parent Count 0 ist. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Wahr, wenn alles Folgende gilt: das Kennzeichen „Not a Parent Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Not a Parent Itself“ gesetzt ist oder das Kennzeichen „Is Not a Parent by Definition“ gesetzt ist. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Has No Home Stated“ gesetzt ist und das Kennzeichen „Is Not a Parent“ gesetzt ist. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Wahr, wenn alles Folgende gilt: das Kennzeichen „Child At Home Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Child At Home Itself“ gesetzt ist oder das Kennzeichen „Is Child At Home by Definition“ gesetzt ist. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Wahr, wenn alles Folgende gilt: das Kennzeichen „Empty Building Class is in“ gesetzt ist und alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und der Empty Building Count 0 ist. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Die Anzahl der Has Home Links des Individual, die Home Holds haben. | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | Die Anzahl der Keeps House At Links des Individual, die House At Holds erfüllen. | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | Die Anzahl der Lives At Links des Individual, die At Holds erfüllen. | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | Die Anzahl der Parent Home Links des Individual, die Parent Home Holds sind. | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | Die Anzahl der Spouse Home Links des Individual, die Spouse Home Holds sind. | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Has Home As Object Count größer ist als 0; der Keeps House At As Object Count größer ist als 0; der Lives At As Object Count größer ist als 0; der Parent Home As Object Count größer ist als 0; der Spouse Home As Object Count größer ist als 0; der House Number einen Wert hat; oder der On Street einen Wert hat. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class House is part of the ontology._ |
| Is House | Wahr, wenn alles Folgende gilt: das Kennzeichen „House Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated House“ gesetzt ist oder das Kennzeichen „Is House by Domain“ gesetzt ist. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Wahr, wenn alles Folgende gilt: das Kennzeichen „Juggles Class is in“ gesetzt ist und alles Folgende gilt: der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat und der Is Juggler wahr ist. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Wahr, wenn der zugehörige Reasoning des Individual ist in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Wahr, wenn alles Folgende gilt: das Kennzeichen „Teacher Class is in“ gesetzt ist und das Kennzeichen „Is Stated Teacher“ gesetzt ist. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Bandstand“ gesetzt ist und das Kennzeichen „Is Stated Bandstand“ nicht gesetzt ist. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und das Kennzeichen „Is Stated Building“ nicht gesetzt ist. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Child At Home“ gesetzt ist und das Kennzeichen „Is Stated Child At Home“ nicht gesetzt ist. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Has No Home Stated“ gesetzt ist und das Kennzeichen „Is Stated Has No Home Stated“ nicht gesetzt ist. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is House“ gesetzt ist und das Kennzeichen „Is Stated House“ nicht gesetzt ist. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und das Kennzeichen „Is Stated Person“ nicht gesetzt ist. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und das Kennzeichen „Is Stated School“ nicht gesetzt ist. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Student“ gesetzt ist und das Kennzeichen „Is Stated Student“ nicht gesetzt ist. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Teacher“ gesetzt ist und das Kennzeichen „Is Stated Teacher“ nicht gesetzt ist. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Wahr, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Is House“ gesetzt ist; und das Kennzeichen „Is Person“ gesetzt ist. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Bandstand“ gesetzt ist und das Kennzeichen „Bandstand Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Building“ gesetzt ist und das Kennzeichen „Building Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Child At Home“ gesetzt ist und das Kennzeichen „Child At Home Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Has No Home Stated“ gesetzt ist und das Kennzeichen „Has No Home Stated Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated House“ gesetzt ist und das Kennzeichen „House Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Person“ gesetzt ist und das Kennzeichen „Person Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated School“ gesetzt ist und das Kennzeichen „School Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Student“ gesetzt ist und das Kennzeichen „Student Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated Teacher“ gesetzt ist und das Kennzeichen „Teacher Class is in“ gesetzt ist. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Bandstand Concluded“ gesetzt ist; das Kennzeichen „Is Big School“ gesetzt ist; das Kennzeichen „Is Big School Student“ gesetzt ist; das Kennzeichen „Is Building Concluded“ gesetzt ist; das Kennzeichen „Is Child At Home Concluded“ gesetzt ist; das Kennzeichen „Is Empty Building“ gesetzt ist; das Kennzeichen „Is Has No Home Stated Concluded“ gesetzt ist; das Kennzeichen „Is House Concluded“ gesetzt ist; das Kennzeichen „Is Juggles“ gesetzt ist; das Kennzeichen „Is Not a Parent“ gesetzt ist; das Kennzeichen „Is Person Concluded“ gesetzt ist; das Kennzeichen „Is School Concluded“ gesetzt ist; das Kennzeichen „Is Student Concluded“ gesetzt ist; und das Kennzeichen „Is Teacher Concluded“ gesetzt ist. | _How many conclusions are counted on this row._ |
| Contradiction Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is House and Person“ gesetzt ist; andernfalls 0. | _How many contradictions this row shows._ |
| Stated Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Stated Bandstand and in“ gesetzt ist; das Kennzeichen „Is Stated Building and in“ gesetzt ist; das Kennzeichen „Is Stated Child At Home and in“ gesetzt ist; das Kennzeichen „Is Stated Has No Home Stated and in“ gesetzt ist; das Kennzeichen „Is Stated House and in“ gesetzt ist; das Kennzeichen „Is Stated Person and in“ gesetzt ist; das Kennzeichen „Is Stated School and in“ gesetzt ist; das Kennzeichen „Is Stated Student and in“ gesetzt ist; das Kennzeichen „Is Stated Teacher and in“ gesetzt ist; der Has Favorite Color einen Wert hat; der Has Grade Level einen Wert hat; die Has Role einen Wert hat; der House Number einen Wert hat; der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat; und der On Street einen Wert hat. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is parent of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Is Stated As Inverse | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Wahr, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Wahr, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Wahr, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Child of Holds Reversed“ gesetzt ist und das Kennzeichen „Is Stated As Inverse“ nicht gesetzt ist. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Parent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Die Anzahl der mit dem Is Parent of Links verbundenen Is Spouse of Links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Wahr, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Is Parent of Holds“ gesetzt ist; und der Is Parent of Meets is Spouse of Count größer ist als 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Der Name des zugehörigen Subject des Is Parent of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Parent of Links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Concluded Reversed“ gesetzt ist und das Kennzeichen „Is Parent of is Concluded“ gesetzt ist. | _How many conclusions are counted on this row._ |
| Contradiction Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Parent of Clashes is Spouse of“ gesetzt ist; andernfalls 0. | _How many contradictions this row shows._ |
| Stated Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Stated and in“ gesetzt ist und das Kennzeichen „Is Parent of is Stated and in“ gesetzt ist. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is friend of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Wahr, wenn der zugehörige Reasoning des Is Friend of Links ist ein Friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Friend of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Friend of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Die Anzahl der mit dem Is Friend of Links verbundenen Is Friend of Links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Friend of Stated Here“ gesetzt ist oder der Is Friend of From is Friend of Links Reversed Count größer ist als 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Friend of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Friend of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Friend of Links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Friend of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Friend of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ has home “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Wahr, wenn der zugehörige Reasoning des Has Home Link hat einen Home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Has Home is in“ gesetzt ist. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | Wahr, wenn der zugehörige Reasoning des Has Home Link ist in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Has Home Link ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Has Home is in“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Has Home Link ist in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Has Home is in“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Has Home Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Has Home Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Has Home Link. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Has Home is in“ gesetzt ist. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Has Home is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Has Home is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is spouse of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist ein Spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Spouse of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Die Anzahl der mit dem Is Spouse of Links verbundenen Is Spouse of Links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Spouse of Stated Here“ gesetzt ist oder der Is Spouse of From is Spouse of Links Reversed Count größer ist als 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Spouse of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Spouse of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Spouse of Links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Spouse of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Spouse of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ lives at a parent's home “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | Wahr, wenn der zugehörige Reasoning des Parent Home Link ist in. | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Parent Home is in“ gesetzt ist. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | Die Anzahl der mit dem Parent Home Link verbundenen Parent Home Paths. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Parent Home Stated Here“ gesetzt ist oder der Parent Home From Parent Home Paths Count größer ist als 0. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Parent Home Link ist in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Parent Home Link ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Parent Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Parent Home Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Parent Home Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Parent Home Link. | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Parent Home is in“ gesetzt ist. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Parent Home is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Parent Home is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ lives at their spouse's home “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | Wahr, wenn der zugehörige Reasoning des Spouse Home Link ist in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Spouse Home is in“ gesetzt ist. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | Die Anzahl der mit dem Spouse Home Link verbundenen Spouse Home Paths. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Spouse Home Stated Here“ gesetzt ist oder der Spouse Home From Spouse Home Paths Count größer ist als 0. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | Wahr, wenn der zugehörige Reasoning des Spouse Home Link ist in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Spouse Home Link ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Spouse Home Link ist in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Spouse Home Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Spouse Home Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Spouse Home Link. | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Spouse Home is in“ gesetzt ist. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Spouse Home is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Spouse Home is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ attends “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Wahr, wenn der zugehörige Reasoning des Attends Link ist in. | _Whether attends is part of the ontology._ |
| Attends Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Wahr, wenn der zugehörige Subject des Attends Link ist ein Student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Wahr, wenn der zugehörige Object des Attends Link ist ein Big School. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Attends Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Attends Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Attends Link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Attends is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Attends is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is ancestor of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist ein Ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Die Anzahl der mit dem Is Ancestor of Links verbundenen Is Parent of Links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Ancestor of Stated Here“ gesetzt ist oder der Is Ancestor of From is Parent of Links Count größer ist als 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Ein definiertes Attribut. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Die Anzahl der mit dem Is Ancestor of Links verbundenen vw is ancestor of links closure where holds directly. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds Directly“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist und der Is Ancestor of Reach Count größer ist als 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Ancestor of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Ancestor of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Ancestor of Links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Ancestor of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Ancestor of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ keeps house at “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | Wahr, wenn der zugehörige Reasoning des Keeps House At Link ist in. | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Keeps House At is in“ gesetzt ist. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | Die Anzahl der mit dem Keeps House At Link verbundenen Has Home Links. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | Die Anzahl der mit dem Keeps House At Link verbundenen Spouse Home Links. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | Die Anzahl der mit dem Keeps House At Link verbundenen Spouse Home Paths. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Keeps House At Stated Here“ gesetzt ist; der Keeps House At From Has Home Links Count größer ist als 0; der Keeps House At From Spouse Home Links Count größer ist als 0; oder der Keeps House At From Spouse Home Paths Count größer ist als 0. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Keeps House At Link ist in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Keeps House At Link ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Keeps House At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Keeps House At Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Keeps House At Link. | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Keeps House At is in“ gesetzt ist. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Keeps House At is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Keeps House At is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is grandparent of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Wahr, wenn der zugehörige Reasoning des Is Grandparent of Links ist ein Grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Die Anzahl der mit dem Is Grandparent of Links verbundenen Is Grandparent of Paths. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Grandparent of Stated Here“ gesetzt ist oder der Is Grandparent of From is Grandparent of Paths Count größer ist als 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Grandparent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Grandparent of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Grandparent of Links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Grandparent of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Grandparent of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is sibling of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist ein Sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Sibling of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Die Anzahl der mit dem Is Sibling of Links verbundenen Is Sibling of Links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Sibling of Stated Here“ gesetzt ist oder der Is Sibling of From is Sibling of Links Reversed Count größer ist als 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Sibling of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Sibling of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Sibling of Links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Sibling of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Sibling of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ lives at “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Lives At Link ist in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Lives At is in“ gesetzt ist. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Die Anzahl der mit dem Lives At Link verbundenen Has Home Links. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | Die Anzahl der mit dem Lives At Link verbundenen Keeps House At Links. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | Die Anzahl der mit dem Lives At Link verbundenen Parent Home Links. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | Die Anzahl der mit dem Lives At Link verbundenen Parent Home Paths. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | Die Anzahl der mit dem Lives At Link verbundenen Spouse Home Links. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | Die Anzahl der mit dem Lives At Link verbundenen Spouse Home Paths. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Lives At Stated Here“ gesetzt ist; der Lives At From Has Home Links Count größer ist als 0; der Lives At From Keeps House At Links Count größer ist als 0; der Lives At From Parent Home Links Count größer ist als 0; der Lives At From Parent Home Paths Count größer ist als 0; der Lives At From Spouse Home Links Count größer ist als 0; oder der Lives At From Spouse Home Paths Count größer ist als 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Lives At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Lives At Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Lives At Link. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Lives At is in“ gesetzt ist. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Lives At is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Lives At is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ teaches at “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Wahr, wenn der zugehörige Reasoning des Teaches At Link ist in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches At is in“ gesetzt ist. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Die Anzahl der mit dem Teaches At Link verbundenen Teaches At Paths. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Teaches At Stated Here“ gesetzt ist oder der Teaches At From Teaches At Paths Count größer ist als 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Teaches At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Teaches At Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Teaches At Link. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches At is in“ gesetzt ist. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Teaches At is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Teaches At is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is classmate of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist ein Classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Classmate of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Die Anzahl der mit dem Is Classmate of Links verbundenen Is Classmate of Links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Classmate of Stated Here“ gesetzt ist oder der Is Classmate of From is Classmate of Links Reversed Count größer ist als 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Classmate of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Classmate of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Classmate of Links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Classmate of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Classmate of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ plays at “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Wahr, wenn der zugehörige Reasoning des Plays At Link ist in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Plays At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Plays At Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Plays At Link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Plays At is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Plays At is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ teaches “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Ein definiertes Attribut. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Wahr, wenn der zugehörige Reasoning des Teaches Link ist in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Teaches Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Teaches Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Teaches Link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Teaches is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Teaches is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Table** | Eine ERB Table wird durch Table Name identifiziert. | — |
| Table Name | Ein definiertes Attribut. | — |
| Ontology Role | Ein definiertes Attribut. | — |
| Ontology Label | Ein definiertes Attribut. | — |
| Rdfs Label | Ein definiertes Attribut. | — |
| Subject Field | Ein definiertes Attribut. | — |
| Object Field | Ein definiertes Attribut. | — |
| Value Field | Ein definiertes Attribut. | — |
| Stated Field | Ein definiertes Attribut. | — |
| Inverse Label | Ein definiertes Attribut. | — |
| Inverse Rdfs Label | Ein definiertes Attribut. | — |
| Inverse Stated Field | Ein definiertes Attribut. | — |
| Is Symmetric | Ein definiertes Attribut. | — |
| Is Transitive | Ein definiertes Attribut. | — |
| Is Functional | Ein definiertes Attribut. | — |
| Is Irreflexive | Ein definiertes Attribut. | — |
| Is Asymmetric | Ein definiertes Attribut. | — |
| Sub Property of | Ein definiertes Attribut. | — |
| Disjoint With | Ein definiertes Attribut. | — |
| Chain of | Ein definiertes Attribut. | — |
| Chain From | Ein definiertes Attribut. | — |
| Domain Class | Ein definiertes Attribut. | — |
| Range Class | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Field** | Ein ERB Field wird durch ERB Table identifiziert. | — |
| ERB Table | Ein definiertes Attribut. | — |
| Field Name | Ein definiertes Attribut. | — |
| Ontology Role | Ein definiertes Attribut. | — |
| Ontology Label | Ein definiertes Attribut. | — |
| Type of | Ein definiertes Attribut. | — |
| Rdfs Label | Ein definiertes Attribut. | — |
| Disjoint Classes | Ein definiertes Attribut. | — |
| Rows are Distinct | Ein definiertes Attribut. | — |
| Is Functional | Ein definiertes Attribut. | — |
| Is Symmetric | Ein definiertes Attribut. | — |
| Is Transitive | Ein definiertes Attribut. | — |
| Is Irreflexive | Ein definiertes Attribut. | — |
| Is Asymmetric | Ein definiertes Attribut. | — |
| Sub Property of | Ein definiertes Attribut. | — |
| Disjoint With | Ein definiertes Attribut. | — |
| Domain Class | Ein definiertes Attribut. | — |
| Range Class | Ein definiertes Attribut. | — |
| Intersection of | Ein definiertes Attribut. | — |
| On Property | Ein definiertes Attribut. | — |
| On Inverse | Ein definiertes Attribut. | — |
| Has Value | Ein definiertes Attribut. | — |
| Some Values From | Ein definiertes Attribut. | — |
| Min Count | Ein definiertes Attribut. | — |
| On Class | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Ein definiertes Attribut. | — |
| Predicate | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Object is Literal | Ein definiertes Attribut. | — |
| Datatype | Ein definiertes Attribut. | — |
| Turtle | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary** | Ein Vocabulary wird durch Label identifiziert. | — |
| Label | Ein definiertes Attribut. | — |
| Namespace | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary Link** | Ein Vocabulary Link wird durch Thing identifiziert. | — |
| Thing | Ein definiertes Attribut. | — |
| Property | Ein definiertes Attribut. | — |
| Relation | Ein definiertes Attribut. | — |
| Vocabulary | Ein definiertes Attribut. | — |
| Local Name | Ein definiertes Attribut. | — |
| Outside Label | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Ein definiertes Attribut. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Ein definiertes Attribut. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Ein definiertes Attribut. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Ein definiertes Attribut. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Ein definiertes Attribut. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Ein definiertes Attribut. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Ein definiertes Attribut. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Ein definiertes Attribut. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Ein definiertes Attribut. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Ein definiertes Attribut. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Ein definiertes Attribut. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Ein definiertes Attribut. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Ein definiertes Attribut. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Ein definiertes Attribut. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Ein definiertes Attribut. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Ein definiertes Attribut. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Ein definiertes Attribut. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Ein definiertes Attribut. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | Ein definiertes Attribut. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Ein definiertes Attribut. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | Ein definiertes Attribut. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Ein definiertes Attribut. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | Ein definiertes Attribut. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Ein definiertes Attribut. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Ein definiertes Attribut. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Ein definiertes Attribut. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Ein definiertes Attribut. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Ein definiertes Attribut. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Ein definiertes Attribut. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Ein definiertes Attribut. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Ein definiertes Attribut. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Ein definiertes Attribut. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Ein definiertes Attribut. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Ein definiertes Attribut. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Ein definiertes Attribut. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Ein definiertes Attribut. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Ein definiertes Attribut. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Ein definiertes Attribut. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Ein definiertes Attribut. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Ein definiertes Attribut. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Ein definiertes Attribut. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Ein definiertes Attribut. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Ein definiertes Attribut. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Berechnet als die Anzahl der Sekunden von der Clock Set At bis das aktuelle Datum und die aktuelle Uhrzeit mal der Clock Speed auf 0 Dezimalstellen gerundet Sekunden nach der Clock Instant, wenn alles Folgende gilt: das Kennzeichen „Clock is Running“ gesetzt ist und der Clock Set At einen Wert hat, andernfalls der Clock Instant, wenn der Clock Instant einen Wert hat, andernfalls kein Wert. ⚠︎ mechanisch <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Ein definiertes Attribut. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Attends Links. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Attends Links. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Has Home Links. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Has Home Links. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Individuals. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Die Gesamtsumme von Contradiction Count über die mit dem Reasoning verbundenen Individuals. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Individuals. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Ancestor of Links. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Ancestor of Links. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Classmate of Links. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Classmate of Links. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Friend of Links. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Friend of Links. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Grandparent of Links. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Grandparent of Links. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Parent of Links. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Die Gesamtsumme von Contradiction Count über die mit dem Reasoning verbundenen Is Parent of Links. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Parent of Links. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Sibling of Links. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Sibling of Links. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Spouse of Links. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Spouse of Links. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Keeps House At Links. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Keeps House At Links. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Lives At Links. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Lives At Links. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Parent Home Links. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Parent Home Links. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Plays At Links. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Plays At Links. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Spouse Home Links. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Spouse Home Links. | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Teaches At Links. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Teaches At Links. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Teaches Links. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Teaches Links. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Die Anzahl der Individuals des Reasoning, die bandstand sind. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Die Anzahl der Individuals des Reasoning, die big school sind. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Die Anzahl der Individuals des Reasoning, die big school student sind. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Die Anzahl der Individuals des Reasoning, die building sind. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Die Anzahl der Individuals des Reasoning, die child at home sind. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Die Anzahl der Individuals des Reasoning, die empty building sind. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Die Anzahl der Individuals des Reasoning, die has no home stated sind. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Die Anzahl der Individuals des Reasoning, die house sind. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Die Anzahl der Individuals des Reasoning, die juggles sind. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Die Anzahl der Individuals des Reasoning, die not a parent sind. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Die Anzahl der Individuals des Reasoning, die person sind. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Die Anzahl der Individuals des Reasoning, die school sind. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Die Anzahl der Individuals des Reasoning, die student sind. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Die Anzahl der Individuals des Reasoning, die teacher sind. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Berechnet als der Attends Links Stated Count plus der Has Home Links Stated Count plus der Individuals Stated Count plus der Is Ancestor of Links Stated Count plus der Is Classmate of Links Stated Count plus der Is Friend of Links Stated Count plus der Is Grandparent of Links Stated Count plus der Is Parent of Links Stated Count plus der Is Sibling of Links Stated Count plus der Is Spouse of Links Stated Count plus der Keeps House At Links Stated Count plus der Lives At Links Stated Count plus der Parent Home Links Stated Count plus der Plays At Links Stated Count plus der Spouse Home Links Stated Count plus der Teaches At Links Stated Count plus der Teaches Links Stated Count. | _How many facts are stated._ |
| Count of Conclusions | Berechnet als der Attends Links Conclusion Count plus der Has Home Links Conclusion Count plus der Individuals Conclusion Count plus der Is Ancestor of Links Conclusion Count plus der Is Classmate of Links Conclusion Count plus der Is Friend of Links Conclusion Count plus der Is Grandparent of Links Conclusion Count plus der Is Parent of Links Conclusion Count plus der Is Sibling of Links Conclusion Count plus der Is Spouse of Links Conclusion Count plus der Keeps House At Links Conclusion Count plus der Lives At Links Conclusion Count plus der Parent Home Links Conclusion Count plus der Plays At Links Conclusion Count plus der Spouse Home Links Conclusion Count plus der Teaches At Links Conclusion Count plus der Teaches Links Conclusion Count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Berechnet als der Individuals Contradiction Count plus der Is Parent of Links Contradiction Count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Berechnet als 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Wahr, wenn alles Folgende gilt: der Count of Contradictions 0 ist und der Count of Violations 0 ist. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | Berechnet als 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>Beispieldaten</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2027-01-01T04:40:27+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Berechnet als der Path Start Label, gefolgt von „ is grandparent of “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. | _The row in words._ |
| Upper | Ein definiertes Attribut. | _The row that makes isParentOf true._ |
| Lower | Ein definiertes Attribut. | _The row that makes isParentOf true._ |
| Path Start | Der Subject des zugehörigen Upper des Is Grandparent of Paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Der Object des zugehörigen Upper des Is Grandparent of Paths. | _Where the isParentOf fact ends._ |
| Lower Start | Der Subject des zugehörigen Lower des Is Grandparent of Paths. | _Where the isParentOf fact begins._ |
| Path End | Der Object des zugehörigen Lower des Is Grandparent of Paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Wahr, wenn der zugehörige Upper des Is Grandparent of Paths ist ein Parent of Holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower des Is Grandparent of Paths ist ein Parent of Holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Wahr, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist ein Grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | Der Subject Label des zugehörigen Upper des Is Grandparent of Paths. | _The name of the individual the path begins at._ |
| Middle Label | Der Object Label des zugehörigen Upper des Is Grandparent of Paths. | _The name of the individual the path passes through._ |
| Path End Label | Der Object Label des zugehörigen Lower des Is Grandparent of Paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | Berechnet als der Path Start Label, gefolgt von „ lives at their spouse's home “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. | _The row in words._ |
| Upper | Ein definiertes Attribut. | _The row that makes isSpouseOf true._ |
| Lower | Ein definiertes Attribut. | _The row that makes hasHome true._ |
| Path Start | Der Subject des zugehörigen Upper des Spouse Home Path. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | Der Object des zugehörigen Upper des Spouse Home Path. | _Where the isSpouseOf fact ends._ |
| Lower Start | Der Subject des zugehörigen Lower des Spouse Home Path. | _Where the hasHome fact begins._ |
| Path End | Der Object des zugehörigen Lower des Spouse Home Path. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Wahr, wenn der zugehörige Upper des Spouse Home Path ist ein Spouse of Holds. | _Whether the isSpouseOf fact holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower des Spouse Home Path hat einen Home Holds. | _Whether the hasHome fact holds._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Wahr, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Wahr, wenn der zugehörige Reasoning des Spouse Home Path ist on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Wahr, wenn der zugehörige Path Start des Spouse Home Path ist has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; das Kennzeichen „Lower Holds“ gesetzt ist; und das Kennzeichen „Start is Has No Home Stated“ gesetzt ist. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | Wahr, wenn der zugehörige Reasoning des Spouse Home Path ist in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Spouse Home is in“ gesetzt ist. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | Wahr, wenn der zugehörige Reasoning des Spouse Home Path ist in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Spouse Home Path ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Path Start nicht der Path End ist. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Spouse Home Path ist in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Path Start nicht der Path End ist. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Der Subject Label des zugehörigen Upper des Spouse Home Path. | _The name of the individual the path begins at._ |
| Middle Label | Der Object Label des zugehörigen Upper des Spouse Home Path. | _The name of the individual the path passes through._ |
| Path End Label | Der Object Label des zugehörigen Lower des Spouse Home Path. | _The name of the individual the path ends at._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | Berechnet als der Path Start Label, gefolgt von „ lives at a parent's home “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. | _The row in words._ |
| Upper | Ein definiertes Attribut. | _The row that makes isChildOf true._ |
| Lower | Ein definiertes Attribut. | _The row that makes keepsHouseAt true._ |
| Path Start | Der Object des zugehörigen Upper des Parent Home Path. | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | Der Subject des zugehörigen Upper des Parent Home Path. | _Where the isChildOf fact ends._ |
| Lower Start | Der Subject des zugehörigen Lower des Parent Home Path. | _Where the keepsHouseAt fact begins._ |
| Path End | Der Object des zugehörigen Lower des Parent Home Path. | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | Wahr, wenn der zugehörige Upper des Parent Home Path ist child of holds reversed. | _Whether the isChildOf fact holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower des Parent Home Path ist Keeps House At Holds. | _Whether the keepsHouseAt fact holds._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Wahr, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Wahr, wenn der zugehörige Reasoning des Parent Home Path ist on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Wahr, wenn der zugehörige Path Start des Parent Home Path ist eine Child At Home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; das Kennzeichen „Lower Holds“ gesetzt ist; und das Kennzeichen „Start is Child At Home“ gesetzt ist. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | Wahr, wenn der zugehörige Reasoning des Parent Home Path ist in. | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Parent Home is in“ gesetzt ist. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | Wahr, wenn der zugehörige Reasoning des Parent Home Path ist in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Parent Home Path ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Parent Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Path Start nicht der Path End ist. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Der Object Label des zugehörigen Upper des Parent Home Path. | _The name of the individual the path begins at._ |
| Middle Label | Der Subject Label des zugehörigen Upper des Parent Home Path. | _The name of the individual the path passes through._ |
| Path End Label | Der Object Label des zugehörigen Lower des Parent Home Path. | _The name of the individual the path ends at._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Berechnet als der Path Start Label, gefolgt von „ teaches at “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. | _The row in words._ |
| Upper | Ein definiertes Attribut. | _The row that makes teaches true._ |
| Lower | Ein definiertes Attribut. | _The row that makes attends true._ |
| Path Start | Der Subject des zugehörigen Upper des Teaches At Path. | _Where the path begins: who the teaches fact is said of._ |
| Middle | Der Object des zugehörigen Upper des Teaches At Path. | _Where the teaches fact ends._ |
| Lower Start | Der Subject des zugehörigen Lower des Teaches At Path. | _Where the attends fact begins._ |
| Path End | Der Object des zugehörigen Lower des Teaches At Path. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Wahr, wenn der zugehörige Upper des Teaches At Path ist Teaches Holds. | _Whether the teaches fact holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower des Teaches At Path ist Attends Holds. | _Whether the attends fact holds._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Wahr, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Wahr, wenn der zugehörige Reasoning des Teaches At Path ist on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Wahr, wenn der zugehörige Reasoning des Teaches At Path ist in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Teaches At is in“ gesetzt ist. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | Der Subject Label des zugehörigen Upper des Teaches At Path. | _The name of the individual the path begins at._ |
| Middle Label | Der Object Label des zugehörigen Upper des Teaches At Path. | _The name of the individual the path passes through._ |
| Path End Label | Der Object Label des zugehörigen Lower des Teaches At Path. | _The name of the individual the path ends at._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Ein definiertes Attribut. | _link (a property's fact) or class (a membership)._ |
| Term | Ein definiertes Attribut. | _The property or the class._ |
| Words | Ein definiertes Attribut. | _The term in words: its label where the ontology gives one._ |
| Table Name | Ein definiertes Attribut. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Ein definiertes Attribut. | _The field holding who the fact is said of._ |
| Object Field | Ein definiertes Attribut. | _The field holding what it links to; none for a class._ |
| Holds Field | Ein definiertes Attribut. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Ein definiertes Attribut. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Ein definiertes Attribut. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Ein definiertes Attribut. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Beispieldaten</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Ein definiertes Attribut. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | Ein definiertes Attribut. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Ein definiertes Attribut. | _The table whose rows can fail it._ |
| Subject Field | Ein definiertes Attribut. | _The field holding the first individual._ |
| Object Field | Ein definiertes Attribut. | _The field holding the second; none for classes._ |
| Flag Field | Ein definiertes Attribut. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Beispieldaten</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | Ein definiertes Attribut. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | Ein definiertes Attribut. | _The class._ |
| Terms | Ein definiertes Attribut. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | Ein definiertes Attribut. | _The table whose rows say it._ |
| Flag Field | Ein definiertes Attribut. | _The yes/no field that is TRUE on a row that says it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Ein definiertes Attribut. | _What it says._ |
| Why | Ein definiertes Attribut. | _Why no formula reads it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Ein definiertes Attribut. | _The class in words._ |
| Intersection of | Ein definiertes Attribut. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Ein definiertes Attribut. | _The property the definition asks about._ |
| On Inverse | Ein definiertes Attribut. | _TRUE when the property is read backwards._ |
| Has Value | Ein definiertes Attribut. | _The value, or the individual, the property must have._ |
| Some Values From | Ein definiertes Attribut. | _The class at least one of the property's values must be of._ |
| Min Count | Ein definiertes Attribut. | _The least number of the property's values._ |
| Min Count From | Ein definiertes Attribut. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Ein definiertes Attribut. | _The class the counted values must be of._ |
| Max Count | Ein definiertes Attribut. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Ein definiertes Attribut. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Ein definiertes Attribut. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Ein definiertes Attribut. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Ein definiertes Attribut. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Ein definiertes Attribut. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | Ein definiertes Attribut. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | Ein definiertes Attribut. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>Beispieldaten</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 Faktentypen

- ein **Is Parent of Links** kann auf ein **Individual** verweisen
- ein **Is Friend of Links** kann auf ein **Individual** verweisen
- ein **Has Home Link** kann auf ein **Individual** verweisen
- ein **Is Spouse of Links** kann auf ein **Individual** verweisen
- ein **Parent Home Link** kann auf ein **Individual** verweisen
- ein **Spouse Home Link** kann auf ein **Individual** verweisen
- ein **Attends Link** kann auf ein **Individual** verweisen
- ein **Is Ancestor of Links** kann auf ein **Individual** verweisen
- ein **Keeps House At Link** kann auf ein **Individual** verweisen
- ein **Is Grandparent of Links** kann auf ein **Individual** verweisen
- ein **Is Sibling of Links** kann auf ein **Individual** verweisen
- ein **Lives At Link** kann auf ein **Individual** verweisen
- ein **Teaches At Link** kann auf ein **Individual** verweisen
- ein **Is Classmate of Links** kann auf ein **Individual** verweisen
- ein **Plays At Link** kann auf ein **Individual** verweisen
- ein **Teaches Link** kann auf ein **Individual** verweisen
- ein **Is Grandparent of Paths** kann auf ein **Is Parent of Links** verweisen
- ein **Spouse Home Path** kann auf ein **Is Spouse of Links** verweisen
- ein **Spouse Home Path** kann auf ein **Has Home Link** verweisen
- ein **Parent Home Path** kann auf ein **Is Parent of Links** verweisen
- ein **Parent Home Path** kann auf ein **Keeps House At Link** verweisen
- ein **Teaches At Path** kann auf ein **Teaches Link** verweisen
- ein **Teaches At Path** kann auf ein **Attends Link** verweisen

## 2b Erreichbarkeitsregeln

_Eine Erreichbarkeitsregel ist eine transitive Hülle: Beziehungen, die nicht nur
direkt, sondern über jede Kette derselben Beziehung gelten. Die direkt behaupteten
Kanten sind die einzige Quelle der Wahrheit; die abgeleiteten Kanten sind ihre notwendigen Folgen._

- **Is Ancestor of Closure** — ein Is Ancestor of Links ist von einem anderen über die Beziehung **is ancestor of** erreichbar
  wenn das zweite vom ersten über eine oder mehrere **is ancestor of**-Kanten erreicht werden kann
  (von seinem Subject zu seinem Object), sei es direkt behauptet oder transitiv erreicht.
  - Eine Kante ist **behauptet**, wenn sie direkt in Is Ancestor of Links existiert; sie ist **abgeleitet**,
    wenn keine direkte Kante sie ausspricht, sie aber aus einer Kette behaupteter Kanten folgt.
  - Die **Sprungdistanz** eines erreichbaren Paars ist die Länge der kürzesten solchen Kette
    (1 für eine direkt behauptete Kante).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Operative Regeln

_Noch keine operativen Regeln. Pflichtfelder und Fremdschlüssel implizieren automatisch
strukturelle `muss`-Regeln; um semantische Verpflichtungen (`muss` / `darf nicht` / `sollte`)
zu erklären, fügen Sie eine **Constraints**-Tabelle hinzu, deren Zeilen auf boolesche
berechnete Felder zeigen. Details im README des Werkzeugs._

## 4 Definitorische Regeln

_Alle Aussagen drücken Wahrheiten der Geschäftsdomäne aus; sie sind weder Prozeduren
noch Imperative. Statt „genau dann, wenn“ wird „nur dann, wenn“ verwendet, damit eine
einseitige Notwendigkeit nicht mit einer Äquivalenz verwechselt wird. Ein
**⚠︎ mechanisch**-Hinweis markiert eine Regel, deren deterministische Formulierung treu,
aber hölzern ist — ein Signal für eine optionale Umformulierung, kein Fehler._

| ID | Deklarative Regel |
|----|------------------|
| **DR-1 Name** | Das Feld „Name“ des Individual wird nach folgender Priorität bestimmt:<br>1. der Individual ID, wenn der Label leer ist;<br>2. andernfalls der Label. |
| **DR-2 Bandstand Class is in** | Ein Individual: Bandstand Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-3 Is Bandstand** | Ein Individual gilt als ein Bandstand, wenn alles Folgende gilt: das Kennzeichen „Bandstand Class is in“ gesetzt ist und das Kennzeichen „Is Stated Bandstand“ gesetzt ist. |
| **DR-4 Attends As Object Count** | Ein Individual: Attends As Object Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen. |
| **DR-5 Domain Range is on** | Ein Individual: Domain Range is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-6 Is School by Domain** | Ein Individual gilt als ein School by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und der Attends As Object Count größer ist als 0. |
| **DR-7 School Class is in** | Ein Individual: School Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-8 Is School** | Ein Individual gilt als ein School, wenn alles Folgende gilt: das Kennzeichen „School Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated School“ gesetzt ist oder das Kennzeichen „Is School by Domain“ gesetzt ist. |
| **DR-9 Attends As Subject Count** | Ein Individual: Attends As Subject Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen. |
| **DR-10 Is Student by Domain** | Ein Individual gilt als ein Student by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Attends As Subject Count größer ist als 0; der Has Grade Level einen Wert hat; oder die Has Role einen Wert hat. |
| **DR-11 Student Class is in** | Ein Individual: Student Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-12 Is Student** | Ein Individual gilt als ein Student, wenn alles Folgende gilt: das Kennzeichen „Student Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Student“ gesetzt ist oder das Kennzeichen „Is Student by Domain“ gesetzt ist. |
| **DR-13 Big School Min Size** | Ein Individual: Big School Min Size — aus dem zugehörigen Reasoning übernommen. |
| **DR-14 Big School Count** | Ein Individual: Big School Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen und Subject is Student sind. |
| **DR-15 Big School Class is in** | Ein Individual: Big School Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-16 Is Big School** | Ein Individual gilt als ein Big School, wenn alles Folgende gilt: das Kennzeichen „Big School Class is in“ gesetzt ist und alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Big School Count mindestens die Big School Min Size ist. |
| **DR-17 Big School Student Count** | Ein Individual: Big School Student Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen und Object is Big School sind. |
| **DR-18 Big School Student Class is in** | Ein Individual: Big School Student Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-19 Is Big School Student** | Ein Individual gilt als ein Big School Student, wenn alles Folgende gilt: das Kennzeichen „Big School Student Class is in“ gesetzt ist und der Big School Student Count größer ist als 0. |
| **DR-20 Subclass is on** | Ein Individual: Subclass is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-21 Is Building by Subclass** | Ein Individual gilt als ein Building by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is School“ gesetzt ist. |
| **DR-22 Building Class is in** | Ein Individual: Building Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-23 Is Building** | Ein Individual gilt als building, wenn alles Folgende gilt: das Kennzeichen „Building Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Building“ gesetzt ist oder das Kennzeichen „Is Building by Subclass“ gesetzt ist. |
| **DR-24 Child At Home Class is in** | Ein Individual: Child At Home Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-25 Is Child At Home Itself** | Ein Individual gilt als ein Child At Home Itself, wenn alles Folgende gilt: das Kennzeichen „Child At Home Class is in“ gesetzt ist und das Kennzeichen „Is Stated Child At Home“ gesetzt ist. |
| **DR-26 Is Has No Home Stated by Subclass** | Ein Individual gilt als ein Has No Home Stated by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Child At Home Itself“ gesetzt ist. |
| **DR-27 Has No Home Stated Class is in** | Ein Individual: Has No Home Stated Class is in ist wahr, wenn der zugehörige Reasoning des Individual hat einen No Home Stated Class is in. |
| **DR-28 Is Has No Home Stated Itself** | Ein Individual gilt als ein Has No Home Stated Itself, wenn alles Folgende gilt: das Kennzeichen „Has No Home Stated Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Has No Home Stated“ gesetzt ist oder das Kennzeichen „Is Has No Home Stated by Subclass“ gesetzt ist. |
| **DR-29 Has Home As Subject Count** | Ein Individual: Has Home As Subject Count ist die Anzahl der Has Home Links des Individual, die Home Holds haben. |
| **DR-30 Is Ancestor of As Subject Count** | Ein Individual: Is Ancestor of As Subject Count ist die Anzahl der Is Ancestor of Links des Individual, die ancestor of holds sind. |
| **DR-31 Is Friend of As Subject Count** | Ein Individual: Is Friend of As Subject Count ist die Anzahl der Is Friend of Links des Individual, die friend of holds sind. |
| **DR-32 Is Parent of As Subject Count** | Ein Individual: Is Parent of As Subject Count ist die Anzahl der Is Parent of Links des Individual, die parent of holds sind. |
| **DR-33 Is Sibling of As Subject Count** | Ein Individual: Is Sibling of As Subject Count ist die Anzahl der Is Sibling of Links des Individual, die sibling of holds sind. |
| **DR-34 Is Spouse of As Subject Count** | Ein Individual: Is Spouse of As Subject Count ist die Anzahl der Is Spouse of Links des Individual, die spouse of holds sind. |
| **DR-35 Is Ancestor of As Object Count** | Ein Individual: Is Ancestor of As Object Count ist die Anzahl der Is Ancestor of Links des Individual, die ancestor of holds sind. |
| **DR-36 Is Friend of As Object Count** | Ein Individual: Is Friend of As Object Count ist die Anzahl der Is Friend of Links des Individual, die friend of holds sind. |
| **DR-37 Is Parent of As Object Count** | Ein Individual: Is Parent of As Object Count ist die Anzahl der Is Parent of Links des Individual, die parent of holds sind. |
| **DR-38 Is Person by Domain** | Ein Individual gilt als ein Person by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Has Home As Subject Count größer ist als 0; der Is Ancestor of As Subject Count größer ist als 0; der Is Friend of As Subject Count größer ist als 0; der Is Parent of As Subject Count größer ist als 0; der Is Sibling of As Subject Count größer ist als 0; der Is Spouse of As Subject Count größer ist als 0; der Is Ancestor of As Object Count größer ist als 0; der Is Friend of As Object Count größer ist als 0; der Is Parent of As Object Count größer ist als 0; der Has Favorite Color einen Wert hat; oder der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat. |
| **DR-39 Is Not a Parent by Subclass** | Ein Individual gilt als ein Not a Parent by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Child At Home Itself“ gesetzt ist. |
| **DR-40 Not a Parent Class is in** | Ein Individual: Not a Parent Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-41 Is Not a Parent Itself** | Ein Individual gilt als ein Not a Parent Itself, wenn alles Folgende gilt: das Kennzeichen „Not a Parent Class is in“ gesetzt ist und das Kennzeichen „Is Not a Parent by Subclass“ gesetzt ist. |
| **DR-42 Is Person by Subclass** | Ein Individual gilt als ein Person by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Has No Home Stated Itself“ gesetzt ist; das Kennzeichen „Is Not a Parent Itself“ gesetzt ist; oder das Kennzeichen „Is Student“ gesetzt ist. |
| **DR-43 Person Class is in** | Ein Individual: Person Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-44 Is Person** | Ein Individual gilt als ein Person, wenn alles Folgende gilt: das Kennzeichen „Person Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Person“ gesetzt ist; das Kennzeichen „Is Person by Domain“ gesetzt ist; oder das Kennzeichen „Is Person by Subclass“ gesetzt ist. |
| **DR-45 Has No Home Stated Count** | Ein Individual: Has No Home Stated Count ist die Anzahl der Has Home Links des Individual, die Home Holds haben. |
| **DR-46 Is Has No Home Stated by Definition** | Ein Individual gilt als eine Has No Home Stated by Definition, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und der Has No Home Stated Count 0 ist. |
| **DR-47 Is Has No Home Stated** | Ein Individual gilt als has no home stated, wenn alles Folgende gilt: das Kennzeichen „Has No Home Stated Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Has No Home Stated Itself“ gesetzt ist oder das Kennzeichen „Is Has No Home Stated by Definition“ gesetzt ist. |
| **DR-48 Not a Parent Count** | Ein Individual: Not a Parent Count ist die Anzahl der Is Parent of Links des Individual, die parent of holds sind. |
| **DR-49 Is Not a Parent by Definition** | Ein Individual gilt als eine Not a Parent by Definition, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und der Not a Parent Count 0 ist. |
| **DR-50 Is Not a Parent** | Ein Individual gilt als ein Not a Parent, wenn alles Folgende gilt: das Kennzeichen „Not a Parent Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Not a Parent Itself“ gesetzt ist oder das Kennzeichen „Is Not a Parent by Definition“ gesetzt ist. |
| **DR-51 Is Child At Home by Definition** | Ein Individual gilt als eine Child At Home by Definition, wenn alles Folgende gilt: das Kennzeichen „Is Has No Home Stated“ gesetzt ist und das Kennzeichen „Is Not a Parent“ gesetzt ist. |
| **DR-52 Is Child At Home** | Ein Individual gilt als eine Child At Home, wenn alles Folgende gilt: das Kennzeichen „Child At Home Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Child At Home Itself“ gesetzt ist oder das Kennzeichen „Is Child At Home by Definition“ gesetzt ist. |
| **DR-53 Empty Building Count** | Ein Individual: Empty Building Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen. |
| **DR-54 Empty Building Class is in** | Ein Individual: Empty Building Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-55 Is Empty Building** | Ein Individual gilt als empty building, wenn alles Folgende gilt: das Kennzeichen „Empty Building Class is in“ gesetzt ist und alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und der Empty Building Count 0 ist. |
| **DR-56 Has Home As Object Count** | Ein Individual: Has Home As Object Count ist die Anzahl der Has Home Links des Individual, die Home Holds haben. |
| **DR-57 Keeps House At As Object Count** | Ein Individual: Keeps House At As Object Count ist die Anzahl der Keeps House At Links des Individual, die House At Holds erfüllen. |
| **DR-58 Lives At As Object Count** | Ein Individual: Lives At As Object Count ist die Anzahl der Lives At Links des Individual, die At Holds erfüllen. |
| **DR-59 Parent Home As Object Count** | Ein Individual: Parent Home As Object Count ist die Anzahl der Parent Home Links des Individual, die Parent Home Holds sind. |
| **DR-60 Spouse Home As Object Count** | Ein Individual: Spouse Home As Object Count ist die Anzahl der Spouse Home Links des Individual, die Spouse Home Holds sind. |
| **DR-61 Is House by Domain** | Ein Individual gilt als ein House by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Has Home As Object Count größer ist als 0; der Keeps House At As Object Count größer ist als 0; der Lives At As Object Count größer ist als 0; der Parent Home As Object Count größer ist als 0; der Spouse Home As Object Count größer ist als 0; der House Number einen Wert hat; oder der On Street einen Wert hat. |
| **DR-62 House Class is in** | Ein Individual: House Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-63 Is House** | Ein Individual gilt als eine House, wenn alles Folgende gilt: das Kennzeichen „House Class is in“ gesetzt ist und mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated House“ gesetzt ist oder das Kennzeichen „Is House by Domain“ gesetzt ist. |
| **DR-64 Juggles Class is in** | Ein Individual: Juggles Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-65 Is Juggles** | Ein Individual gilt als ein Juggles, wenn alles Folgende gilt: das Kennzeichen „Juggles Class is in“ gesetzt ist und alles Folgende gilt: der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat und der Is Juggler wahr ist. |
| **DR-66 Teacher Class is in** | Ein Individual: Teacher Class is in ist wahr, wenn der zugehörige Reasoning des Individual ist in. |
| **DR-67 Is Teacher** | Ein Individual gilt als ein Teacher, wenn alles Folgende gilt: das Kennzeichen „Teacher Class is in“ gesetzt ist und das Kennzeichen „Is Stated Teacher“ gesetzt ist. |
| **DR-68 Is Bandstand Concluded** | Ein Individual gilt als bandstand concluded, wenn alles Folgende gilt: das Kennzeichen „Is Bandstand“ gesetzt ist und das Kennzeichen „Is Stated Bandstand“ nicht gesetzt ist. |
| **DR-69 Is Building Concluded** | Ein Individual gilt als building concluded, wenn alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und das Kennzeichen „Is Stated Building“ nicht gesetzt ist. |
| **DR-70 Is Child At Home Concluded** | Ein Individual gilt als child at home concluded, wenn alles Folgende gilt: das Kennzeichen „Is Child At Home“ gesetzt ist und das Kennzeichen „Is Stated Child At Home“ nicht gesetzt ist. |
| **DR-71 Is Has No Home Stated Concluded** | Ein Individual gilt als has no home stated concluded, wenn alles Folgende gilt: das Kennzeichen „Is Has No Home Stated“ gesetzt ist und das Kennzeichen „Is Stated Has No Home Stated“ nicht gesetzt ist. |
| **DR-72 Is House Concluded** | Ein Individual gilt als house concluded, wenn alles Folgende gilt: das Kennzeichen „Is House“ gesetzt ist und das Kennzeichen „Is Stated House“ nicht gesetzt ist. |
| **DR-73 Is Person Concluded** | Ein Individual gilt als person concluded, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und das Kennzeichen „Is Stated Person“ nicht gesetzt ist. |
| **DR-74 Is School Concluded** | Ein Individual gilt als school concluded, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und das Kennzeichen „Is Stated School“ nicht gesetzt ist. |
| **DR-75 Is Student Concluded** | Ein Individual gilt als student concluded, wenn alles Folgende gilt: das Kennzeichen „Is Student“ gesetzt ist und das Kennzeichen „Is Stated Student“ nicht gesetzt ist. |
| **DR-76 Is Teacher Concluded** | Ein Individual gilt als teacher concluded, wenn alles Folgende gilt: das Kennzeichen „Is Teacher“ gesetzt ist und das Kennzeichen „Is Stated Teacher“ nicht gesetzt ist. |
| **DR-77 Disjoint is on** | Ein Individual: Disjoint is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-78 Is House and Person** | Ein Individual gilt als ein House and Person, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Is House“ gesetzt ist; und das Kennzeichen „Is Person“ gesetzt ist. |
| **DR-79 Is Stated Bandstand and in** | Ein Individual gilt als ein Stated Bandstand and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Bandstand“ gesetzt ist und das Kennzeichen „Bandstand Class is in“ gesetzt ist. |
| **DR-80 Is Stated Building and in** | Ein Individual gilt als ein Stated Building and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Building“ gesetzt ist und das Kennzeichen „Building Class is in“ gesetzt ist. |
| **DR-81 Is Stated Child At Home and in** | Ein Individual gilt als ein Stated Child At Home and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Child At Home“ gesetzt ist und das Kennzeichen „Child At Home Class is in“ gesetzt ist. |
| **DR-82 Is Stated Has No Home Stated and in** | Ein Individual gilt als ein Stated Has No Home Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Has No Home Stated“ gesetzt ist und das Kennzeichen „Has No Home Stated Class is in“ gesetzt ist. |
| **DR-83 Is Stated House and in** | Ein Individual gilt als ein Stated House and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated House“ gesetzt ist und das Kennzeichen „House Class is in“ gesetzt ist. |
| **DR-84 Is Stated Person and in** | Ein Individual gilt als ein Stated Person and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Person“ gesetzt ist und das Kennzeichen „Person Class is in“ gesetzt ist. |
| **DR-85 Is Stated School and in** | Ein Individual gilt als ein Stated School and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated School“ gesetzt ist und das Kennzeichen „School Class is in“ gesetzt ist. |
| **DR-86 Is Stated Student and in** | Ein Individual gilt als ein Stated Student and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Student“ gesetzt ist und das Kennzeichen „Student Class is in“ gesetzt ist. |
| **DR-87 Is Stated Teacher and in** | Ein Individual gilt als ein Stated Teacher and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated Teacher“ gesetzt ist und das Kennzeichen „Teacher Class is in“ gesetzt ist. |
| **DR-88 Conclusion Count** | Ein Individual: Conclusion Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Bandstand Concluded“ gesetzt ist; das Kennzeichen „Is Big School“ gesetzt ist; das Kennzeichen „Is Big School Student“ gesetzt ist; das Kennzeichen „Is Building Concluded“ gesetzt ist; das Kennzeichen „Is Child At Home Concluded“ gesetzt ist; das Kennzeichen „Is Empty Building“ gesetzt ist; das Kennzeichen „Is Has No Home Stated Concluded“ gesetzt ist; das Kennzeichen „Is House Concluded“ gesetzt ist; das Kennzeichen „Is Juggles“ gesetzt ist; das Kennzeichen „Is Not a Parent“ gesetzt ist; das Kennzeichen „Is Person Concluded“ gesetzt ist; das Kennzeichen „Is School Concluded“ gesetzt ist; das Kennzeichen „Is Student Concluded“ gesetzt ist; und das Kennzeichen „Is Teacher Concluded“ gesetzt ist. |
| **DR-89 Contradiction Count** | Das Feld „Contradiction Count“ des Individual wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is House and Person“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-90 Stated Count** | Ein Individual: Stated Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Stated Bandstand and in“ gesetzt ist; das Kennzeichen „Is Stated Building and in“ gesetzt ist; das Kennzeichen „Is Stated Child At Home and in“ gesetzt ist; das Kennzeichen „Is Stated Has No Home Stated and in“ gesetzt ist; das Kennzeichen „Is Stated House and in“ gesetzt ist; das Kennzeichen „Is Stated Person and in“ gesetzt ist; das Kennzeichen „Is Stated School and in“ gesetzt ist; das Kennzeichen „Is Stated Student and in“ gesetzt ist; das Kennzeichen „Is Stated Teacher and in“ gesetzt ist; der Has Favorite Color einen Wert hat; der Has Grade Level einen Wert hat; die Has Role einen Wert hat; der House Number einen Wert hat; der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat; und der On Street einen Wert hat. |
| **DR-91 Name** | Ein Is Parent of Links: Name wird berechnet als der Subject Label, gefolgt von „ is parent of “, gefolgt von der Object Label. |
| **DR-92 Is Child of is in** | Ein Is Parent of Links: Is Child of is in ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Child of is in. |
| **DR-93 Is Parent of is in** | Ein Is Parent of Links: Is Parent of is in ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Parent of is in. |
| **DR-94 Inverse is on** | Ein Is Parent of Links: Inverse is on ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. |
| **DR-95 Is Child of Holds Reversed** | Ein Is Parent of Links gilt als child of holds reversed, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. |
| **DR-96 Is Parent of Holds** | Ein Is Parent of Links gilt als ein Parent of Holds, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-97 Is Ancestor of is in** | Ein Is Parent of Links: Is Ancestor of is in ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Ancestor of is in. |
| **DR-98 Subproperty is on** | Ein Is Parent of Links: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. |
| **DR-99 Is Ancestor of Holds** | Ein Is Parent of Links gilt als ein Ancestor of Holds, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-100 Is Child of is Concluded Reversed** | Ein Is Parent of Links gilt als child of is concluded reversed, wenn alles Folgende gilt: das Kennzeichen „Is Child of Holds Reversed“ gesetzt ist und das Kennzeichen „Is Stated As Inverse“ nicht gesetzt ist. |
| **DR-101 Is Parent of is Concluded** | Ein Is Parent of Links gilt als parent of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Parent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-102 Is Parent of Meets is Spouse of Count** | Ein Is Parent of Links: Is Parent of Meets is Spouse of Count ist die Anzahl der mit dem Is Parent of Links verbundenen Is Spouse of Links. |
| **DR-103 Disjoint is on** | Ein Is Parent of Links: Disjoint is on ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. |
| **DR-104 Is Parent of Clashes is Spouse of** | Ein Is Parent of Links gilt als ein Parent of Clashes is Spouse of, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Is Parent of Holds“ gesetzt ist; und der Is Parent of Meets is Spouse of Count größer ist als 0. |
| **DR-105 Subject Label** | Ein Is Parent of Links: Subject Label ist der Name des zugehörigen Subject des Is Parent of Links. |
| **DR-106 Object Label** | Ein Is Parent of Links: Object Label ist der Name des zugehörigen Object des Is Parent of Links. |
| **DR-107 Is Child of is Stated and in** | Ein Is Parent of Links gilt als ein Child of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. |
| **DR-108 Is Parent of is Stated and in** | Ein Is Parent of Links gilt als ein Parent of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist. |
| **DR-109 Conclusion Count** | Ein Is Parent of Links: Conclusion Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Concluded Reversed“ gesetzt ist und das Kennzeichen „Is Parent of is Concluded“ gesetzt ist. |
| **DR-110 Contradiction Count** | Das Feld „Contradiction Count“ des Is Parent of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Parent of Clashes is Spouse of“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-111 Stated Count** | Ein Is Parent of Links: Stated Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Stated and in“ gesetzt ist und das Kennzeichen „Is Parent of is Stated and in“ gesetzt ist. |
| **DR-112 Name** | Ein Is Friend of Links: Name wird berechnet als der Subject Label, gefolgt von „ is friend of “, gefolgt von der Object Label. |
| **DR-113 Is Friend of is in** | Ein Is Friend of Links: Is Friend of is in ist wahr, wenn der zugehörige Reasoning des Is Friend of Links ist ein Friend of is in. |
| **DR-114 Is Friend of Stated Here** | Ein Is Friend of Links gilt als eine Friend of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. |
| **DR-115 Symmetric is on** | Ein Is Friend of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Friend of Links ist on. |
| **DR-116 Is Friend of Holds Reversed** | Ein Is Friend of Links gilt als friend of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Friend of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | Ein Is Friend of Links: Is Friend of From is Friend of Links Reversed Count ist die Anzahl der mit dem Is Friend of Links verbundenen Is Friend of Links. |
| **DR-118 Is Friend of Holds** | Ein Is Friend of Links gilt als ein Friend of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Friend of Stated Here“ gesetzt ist oder der Is Friend of From is Friend of Links Reversed Count größer ist als 0. |
| **DR-119 Is Friend of is Concluded** | Ein Is Friend of Links gilt als friend of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Friend of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-120 Subject Label** | Ein Is Friend of Links: Subject Label ist der Name des zugehörigen Subject des Is Friend of Links. |
| **DR-121 Object Label** | Ein Is Friend of Links: Object Label ist der Name des zugehörigen Object des Is Friend of Links. |
| **DR-122 Is Friend of is Stated and in** | Ein Is Friend of Links gilt als ein Friend of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. |
| **DR-123 Conclusion Count** | Das Feld „Conclusion Count“ des Is Friend of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Friend of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-124 Stated Count** | Das Feld „Stated Count“ des Is Friend of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Friend of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-125 Name** | Ein Has Home Link: Name wird berechnet als der Subject Label, gefolgt von „ has home “, gefolgt von der Object Label. |
| **DR-126 Has Home is in** | Ein Has Home Link: Has Home is in ist wahr, wenn der zugehörige Reasoning des Has Home Link hat einen Home is in. |
| **DR-127 Has Home Holds** | Ein Has Home Link gilt als über einen Home Holds verfügend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Has Home is in“ gesetzt ist. |
| **DR-128 Keeps House At is in** | Ein Has Home Link: Keeps House At is in ist wahr, wenn der zugehörige Reasoning des Has Home Link ist in. |
| **DR-129 Subproperty is on** | Ein Has Home Link: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Has Home Link ist on. |
| **DR-130 Keeps House At Holds** | Ein Has Home Link gilt als House At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Has Home is in“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-131 Lives At is in** | Ein Has Home Link: Lives At is in ist wahr, wenn der zugehörige Reasoning des Has Home Link ist in. |
| **DR-132 Lives At Holds** | Ein Has Home Link gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Has Home is in“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-133 Has Home is Concluded** | Ein Has Home Link gilt als über home is concluded verfügend, wenn alles Folgende gilt: das Kennzeichen „Has Home Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-134 Subject Label** | Ein Has Home Link: Subject Label ist der Name des zugehörigen Subject des Has Home Link. |
| **DR-135 Object Label** | Ein Has Home Link: Object Label ist der Name des zugehörigen Object des Has Home Link. |
| **DR-136 Has Home is Stated and in** | Ein Has Home Link gilt als über einen Home is Stated and in verfügend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Has Home is in“ gesetzt ist. |
| **DR-137 Conclusion Count** | Das Feld „Conclusion Count“ des Has Home Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Has Home is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-138 Stated Count** | Das Feld „Stated Count“ des Has Home Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Has Home is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-139 Name** | Ein Is Spouse of Links: Name wird berechnet als der Subject Label, gefolgt von „ is spouse of “, gefolgt von der Object Label. |
| **DR-140 Is Spouse of is in** | Ein Is Spouse of Links: Is Spouse of is in ist wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist ein Spouse of is in. |
| **DR-141 Is Spouse of Stated Here** | Ein Is Spouse of Links gilt als eine Spouse of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. |
| **DR-142 Symmetric is on** | Ein Is Spouse of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist on. |
| **DR-143 Is Spouse of Holds Reversed** | Ein Is Spouse of Links gilt als spouse of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Spouse of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | Ein Is Spouse of Links: Is Spouse of From is Spouse of Links Reversed Count ist die Anzahl der mit dem Is Spouse of Links verbundenen Is Spouse of Links. |
| **DR-145 Is Spouse of Holds** | Ein Is Spouse of Links gilt als ein Spouse of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Spouse of Stated Here“ gesetzt ist oder der Is Spouse of From is Spouse of Links Reversed Count größer ist als 0. |
| **DR-146 Is Spouse of is Concluded** | Ein Is Spouse of Links gilt als spouse of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Spouse of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-147 Subject Label** | Ein Is Spouse of Links: Subject Label ist der Name des zugehörigen Subject des Is Spouse of Links. |
| **DR-148 Object Label** | Ein Is Spouse of Links: Object Label ist der Name des zugehörigen Object des Is Spouse of Links. |
| **DR-149 Is Spouse of is Stated and in** | Ein Is Spouse of Links gilt als ein Spouse of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. |
| **DR-150 Conclusion Count** | Das Feld „Conclusion Count“ des Is Spouse of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Spouse of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-151 Stated Count** | Das Feld „Stated Count“ des Is Spouse of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Spouse of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-152 Name** | Ein Parent Home Link: Name wird berechnet als der Subject Label, gefolgt von „ lives at a parent's home “, gefolgt von der Object Label. |
| **DR-153 Parent Home is in** | Ein Parent Home Link: Parent Home is in ist wahr, wenn der zugehörige Reasoning des Parent Home Link ist in. |
| **DR-154 Parent Home Stated Here** | Ein Parent Home Link ist markiert als Parent Home Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Parent Home is in“ gesetzt ist. |
| **DR-155 Parent Home From Parent Home Paths Count** | Ein Parent Home Link: Parent Home From Parent Home Paths Count ist die Anzahl der mit dem Parent Home Link verbundenen Parent Home Paths. |
| **DR-156 Parent Home Holds** | Ein Parent Home Link ist markiert als Parent Home Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Parent Home Stated Here“ gesetzt ist oder der Parent Home From Parent Home Paths Count größer ist als 0. |
| **DR-157 Lives At is in** | Ein Parent Home Link: Lives At is in ist wahr, wenn der zugehörige Reasoning des Parent Home Link ist in. |
| **DR-158 Subproperty is on** | Ein Parent Home Link: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Parent Home Link ist on. |
| **DR-159 Lives At Holds** | Ein Parent Home Link gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Parent Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-160 Parent Home is Concluded** | Ein Parent Home Link ist markiert als Parent Home is Concluded, wenn alles Folgende gilt: das Kennzeichen „Parent Home Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-161 Subject Label** | Ein Parent Home Link: Subject Label ist der Name des zugehörigen Subject des Parent Home Link. |
| **DR-162 Object Label** | Ein Parent Home Link: Object Label ist der Name des zugehörigen Object des Parent Home Link. |
| **DR-163 Parent Home is Stated and in** | Ein Parent Home Link ist markiert als Parent Home is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Parent Home is in“ gesetzt ist. |
| **DR-164 Conclusion Count** | Das Feld „Conclusion Count“ des Parent Home Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Parent Home is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-165 Stated Count** | Das Feld „Stated Count“ des Parent Home Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Parent Home is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-166 Name** | Ein Spouse Home Link: Name wird berechnet als der Subject Label, gefolgt von „ lives at their spouse's home “, gefolgt von der Object Label. |
| **DR-167 Spouse Home is in** | Ein Spouse Home Link: Spouse Home is in ist wahr, wenn der zugehörige Reasoning des Spouse Home Link ist in. |
| **DR-168 Spouse Home Stated Here** | Ein Spouse Home Link ist markiert als Spouse Home Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Spouse Home is in“ gesetzt ist. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | Ein Spouse Home Link: Spouse Home From Spouse Home Paths Count ist die Anzahl der mit dem Spouse Home Link verbundenen Spouse Home Paths. |
| **DR-170 Spouse Home Holds** | Ein Spouse Home Link ist markiert als Spouse Home Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Spouse Home Stated Here“ gesetzt ist oder der Spouse Home From Spouse Home Paths Count größer ist als 0. |
| **DR-171 Keeps House At is in** | Ein Spouse Home Link: Keeps House At is in ist wahr, wenn der zugehörige Reasoning des Spouse Home Link ist in. |
| **DR-172 Subproperty is on** | Ein Spouse Home Link: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Spouse Home Link ist on. |
| **DR-173 Keeps House At Holds** | Ein Spouse Home Link gilt als House At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-174 Lives At is in** | Ein Spouse Home Link: Lives At is in ist wahr, wenn der zugehörige Reasoning des Spouse Home Link ist in. |
| **DR-175 Lives At Holds** | Ein Spouse Home Link gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-176 Spouse Home is Concluded** | Ein Spouse Home Link ist markiert als Spouse Home is Concluded, wenn alles Folgende gilt: das Kennzeichen „Spouse Home Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-177 Subject Label** | Ein Spouse Home Link: Subject Label ist der Name des zugehörigen Subject des Spouse Home Link. |
| **DR-178 Object Label** | Ein Spouse Home Link: Object Label ist der Name des zugehörigen Object des Spouse Home Link. |
| **DR-179 Spouse Home is Stated and in** | Ein Spouse Home Link ist markiert als Spouse Home is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Spouse Home is in“ gesetzt ist. |
| **DR-180 Conclusion Count** | Das Feld „Conclusion Count“ des Spouse Home Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Spouse Home is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-181 Stated Count** | Das Feld „Stated Count“ des Spouse Home Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Spouse Home is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-182 Name** | Ein Attends Link: Name wird berechnet als der Subject Label, gefolgt von „ attends “, gefolgt von der Object Label. |
| **DR-183 Attends is in** | Ein Attends Link: Attends is in ist wahr, wenn der zugehörige Reasoning des Attends Link ist in. |
| **DR-184 Attends Holds** | Ein Attends Link gilt als Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. |
| **DR-185 Subject is Student** | Ein Attends Link: Subject is Student ist wahr, wenn der zugehörige Subject des Attends Link ist ein Student. |
| **DR-186 Object is Big School** | Ein Attends Link: Object is Big School ist wahr, wenn der zugehörige Object des Attends Link ist ein Big School. |
| **DR-187 Attends is Concluded** | Ein Attends Link gilt als Is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Attends Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-188 Subject Label** | Ein Attends Link: Subject Label ist der Name des zugehörigen Subject des Attends Link. |
| **DR-189 Object Label** | Ein Attends Link: Object Label ist der Name des zugehörigen Object des Attends Link. |
| **DR-190 Attends is Stated and in** | Ein Attends Link gilt als Is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. |
| **DR-191 Conclusion Count** | Das Feld „Conclusion Count“ des Attends Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Attends is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-192 Stated Count** | Das Feld „Stated Count“ des Attends Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Attends is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-193 Name** | Ein Is Ancestor of Links: Name wird berechnet als der Subject Label, gefolgt von „ is ancestor of “, gefolgt von der Object Label. |
| **DR-194 Is Ancestor of is in** | Ein Is Ancestor of Links: Is Ancestor of is in ist wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist ein Ancestor of is in. |
| **DR-195 Is Ancestor of Stated Here** | Ein Is Ancestor of Links gilt als eine Ancestor of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | Ein Is Ancestor of Links: Is Ancestor of From is Parent of Links Count ist die Anzahl der mit dem Is Ancestor of Links verbundenen Is Parent of Links. |
| **DR-197 Holds Directly** | Ein Is Ancestor of Links gilt als Directly haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Ancestor of Stated Here“ gesetzt ist oder der Is Ancestor of From is Parent of Links Count größer ist als 0. |
| **DR-198 Is Ancestor of Reach Count** | Ein Is Ancestor of Links: Is Ancestor of Reach Count ist die Anzahl der mit dem Is Ancestor of Links verbundenen vw is ancestor of links closure where holds directly. |
| **DR-199 Transitive is on** | Ein Is Ancestor of Links: Transitive is on ist wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist on. |
| **DR-200 Is Ancestor of Holds** | Ein Is Ancestor of Links gilt als ein Ancestor of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds Directly“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist und der Is Ancestor of Reach Count größer ist als 0. |
| **DR-201 Is Ancestor of is Concluded** | Ein Is Ancestor of Links gilt als ancestor of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Ancestor of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-202 Subject Label** | Ein Is Ancestor of Links: Subject Label ist der Name des zugehörigen Subject des Is Ancestor of Links. |
| **DR-203 Object Label** | Ein Is Ancestor of Links: Object Label ist der Name des zugehörigen Object des Is Ancestor of Links. |
| **DR-204 Is Ancestor of is Stated and in** | Ein Is Ancestor of Links gilt als ein Ancestor of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. |
| **DR-205 Conclusion Count** | Das Feld „Conclusion Count“ des Is Ancestor of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Ancestor of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-206 Stated Count** | Das Feld „Stated Count“ des Is Ancestor of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Ancestor of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-207 Name** | Ein Keeps House At Link: Name wird berechnet als der Subject Label, gefolgt von „ keeps house at “, gefolgt von der Object Label. |
| **DR-208 Keeps House At is in** | Ein Keeps House At Link: Keeps House At is in ist wahr, wenn der zugehörige Reasoning des Keeps House At Link ist in. |
| **DR-209 Keeps House At Stated Here** | Ein Keeps House At Link gilt als House At Stated Here erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Keeps House At is in“ gesetzt ist. |
| **DR-210 Keeps House At From Has Home Links Count** | Ein Keeps House At Link: Keeps House At From Has Home Links Count ist die Anzahl der mit dem Keeps House At Link verbundenen Has Home Links. |
| **DR-211 Keeps House At From Spouse Home Links Count** | Ein Keeps House At Link: Keeps House At From Spouse Home Links Count ist die Anzahl der mit dem Keeps House At Link verbundenen Spouse Home Links. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | Ein Keeps House At Link: Keeps House At From Spouse Home Paths Count ist die Anzahl der mit dem Keeps House At Link verbundenen Spouse Home Paths. |
| **DR-213 Keeps House At Holds** | Ein Keeps House At Link gilt als House At Holds erfüllend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Keeps House At Stated Here“ gesetzt ist; der Keeps House At From Has Home Links Count größer ist als 0; der Keeps House At From Spouse Home Links Count größer ist als 0; oder der Keeps House At From Spouse Home Paths Count größer ist als 0. |
| **DR-214 Lives At is in** | Ein Keeps House At Link: Lives At is in ist wahr, wenn der zugehörige Reasoning des Keeps House At Link ist in. |
| **DR-215 Subproperty is on** | Ein Keeps House At Link: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Keeps House At Link ist on. |
| **DR-216 Lives At Holds** | Ein Keeps House At Link gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-217 Keeps House At is Concluded** | Ein Keeps House At Link gilt als House At is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Keeps House At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-218 Subject Label** | Ein Keeps House At Link: Subject Label ist der Name des zugehörigen Subject des Keeps House At Link. |
| **DR-219 Object Label** | Ein Keeps House At Link: Object Label ist der Name des zugehörigen Object des Keeps House At Link. |
| **DR-220 Keeps House At is Stated and in** | Ein Keeps House At Link gilt als House At is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Keeps House At is in“ gesetzt ist. |
| **DR-221 Conclusion Count** | Das Feld „Conclusion Count“ des Keeps House At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Keeps House At is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-222 Stated Count** | Das Feld „Stated Count“ des Keeps House At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Keeps House At is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-223 Name** | Ein Is Grandparent of Links: Name wird berechnet als der Subject Label, gefolgt von „ is grandparent of “, gefolgt von der Object Label. |
| **DR-224 Is Grandparent of is in** | Ein Is Grandparent of Links: Is Grandparent of is in ist wahr, wenn der zugehörige Reasoning des Is Grandparent of Links ist ein Grandparent of is in. |
| **DR-225 Is Grandparent of Stated Here** | Ein Is Grandparent of Links gilt als eine Grandparent of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | Ein Is Grandparent of Links: Is Grandparent of From is Grandparent of Paths Count ist die Anzahl der mit dem Is Grandparent of Links verbundenen Is Grandparent of Paths. |
| **DR-227 Is Grandparent of Holds** | Ein Is Grandparent of Links gilt als ein Grandparent of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Grandparent of Stated Here“ gesetzt ist oder der Is Grandparent of From is Grandparent of Paths Count größer ist als 0. |
| **DR-228 Is Grandparent of is Concluded** | Ein Is Grandparent of Links gilt als grandparent of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Grandparent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-229 Subject Label** | Ein Is Grandparent of Links: Subject Label ist der Name des zugehörigen Subject des Is Grandparent of Links. |
| **DR-230 Object Label** | Ein Is Grandparent of Links: Object Label ist der Name des zugehörigen Object des Is Grandparent of Links. |
| **DR-231 Is Grandparent of is Stated and in** | Ein Is Grandparent of Links gilt als ein Grandparent of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. |
| **DR-232 Conclusion Count** | Das Feld „Conclusion Count“ des Is Grandparent of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Grandparent of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-233 Stated Count** | Das Feld „Stated Count“ des Is Grandparent of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Grandparent of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-234 Name** | Ein Is Sibling of Links: Name wird berechnet als der Subject Label, gefolgt von „ is sibling of “, gefolgt von der Object Label. |
| **DR-235 Is Sibling of is in** | Ein Is Sibling of Links: Is Sibling of is in ist wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist ein Sibling of is in. |
| **DR-236 Is Sibling of Stated Here** | Ein Is Sibling of Links gilt als eine Sibling of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. |
| **DR-237 Symmetric is on** | Ein Is Sibling of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist on. |
| **DR-238 Is Sibling of Holds Reversed** | Ein Is Sibling of Links gilt als sibling of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Sibling of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | Ein Is Sibling of Links: Is Sibling of From is Sibling of Links Reversed Count ist die Anzahl der mit dem Is Sibling of Links verbundenen Is Sibling of Links. |
| **DR-240 Is Sibling of Holds** | Ein Is Sibling of Links gilt als ein Sibling of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Sibling of Stated Here“ gesetzt ist oder der Is Sibling of From is Sibling of Links Reversed Count größer ist als 0. |
| **DR-241 Is Sibling of is Concluded** | Ein Is Sibling of Links gilt als sibling of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Sibling of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-242 Subject Label** | Ein Is Sibling of Links: Subject Label ist der Name des zugehörigen Subject des Is Sibling of Links. |
| **DR-243 Object Label** | Ein Is Sibling of Links: Object Label ist der Name des zugehörigen Object des Is Sibling of Links. |
| **DR-244 Is Sibling of is Stated and in** | Ein Is Sibling of Links gilt als ein Sibling of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. |
| **DR-245 Conclusion Count** | Das Feld „Conclusion Count“ des Is Sibling of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Sibling of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-246 Stated Count** | Das Feld „Stated Count“ des Is Sibling of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Sibling of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-247 Name** | Ein Lives At Link: Name wird berechnet als der Subject Label, gefolgt von „ lives at “, gefolgt von der Object Label. |
| **DR-248 Lives At is in** | Ein Lives At Link: Lives At is in ist wahr, wenn der zugehörige Reasoning des Lives At Link ist in. |
| **DR-249 Lives At Stated Here** | Ein Lives At Link gilt als At Stated Here erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Lives At is in“ gesetzt ist. |
| **DR-250 Lives At From Has Home Links Count** | Ein Lives At Link: Lives At From Has Home Links Count ist die Anzahl der mit dem Lives At Link verbundenen Has Home Links. |
| **DR-251 Lives At From Keeps House At Links Count** | Ein Lives At Link: Lives At From Keeps House At Links Count ist die Anzahl der mit dem Lives At Link verbundenen Keeps House At Links. |
| **DR-252 Lives At From Parent Home Links Count** | Ein Lives At Link: Lives At From Parent Home Links Count ist die Anzahl der mit dem Lives At Link verbundenen Parent Home Links. |
| **DR-253 Lives At From Parent Home Paths Count** | Ein Lives At Link: Lives At From Parent Home Paths Count ist die Anzahl der mit dem Lives At Link verbundenen Parent Home Paths. |
| **DR-254 Lives At From Spouse Home Links Count** | Ein Lives At Link: Lives At From Spouse Home Links Count ist die Anzahl der mit dem Lives At Link verbundenen Spouse Home Links. |
| **DR-255 Lives At From Spouse Home Paths Count** | Ein Lives At Link: Lives At From Spouse Home Paths Count ist die Anzahl der mit dem Lives At Link verbundenen Spouse Home Paths. |
| **DR-256 Lives At Holds** | Ein Lives At Link gilt als At Holds erfüllend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Lives At Stated Here“ gesetzt ist; der Lives At From Has Home Links Count größer ist als 0; der Lives At From Keeps House At Links Count größer ist als 0; der Lives At From Parent Home Links Count größer ist als 0; der Lives At From Parent Home Paths Count größer ist als 0; der Lives At From Spouse Home Links Count größer ist als 0; oder der Lives At From Spouse Home Paths Count größer ist als 0. |
| **DR-257 Lives At is Concluded** | Ein Lives At Link gilt als At is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Lives At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-258 Subject Label** | Ein Lives At Link: Subject Label ist der Name des zugehörigen Subject des Lives At Link. |
| **DR-259 Object Label** | Ein Lives At Link: Object Label ist der Name des zugehörigen Object des Lives At Link. |
| **DR-260 Lives At is Stated and in** | Ein Lives At Link gilt als At is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Lives At is in“ gesetzt ist. |
| **DR-261 Conclusion Count** | Das Feld „Conclusion Count“ des Lives At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Lives At is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-262 Stated Count** | Das Feld „Stated Count“ des Lives At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Lives At is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-263 Name** | Ein Teaches At Link: Name wird berechnet als der Subject Label, gefolgt von „ teaches at “, gefolgt von der Object Label. |
| **DR-264 Teaches At is in** | Ein Teaches At Link: Teaches At is in ist wahr, wenn der zugehörige Reasoning des Teaches At Link ist in. |
| **DR-265 Teaches At Stated Here** | Ein Teaches At Link gilt als At Stated Here erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches At is in“ gesetzt ist. |
| **DR-266 Teaches At From Teaches At Paths Count** | Ein Teaches At Link: Teaches At From Teaches At Paths Count ist die Anzahl der mit dem Teaches At Link verbundenen Teaches At Paths. |
| **DR-267 Teaches At Holds** | Ein Teaches At Link gilt als At Holds erfüllend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Teaches At Stated Here“ gesetzt ist oder der Teaches At From Teaches At Paths Count größer ist als 0. |
| **DR-268 Teaches At is Concluded** | Ein Teaches At Link gilt als At is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Teaches At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-269 Subject Label** | Ein Teaches At Link: Subject Label ist der Name des zugehörigen Subject des Teaches At Link. |
| **DR-270 Object Label** | Ein Teaches At Link: Object Label ist der Name des zugehörigen Object des Teaches At Link. |
| **DR-271 Teaches At is Stated and in** | Ein Teaches At Link gilt als At is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches At is in“ gesetzt ist. |
| **DR-272 Conclusion Count** | Das Feld „Conclusion Count“ des Teaches At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Teaches At is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-273 Stated Count** | Das Feld „Stated Count“ des Teaches At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Teaches At is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-274 Name** | Ein Is Classmate of Links: Name wird berechnet als der Subject Label, gefolgt von „ is classmate of “, gefolgt von der Object Label. |
| **DR-275 Is Classmate of is in** | Ein Is Classmate of Links: Is Classmate of is in ist wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist ein Classmate of is in. |
| **DR-276 Is Classmate of Stated Here** | Ein Is Classmate of Links gilt als eine Classmate of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. |
| **DR-277 Symmetric is on** | Ein Is Classmate of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist on. |
| **DR-278 Is Classmate of Holds Reversed** | Ein Is Classmate of Links gilt als classmate of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Classmate of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | Ein Is Classmate of Links: Is Classmate of From is Classmate of Links Reversed Count ist die Anzahl der mit dem Is Classmate of Links verbundenen Is Classmate of Links. |
| **DR-280 Is Classmate of Holds** | Ein Is Classmate of Links gilt als ein Classmate of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Classmate of Stated Here“ gesetzt ist oder der Is Classmate of From is Classmate of Links Reversed Count größer ist als 0. |
| **DR-281 Is Classmate of is Concluded** | Ein Is Classmate of Links gilt als classmate of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Classmate of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-282 Subject Label** | Ein Is Classmate of Links: Subject Label ist der Name des zugehörigen Subject des Is Classmate of Links. |
| **DR-283 Object Label** | Ein Is Classmate of Links: Object Label ist der Name des zugehörigen Object des Is Classmate of Links. |
| **DR-284 Is Classmate of is Stated and in** | Ein Is Classmate of Links gilt als ein Classmate of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. |
| **DR-285 Conclusion Count** | Das Feld „Conclusion Count“ des Is Classmate of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Classmate of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-286 Stated Count** | Das Feld „Stated Count“ des Is Classmate of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Classmate of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-287 Name** | Ein Plays At Link: Name wird berechnet als der Subject Label, gefolgt von „ plays at “, gefolgt von der Object Label. |
| **DR-288 Plays At is in** | Ein Plays At Link: Plays At is in ist wahr, wenn der zugehörige Reasoning des Plays At Link ist in. |
| **DR-289 Plays At Holds** | Ein Plays At Link gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. |
| **DR-290 Plays At is Concluded** | Ein Plays At Link gilt als At is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Plays At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-291 Subject Label** | Ein Plays At Link: Subject Label ist der Name des zugehörigen Subject des Plays At Link. |
| **DR-292 Object Label** | Ein Plays At Link: Object Label ist der Name des zugehörigen Object des Plays At Link. |
| **DR-293 Plays At is Stated and in** | Ein Plays At Link gilt als At is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. |
| **DR-294 Conclusion Count** | Das Feld „Conclusion Count“ des Plays At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Plays At is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-295 Stated Count** | Das Feld „Stated Count“ des Plays At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Plays At is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-296 Name** | Ein Teaches Link: Name wird berechnet als der Subject Label, gefolgt von „ teaches “, gefolgt von der Object Label. |
| **DR-297 Teaches is in** | Ein Teaches Link: Teaches is in ist wahr, wenn der zugehörige Reasoning des Teaches Link ist in. |
| **DR-298 Teaches Holds** | Ein Teaches Link gilt als Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. |
| **DR-299 Teaches is Concluded** | Ein Teaches Link gilt als Is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Teaches Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-300 Subject Label** | Ein Teaches Link: Subject Label ist der Name des zugehörigen Subject des Teaches Link. |
| **DR-301 Object Label** | Ein Teaches Link: Object Label ist der Name des zugehörigen Object des Teaches Link. |
| **DR-302 Teaches is Stated and in** | Ein Teaches Link gilt als Is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. |
| **DR-303 Conclusion Count** | Das Feld „Conclusion Count“ des Teaches Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Teaches is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-304 Stated Count** | Das Feld „Stated Count“ des Teaches Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Teaches is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-305 World Now** | Ein Reasoning: World Now wird berechnet als die Anzahl der Sekunden von der Clock Set At bis das aktuelle Datum und die aktuelle Uhrzeit mal der Clock Speed auf 0 Dezimalstellen gerundet Sekunden nach der Clock Instant, wenn alles Folgende gilt: das Kennzeichen „Clock is Running“ gesetzt ist und der Clock Set At einen Wert hat, andernfalls der Clock Instant, wenn der Clock Instant einen Wert hat, andernfalls kein Wert. ⚠︎ mechanisch <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | Ein Reasoning: Attends Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Attends Links. |
| **DR-307 Attends Links Stated Count** | Ein Reasoning: Attends Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Attends Links. |
| **DR-308 Has Home Links Conclusion Count** | Ein Reasoning: Has Home Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Has Home Links. |
| **DR-309 Has Home Links Stated Count** | Ein Reasoning: Has Home Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Has Home Links. |
| **DR-310 Individuals Conclusion Count** | Ein Reasoning: Individuals Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Individuals. |
| **DR-311 Individuals Contradiction Count** | Ein Reasoning: Individuals Contradiction Count ist die Gesamtsumme von Contradiction Count über die mit dem Reasoning verbundenen Individuals. |
| **DR-312 Individuals Stated Count** | Ein Reasoning: Individuals Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Individuals. |
| **DR-313 Is Ancestor of Links Conclusion Count** | Ein Reasoning: Is Ancestor of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Ancestor of Links. |
| **DR-314 Is Ancestor of Links Stated Count** | Ein Reasoning: Is Ancestor of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Ancestor of Links. |
| **DR-315 Is Classmate of Links Conclusion Count** | Ein Reasoning: Is Classmate of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Classmate of Links. |
| **DR-316 Is Classmate of Links Stated Count** | Ein Reasoning: Is Classmate of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Classmate of Links. |
| **DR-317 Is Friend of Links Conclusion Count** | Ein Reasoning: Is Friend of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Friend of Links. |
| **DR-318 Is Friend of Links Stated Count** | Ein Reasoning: Is Friend of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Friend of Links. |
| **DR-319 Is Grandparent of Links Conclusion Count** | Ein Reasoning: Is Grandparent of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Grandparent of Links. |
| **DR-320 Is Grandparent of Links Stated Count** | Ein Reasoning: Is Grandparent of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Grandparent of Links. |
| **DR-321 Is Parent of Links Conclusion Count** | Ein Reasoning: Is Parent of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Parent of Links. |
| **DR-322 Is Parent of Links Contradiction Count** | Ein Reasoning: Is Parent of Links Contradiction Count ist die Gesamtsumme von Contradiction Count über die mit dem Reasoning verbundenen Is Parent of Links. |
| **DR-323 Is Parent of Links Stated Count** | Ein Reasoning: Is Parent of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Parent of Links. |
| **DR-324 Is Sibling of Links Conclusion Count** | Ein Reasoning: Is Sibling of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Sibling of Links. |
| **DR-325 Is Sibling of Links Stated Count** | Ein Reasoning: Is Sibling of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Sibling of Links. |
| **DR-326 Is Spouse of Links Conclusion Count** | Ein Reasoning: Is Spouse of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Spouse of Links. |
| **DR-327 Is Spouse of Links Stated Count** | Ein Reasoning: Is Spouse of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Spouse of Links. |
| **DR-328 Keeps House At Links Conclusion Count** | Ein Reasoning: Keeps House At Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Keeps House At Links. |
| **DR-329 Keeps House At Links Stated Count** | Ein Reasoning: Keeps House At Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Keeps House At Links. |
| **DR-330 Lives At Links Conclusion Count** | Ein Reasoning: Lives At Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Lives At Links. |
| **DR-331 Lives At Links Stated Count** | Ein Reasoning: Lives At Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Lives At Links. |
| **DR-332 Parent Home Links Conclusion Count** | Ein Reasoning: Parent Home Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Parent Home Links. |
| **DR-333 Parent Home Links Stated Count** | Ein Reasoning: Parent Home Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Parent Home Links. |
| **DR-334 Plays At Links Conclusion Count** | Ein Reasoning: Plays At Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Plays At Links. |
| **DR-335 Plays At Links Stated Count** | Ein Reasoning: Plays At Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Plays At Links. |
| **DR-336 Spouse Home Links Conclusion Count** | Ein Reasoning: Spouse Home Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Spouse Home Links. |
| **DR-337 Spouse Home Links Stated Count** | Ein Reasoning: Spouse Home Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Spouse Home Links. |
| **DR-338 Teaches At Links Conclusion Count** | Ein Reasoning: Teaches At Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Teaches At Links. |
| **DR-339 Teaches At Links Stated Count** | Ein Reasoning: Teaches At Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Teaches At Links. |
| **DR-340 Teaches Links Conclusion Count** | Ein Reasoning: Teaches Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Teaches Links. |
| **DR-341 Teaches Links Stated Count** | Ein Reasoning: Teaches Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Teaches Links. |
| **DR-342 Bandstand Member Count** | Ein Reasoning: Bandstand Member Count ist die Anzahl der Individuals des Reasoning, die bandstand sind. |
| **DR-343 Big School Member Count** | Ein Reasoning: Big School Member Count ist die Anzahl der Individuals des Reasoning, die big school sind. |
| **DR-344 Big School Student Member Count** | Ein Reasoning: Big School Student Member Count ist die Anzahl der Individuals des Reasoning, die big school student sind. |
| **DR-345 Building Member Count** | Ein Reasoning: Building Member Count ist die Anzahl der Individuals des Reasoning, die building sind. |
| **DR-346 Child At Home Member Count** | Ein Reasoning: Child At Home Member Count ist die Anzahl der Individuals des Reasoning, die child at home sind. |
| **DR-347 Empty Building Member Count** | Ein Reasoning: Empty Building Member Count ist die Anzahl der Individuals des Reasoning, die empty building sind. |
| **DR-348 Has No Home Stated Member Count** | Ein Reasoning: Has No Home Stated Member Count ist die Anzahl der Individuals des Reasoning, die has no home stated sind. |
| **DR-349 House Member Count** | Ein Reasoning: House Member Count ist die Anzahl der Individuals des Reasoning, die house sind. |
| **DR-350 Juggles Member Count** | Ein Reasoning: Juggles Member Count ist die Anzahl der Individuals des Reasoning, die juggles sind. |
| **DR-351 Not a Parent Member Count** | Ein Reasoning: Not a Parent Member Count ist die Anzahl der Individuals des Reasoning, die not a parent sind. |
| **DR-352 Person Member Count** | Ein Reasoning: Person Member Count ist die Anzahl der Individuals des Reasoning, die person sind. |
| **DR-353 School Member Count** | Ein Reasoning: School Member Count ist die Anzahl der Individuals des Reasoning, die school sind. |
| **DR-354 Student Member Count** | Ein Reasoning: Student Member Count ist die Anzahl der Individuals des Reasoning, die student sind. |
| **DR-355 Teacher Member Count** | Ein Reasoning: Teacher Member Count ist die Anzahl der Individuals des Reasoning, die teacher sind. |
| **DR-356 Count of Stated Facts** | Ein Reasoning: Count of Stated Facts wird berechnet als der Attends Links Stated Count plus der Has Home Links Stated Count plus der Individuals Stated Count plus der Is Ancestor of Links Stated Count plus der Is Classmate of Links Stated Count plus der Is Friend of Links Stated Count plus der Is Grandparent of Links Stated Count plus der Is Parent of Links Stated Count plus der Is Sibling of Links Stated Count plus der Is Spouse of Links Stated Count plus der Keeps House At Links Stated Count plus der Lives At Links Stated Count plus der Parent Home Links Stated Count plus der Plays At Links Stated Count plus der Spouse Home Links Stated Count plus der Teaches At Links Stated Count plus der Teaches Links Stated Count. |
| **DR-357 Count of Conclusions** | Ein Reasoning: Count of Conclusions wird berechnet als der Attends Links Conclusion Count plus der Has Home Links Conclusion Count plus der Individuals Conclusion Count plus der Is Ancestor of Links Conclusion Count plus der Is Classmate of Links Conclusion Count plus der Is Friend of Links Conclusion Count plus der Is Grandparent of Links Conclusion Count plus der Is Parent of Links Conclusion Count plus der Is Sibling of Links Conclusion Count plus der Is Spouse of Links Conclusion Count plus der Keeps House At Links Conclusion Count plus der Lives At Links Conclusion Count plus der Parent Home Links Conclusion Count plus der Plays At Links Conclusion Count plus der Spouse Home Links Conclusion Count plus der Teaches At Links Conclusion Count plus der Teaches Links Conclusion Count. |
| **DR-358 Count of Contradictions** | Ein Reasoning: Count of Contradictions wird berechnet als der Individuals Contradiction Count plus der Is Parent of Links Contradiction Count. |
| **DR-359 Count of Violations** | Ein Reasoning: Count of Violations wird berechnet als 0. |
| **DR-360 Is Consistent** | Ein Reasoning gilt als ein Consistent, wenn alles Folgende gilt: der Count of Contradictions 0 ist und der Count of Violations 0 ist. |
| **DR-361 Count of Unsatisfiable Classes** | Ein Reasoning: Count of Unsatisfiable Classes wird berechnet als 0. |
| **DR-362 Name** | Ein Is Grandparent of Paths: Name wird berechnet als der Path Start Label, gefolgt von „ is grandparent of “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. |
| **DR-363 Path Start** | Ein Is Grandparent of Paths: Path Start ist der Subject des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-364 Middle** | Ein Is Grandparent of Paths: Middle ist der Object des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-365 Lower Start** | Ein Is Grandparent of Paths: Lower Start ist der Subject des zugehörigen Lower des Is Grandparent of Paths. |
| **DR-366 Path End** | Ein Is Grandparent of Paths: Path End ist der Object des zugehörigen Lower des Is Grandparent of Paths. |
| **DR-367 Upper Holds** | Ein Is Grandparent of Paths: Upper Holds ist wahr, wenn der zugehörige Upper des Is Grandparent of Paths ist ein Parent of Holds. |
| **DR-368 Lower Holds** | Ein Is Grandparent of Paths: Lower Holds ist wahr, wenn der zugehörige Lower des Is Grandparent of Paths ist ein Parent of Holds. |
| **DR-369 Meets** | Ein Is Grandparent of Paths gilt als erfüllend, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. |
| **DR-370 Chain is on** | Ein Is Grandparent of Paths: Chain is on ist wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist on. |
| **DR-371 Holds** | Ein Is Grandparent of Paths gilt als haltend, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. |
| **DR-372 Is Grandparent of is in** | Ein Is Grandparent of Paths: Is Grandparent of is in ist wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist ein Grandparent of is in. |
| **DR-373 Is Grandparent of Holds** | Ein Is Grandparent of Paths gilt als ein Grandparent of Holds, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. |
| **DR-374 Path Start Label** | Ein Is Grandparent of Paths: Path Start Label ist der Subject Label des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-375 Middle Label** | Ein Is Grandparent of Paths: Middle Label ist der Object Label des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-376 Path End Label** | Ein Is Grandparent of Paths: Path End Label ist der Object Label des zugehörigen Lower des Is Grandparent of Paths. |
| **DR-377 Name** | Ein Spouse Home Path: Name wird berechnet als der Path Start Label, gefolgt von „ lives at their spouse's home “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. |
| **DR-378 Path Start** | Ein Spouse Home Path: Path Start ist der Subject des zugehörigen Upper des Spouse Home Path. |
| **DR-379 Middle** | Ein Spouse Home Path: Middle ist der Object des zugehörigen Upper des Spouse Home Path. |
| **DR-380 Lower Start** | Ein Spouse Home Path: Lower Start ist der Subject des zugehörigen Lower des Spouse Home Path. |
| **DR-381 Path End** | Ein Spouse Home Path: Path End ist der Object des zugehörigen Lower des Spouse Home Path. |
| **DR-382 Upper Holds** | Ein Spouse Home Path: Upper Holds ist wahr, wenn der zugehörige Upper des Spouse Home Path ist ein Spouse of Holds. |
| **DR-383 Lower Holds** | Ein Spouse Home Path: Lower Holds ist wahr, wenn der zugehörige Lower des Spouse Home Path hat einen Home Holds. |
| **DR-384 Meets** | Ein Spouse Home Path gilt als erfüllend, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. |
| **DR-385 Chain is on** | Ein Spouse Home Path: Chain is on ist wahr, wenn der zugehörige Reasoning des Spouse Home Path ist on. |
| **DR-386 Start is Has No Home Stated** | Ein Spouse Home Path: Start is Has No Home Stated ist wahr, wenn der zugehörige Path Start des Spouse Home Path ist has no home stated. |
| **DR-387 Holds** | Ein Spouse Home Path gilt als haltend, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; das Kennzeichen „Lower Holds“ gesetzt ist; und das Kennzeichen „Start is Has No Home Stated“ gesetzt ist. |
| **DR-388 Spouse Home is in** | Ein Spouse Home Path: Spouse Home is in ist wahr, wenn der zugehörige Reasoning des Spouse Home Path ist in. |
| **DR-389 Spouse Home Holds** | Ein Spouse Home Path ist markiert als Spouse Home Holds, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Spouse Home is in“ gesetzt ist. |
| **DR-390 Keeps House At is in** | Ein Spouse Home Path: Keeps House At is in ist wahr, wenn der zugehörige Reasoning des Spouse Home Path ist in. |
| **DR-391 Subproperty is on** | Ein Spouse Home Path: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Spouse Home Path ist on. |
| **DR-392 Keeps House At Holds** | Ein Spouse Home Path gilt als House At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Path Start nicht der Path End ist. |
| **DR-393 Lives At is in** | Ein Spouse Home Path: Lives At is in ist wahr, wenn der zugehörige Reasoning des Spouse Home Path ist in. |
| **DR-394 Lives At Holds** | Ein Spouse Home Path gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist; das Kennzeichen „Keeps House At is in“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Spouse Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Path Start nicht der Path End ist. |
| **DR-395 Path Start Label** | Ein Spouse Home Path: Path Start Label ist der Subject Label des zugehörigen Upper des Spouse Home Path. |
| **DR-396 Middle Label** | Ein Spouse Home Path: Middle Label ist der Object Label des zugehörigen Upper des Spouse Home Path. |
| **DR-397 Path End Label** | Ein Spouse Home Path: Path End Label ist der Object Label des zugehörigen Lower des Spouse Home Path. |
| **DR-398 Name** | Ein Parent Home Path: Name wird berechnet als der Path Start Label, gefolgt von „ lives at a parent's home “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. |
| **DR-399 Path Start** | Ein Parent Home Path: Path Start ist der Object des zugehörigen Upper des Parent Home Path. |
| **DR-400 Middle** | Ein Parent Home Path: Middle ist der Subject des zugehörigen Upper des Parent Home Path. |
| **DR-401 Lower Start** | Ein Parent Home Path: Lower Start ist der Subject des zugehörigen Lower des Parent Home Path. |
| **DR-402 Path End** | Ein Parent Home Path: Path End ist der Object des zugehörigen Lower des Parent Home Path. |
| **DR-403 Upper Holds** | Ein Parent Home Path: Upper Holds ist wahr, wenn der zugehörige Upper des Parent Home Path ist child of holds reversed. |
| **DR-404 Lower Holds** | Ein Parent Home Path: Lower Holds ist wahr, wenn der zugehörige Lower des Parent Home Path ist Keeps House At Holds. |
| **DR-405 Meets** | Ein Parent Home Path gilt als erfüllend, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. |
| **DR-406 Chain is on** | Ein Parent Home Path: Chain is on ist wahr, wenn der zugehörige Reasoning des Parent Home Path ist on. |
| **DR-407 Start is Child At Home** | Ein Parent Home Path: Start is Child At Home ist wahr, wenn der zugehörige Path Start des Parent Home Path ist eine Child At Home. |
| **DR-408 Holds** | Ein Parent Home Path gilt als haltend, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; das Kennzeichen „Lower Holds“ gesetzt ist; und das Kennzeichen „Start is Child At Home“ gesetzt ist. |
| **DR-409 Parent Home is in** | Ein Parent Home Path: Parent Home is in ist wahr, wenn der zugehörige Reasoning des Parent Home Path ist in. |
| **DR-410 Parent Home Holds** | Ein Parent Home Path ist markiert als Parent Home Holds, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Parent Home is in“ gesetzt ist. |
| **DR-411 Lives At is in** | Ein Parent Home Path: Lives At is in ist wahr, wenn der zugehörige Reasoning des Parent Home Path ist in. |
| **DR-412 Subproperty is on** | Ein Parent Home Path: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Parent Home Path ist on. |
| **DR-413 Lives At Holds** | Ein Parent Home Path gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist; das Kennzeichen „Lives At is in“ gesetzt ist; das Kennzeichen „Parent Home is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Path Start nicht der Path End ist. |
| **DR-414 Path Start Label** | Ein Parent Home Path: Path Start Label ist der Object Label des zugehörigen Upper des Parent Home Path. |
| **DR-415 Middle Label** | Ein Parent Home Path: Middle Label ist der Subject Label des zugehörigen Upper des Parent Home Path. |
| **DR-416 Path End Label** | Ein Parent Home Path: Path End Label ist der Object Label des zugehörigen Lower des Parent Home Path. |
| **DR-417 Name** | Ein Teaches At Path: Name wird berechnet als der Path Start Label, gefolgt von „ teaches at “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. |
| **DR-418 Path Start** | Ein Teaches At Path: Path Start ist der Subject des zugehörigen Upper des Teaches At Path. |
| **DR-419 Middle** | Ein Teaches At Path: Middle ist der Object des zugehörigen Upper des Teaches At Path. |
| **DR-420 Lower Start** | Ein Teaches At Path: Lower Start ist der Subject des zugehörigen Lower des Teaches At Path. |
| **DR-421 Path End** | Ein Teaches At Path: Path End ist der Object des zugehörigen Lower des Teaches At Path. |
| **DR-422 Upper Holds** | Ein Teaches At Path: Upper Holds ist wahr, wenn der zugehörige Upper des Teaches At Path ist Teaches Holds. |
| **DR-423 Lower Holds** | Ein Teaches At Path: Lower Holds ist wahr, wenn der zugehörige Lower des Teaches At Path ist Attends Holds. |
| **DR-424 Meets** | Ein Teaches At Path gilt als erfüllend, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. |
| **DR-425 Chain is on** | Ein Teaches At Path: Chain is on ist wahr, wenn der zugehörige Reasoning des Teaches At Path ist on. |
| **DR-426 Holds** | Ein Teaches At Path gilt als haltend, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. |
| **DR-427 Teaches At is in** | Ein Teaches At Path: Teaches At is in ist wahr, wenn der zugehörige Reasoning des Teaches At Path ist in. |
| **DR-428 Teaches At Holds** | Ein Teaches At Path gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Teaches At is in“ gesetzt ist. |
| **DR-429 Path Start Label** | Ein Teaches At Path: Path Start Label ist der Subject Label des zugehörigen Upper des Teaches At Path. |
| **DR-430 Middle Label** | Ein Teaches At Path: Middle Label ist der Object Label des zugehörigen Upper des Teaches At Path. |
| **DR-431 Path End Label** | Ein Teaches At Path: Path End Label ist der Object Label des zugehörigen Lower des Teaches At Path. |

## 5 Rückverfolgbarkeit zum Schema

_Die Ausdrucksspalte ist die Definition der Regel in Dokumentation-Notation —
dieselbe Logik, die das Regelbuch speichert, geschrieben für Fachleser._

| Schema-Element | Art | Ausdruck |
|----------------|------|------------|
| **Individuals.Name** | Formel | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | Nachschlagewert | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | Formel | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | Rollup | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | Nachschlagewert | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | Formel | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | Nachschlagewert | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | Formel | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | Rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | Formel | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | Nachschlagewert | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | Formel | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | Nachschlagewert | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | Rollup | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | Nachschlagewert | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | Formel | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | Rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | Nachschlagewert | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | Formel | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | Nachschlagewert | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | Formel | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | Nachschlagewert | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | Formel | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | Nachschlagewert | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | Formel | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | Formel | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | Nachschlagewert | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | Formel | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | Rollup | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | Rollup | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | Rollup | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | Rollup | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | Rollup | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | Rollup | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | Rollup | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | Rollup | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | Rollup | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | Formel | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | Formel | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | Nachschlagewert | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | Formel | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | Formel | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | Nachschlagewert | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | Formel | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | Rollup | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | Formel | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | Formel | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | Rollup | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | Formel | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | Formel | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | Formel | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | Formel | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | Rollup | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | Nachschlagewert | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | Formel | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | Rollup | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | Rollup | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | Rollup | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | Rollup | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | Rollup | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | Formel | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | Nachschlagewert | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | Formel | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | Nachschlagewert | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | Formel | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | Nachschlagewert | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | Formel | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | Formel | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | Formel | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | Formel | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | Formel | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | Formel | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | Formel | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | Formel | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | Formel | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | Formel | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | Nachschlagewert | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | Formel | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | Formel | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | Formel | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | Formel | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | Formel | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | Formel | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | Formel | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | Formel | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | Formel | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | Formel | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | Formel | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | Formel | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | Formel | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | Formel | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | Nachschlagewert | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | Formel | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | Formel | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | Formel | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | Formel | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | Formel | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | Rollup | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | Nachschlagewert | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | Formel | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | Formel | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | Formel | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | Formel | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | Formel | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | Formel | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | Formel | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | Formel | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | Formel | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | Rollup | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | Formel | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | Formel | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | Formel | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | Formel | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | Formel | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | Formel | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | Nachschlagewert | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | Formel | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | Nachschlagewert | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | Formel | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | Formel | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | Formel | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | Formel | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | Formel | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | Formel | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | Formel | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | Formel | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | Formel | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | Rollup | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | Formel | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | Formel | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | Formel | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | Formel | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | Formel | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | Formel | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | Nachschlagewert | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | Formel | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | Rollup | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | Formel | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | Formel | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | Formel | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | Formel | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | Formel | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | Formel | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | Formel | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | Nachschlagewert | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | Formel | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | Rollup | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | Formel | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | Nachschlagewert | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | Formel | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | Formel | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | Formel | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | Formel | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | Formel | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | Formel | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | Formel | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | Nachschlagewert | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | Formel | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | Nachschlagewert | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | Nachschlagewert | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | Formel | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | Formel | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | Formel | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | Formel | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | Formel | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | Formel | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | Rollup | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | Formel | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | Rollup | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | Nachschlagewert | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | Formel | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | Formel | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | Formel | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | Formel | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | Formel | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | Formel | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | Nachschlagewert | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | Formel | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | Rollup | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | Rollup | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | Rollup | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | Formel | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | Formel | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | Formel | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | Formel | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | Formel | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | Formel | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | Formel | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | Formel | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | Rollup | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | Formel | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | Formel | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | Formel | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | Formel | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | Formel | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | Formel | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | Formel | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | Formel | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | Rollup | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | Formel | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | Formel | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | Formel | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | Formel | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | Formel | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | Formel | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | Formel | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | Rollup | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | Rollup | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | Rollup | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | Rollup | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | Rollup | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | Rollup | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | Formel | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | Formel | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | Formel | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | Formel | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | Formel | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | Formel | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | Formel | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | Rollup | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | Formel | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | Formel | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | Formel | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | Formel | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | Formel | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | Formel | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | Formel | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | Formel | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | Rollup | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | Formel | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | Formel | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | Formel | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | Formel | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | Formel | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | Formel | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | Nachschlagewert | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | Formel | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | Formel | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | Formel | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | Formel | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | Formel | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | Formel | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | Nachschlagewert | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | Formel | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | Formel | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | Formel | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | Formel | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | Formel | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | Formel | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | Rollup | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | Rollup | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | Rollup | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | Rollup | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | Rollup | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | Rollup | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | Rollup | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | Rollup | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | Rollup | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | Rollup | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | Rollup | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | Rollup | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | Rollup | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | Rollup | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | Rollup | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | Rollup | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | Rollup | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | Rollup | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | Rollup | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | Rollup | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | Rollup | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | Rollup | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | Rollup | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | Rollup | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | Rollup | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | Rollup | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | Rollup | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | Rollup | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | Rollup | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | Rollup | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | Rollup | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | Rollup | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | Rollup | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | Rollup | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | Rollup | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | Rollup | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | Formel | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | Formel | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | Formel | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | Formel | `0` |
| **Reasoning.IsConsistent** | Formel | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | Formel | `0` |
| **IsGrandparentOfPaths.Name** | Formel | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | Nachschlagewert | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | Nachschlagewert | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | Nachschlagewert | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | Nachschlagewert | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | Nachschlagewert | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | Nachschlagewert | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | Formel | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | Nachschlagewert | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | Formel | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | Formel | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | Formel | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | Nachschlagewert | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | Nachschlagewert | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | Nachschlagewert | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | Nachschlagewert | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | Nachschlagewert | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | Nachschlagewert | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | Formel | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | Nachschlagewert | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | Nachschlagewert | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | Formel | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | Nachschlagewert | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | Formel | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | Nachschlagewert | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | Formel | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | Formel | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | Nachschlagewert | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | Nachschlagewert | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | Nachschlagewert | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | Formel | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | Nachschlagewert | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | Nachschlagewert | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | Nachschlagewert | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | Nachschlagewert | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | Nachschlagewert | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | Nachschlagewert | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | Formel | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | Nachschlagewert | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | Nachschlagewert | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | Formel | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | Nachschlagewert | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | Formel | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | Formel | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | Nachschlagewert | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | Formel | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | Nachschlagewert | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | Nachschlagewert | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | Nachschlagewert | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | Nachschlagewert | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | Nachschlagewert | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | Nachschlagewert | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | Formel | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | Nachschlagewert | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | Formel | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | Nachschlagewert | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | Formel | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | Nachschlagewert | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | Nachschlagewert | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | Nachschlagewert | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — die von **Ronald G. Ross** geschaffene deklarative Geschäftsregel-Notation nach den Konventionen von **SBVR** — kommt bald. Bis dahin zeigt diese Seite die reguläre Dokumentation. [www.RonRoss.info](https://www.RonRoss.info)
