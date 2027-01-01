# 📘 Effortless Open Worlds, with a rulebook underneath — Documentatie

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Declaratieve bedrijfsregels, gegenereerd uit het regelboek. Elke uitspraak
> drukt een waarheid van het bedrijfsdomein uit — het is geen procedure en geen
> imperatief. De formules van het regelboek zijn de enige bron van waarheid;
> dit document is hun lezing in klare taal.

## 1 Bedrijfsvocabulaire

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Bepaald op prioriteit: de individual ID als de label leeg is; in alle andere gevallen de label. | _The individual's label, or its id when it has none._ |
| Label | Een gedefinieerd attribuut. | _Its rdfs:label._ |
| Is Stated Bandstand | Een gedefinieerd attribuut. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Een gedefinieerd attribuut. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Een gedefinieerd attribuut. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Een gedefinieerd attribuut. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Een gedefinieerd attribuut. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Een gedefinieerd attribuut. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Een gedefinieerd attribuut. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Een gedefinieerd attribuut. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Een gedefinieerd attribuut. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Een gedefinieerd attribuut. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Een gedefinieerd attribuut. | _hasFavoriteColor._ |
| Has Grade Level | Een gedefinieerd attribuut. | _hasGradeLevel._ |
| Has Role | Een gedefinieerd attribuut. | _hasRole._ |
| House Number | Een gedefinieerd attribuut. | _houseNumber._ |
| Is Juggler | Een gedefinieerd attribuut. | _isJuggler._ |
| On Street | Een gedefinieerd attribuut. | _onStreet._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Waar wanneer al het volgende geldt: de vlag ‘bandstand class is in’ is gezet en de vlag ‘stated bandstand’ is gezet. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Het aantal attends links van de individual dat voldoen aan: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en de attends as object count groter is dan 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class School is part of the ontology._ |
| Is School | Waar wanneer al het volgende geldt: de vlag ‘school class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated school’ is gezet of de vlag ‘school by domain’ is gezet. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Het aantal attends links van de individual dat voldoen aan: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de attends as subject count groter is dan 0; de has grade level een waarde heeft; of de has role een waarde heeft. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class Student is part of the ontology._ |
| Is Student | Waar wanneer al het volgende geldt: de vlag ‘student class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated student’ is gezet of de vlag ‘student by domain’ is gezet. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Overgenomen van de gekoppelde reasoning. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Het aantal attends links van de individual dat voldoen aan: holds en subject is student zijn. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Waar wanneer al het volgende geldt: de vlag ‘big school class is in’ is gezet en al het volgende geldt: de vlag ‘school’ is gezet en de big school count ten minste de big school min size is. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Het aantal attends links van de individual dat voldoen aan: holds en object is big school zijn. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Waar wanneer al het volgende geldt: de vlag ‘big school student class is in’ is gezet en de big school student count groter is dan 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘school’ is gezet. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class Building is part of the ontology._ |
| Is Building | Waar wanneer al het volgende geldt: de vlag ‘building class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated building’ is gezet of de vlag ‘building by subclass’ is gezet. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Waar wanneer al het volgende geldt: de vlag ‘child at home class is in’ is gezet en de vlag ‘stated child at home’ is gezet. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘child at home itself’ is gezet. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Waar wanneer de gekoppelde reasoning heeft een no home stated class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Waar wanneer al het volgende geldt: de vlag ‘no home stated class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated has no home stated’ is gezet of de vlag ‘has no home stated by subclass’ is gezet. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Het aantal has home links van de individual dat home holds hebben. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Het aantal is ancestor of links van de individual dat ancestor of holds zijn. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Het aantal is friend of links van de individual dat friend of holds zijn. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Het aantal is parent of links van de individual dat parent of holds zijn. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Het aantal is sibling of links van de individual dat sibling of holds zijn. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Het aantal is spouse of links van de individual dat spouse of holds zijn. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Het aantal is ancestor of links van de individual dat ancestor of holds zijn. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Het aantal is friend of links van de individual dat friend of holds zijn. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Het aantal is parent of links van de individual dat parent of holds zijn. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de has home as subject count groter is dan 0; de is ancestor of as subject count groter is dan 0; de is friend of as subject count groter is dan 0; de is parent of as subject count groter is dan 0; de is sibling of as subject count groter is dan 0; de is spouse of as subject count groter is dan 0; de is ancestor of as object count groter is dan 0; de is friend of as object count groter is dan 0; de is parent of as object count groter is dan 0; de has favorite color een waarde heeft; of de is juggler, gevolgd door een lege tekenreeks een waarde heeft. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘child at home itself’ is gezet. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Waar wanneer al het volgende geldt: de vlag ‘not a parent class is in’ is gezet en de vlag ‘not a parent by subclass’ is gezet. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en ten minste één van het volgende geldt: de vlag ‘has no home stated itself’ is gezet; de vlag ‘not a parent itself’ is gezet; of de vlag ‘student’ is gezet. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class Person is part of the ontology._ |
| Is Person | Waar wanneer al het volgende geldt: de vlag ‘person class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated person’ is gezet; de vlag ‘person by domain’ is gezet; of de vlag ‘person by subclass’ is gezet. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Het aantal has home links van de individual dat home holds hebben. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Waar wanneer al het volgende geldt: de vlag ‘person’ is gezet en de has no home stated count 0 is. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Waar wanneer al het volgende geldt: de vlag ‘no home stated class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘has no home stated itself’ is gezet of de vlag ‘has no home stated by definition’ is gezet. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Het aantal is parent of links van de individual dat parent of holds zijn. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Waar wanneer al het volgende geldt: de vlag ‘person’ is gezet en de not a parent count 0 is. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Waar wanneer al het volgende geldt: de vlag ‘not a parent class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘not a parent itself’ is gezet of de vlag ‘not a parent by definition’ is gezet. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Waar wanneer al het volgende geldt: de vlag ‘has no home stated’ is gezet en de vlag ‘not a parent’ is gezet. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Waar wanneer al het volgende geldt: de vlag ‘child at home class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘child at home itself’ is gezet of de vlag ‘child at home by definition’ is gezet. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Het aantal attends links van de individual dat voldoen aan: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Waar wanneer al het volgende geldt: de vlag ‘empty building class is in’ is gezet en al het volgende geldt: de vlag ‘building’ is gezet en de empty building count 0 is. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Het aantal has home links van de individual dat home holds hebben. | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | Het aantal keeps house at links van de individual dat voldoen aan: house at holds. | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | Het aantal lives at links van de individual dat voldoen aan: at holds. | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | Het aantal parent home links van de individual dat parent home holds zijn. | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | Het aantal spouse home links van de individual dat spouse home holds zijn. | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de has home as object count groter is dan 0; de keeps house at as object count groter is dan 0; de lives at as object count groter is dan 0; de parent home as object count groter is dan 0; de spouse home as object count groter is dan 0; de house number een waarde heeft; of de on street een waarde heeft. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class House is part of the ontology._ |
| Is House | Waar wanneer al het volgende geldt: de vlag ‘house class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated house’ is gezet of de vlag ‘house by domain’ is gezet. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Waar wanneer al het volgende geldt: de vlag ‘juggles class is in’ is gezet en al het volgende geldt: de is juggler, gevolgd door een lege tekenreeks een waarde heeft en de is juggler waar is. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Waar wanneer de gekoppelde reasoning is in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Waar wanneer al het volgende geldt: de vlag ‘teacher class is in’ is gezet en de vlag ‘stated teacher’ is gezet. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Waar wanneer al het volgende geldt: de vlag ‘bandstand’ is gezet en de vlag ‘stated bandstand’ niet is gezet. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Waar wanneer al het volgende geldt: de vlag ‘building’ is gezet en de vlag ‘stated building’ niet is gezet. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Waar wanneer al het volgende geldt: de vlag ‘child at home’ is gezet en de vlag ‘stated child at home’ niet is gezet. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Waar wanneer al het volgende geldt: de vlag ‘has no home stated’ is gezet en de vlag ‘stated has no home stated’ niet is gezet. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Waar wanneer al het volgende geldt: de vlag ‘house’ is gezet en de vlag ‘stated house’ niet is gezet. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Waar wanneer al het volgende geldt: de vlag ‘person’ is gezet en de vlag ‘stated person’ niet is gezet. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Waar wanneer al het volgende geldt: de vlag ‘school’ is gezet en de vlag ‘stated school’ niet is gezet. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Waar wanneer al het volgende geldt: de vlag ‘student’ is gezet en de vlag ‘stated student’ niet is gezet. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Waar wanneer al het volgende geldt: de vlag ‘teacher’ is gezet en de vlag ‘stated teacher’ niet is gezet. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Waar wanneer al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘house’ is gezet; en de vlag ‘person’ is gezet. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Waar wanneer al het volgende geldt: de vlag ‘stated bandstand’ is gezet en de vlag ‘bandstand class is in’ is gezet. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Waar wanneer al het volgende geldt: de vlag ‘stated building’ is gezet en de vlag ‘building class is in’ is gezet. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Waar wanneer al het volgende geldt: de vlag ‘stated child at home’ is gezet en de vlag ‘child at home class is in’ is gezet. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated has no home stated’ is gezet en de vlag ‘no home stated class is in’ is gezet. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Waar wanneer al het volgende geldt: de vlag ‘stated house’ is gezet en de vlag ‘house class is in’ is gezet. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Waar wanneer al het volgende geldt: de vlag ‘stated person’ is gezet en de vlag ‘person class is in’ is gezet. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Waar wanneer al het volgende geldt: de vlag ‘stated school’ is gezet en de vlag ‘school class is in’ is gezet. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Waar wanneer al het volgende geldt: de vlag ‘stated student’ is gezet en de vlag ‘student class is in’ is gezet. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Waar wanneer al het volgende geldt: de vlag ‘stated teacher’ is gezet en de vlag ‘teacher class is in’ is gezet. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘bandstand concluded’ is gezet; de vlag ‘big school’ is gezet; de vlag ‘big school student’ is gezet; de vlag ‘building concluded’ is gezet; de vlag ‘child at home concluded’ is gezet; de vlag ‘empty building’ is gezet; de vlag ‘has no home stated concluded’ is gezet; de vlag ‘house concluded’ is gezet; de vlag ‘juggles’ is gezet; de vlag ‘not a parent’ is gezet; de vlag ‘person concluded’ is gezet; de vlag ‘school concluded’ is gezet; de vlag ‘student concluded’ is gezet; en de vlag ‘teacher concluded’ is gezet. | _How many conclusions are counted on this row._ |
| Contradiction Count | Bepaald op prioriteit: 1 als de vlag ‘house and person’ is gezet; in alle andere gevallen 0. | _How many contradictions this row shows._ |
| Stated Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘stated bandstand and in’ is gezet; de vlag ‘stated building and in’ is gezet; de vlag ‘stated child at home and in’ is gezet; de vlag ‘stated has no home stated and in’ is gezet; de vlag ‘stated house and in’ is gezet; de vlag ‘stated person and in’ is gezet; de vlag ‘stated school and in’ is gezet; de vlag ‘stated student and in’ is gezet; de vlag ‘stated teacher and in’ is gezet; de has favorite color een waarde heeft; de has grade level een waarde heeft; de has role een waarde heeft; de house number een waarde heeft; de is juggler, gevolgd door een lege tekenreeks een waarde heeft; en de on street een waarde heeft. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is parent of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Is Stated As Inverse | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Waar wanneer de gekoppelde reasoning is een child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Waar wanneer de gekoppelde reasoning is een parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Waar wanneer ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Waar wanneer ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Waar wanneer de gekoppelde reasoning is een ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Waar wanneer ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Waar wanneer al het volgende geldt: de vlag ‘child of holds reversed’ is gezet en de vlag ‘stated as inverse’ niet is gezet. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘parent of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Het aantal is spouse of links dat is gekoppeld aan de is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Waar wanneer al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘parent of holds’ is gezet; en de is parent of meets is spouse of count groter is dan 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | De name van de gekoppelde subject van de is parent of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is concluded reversed’ is gezet en de vlag ‘parent of is concluded’ is gezet. | _How many conclusions are counted on this row._ |
| Contradiction Count | Bepaald op prioriteit: 1 als de vlag ‘parent of clashes is spouse of’ is gezet; in alle andere gevallen 0. | _How many contradictions this row shows._ |
| Stated Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is stated and in’ is gezet en de vlag ‘parent of is stated and in’ is gezet. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is friend of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Waar wanneer de gekoppelde reasoning is een friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘friend of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Het aantal is friend of links dat is gekoppeld aan de is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘friend of stated here’ is gezet of de is friend of from is friend of links reversed count groter is dan 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘friend of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is friend of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘friend of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘friend of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ has home ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Waar wanneer de gekoppelde reasoning heeft een home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘home is in’ is gezet. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘home is in’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘home is in’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Waar wanneer al het volgende geldt: de vlag ‘home holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de has home link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de has home link. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘home is in’ is gezet. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘home is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘home is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is spouse of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Waar wanneer de gekoppelde reasoning is een spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘spouse of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Het aantal is spouse of links dat is gekoppeld aan de is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘spouse of stated here’ is gezet of de is spouse of from is spouse of links reversed count groter is dan 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘spouse of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘spouse of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘spouse of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ lives at a parent's home ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | Waar wanneer de gekoppelde reasoning is in. | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent home is in’ is gezet. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | Het aantal parent home paths dat is gekoppeld aan de parent home link. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘parent home stated here’ is gezet of de parent home from parent home paths count groter is dan 0. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘parent home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | Waar wanneer al het volgende geldt: de vlag ‘parent home holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de parent home link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de parent home link. | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent home is in’ is gezet. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘parent home is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘parent home is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ lives at their spouse's home ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | Waar wanneer de gekoppelde reasoning is in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse home is in’ is gezet. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | Het aantal spouse home paths dat is gekoppeld aan de spouse home link. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘spouse home stated here’ is gezet of de spouse home from spouse home paths count groter is dan 0. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | Waar wanneer al het volgende geldt: de vlag ‘spouse home holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de spouse home link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de spouse home link. | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse home is in’ is gezet. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘spouse home is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘spouse home is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ attends ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Waar wanneer de gekoppelde reasoning is in. | _Whether attends is part of the ontology._ |
| Attends Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Waar wanneer de gekoppelde subject is een student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Waar wanneer de gekoppelde object is een big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Waar wanneer al het volgende geldt: de vlag ‘attends holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de attends link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘attends is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘attends is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is ancestor of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Waar wanneer de gekoppelde reasoning is een ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Het aantal is parent of links dat is gekoppeld aan de is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Waar wanneer ten minste één van het volgende geldt: de vlag ‘ancestor of stated here’ is gezet of de is ancestor of from is parent of links count groter is dan 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Een gedefinieerd attribuut. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Het aantal vw is ancestor of links closure where holds directly dat is gekoppeld aan de is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘holds directly’ is gezet of al het volgende geldt: de vlag ‘transitive is on’ is gezet en de is ancestor of reach count groter is dan 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘ancestor of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘ancestor of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘ancestor of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ keeps house at ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘keeps house at is in’ is gezet. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | Het aantal has home links dat is gekoppeld aan de keeps house at link. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | Het aantal spouse home links dat is gekoppeld aan de keeps house at link. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | Het aantal spouse home paths dat is gekoppeld aan de keeps house at link. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘keeps house at stated here’ is gezet; de keeps house at from has home links count groter is dan 0; de keeps house at from spouse home links count groter is dan 0; of de keeps house at from spouse home paths count groter is dan 0. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | Waar wanneer al het volgende geldt: de vlag ‘keeps house at holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de keeps house at link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de keeps house at link. | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘keeps house at is in’ is gezet. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘keeps house at is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘keeps house at is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is grandparent of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Waar wanneer de gekoppelde reasoning is een grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Het aantal is grandparent of paths dat is gekoppeld aan de is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘grandparent of stated here’ is gezet of de is grandparent of from is grandparent of paths count groter is dan 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘grandparent of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘grandparent of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘grandparent of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is sibling of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Waar wanneer de gekoppelde reasoning is een sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘sibling of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Het aantal is sibling of links dat is gekoppeld aan de is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘sibling of stated here’ is gezet of de is sibling of from is sibling of links reversed count groter is dan 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘sibling of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘sibling of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘sibling of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ lives at ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘lives at is in’ is gezet. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Het aantal has home links dat is gekoppeld aan de lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | Het aantal keeps house at links dat is gekoppeld aan de lives at link. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | Het aantal parent home links dat is gekoppeld aan de lives at link. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | Het aantal parent home paths dat is gekoppeld aan de lives at link. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | Het aantal spouse home links dat is gekoppeld aan de lives at link. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | Het aantal spouse home paths dat is gekoppeld aan de lives at link. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘lives at stated here’ is gezet; de lives at from has home links count groter is dan 0; de lives at from keeps house at links count groter is dan 0; de lives at from parent home links count groter is dan 0; de lives at from parent home paths count groter is dan 0; de lives at from spouse home links count groter is dan 0; of de lives at from spouse home paths count groter is dan 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Waar wanneer al het volgende geldt: de vlag ‘lives at holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de lives at link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de lives at link. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘lives at is in’ is gezet. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘lives at is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘lives at is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ teaches at ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches at is in’ is gezet. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Het aantal teaches at paths dat is gekoppeld aan de teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘teaches at stated here’ is gezet of de teaches at from teaches at paths count groter is dan 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Waar wanneer al het volgende geldt: de vlag ‘teaches at holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de teaches at link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de teaches at link. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches at is in’ is gezet. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘teaches at is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘teaches at is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is classmate of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Waar wanneer de gekoppelde reasoning is een classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘classmate of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Het aantal is classmate of links dat is gekoppeld aan de is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘classmate of stated here’ is gezet of de is classmate of from is classmate of links reversed count groter is dan 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘classmate of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘classmate of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘classmate of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ plays at ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Waar wanneer al het volgende geldt: de vlag ‘plays at holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de plays at link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘plays at is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘plays at is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ teaches ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Een gedefinieerd attribuut. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Waar wanneer de gekoppelde reasoning is in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Waar wanneer al het volgende geldt: de vlag ‘teaches holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de teaches link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘teaches is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘teaches is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Table** | Een ERB table wordt geïdentificeerd door zijn table name. | — |
| Table Name | Een gedefinieerd attribuut. | — |
| Ontology Role | Een gedefinieerd attribuut. | — |
| Ontology Label | Een gedefinieerd attribuut. | — |
| Rdfs Label | Een gedefinieerd attribuut. | — |
| Subject Field | Een gedefinieerd attribuut. | — |
| Object Field | Een gedefinieerd attribuut. | — |
| Value Field | Een gedefinieerd attribuut. | — |
| Stated Field | Een gedefinieerd attribuut. | — |
| Inverse Label | Een gedefinieerd attribuut. | — |
| Inverse Rdfs Label | Een gedefinieerd attribuut. | — |
| Inverse Stated Field | Een gedefinieerd attribuut. | — |
| Is Symmetric | Een gedefinieerd attribuut. | — |
| Is Transitive | Een gedefinieerd attribuut. | — |
| Is Functional | Een gedefinieerd attribuut. | — |
| Is Irreflexive | Een gedefinieerd attribuut. | — |
| Is Asymmetric | Een gedefinieerd attribuut. | — |
| Sub Property of | Een gedefinieerd attribuut. | — |
| Disjoint With | Een gedefinieerd attribuut. | — |
| Chain of | Een gedefinieerd attribuut. | — |
| Chain From | Een gedefinieerd attribuut. | — |
| Domain Class | Een gedefinieerd attribuut. | — |
| Range Class | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Field** | Een ERB field wordt geïdentificeerd door zijn ERB table. | — |
| ERB Table | Een gedefinieerd attribuut. | — |
| Field Name | Een gedefinieerd attribuut. | — |
| Ontology Role | Een gedefinieerd attribuut. | — |
| Ontology Label | Een gedefinieerd attribuut. | — |
| Type of | Een gedefinieerd attribuut. | — |
| Rdfs Label | Een gedefinieerd attribuut. | — |
| Disjoint Classes | Een gedefinieerd attribuut. | — |
| Rows are Distinct | Een gedefinieerd attribuut. | — |
| Is Functional | Een gedefinieerd attribuut. | — |
| Is Symmetric | Een gedefinieerd attribuut. | — |
| Is Transitive | Een gedefinieerd attribuut. | — |
| Is Irreflexive | Een gedefinieerd attribuut. | — |
| Is Asymmetric | Een gedefinieerd attribuut. | — |
| Sub Property of | Een gedefinieerd attribuut. | — |
| Disjoint With | Een gedefinieerd attribuut. | — |
| Domain Class | Een gedefinieerd attribuut. | — |
| Range Class | Een gedefinieerd attribuut. | — |
| Intersection of | Een gedefinieerd attribuut. | — |
| On Property | Een gedefinieerd attribuut. | — |
| On Inverse | Een gedefinieerd attribuut. | — |
| Has Value | Een gedefinieerd attribuut. | — |
| Some Values From | Een gedefinieerd attribuut. | — |
| Min Count | Een gedefinieerd attribuut. | — |
| On Class | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Een gedefinieerd attribuut. | — |
| Predicate | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Object is Literal | Een gedefinieerd attribuut. | — |
| Datatype | Een gedefinieerd attribuut. | — |
| Turtle | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary** | Een vocabulary wordt geïdentificeerd door zijn label. | — |
| Label | Een gedefinieerd attribuut. | — |
| Namespace | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary Link** | Een vocabulary link wordt geïdentificeerd door zijn thing. | — |
| Thing | Een gedefinieerd attribuut. | — |
| Property | Een gedefinieerd attribuut. | — |
| Relation | Een gedefinieerd attribuut. | — |
| Vocabulary | Een gedefinieerd attribuut. | — |
| Local Name | Een gedefinieerd attribuut. | — |
| Outside Label | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Een gedefinieerd attribuut. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Een gedefinieerd attribuut. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Een gedefinieerd attribuut. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Een gedefinieerd attribuut. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Een gedefinieerd attribuut. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Een gedefinieerd attribuut. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Een gedefinieerd attribuut. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Een gedefinieerd attribuut. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Een gedefinieerd attribuut. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Een gedefinieerd attribuut. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Een gedefinieerd attribuut. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Een gedefinieerd attribuut. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Een gedefinieerd attribuut. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Een gedefinieerd attribuut. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Een gedefinieerd attribuut. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Een gedefinieerd attribuut. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Een gedefinieerd attribuut. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Een gedefinieerd attribuut. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | Een gedefinieerd attribuut. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Een gedefinieerd attribuut. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | Een gedefinieerd attribuut. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Een gedefinieerd attribuut. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | Een gedefinieerd attribuut. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Een gedefinieerd attribuut. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Een gedefinieerd attribuut. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Een gedefinieerd attribuut. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Een gedefinieerd attribuut. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Een gedefinieerd attribuut. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Een gedefinieerd attribuut. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Een gedefinieerd attribuut. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Een gedefinieerd attribuut. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Een gedefinieerd attribuut. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Een gedefinieerd attribuut. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Een gedefinieerd attribuut. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Een gedefinieerd attribuut. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Een gedefinieerd attribuut. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Een gedefinieerd attribuut. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Een gedefinieerd attribuut. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Een gedefinieerd attribuut. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Een gedefinieerd attribuut. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Een gedefinieerd attribuut. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Een gedefinieerd attribuut. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Een gedefinieerd attribuut. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Berekend als het aantal seconden van de clock set at tot de huidige datum en tijd maal de clock speed afgerond op 0 decimalen seconden na de clock instant als al het volgende geldt: de vlag ‘clock is running’ is gezet en de clock set at een waarde heeft, in alle andere gevallen de clock instant als de clock instant een waarde heeft, in alle andere gevallen geen waarde. ⚠︎ mechanisch <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Een gedefinieerd attribuut. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Het totaal van conclusion count over de attends links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Het totaal van stated count over de attends links gekoppeld aan de reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Het totaal van conclusion count over de has home links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Het totaal van stated count over de has home links gekoppeld aan de reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Het totaal van conclusion count over de individuals gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Het totaal van contradiction count over de individuals gekoppeld aan de reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Het totaal van stated count over de individuals gekoppeld aan de reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Het totaal van conclusion count over de is ancestor of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Het totaal van stated count over de is ancestor of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Het totaal van conclusion count over de is classmate of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Het totaal van stated count over de is classmate of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Het totaal van conclusion count over de is friend of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Het totaal van stated count over de is friend of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Het totaal van conclusion count over de is grandparent of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Het totaal van stated count over de is grandparent of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Het totaal van conclusion count over de is parent of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Het totaal van contradiction count over de is parent of links gekoppeld aan de reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Het totaal van stated count over de is parent of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Het totaal van conclusion count over de is sibling of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Het totaal van stated count over de is sibling of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Het totaal van conclusion count over de is spouse of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Het totaal van stated count over de is spouse of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | Het totaal van conclusion count over de keeps house at links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | Het totaal van stated count over de keeps house at links gekoppeld aan de reasoning. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | Het totaal van conclusion count over de lives at links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Het totaal van stated count over de lives at links gekoppeld aan de reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | Het totaal van conclusion count over de parent home links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | Het totaal van stated count over de parent home links gekoppeld aan de reasoning. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | Het totaal van conclusion count over de plays at links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Het totaal van stated count over de plays at links gekoppeld aan de reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | Het totaal van conclusion count over de spouse home links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | Het totaal van stated count over de spouse home links gekoppeld aan de reasoning. | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | Het totaal van conclusion count over de teaches at links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Het totaal van stated count over de teaches at links gekoppeld aan de reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Het totaal van conclusion count over de teaches links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Het totaal van stated count over de teaches links gekoppeld aan de reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Het aantal individuals van de reasoning dat bandstand zijn. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Het aantal individuals van de reasoning dat big school zijn. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Het aantal individuals van de reasoning dat big school student zijn. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Het aantal individuals van de reasoning dat building zijn. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Het aantal individuals van de reasoning dat child at home zijn. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Het aantal individuals van de reasoning dat empty building zijn. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Het aantal individuals van de reasoning dat has no home stated zijn. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Het aantal individuals van de reasoning dat house zijn. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Het aantal individuals van de reasoning dat juggles zijn. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Het aantal individuals van de reasoning dat not a parent zijn. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Het aantal individuals van de reasoning dat person zijn. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Het aantal individuals van de reasoning dat school zijn. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Het aantal individuals van de reasoning dat student zijn. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Het aantal individuals van de reasoning dat teacher zijn. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Berekend als de attends links stated count plus de has home links stated count plus de individuals stated count plus de is ancestor of links stated count plus de is classmate of links stated count plus de is friend of links stated count plus de is grandparent of links stated count plus de is parent of links stated count plus de is sibling of links stated count plus de is spouse of links stated count plus de keeps house at links stated count plus de lives at links stated count plus de parent home links stated count plus de plays at links stated count plus de spouse home links stated count plus de teaches at links stated count plus de teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Berekend als de attends links conclusion count plus de has home links conclusion count plus de individuals conclusion count plus de is ancestor of links conclusion count plus de is classmate of links conclusion count plus de is friend of links conclusion count plus de is grandparent of links conclusion count plus de is parent of links conclusion count plus de is sibling of links conclusion count plus de is spouse of links conclusion count plus de keeps house at links conclusion count plus de lives at links conclusion count plus de parent home links conclusion count plus de plays at links conclusion count plus de spouse home links conclusion count plus de teaches at links conclusion count plus de teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Berekend als de individuals contradiction count plus de is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Berekend als 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Waar wanneer al het volgende geldt: de count of contradictions 0 is en de count of violations 0 is. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | Berekend als 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2027-01-01T04:40:27+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Berekend als de path start label, gevolgd door ‘ is grandparent of ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. | _The row in words._ |
| Upper | Een gedefinieerd attribuut. | _The row that makes isParentOf true._ |
| Lower | Een gedefinieerd attribuut. | _The row that makes isParentOf true._ |
| Path Start | De subject van de gekoppelde upper van de is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | De object van de gekoppelde upper van de is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | De subject van de gekoppelde lower van de is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | De object van de gekoppelde lower van de is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Waar wanneer de gekoppelde upper is een parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower is een parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Waar wanneer al het volgende geldt: de middle de lower start is en de path start niet de path end is. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Waar wanneer al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Waar wanneer de gekoppelde reasoning is een grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘grandparent of is in’ is gezet. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | De subject label van de gekoppelde upper van de is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | De object label van de gekoppelde upper van de is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | De object label van de gekoppelde lower van de is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | Berekend als de path start label, gevolgd door ‘ lives at their spouse's home ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. | _The row in words._ |
| Upper | Een gedefinieerd attribuut. | _The row that makes isSpouseOf true._ |
| Lower | Een gedefinieerd attribuut. | _The row that makes hasHome true._ |
| Path Start | De subject van de gekoppelde upper van de spouse home path. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | De object van de gekoppelde upper van de spouse home path. | _Where the isSpouseOf fact ends._ |
| Lower Start | De subject van de gekoppelde lower van de spouse home path. | _Where the hasHome fact begins._ |
| Path End | De object van de gekoppelde lower van de spouse home path. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Waar wanneer de gekoppelde upper is een spouse of holds. | _Whether the isSpouseOf fact holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower heeft een home holds. | _Whether the hasHome fact holds._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Waar wanneer al het volgende geldt: de middle de lower start is en de path start niet de path end is. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Waar wanneer de gekoppelde path start is has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Waar wanneer al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; de vlag ‘lower holds’ is gezet; en de vlag ‘start is has no home stated’ is gezet. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | Waar wanneer de gekoppelde reasoning is in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘spouse home is in’ is gezet. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de path start niet de path end is. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de path start niet de path end is. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | De subject label van de gekoppelde upper van de spouse home path. | _The name of the individual the path begins at._ |
| Middle Label | De object label van de gekoppelde upper van de spouse home path. | _The name of the individual the path passes through._ |
| Path End Label | De object label van de gekoppelde lower van de spouse home path. | _The name of the individual the path ends at._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | Berekend als de path start label, gevolgd door ‘ lives at a parent's home ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. | _The row in words._ |
| Upper | Een gedefinieerd attribuut. | _The row that makes isChildOf true._ |
| Lower | Een gedefinieerd attribuut. | _The row that makes keepsHouseAt true._ |
| Path Start | De object van de gekoppelde upper van de parent home path. | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | De subject van de gekoppelde upper van de parent home path. | _Where the isChildOf fact ends._ |
| Lower Start | De subject van de gekoppelde lower van de parent home path. | _Where the keepsHouseAt fact begins._ |
| Path End | De object van de gekoppelde lower van de parent home path. | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | Waar wanneer de gekoppelde upper is child of holds reversed. | _Whether the isChildOf fact holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower is keeps house at holds. | _Whether the keepsHouseAt fact holds._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Waar wanneer al het volgende geldt: de middle de lower start is en de path start niet de path end is. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Waar wanneer de gekoppelde path start is een child at home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Waar wanneer al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; de vlag ‘lower holds’ is gezet; en de vlag ‘start is child at home’ is gezet. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | Waar wanneer de gekoppelde reasoning is in. | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘parent home is in’ is gezet. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘parent home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de path start niet de path end is. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | De object label van de gekoppelde upper van de parent home path. | _The name of the individual the path begins at._ |
| Middle Label | De subject label van de gekoppelde upper van de parent home path. | _The name of the individual the path passes through._ |
| Path End Label | De object label van de gekoppelde lower van de parent home path. | _The name of the individual the path ends at._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Berekend als de path start label, gevolgd door ‘ teaches at ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. | _The row in words._ |
| Upper | Een gedefinieerd attribuut. | _The row that makes teaches true._ |
| Lower | Een gedefinieerd attribuut. | _The row that makes attends true._ |
| Path Start | De subject van de gekoppelde upper van de teaches at path. | _Where the path begins: who the teaches fact is said of._ |
| Middle | De object van de gekoppelde upper van de teaches at path. | _Where the teaches fact ends._ |
| Lower Start | De subject van de gekoppelde lower van de teaches at path. | _Where the attends fact begins._ |
| Path End | De object van de gekoppelde lower van de teaches at path. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Waar wanneer de gekoppelde upper is teaches holds. | _Whether the teaches fact holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower is attends holds. | _Whether the attends fact holds._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Waar wanneer al het volgende geldt: de middle de lower start is en de path start niet de path end is. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Waar wanneer al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘teaches at is in’ is gezet. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | De subject label van de gekoppelde upper van de teaches at path. | _The name of the individual the path begins at._ |
| Middle Label | De object label van de gekoppelde upper van de teaches at path. | _The name of the individual the path passes through._ |
| Path End Label | De object label van de gekoppelde lower van de teaches at path. | _The name of the individual the path ends at._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Een gedefinieerd attribuut. | _link (a property's fact) or class (a membership)._ |
| Term | Een gedefinieerd attribuut. | _The property or the class._ |
| Words | Een gedefinieerd attribuut. | _The term in words: its label where the ontology gives one._ |
| Table Name | Een gedefinieerd attribuut. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Een gedefinieerd attribuut. | _The field holding who the fact is said of._ |
| Object Field | Een gedefinieerd attribuut. | _The field holding what it links to; none for a class._ |
| Holds Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Een gedefinieerd attribuut. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Een gedefinieerd attribuut. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Een gedefinieerd attribuut. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | Een gedefinieerd attribuut. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Een gedefinieerd attribuut. | _The table whose rows can fail it._ |
| Subject Field | Een gedefinieerd attribuut. | _The field holding the first individual._ |
| Object Field | Een gedefinieerd attribuut. | _The field holding the second; none for classes._ |
| Flag Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | Een gedefinieerd attribuut. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | Een gedefinieerd attribuut. | _The class._ |
| Terms | Een gedefinieerd attribuut. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | Een gedefinieerd attribuut. | _The table whose rows say it._ |
| Flag Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE on a row that says it._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Een gedefinieerd attribuut. | _What it says._ |
| Why | Een gedefinieerd attribuut. | _Why no formula reads it._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Een gedefinieerd attribuut. | _The class in words._ |
| Intersection of | Een gedefinieerd attribuut. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Een gedefinieerd attribuut. | _The property the definition asks about._ |
| On Inverse | Een gedefinieerd attribuut. | _TRUE when the property is read backwards._ |
| Has Value | Een gedefinieerd attribuut. | _The value, or the individual, the property must have._ |
| Some Values From | Een gedefinieerd attribuut. | _The class at least one of the property's values must be of._ |
| Min Count | Een gedefinieerd attribuut. | _The least number of the property's values._ |
| Min Count From | Een gedefinieerd attribuut. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Een gedefinieerd attribuut. | _The class the counted values must be of._ |
| Max Count | Een gedefinieerd attribuut. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Een gedefinieerd attribuut. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Een gedefinieerd attribuut. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Een gedefinieerd attribuut. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Een gedefinieerd attribuut. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Een gedefinieerd attribuut. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | Een gedefinieerd attribuut. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | Een gedefinieerd attribuut. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 Feittypen

- een **is parent of links** kan naar één **individual** verwijzen
- een **is friend of links** kan naar één **individual** verwijzen
- een **has home link** kan naar één **individual** verwijzen
- een **is spouse of links** kan naar één **individual** verwijzen
- een **parent home link** kan naar één **individual** verwijzen
- een **spouse home link** kan naar één **individual** verwijzen
- een **attends link** kan naar één **individual** verwijzen
- een **is ancestor of links** kan naar één **individual** verwijzen
- een **keeps house at link** kan naar één **individual** verwijzen
- een **is grandparent of links** kan naar één **individual** verwijzen
- een **is sibling of links** kan naar één **individual** verwijzen
- een **lives at link** kan naar één **individual** verwijzen
- een **teaches at link** kan naar één **individual** verwijzen
- een **is classmate of links** kan naar één **individual** verwijzen
- een **plays at link** kan naar één **individual** verwijzen
- een **teaches link** kan naar één **individual** verwijzen
- een **is grandparent of paths** kan naar één **is parent of links** verwijzen
- een **spouse home path** kan naar één **is spouse of links** verwijzen
- een **spouse home path** kan naar één **has home link** verwijzen
- een **parent home path** kan naar één **is parent of links** verwijzen
- een **parent home path** kan naar één **keeps house at link** verwijzen
- een **teaches at path** kan naar één **teaches link** verwijzen
- een **teaches at path** kan naar één **attends link** verwijzen

## 2b Bereikbaarheidsregels

_Een bereikbaarheidsregel is een transitieve afsluiting: relaties die niet alleen
direct gelden, maar via elke keten van dezelfde relatie. De beweerde kanten zijn de
enige bron van waarheid; de afgeleide kanten zijn hun noodzakelijke gevolgen._

- **Is Ancestor of Closure** — een is ancestor of links is vanaf een andere bereikbaar via de relatie **is ancestor of**
  wanneer de tweede vanaf de eerste kan worden bereikt via één of meer **is ancestor of**-kanten
  (van zijn subject naar zijn object), direct beweerd of transitief bereikt.
  - Een kant is **beweerd** wanneer die direct in is ancestor of links bestaat; hij is **afgeleid**
    wanneer geen directe kant hem uitspreekt maar hij volgt uit een keten van beweerde kanten.
  - De **sprongafstand** van een bereikbaar paar is de lengte van de kortste keten
    (1 voor een direct beweerde kant).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Operationele regels

_Nog geen operationele regels. Verplichte velden en vreemde sleutels impliceren
automatisch structurele `moet`-regels; om semantische verplichtingen te verklaren
(`moet` / `mag niet` / `zou moeten`), voeg een **Constraints**-tabel toe waarvan de
rijen naar berekende boolean-velden wijzen. Zie de README van het gereedschap._

## 4 Definitieregels

_Alle uitspraken drukken waarheden van het bedrijfsdomein uit; het zijn geen
procedures en geen imperatieven. ‘dan en slechts dan’ wordt vermeden ten gunste van
‘alleen als’, zodat een eenzijdige noodzaak niet wordt aangezien voor een equivalentie.
Een **⚠︎ mechanisch**-markering duidt een regel aan waarvan de deterministische
formulering trouw maar houterig is — een signaal voor optionele herformulering, geen fout._

| ID | Declaratieve regel |
|----|------------------|
| **DR-1 Name** | Het veld ‘name’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. de individual ID, als de label leeg is;<br>2. in alle andere gevallen de label. |
| **DR-2 Bandstand Class is in** | Een individual: bandstand class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-3 Is Bandstand** | Een individual geldt als een bandstand als al het volgende geldt: de vlag ‘bandstand class is in’ is gezet en de vlag ‘stated bandstand’ is gezet. |
| **DR-4 Attends As Object Count** | Een individual: attends as object count is het aantal attends links van de individual dat voldoen aan: holds. |
| **DR-5 Domain Range is on** | Een individual: domain range is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-6 Is School by Domain** | Een individual geldt als een school by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en de attends as object count groter is dan 0. |
| **DR-7 School Class is in** | Een individual: school class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-8 Is School** | Een individual geldt als een school als al het volgende geldt: de vlag ‘school class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated school’ is gezet of de vlag ‘school by domain’ is gezet. |
| **DR-9 Attends As Subject Count** | Een individual: attends as subject count is het aantal attends links van de individual dat voldoen aan: holds. |
| **DR-10 Is Student by Domain** | Een individual geldt als een student by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de attends as subject count groter is dan 0; de has grade level een waarde heeft; of de has role een waarde heeft. |
| **DR-11 Student Class is in** | Een individual: student class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-12 Is Student** | Een individual geldt als een student als al het volgende geldt: de vlag ‘student class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated student’ is gezet of de vlag ‘student by domain’ is gezet. |
| **DR-13 Big School Min Size** | Een individual: big school min size — overgenomen van de gekoppelde reasoning. |
| **DR-14 Big School Count** | Een individual: big school count is het aantal attends links van de individual dat voldoen aan: holds en subject is student zijn. |
| **DR-15 Big School Class is in** | Een individual: big school class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-16 Is Big School** | Een individual geldt als een big school als al het volgende geldt: de vlag ‘big school class is in’ is gezet en al het volgende geldt: de vlag ‘school’ is gezet en de big school count ten minste de big school min size is. |
| **DR-17 Big School Student Count** | Een individual: big school student count is het aantal attends links van de individual dat voldoen aan: holds en object is big school zijn. |
| **DR-18 Big School Student Class is in** | Een individual: big school student class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-19 Is Big School Student** | Een individual geldt als een big school student als al het volgende geldt: de vlag ‘big school student class is in’ is gezet en de big school student count groter is dan 0. |
| **DR-20 Subclass is on** | Een individual: subclass is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-21 Is Building by Subclass** | Een individual geldt als een building by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘school’ is gezet. |
| **DR-22 Building Class is in** | Een individual: building class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-23 Is Building** | Een individual geldt als building als al het volgende geldt: de vlag ‘building class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated building’ is gezet of de vlag ‘building by subclass’ is gezet. |
| **DR-24 Child At Home Class is in** | Een individual: child at home class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-25 Is Child At Home Itself** | Een individual geldt als een child at home itself als al het volgende geldt: de vlag ‘child at home class is in’ is gezet en de vlag ‘stated child at home’ is gezet. |
| **DR-26 Is Has No Home Stated by Subclass** | Een individual geldt als een has no home stated by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘child at home itself’ is gezet. |
| **DR-27 Has No Home Stated Class is in** | Een individual: has no home stated class is in is waar wanneer de gekoppelde reasoning heeft een no home stated class is in. |
| **DR-28 Is Has No Home Stated Itself** | Een individual geldt als een has no home stated itself als al het volgende geldt: de vlag ‘no home stated class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated has no home stated’ is gezet of de vlag ‘has no home stated by subclass’ is gezet. |
| **DR-29 Has Home As Subject Count** | Een individual: has home as subject count is het aantal has home links van de individual dat home holds hebben. |
| **DR-30 Is Ancestor of As Subject Count** | Een individual: is ancestor of as subject count is het aantal is ancestor of links van de individual dat ancestor of holds zijn. |
| **DR-31 Is Friend of As Subject Count** | Een individual: is friend of as subject count is het aantal is friend of links van de individual dat friend of holds zijn. |
| **DR-32 Is Parent of As Subject Count** | Een individual: is parent of as subject count is het aantal is parent of links van de individual dat parent of holds zijn. |
| **DR-33 Is Sibling of As Subject Count** | Een individual: is sibling of as subject count is het aantal is sibling of links van de individual dat sibling of holds zijn. |
| **DR-34 Is Spouse of As Subject Count** | Een individual: is spouse of as subject count is het aantal is spouse of links van de individual dat spouse of holds zijn. |
| **DR-35 Is Ancestor of As Object Count** | Een individual: is ancestor of as object count is het aantal is ancestor of links van de individual dat ancestor of holds zijn. |
| **DR-36 Is Friend of As Object Count** | Een individual: is friend of as object count is het aantal is friend of links van de individual dat friend of holds zijn. |
| **DR-37 Is Parent of As Object Count** | Een individual: is parent of as object count is het aantal is parent of links van de individual dat parent of holds zijn. |
| **DR-38 Is Person by Domain** | Een individual geldt als een person by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de has home as subject count groter is dan 0; de is ancestor of as subject count groter is dan 0; de is friend of as subject count groter is dan 0; de is parent of as subject count groter is dan 0; de is sibling of as subject count groter is dan 0; de is spouse of as subject count groter is dan 0; de is ancestor of as object count groter is dan 0; de is friend of as object count groter is dan 0; de is parent of as object count groter is dan 0; de has favorite color een waarde heeft; of de is juggler, gevolgd door een lege tekenreeks een waarde heeft. |
| **DR-39 Is Not a Parent by Subclass** | Een individual geldt als een not a parent by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘child at home itself’ is gezet. |
| **DR-40 Not a Parent Class is in** | Een individual: not a parent class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-41 Is Not a Parent Itself** | Een individual geldt als een not a parent itself als al het volgende geldt: de vlag ‘not a parent class is in’ is gezet en de vlag ‘not a parent by subclass’ is gezet. |
| **DR-42 Is Person by Subclass** | Een individual geldt als een person by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en ten minste één van het volgende geldt: de vlag ‘has no home stated itself’ is gezet; de vlag ‘not a parent itself’ is gezet; of de vlag ‘student’ is gezet. |
| **DR-43 Person Class is in** | Een individual: person class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-44 Is Person** | Een individual geldt als een person als al het volgende geldt: de vlag ‘person class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated person’ is gezet; de vlag ‘person by domain’ is gezet; of de vlag ‘person by subclass’ is gezet. |
| **DR-45 Has No Home Stated Count** | Een individual: has no home stated count is het aantal has home links van de individual dat home holds hebben. |
| **DR-46 Is Has No Home Stated by Definition** | Een individual geldt als een has no home stated by definition als al het volgende geldt: de vlag ‘person’ is gezet en de has no home stated count 0 is. |
| **DR-47 Is Has No Home Stated** | Een individual geldt als has no home stated als al het volgende geldt: de vlag ‘no home stated class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘has no home stated itself’ is gezet of de vlag ‘has no home stated by definition’ is gezet. |
| **DR-48 Not a Parent Count** | Een individual: not a parent count is het aantal is parent of links van de individual dat parent of holds zijn. |
| **DR-49 Is Not a Parent by Definition** | Een individual geldt als een not a parent by definition als al het volgende geldt: de vlag ‘person’ is gezet en de not a parent count 0 is. |
| **DR-50 Is Not a Parent** | Een individual geldt als een not a parent als al het volgende geldt: de vlag ‘not a parent class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘not a parent itself’ is gezet of de vlag ‘not a parent by definition’ is gezet. |
| **DR-51 Is Child At Home by Definition** | Een individual geldt als een child at home by definition als al het volgende geldt: de vlag ‘has no home stated’ is gezet en de vlag ‘not a parent’ is gezet. |
| **DR-52 Is Child At Home** | Een individual geldt als een child at home als al het volgende geldt: de vlag ‘child at home class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘child at home itself’ is gezet of de vlag ‘child at home by definition’ is gezet. |
| **DR-53 Empty Building Count** | Een individual: empty building count is het aantal attends links van de individual dat voldoen aan: holds. |
| **DR-54 Empty Building Class is in** | Een individual: empty building class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-55 Is Empty Building** | Een individual geldt als empty building als al het volgende geldt: de vlag ‘empty building class is in’ is gezet en al het volgende geldt: de vlag ‘building’ is gezet en de empty building count 0 is. |
| **DR-56 Has Home As Object Count** | Een individual: has home as object count is het aantal has home links van de individual dat home holds hebben. |
| **DR-57 Keeps House At As Object Count** | Een individual: keeps house at as object count is het aantal keeps house at links van de individual dat voldoen aan: house at holds. |
| **DR-58 Lives At As Object Count** | Een individual: lives at as object count is het aantal lives at links van de individual dat voldoen aan: at holds. |
| **DR-59 Parent Home As Object Count** | Een individual: parent home as object count is het aantal parent home links van de individual dat parent home holds zijn. |
| **DR-60 Spouse Home As Object Count** | Een individual: spouse home as object count is het aantal spouse home links van de individual dat spouse home holds zijn. |
| **DR-61 Is House by Domain** | Een individual geldt als een house by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de has home as object count groter is dan 0; de keeps house at as object count groter is dan 0; de lives at as object count groter is dan 0; de parent home as object count groter is dan 0; de spouse home as object count groter is dan 0; de house number een waarde heeft; of de on street een waarde heeft. |
| **DR-62 House Class is in** | Een individual: house class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-63 Is House** | Een individual geldt als een house als al het volgende geldt: de vlag ‘house class is in’ is gezet en ten minste één van het volgende geldt: de vlag ‘stated house’ is gezet of de vlag ‘house by domain’ is gezet. |
| **DR-64 Juggles Class is in** | Een individual: juggles class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-65 Is Juggles** | Een individual geldt als een juggles als al het volgende geldt: de vlag ‘juggles class is in’ is gezet en al het volgende geldt: de is juggler, gevolgd door een lege tekenreeks een waarde heeft en de is juggler waar is. |
| **DR-66 Teacher Class is in** | Een individual: teacher class is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-67 Is Teacher** | Een individual geldt als een teacher als al het volgende geldt: de vlag ‘teacher class is in’ is gezet en de vlag ‘stated teacher’ is gezet. |
| **DR-68 Is Bandstand Concluded** | Een individual geldt als bandstand concluded als al het volgende geldt: de vlag ‘bandstand’ is gezet en de vlag ‘stated bandstand’ niet is gezet. |
| **DR-69 Is Building Concluded** | Een individual geldt als building concluded als al het volgende geldt: de vlag ‘building’ is gezet en de vlag ‘stated building’ niet is gezet. |
| **DR-70 Is Child At Home Concluded** | Een individual geldt als child at home concluded als al het volgende geldt: de vlag ‘child at home’ is gezet en de vlag ‘stated child at home’ niet is gezet. |
| **DR-71 Is Has No Home Stated Concluded** | Een individual geldt als has no home stated concluded als al het volgende geldt: de vlag ‘has no home stated’ is gezet en de vlag ‘stated has no home stated’ niet is gezet. |
| **DR-72 Is House Concluded** | Een individual geldt als house concluded als al het volgende geldt: de vlag ‘house’ is gezet en de vlag ‘stated house’ niet is gezet. |
| **DR-73 Is Person Concluded** | Een individual geldt als person concluded als al het volgende geldt: de vlag ‘person’ is gezet en de vlag ‘stated person’ niet is gezet. |
| **DR-74 Is School Concluded** | Een individual geldt als school concluded als al het volgende geldt: de vlag ‘school’ is gezet en de vlag ‘stated school’ niet is gezet. |
| **DR-75 Is Student Concluded** | Een individual geldt als student concluded als al het volgende geldt: de vlag ‘student’ is gezet en de vlag ‘stated student’ niet is gezet. |
| **DR-76 Is Teacher Concluded** | Een individual geldt als teacher concluded als al het volgende geldt: de vlag ‘teacher’ is gezet en de vlag ‘stated teacher’ niet is gezet. |
| **DR-77 Disjoint is on** | Een individual: disjoint is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-78 Is House and Person** | Een individual geldt als een house and person als al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘house’ is gezet; en de vlag ‘person’ is gezet. |
| **DR-79 Is Stated Bandstand and in** | Een individual geldt als een stated bandstand and in als al het volgende geldt: de vlag ‘stated bandstand’ is gezet en de vlag ‘bandstand class is in’ is gezet. |
| **DR-80 Is Stated Building and in** | Een individual geldt als een stated building and in als al het volgende geldt: de vlag ‘stated building’ is gezet en de vlag ‘building class is in’ is gezet. |
| **DR-81 Is Stated Child At Home and in** | Een individual geldt als een stated child at home and in als al het volgende geldt: de vlag ‘stated child at home’ is gezet en de vlag ‘child at home class is in’ is gezet. |
| **DR-82 Is Stated Has No Home Stated and in** | Een individual geldt als een stated has no home stated and in als al het volgende geldt: de vlag ‘stated has no home stated’ is gezet en de vlag ‘no home stated class is in’ is gezet. |
| **DR-83 Is Stated House and in** | Een individual geldt als een stated house and in als al het volgende geldt: de vlag ‘stated house’ is gezet en de vlag ‘house class is in’ is gezet. |
| **DR-84 Is Stated Person and in** | Een individual geldt als een stated person and in als al het volgende geldt: de vlag ‘stated person’ is gezet en de vlag ‘person class is in’ is gezet. |
| **DR-85 Is Stated School and in** | Een individual geldt als een stated school and in als al het volgende geldt: de vlag ‘stated school’ is gezet en de vlag ‘school class is in’ is gezet. |
| **DR-86 Is Stated Student and in** | Een individual geldt als een stated student and in als al het volgende geldt: de vlag ‘stated student’ is gezet en de vlag ‘student class is in’ is gezet. |
| **DR-87 Is Stated Teacher and in** | Een individual geldt als een stated teacher and in als al het volgende geldt: de vlag ‘stated teacher’ is gezet en de vlag ‘teacher class is in’ is gezet. |
| **DR-88 Conclusion Count** | Een individual: conclusion count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘bandstand concluded’ is gezet; de vlag ‘big school’ is gezet; de vlag ‘big school student’ is gezet; de vlag ‘building concluded’ is gezet; de vlag ‘child at home concluded’ is gezet; de vlag ‘empty building’ is gezet; de vlag ‘has no home stated concluded’ is gezet; de vlag ‘house concluded’ is gezet; de vlag ‘juggles’ is gezet; de vlag ‘not a parent’ is gezet; de vlag ‘person concluded’ is gezet; de vlag ‘school concluded’ is gezet; de vlag ‘student concluded’ is gezet; en de vlag ‘teacher concluded’ is gezet. |
| **DR-89 Contradiction Count** | Het veld ‘contradiction count’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘house and person’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-90 Stated Count** | Een individual: stated count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘stated bandstand and in’ is gezet; de vlag ‘stated building and in’ is gezet; de vlag ‘stated child at home and in’ is gezet; de vlag ‘stated has no home stated and in’ is gezet; de vlag ‘stated house and in’ is gezet; de vlag ‘stated person and in’ is gezet; de vlag ‘stated school and in’ is gezet; de vlag ‘stated student and in’ is gezet; de vlag ‘stated teacher and in’ is gezet; de has favorite color een waarde heeft; de has grade level een waarde heeft; de has role een waarde heeft; de house number een waarde heeft; de is juggler, gevolgd door een lege tekenreeks een waarde heeft; en de on street een waarde heeft. |
| **DR-91 Name** | Een is parent of links: name wordt berekend als de subject label, gevolgd door ‘ is parent of ’, gevolgd door de object label. |
| **DR-92 Is Child of is in** | Een is parent of links: is child of is in is waar wanneer de gekoppelde reasoning is een child of is in. |
| **DR-93 Is Parent of is in** | Een is parent of links: is parent of is in is waar wanneer de gekoppelde reasoning is een parent of is in. |
| **DR-94 Inverse is on** | Een is parent of links: inverse is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-95 Is Child of Holds Reversed** | Een is parent of links geldt als child of holds reversed als ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. |
| **DR-96 Is Parent of Holds** | Een is parent of links geldt als een parent of holds als ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is. |
| **DR-97 Is Ancestor of is in** | Een is parent of links: is ancestor of is in is waar wanneer de gekoppelde reasoning is een ancestor of is in. |
| **DR-98 Subproperty is on** | Een is parent of links: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-99 Is Ancestor of Holds** | Een is parent of links geldt als een ancestor of holds als ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-100 Is Child of is Concluded Reversed** | Een is parent of links geldt als child of is concluded reversed als al het volgende geldt: de vlag ‘child of holds reversed’ is gezet en de vlag ‘stated as inverse’ niet is gezet. |
| **DR-101 Is Parent of is Concluded** | Een is parent of links geldt als parent of is concluded als al het volgende geldt: de vlag ‘parent of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-102 Is Parent of Meets is Spouse of Count** | Een is parent of links: is parent of meets is spouse of count is het aantal is spouse of links dat is gekoppeld aan de is parent of links. |
| **DR-103 Disjoint is on** | Een is parent of links: disjoint is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-104 Is Parent of Clashes is Spouse of** | Een is parent of links geldt als een parent of clashes is spouse of als al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘parent of holds’ is gezet; en de is parent of meets is spouse of count groter is dan 0. |
| **DR-105 Subject Label** | Een is parent of links: subject label is de name van de gekoppelde subject. |
| **DR-106 Object Label** | Een is parent of links: object label is de name van de gekoppelde object. |
| **DR-107 Is Child of is Stated and in** | Een is parent of links geldt als een child of is stated and in als al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. |
| **DR-108 Is Parent of is Stated and in** | Een is parent of links geldt als een parent of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet. |
| **DR-109 Conclusion Count** | Een is parent of links: conclusion count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is concluded reversed’ is gezet en de vlag ‘parent of is concluded’ is gezet. |
| **DR-110 Contradiction Count** | Het veld ‘contradiction count’ van de is parent of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘parent of clashes is spouse of’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-111 Stated Count** | Een is parent of links: stated count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is stated and in’ is gezet en de vlag ‘parent of is stated and in’ is gezet. |
| **DR-112 Name** | Een is friend of links: name wordt berekend als de subject label, gevolgd door ‘ is friend of ’, gevolgd door de object label. |
| **DR-113 Is Friend of is in** | Een is friend of links: is friend of is in is waar wanneer de gekoppelde reasoning is een friend of is in. |
| **DR-114 Is Friend of Stated Here** | Een is friend of links geldt als een friend of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. |
| **DR-115 Symmetric is on** | Een is friend of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-116 Is Friend of Holds Reversed** | Een is friend of links geldt als friend of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘friend of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | Een is friend of links: is friend of from is friend of links reversed count is het aantal is friend of links dat is gekoppeld aan de is friend of links. |
| **DR-118 Is Friend of Holds** | Een is friend of links geldt als een friend of holds als ten minste één van het volgende geldt: de vlag ‘friend of stated here’ is gezet of de is friend of from is friend of links reversed count groter is dan 0. |
| **DR-119 Is Friend of is Concluded** | Een is friend of links geldt als friend of is concluded als al het volgende geldt: de vlag ‘friend of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-120 Subject Label** | Een is friend of links: subject label is de name van de gekoppelde subject. |
| **DR-121 Object Label** | Een is friend of links: object label is de name van de gekoppelde object. |
| **DR-122 Is Friend of is Stated and in** | Een is friend of links geldt als een friend of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. |
| **DR-123 Conclusion Count** | Het veld ‘conclusion count’ van de is friend of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘friend of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-124 Stated Count** | Het veld ‘stated count’ van de is friend of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘friend of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-125 Name** | Een has home link: name wordt berekend als de subject label, gevolgd door ‘ has home ’, gevolgd door de object label. |
| **DR-126 Has Home is in** | Een has home link: has home is in is waar wanneer de gekoppelde reasoning heeft een home is in. |
| **DR-127 Has Home Holds** | Een has home link geldt als beschikkend over een home holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘home is in’ is gezet. |
| **DR-128 Keeps House At is in** | Een has home link: keeps house at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-129 Subproperty is on** | Een has home link: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-130 Keeps House At Holds** | Een has home link geldt als voldoend aan: house at holds als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘home is in’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-131 Lives At is in** | Een has home link: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-132 Lives At Holds** | Een has home link geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘home is in’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-133 Has Home is Concluded** | Een has home link geldt als beschikkend over een home is concluded als al het volgende geldt: de vlag ‘home holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-134 Subject Label** | Een has home link: subject label is de name van de gekoppelde subject. |
| **DR-135 Object Label** | Een has home link: object label is de name van de gekoppelde object. |
| **DR-136 Has Home is Stated and in** | Een has home link geldt als beschikkend over een home is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘home is in’ is gezet. |
| **DR-137 Conclusion Count** | Het veld ‘conclusion count’ van de has home link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘home is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-138 Stated Count** | Het veld ‘stated count’ van de has home link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘home is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-139 Name** | Een is spouse of links: name wordt berekend als de subject label, gevolgd door ‘ is spouse of ’, gevolgd door de object label. |
| **DR-140 Is Spouse of is in** | Een is spouse of links: is spouse of is in is waar wanneer de gekoppelde reasoning is een spouse of is in. |
| **DR-141 Is Spouse of Stated Here** | Een is spouse of links geldt als een spouse of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. |
| **DR-142 Symmetric is on** | Een is spouse of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-143 Is Spouse of Holds Reversed** | Een is spouse of links geldt als spouse of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘spouse of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | Een is spouse of links: is spouse of from is spouse of links reversed count is het aantal is spouse of links dat is gekoppeld aan de is spouse of links. |
| **DR-145 Is Spouse of Holds** | Een is spouse of links geldt als een spouse of holds als ten minste één van het volgende geldt: de vlag ‘spouse of stated here’ is gezet of de is spouse of from is spouse of links reversed count groter is dan 0. |
| **DR-146 Is Spouse of is Concluded** | Een is spouse of links geldt als spouse of is concluded als al het volgende geldt: de vlag ‘spouse of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-147 Subject Label** | Een is spouse of links: subject label is de name van de gekoppelde subject. |
| **DR-148 Object Label** | Een is spouse of links: object label is de name van de gekoppelde object. |
| **DR-149 Is Spouse of is Stated and in** | Een is spouse of links geldt als een spouse of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. |
| **DR-150 Conclusion Count** | Het veld ‘conclusion count’ van de is spouse of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘spouse of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-151 Stated Count** | Het veld ‘stated count’ van de is spouse of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘spouse of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-152 Name** | Een parent home link: name wordt berekend als de subject label, gevolgd door ‘ lives at a parent's home ’, gevolgd door de object label. |
| **DR-153 Parent Home is in** | Een parent home link: parent home is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-154 Parent Home Stated Here** | Een parent home link is gemarkeerd als parent home stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent home is in’ is gezet. |
| **DR-155 Parent Home From Parent Home Paths Count** | Een parent home link: parent home from parent home paths count is het aantal parent home paths dat is gekoppeld aan de parent home link. |
| **DR-156 Parent Home Holds** | Een parent home link is gemarkeerd als parent home holds als ten minste één van het volgende geldt: de vlag ‘parent home stated here’ is gezet of de parent home from parent home paths count groter is dan 0. |
| **DR-157 Lives At is in** | Een parent home link: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-158 Subproperty is on** | Een parent home link: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-159 Lives At Holds** | Een parent home link geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘parent home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-160 Parent Home is Concluded** | Een parent home link is gemarkeerd als parent home is concluded als al het volgende geldt: de vlag ‘parent home holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-161 Subject Label** | Een parent home link: subject label is de name van de gekoppelde subject. |
| **DR-162 Object Label** | Een parent home link: object label is de name van de gekoppelde object. |
| **DR-163 Parent Home is Stated and in** | Een parent home link is gemarkeerd als parent home is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent home is in’ is gezet. |
| **DR-164 Conclusion Count** | Het veld ‘conclusion count’ van de parent home link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘parent home is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-165 Stated Count** | Het veld ‘stated count’ van de parent home link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘parent home is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-166 Name** | Een spouse home link: name wordt berekend als de subject label, gevolgd door ‘ lives at their spouse's home ’, gevolgd door de object label. |
| **DR-167 Spouse Home is in** | Een spouse home link: spouse home is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-168 Spouse Home Stated Here** | Een spouse home link is gemarkeerd als spouse home stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse home is in’ is gezet. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | Een spouse home link: spouse home from spouse home paths count is het aantal spouse home paths dat is gekoppeld aan de spouse home link. |
| **DR-170 Spouse Home Holds** | Een spouse home link is gemarkeerd als spouse home holds als ten minste één van het volgende geldt: de vlag ‘spouse home stated here’ is gezet of de spouse home from spouse home paths count groter is dan 0. |
| **DR-171 Keeps House At is in** | Een spouse home link: keeps house at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-172 Subproperty is on** | Een spouse home link: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-173 Keeps House At Holds** | Een spouse home link geldt als voldoend aan: house at holds als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-174 Lives At is in** | Een spouse home link: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-175 Lives At Holds** | Een spouse home link geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-176 Spouse Home is Concluded** | Een spouse home link is gemarkeerd als spouse home is concluded als al het volgende geldt: de vlag ‘spouse home holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-177 Subject Label** | Een spouse home link: subject label is de name van de gekoppelde subject. |
| **DR-178 Object Label** | Een spouse home link: object label is de name van de gekoppelde object. |
| **DR-179 Spouse Home is Stated and in** | Een spouse home link is gemarkeerd als spouse home is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse home is in’ is gezet. |
| **DR-180 Conclusion Count** | Het veld ‘conclusion count’ van de spouse home link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘spouse home is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-181 Stated Count** | Het veld ‘stated count’ van de spouse home link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘spouse home is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-182 Name** | Een attends link: name wordt berekend als de subject label, gevolgd door ‘ attends ’, gevolgd door de object label. |
| **DR-183 Attends is in** | Een attends link: attends is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-184 Attends Holds** | Een attends link geldt als voldoend aan: holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. |
| **DR-185 Subject is Student** | Een attends link: subject is student is waar wanneer de gekoppelde subject is een student. |
| **DR-186 Object is Big School** | Een attends link: object is big school is waar wanneer de gekoppelde object is een big school. |
| **DR-187 Attends is Concluded** | Een attends link geldt als voldoend aan: is concluded als al het volgende geldt: de vlag ‘attends holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-188 Subject Label** | Een attends link: subject label is de name van de gekoppelde subject. |
| **DR-189 Object Label** | Een attends link: object label is de name van de gekoppelde object. |
| **DR-190 Attends is Stated and in** | Een attends link geldt als voldoend aan: is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. |
| **DR-191 Conclusion Count** | Het veld ‘conclusion count’ van de attends link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘attends is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-192 Stated Count** | Het veld ‘stated count’ van de attends link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘attends is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-193 Name** | Een is ancestor of links: name wordt berekend als de subject label, gevolgd door ‘ is ancestor of ’, gevolgd door de object label. |
| **DR-194 Is Ancestor of is in** | Een is ancestor of links: is ancestor of is in is waar wanneer de gekoppelde reasoning is een ancestor of is in. |
| **DR-195 Is Ancestor of Stated Here** | Een is ancestor of links geldt als een ancestor of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | Een is ancestor of links: is ancestor of from is parent of links count is het aantal is parent of links dat is gekoppeld aan de is ancestor of links. |
| **DR-197 Holds Directly** | Een is ancestor of links geldt als voldoend aan: directly als ten minste één van het volgende geldt: de vlag ‘ancestor of stated here’ is gezet of de is ancestor of from is parent of links count groter is dan 0. |
| **DR-198 Is Ancestor of Reach Count** | Een is ancestor of links: is ancestor of reach count is het aantal vw is ancestor of links closure where holds directly dat is gekoppeld aan de is ancestor of links. |
| **DR-199 Transitive is on** | Een is ancestor of links: transitive is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-200 Is Ancestor of Holds** | Een is ancestor of links geldt als een ancestor of holds als ten minste één van het volgende geldt: de vlag ‘holds directly’ is gezet of al het volgende geldt: de vlag ‘transitive is on’ is gezet en de is ancestor of reach count groter is dan 0. |
| **DR-201 Is Ancestor of is Concluded** | Een is ancestor of links geldt als ancestor of is concluded als al het volgende geldt: de vlag ‘ancestor of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-202 Subject Label** | Een is ancestor of links: subject label is de name van de gekoppelde subject. |
| **DR-203 Object Label** | Een is ancestor of links: object label is de name van de gekoppelde object. |
| **DR-204 Is Ancestor of is Stated and in** | Een is ancestor of links geldt als een ancestor of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. |
| **DR-205 Conclusion Count** | Het veld ‘conclusion count’ van de is ancestor of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘ancestor of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-206 Stated Count** | Het veld ‘stated count’ van de is ancestor of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘ancestor of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-207 Name** | Een keeps house at link: name wordt berekend als de subject label, gevolgd door ‘ keeps house at ’, gevolgd door de object label. |
| **DR-208 Keeps House At is in** | Een keeps house at link: keeps house at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-209 Keeps House At Stated Here** | Een keeps house at link geldt als voldoend aan: house at stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘keeps house at is in’ is gezet. |
| **DR-210 Keeps House At From Has Home Links Count** | Een keeps house at link: keeps house at from has home links count is het aantal has home links dat is gekoppeld aan de keeps house at link. |
| **DR-211 Keeps House At From Spouse Home Links Count** | Een keeps house at link: keeps house at from spouse home links count is het aantal spouse home links dat is gekoppeld aan de keeps house at link. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | Een keeps house at link: keeps house at from spouse home paths count is het aantal spouse home paths dat is gekoppeld aan de keeps house at link. |
| **DR-213 Keeps House At Holds** | Een keeps house at link geldt als voldoend aan: house at holds als ten minste één van het volgende geldt: de vlag ‘keeps house at stated here’ is gezet; de keeps house at from has home links count groter is dan 0; de keeps house at from spouse home links count groter is dan 0; of de keeps house at from spouse home paths count groter is dan 0. |
| **DR-214 Lives At is in** | Een keeps house at link: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-215 Subproperty is on** | Een keeps house at link: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-216 Lives At Holds** | Een keeps house at link geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-217 Keeps House At is Concluded** | Een keeps house at link geldt als voldoend aan: house at is concluded als al het volgende geldt: de vlag ‘keeps house at holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-218 Subject Label** | Een keeps house at link: subject label is de name van de gekoppelde subject. |
| **DR-219 Object Label** | Een keeps house at link: object label is de name van de gekoppelde object. |
| **DR-220 Keeps House At is Stated and in** | Een keeps house at link geldt als voldoend aan: house at is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘keeps house at is in’ is gezet. |
| **DR-221 Conclusion Count** | Het veld ‘conclusion count’ van de keeps house at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘keeps house at is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-222 Stated Count** | Het veld ‘stated count’ van de keeps house at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘keeps house at is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-223 Name** | Een is grandparent of links: name wordt berekend als de subject label, gevolgd door ‘ is grandparent of ’, gevolgd door de object label. |
| **DR-224 Is Grandparent of is in** | Een is grandparent of links: is grandparent of is in is waar wanneer de gekoppelde reasoning is een grandparent of is in. |
| **DR-225 Is Grandparent of Stated Here** | Een is grandparent of links geldt als een grandparent of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | Een is grandparent of links: is grandparent of from is grandparent of paths count is het aantal is grandparent of paths dat is gekoppeld aan de is grandparent of links. |
| **DR-227 Is Grandparent of Holds** | Een is grandparent of links geldt als een grandparent of holds als ten minste één van het volgende geldt: de vlag ‘grandparent of stated here’ is gezet of de is grandparent of from is grandparent of paths count groter is dan 0. |
| **DR-228 Is Grandparent of is Concluded** | Een is grandparent of links geldt als grandparent of is concluded als al het volgende geldt: de vlag ‘grandparent of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-229 Subject Label** | Een is grandparent of links: subject label is de name van de gekoppelde subject. |
| **DR-230 Object Label** | Een is grandparent of links: object label is de name van de gekoppelde object. |
| **DR-231 Is Grandparent of is Stated and in** | Een is grandparent of links geldt als een grandparent of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. |
| **DR-232 Conclusion Count** | Het veld ‘conclusion count’ van de is grandparent of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘grandparent of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-233 Stated Count** | Het veld ‘stated count’ van de is grandparent of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘grandparent of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-234 Name** | Een is sibling of links: name wordt berekend als de subject label, gevolgd door ‘ is sibling of ’, gevolgd door de object label. |
| **DR-235 Is Sibling of is in** | Een is sibling of links: is sibling of is in is waar wanneer de gekoppelde reasoning is een sibling of is in. |
| **DR-236 Is Sibling of Stated Here** | Een is sibling of links geldt als een sibling of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. |
| **DR-237 Symmetric is on** | Een is sibling of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-238 Is Sibling of Holds Reversed** | Een is sibling of links geldt als sibling of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘sibling of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | Een is sibling of links: is sibling of from is sibling of links reversed count is het aantal is sibling of links dat is gekoppeld aan de is sibling of links. |
| **DR-240 Is Sibling of Holds** | Een is sibling of links geldt als een sibling of holds als ten minste één van het volgende geldt: de vlag ‘sibling of stated here’ is gezet of de is sibling of from is sibling of links reversed count groter is dan 0. |
| **DR-241 Is Sibling of is Concluded** | Een is sibling of links geldt als sibling of is concluded als al het volgende geldt: de vlag ‘sibling of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-242 Subject Label** | Een is sibling of links: subject label is de name van de gekoppelde subject. |
| **DR-243 Object Label** | Een is sibling of links: object label is de name van de gekoppelde object. |
| **DR-244 Is Sibling of is Stated and in** | Een is sibling of links geldt als een sibling of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. |
| **DR-245 Conclusion Count** | Het veld ‘conclusion count’ van de is sibling of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘sibling of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-246 Stated Count** | Het veld ‘stated count’ van de is sibling of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘sibling of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-247 Name** | Een lives at link: name wordt berekend als de subject label, gevolgd door ‘ lives at ’, gevolgd door de object label. |
| **DR-248 Lives At is in** | Een lives at link: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-249 Lives At Stated Here** | Een lives at link geldt als voldoend aan: at stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘lives at is in’ is gezet. |
| **DR-250 Lives At From Has Home Links Count** | Een lives at link: lives at from has home links count is het aantal has home links dat is gekoppeld aan de lives at link. |
| **DR-251 Lives At From Keeps House At Links Count** | Een lives at link: lives at from keeps house at links count is het aantal keeps house at links dat is gekoppeld aan de lives at link. |
| **DR-252 Lives At From Parent Home Links Count** | Een lives at link: lives at from parent home links count is het aantal parent home links dat is gekoppeld aan de lives at link. |
| **DR-253 Lives At From Parent Home Paths Count** | Een lives at link: lives at from parent home paths count is het aantal parent home paths dat is gekoppeld aan de lives at link. |
| **DR-254 Lives At From Spouse Home Links Count** | Een lives at link: lives at from spouse home links count is het aantal spouse home links dat is gekoppeld aan de lives at link. |
| **DR-255 Lives At From Spouse Home Paths Count** | Een lives at link: lives at from spouse home paths count is het aantal spouse home paths dat is gekoppeld aan de lives at link. |
| **DR-256 Lives At Holds** | Een lives at link geldt als voldoend aan: at holds als ten minste één van het volgende geldt: de vlag ‘lives at stated here’ is gezet; de lives at from has home links count groter is dan 0; de lives at from keeps house at links count groter is dan 0; de lives at from parent home links count groter is dan 0; de lives at from parent home paths count groter is dan 0; de lives at from spouse home links count groter is dan 0; of de lives at from spouse home paths count groter is dan 0. |
| **DR-257 Lives At is Concluded** | Een lives at link geldt als voldoend aan: at is concluded als al het volgende geldt: de vlag ‘lives at holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-258 Subject Label** | Een lives at link: subject label is de name van de gekoppelde subject. |
| **DR-259 Object Label** | Een lives at link: object label is de name van de gekoppelde object. |
| **DR-260 Lives At is Stated and in** | Een lives at link geldt als voldoend aan: at is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘lives at is in’ is gezet. |
| **DR-261 Conclusion Count** | Het veld ‘conclusion count’ van de lives at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘lives at is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-262 Stated Count** | Het veld ‘stated count’ van de lives at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘lives at is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-263 Name** | Een teaches at link: name wordt berekend als de subject label, gevolgd door ‘ teaches at ’, gevolgd door de object label. |
| **DR-264 Teaches At is in** | Een teaches at link: teaches at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-265 Teaches At Stated Here** | Een teaches at link geldt als voldoend aan: at stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches at is in’ is gezet. |
| **DR-266 Teaches At From Teaches At Paths Count** | Een teaches at link: teaches at from teaches at paths count is het aantal teaches at paths dat is gekoppeld aan de teaches at link. |
| **DR-267 Teaches At Holds** | Een teaches at link geldt als voldoend aan: at holds als ten minste één van het volgende geldt: de vlag ‘teaches at stated here’ is gezet of de teaches at from teaches at paths count groter is dan 0. |
| **DR-268 Teaches At is Concluded** | Een teaches at link geldt als voldoend aan: at is concluded als al het volgende geldt: de vlag ‘teaches at holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-269 Subject Label** | Een teaches at link: subject label is de name van de gekoppelde subject. |
| **DR-270 Object Label** | Een teaches at link: object label is de name van de gekoppelde object. |
| **DR-271 Teaches At is Stated and in** | Een teaches at link geldt als voldoend aan: at is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches at is in’ is gezet. |
| **DR-272 Conclusion Count** | Het veld ‘conclusion count’ van de teaches at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘teaches at is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-273 Stated Count** | Het veld ‘stated count’ van de teaches at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘teaches at is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-274 Name** | Een is classmate of links: name wordt berekend als de subject label, gevolgd door ‘ is classmate of ’, gevolgd door de object label. |
| **DR-275 Is Classmate of is in** | Een is classmate of links: is classmate of is in is waar wanneer de gekoppelde reasoning is een classmate of is in. |
| **DR-276 Is Classmate of Stated Here** | Een is classmate of links geldt als een classmate of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. |
| **DR-277 Symmetric is on** | Een is classmate of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-278 Is Classmate of Holds Reversed** | Een is classmate of links geldt als classmate of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘classmate of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | Een is classmate of links: is classmate of from is classmate of links reversed count is het aantal is classmate of links dat is gekoppeld aan de is classmate of links. |
| **DR-280 Is Classmate of Holds** | Een is classmate of links geldt als een classmate of holds als ten minste één van het volgende geldt: de vlag ‘classmate of stated here’ is gezet of de is classmate of from is classmate of links reversed count groter is dan 0. |
| **DR-281 Is Classmate of is Concluded** | Een is classmate of links geldt als classmate of is concluded als al het volgende geldt: de vlag ‘classmate of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-282 Subject Label** | Een is classmate of links: subject label is de name van de gekoppelde subject. |
| **DR-283 Object Label** | Een is classmate of links: object label is de name van de gekoppelde object. |
| **DR-284 Is Classmate of is Stated and in** | Een is classmate of links geldt als een classmate of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. |
| **DR-285 Conclusion Count** | Het veld ‘conclusion count’ van de is classmate of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘classmate of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-286 Stated Count** | Het veld ‘stated count’ van de is classmate of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘classmate of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-287 Name** | Een plays at link: name wordt berekend als de subject label, gevolgd door ‘ plays at ’, gevolgd door de object label. |
| **DR-288 Plays At is in** | Een plays at link: plays at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-289 Plays At Holds** | Een plays at link geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. |
| **DR-290 Plays At is Concluded** | Een plays at link geldt als voldoend aan: at is concluded als al het volgende geldt: de vlag ‘plays at holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-291 Subject Label** | Een plays at link: subject label is de name van de gekoppelde subject. |
| **DR-292 Object Label** | Een plays at link: object label is de name van de gekoppelde object. |
| **DR-293 Plays At is Stated and in** | Een plays at link geldt als voldoend aan: at is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. |
| **DR-294 Conclusion Count** | Het veld ‘conclusion count’ van de plays at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘plays at is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-295 Stated Count** | Het veld ‘stated count’ van de plays at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘plays at is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-296 Name** | Een teaches link: name wordt berekend als de subject label, gevolgd door ‘ teaches ’, gevolgd door de object label. |
| **DR-297 Teaches is in** | Een teaches link: teaches is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-298 Teaches Holds** | Een teaches link geldt als voldoend aan: holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. |
| **DR-299 Teaches is Concluded** | Een teaches link geldt als voldoend aan: is concluded als al het volgende geldt: de vlag ‘teaches holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-300 Subject Label** | Een teaches link: subject label is de name van de gekoppelde subject. |
| **DR-301 Object Label** | Een teaches link: object label is de name van de gekoppelde object. |
| **DR-302 Teaches is Stated and in** | Een teaches link geldt als voldoend aan: is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. |
| **DR-303 Conclusion Count** | Het veld ‘conclusion count’ van de teaches link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘teaches is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-304 Stated Count** | Het veld ‘stated count’ van de teaches link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘teaches is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-305 World Now** | Een reasoning: world now wordt berekend als het aantal seconden van de clock set at tot de huidige datum en tijd maal de clock speed afgerond op 0 decimalen seconden na de clock instant als al het volgende geldt: de vlag ‘clock is running’ is gezet en de clock set at een waarde heeft, in alle andere gevallen de clock instant als de clock instant een waarde heeft, in alle andere gevallen geen waarde. ⚠︎ mechanisch <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | Een reasoning: attends links conclusion count is het totaal van conclusion count over de attends links gekoppeld aan de reasoning. |
| **DR-307 Attends Links Stated Count** | Een reasoning: attends links stated count is het totaal van stated count over de attends links gekoppeld aan de reasoning. |
| **DR-308 Has Home Links Conclusion Count** | Een reasoning: has home links conclusion count is het totaal van conclusion count over de has home links gekoppeld aan de reasoning. |
| **DR-309 Has Home Links Stated Count** | Een reasoning: has home links stated count is het totaal van stated count over de has home links gekoppeld aan de reasoning. |
| **DR-310 Individuals Conclusion Count** | Een reasoning: individuals conclusion count is het totaal van conclusion count over de individuals gekoppeld aan de reasoning. |
| **DR-311 Individuals Contradiction Count** | Een reasoning: individuals contradiction count is het totaal van contradiction count over de individuals gekoppeld aan de reasoning. |
| **DR-312 Individuals Stated Count** | Een reasoning: individuals stated count is het totaal van stated count over de individuals gekoppeld aan de reasoning. |
| **DR-313 Is Ancestor of Links Conclusion Count** | Een reasoning: is ancestor of links conclusion count is het totaal van conclusion count over de is ancestor of links gekoppeld aan de reasoning. |
| **DR-314 Is Ancestor of Links Stated Count** | Een reasoning: is ancestor of links stated count is het totaal van stated count over de is ancestor of links gekoppeld aan de reasoning. |
| **DR-315 Is Classmate of Links Conclusion Count** | Een reasoning: is classmate of links conclusion count is het totaal van conclusion count over de is classmate of links gekoppeld aan de reasoning. |
| **DR-316 Is Classmate of Links Stated Count** | Een reasoning: is classmate of links stated count is het totaal van stated count over de is classmate of links gekoppeld aan de reasoning. |
| **DR-317 Is Friend of Links Conclusion Count** | Een reasoning: is friend of links conclusion count is het totaal van conclusion count over de is friend of links gekoppeld aan de reasoning. |
| **DR-318 Is Friend of Links Stated Count** | Een reasoning: is friend of links stated count is het totaal van stated count over de is friend of links gekoppeld aan de reasoning. |
| **DR-319 Is Grandparent of Links Conclusion Count** | Een reasoning: is grandparent of links conclusion count is het totaal van conclusion count over de is grandparent of links gekoppeld aan de reasoning. |
| **DR-320 Is Grandparent of Links Stated Count** | Een reasoning: is grandparent of links stated count is het totaal van stated count over de is grandparent of links gekoppeld aan de reasoning. |
| **DR-321 Is Parent of Links Conclusion Count** | Een reasoning: is parent of links conclusion count is het totaal van conclusion count over de is parent of links gekoppeld aan de reasoning. |
| **DR-322 Is Parent of Links Contradiction Count** | Een reasoning: is parent of links contradiction count is het totaal van contradiction count over de is parent of links gekoppeld aan de reasoning. |
| **DR-323 Is Parent of Links Stated Count** | Een reasoning: is parent of links stated count is het totaal van stated count over de is parent of links gekoppeld aan de reasoning. |
| **DR-324 Is Sibling of Links Conclusion Count** | Een reasoning: is sibling of links conclusion count is het totaal van conclusion count over de is sibling of links gekoppeld aan de reasoning. |
| **DR-325 Is Sibling of Links Stated Count** | Een reasoning: is sibling of links stated count is het totaal van stated count over de is sibling of links gekoppeld aan de reasoning. |
| **DR-326 Is Spouse of Links Conclusion Count** | Een reasoning: is spouse of links conclusion count is het totaal van conclusion count over de is spouse of links gekoppeld aan de reasoning. |
| **DR-327 Is Spouse of Links Stated Count** | Een reasoning: is spouse of links stated count is het totaal van stated count over de is spouse of links gekoppeld aan de reasoning. |
| **DR-328 Keeps House At Links Conclusion Count** | Een reasoning: keeps house at links conclusion count is het totaal van conclusion count over de keeps house at links gekoppeld aan de reasoning. |
| **DR-329 Keeps House At Links Stated Count** | Een reasoning: keeps house at links stated count is het totaal van stated count over de keeps house at links gekoppeld aan de reasoning. |
| **DR-330 Lives At Links Conclusion Count** | Een reasoning: lives at links conclusion count is het totaal van conclusion count over de lives at links gekoppeld aan de reasoning. |
| **DR-331 Lives At Links Stated Count** | Een reasoning: lives at links stated count is het totaal van stated count over de lives at links gekoppeld aan de reasoning. |
| **DR-332 Parent Home Links Conclusion Count** | Een reasoning: parent home links conclusion count is het totaal van conclusion count over de parent home links gekoppeld aan de reasoning. |
| **DR-333 Parent Home Links Stated Count** | Een reasoning: parent home links stated count is het totaal van stated count over de parent home links gekoppeld aan de reasoning. |
| **DR-334 Plays At Links Conclusion Count** | Een reasoning: plays at links conclusion count is het totaal van conclusion count over de plays at links gekoppeld aan de reasoning. |
| **DR-335 Plays At Links Stated Count** | Een reasoning: plays at links stated count is het totaal van stated count over de plays at links gekoppeld aan de reasoning. |
| **DR-336 Spouse Home Links Conclusion Count** | Een reasoning: spouse home links conclusion count is het totaal van conclusion count over de spouse home links gekoppeld aan de reasoning. |
| **DR-337 Spouse Home Links Stated Count** | Een reasoning: spouse home links stated count is het totaal van stated count over de spouse home links gekoppeld aan de reasoning. |
| **DR-338 Teaches At Links Conclusion Count** | Een reasoning: teaches at links conclusion count is het totaal van conclusion count over de teaches at links gekoppeld aan de reasoning. |
| **DR-339 Teaches At Links Stated Count** | Een reasoning: teaches at links stated count is het totaal van stated count over de teaches at links gekoppeld aan de reasoning. |
| **DR-340 Teaches Links Conclusion Count** | Een reasoning: teaches links conclusion count is het totaal van conclusion count over de teaches links gekoppeld aan de reasoning. |
| **DR-341 Teaches Links Stated Count** | Een reasoning: teaches links stated count is het totaal van stated count over de teaches links gekoppeld aan de reasoning. |
| **DR-342 Bandstand Member Count** | Een reasoning: bandstand member count is het aantal individuals van de reasoning dat bandstand zijn. |
| **DR-343 Big School Member Count** | Een reasoning: big school member count is het aantal individuals van de reasoning dat big school zijn. |
| **DR-344 Big School Student Member Count** | Een reasoning: big school student member count is het aantal individuals van de reasoning dat big school student zijn. |
| **DR-345 Building Member Count** | Een reasoning: building member count is het aantal individuals van de reasoning dat building zijn. |
| **DR-346 Child At Home Member Count** | Een reasoning: child at home member count is het aantal individuals van de reasoning dat child at home zijn. |
| **DR-347 Empty Building Member Count** | Een reasoning: empty building member count is het aantal individuals van de reasoning dat empty building zijn. |
| **DR-348 Has No Home Stated Member Count** | Een reasoning: has no home stated member count is het aantal individuals van de reasoning dat has no home stated zijn. |
| **DR-349 House Member Count** | Een reasoning: house member count is het aantal individuals van de reasoning dat house zijn. |
| **DR-350 Juggles Member Count** | Een reasoning: juggles member count is het aantal individuals van de reasoning dat juggles zijn. |
| **DR-351 Not a Parent Member Count** | Een reasoning: not a parent member count is het aantal individuals van de reasoning dat not a parent zijn. |
| **DR-352 Person Member Count** | Een reasoning: person member count is het aantal individuals van de reasoning dat person zijn. |
| **DR-353 School Member Count** | Een reasoning: school member count is het aantal individuals van de reasoning dat school zijn. |
| **DR-354 Student Member Count** | Een reasoning: student member count is het aantal individuals van de reasoning dat student zijn. |
| **DR-355 Teacher Member Count** | Een reasoning: teacher member count is het aantal individuals van de reasoning dat teacher zijn. |
| **DR-356 Count of Stated Facts** | Een reasoning: count of stated facts wordt berekend als de attends links stated count plus de has home links stated count plus de individuals stated count plus de is ancestor of links stated count plus de is classmate of links stated count plus de is friend of links stated count plus de is grandparent of links stated count plus de is parent of links stated count plus de is sibling of links stated count plus de is spouse of links stated count plus de keeps house at links stated count plus de lives at links stated count plus de parent home links stated count plus de plays at links stated count plus de spouse home links stated count plus de teaches at links stated count plus de teaches links stated count. |
| **DR-357 Count of Conclusions** | Een reasoning: count of conclusions wordt berekend als de attends links conclusion count plus de has home links conclusion count plus de individuals conclusion count plus de is ancestor of links conclusion count plus de is classmate of links conclusion count plus de is friend of links conclusion count plus de is grandparent of links conclusion count plus de is parent of links conclusion count plus de is sibling of links conclusion count plus de is spouse of links conclusion count plus de keeps house at links conclusion count plus de lives at links conclusion count plus de parent home links conclusion count plus de plays at links conclusion count plus de spouse home links conclusion count plus de teaches at links conclusion count plus de teaches links conclusion count. |
| **DR-358 Count of Contradictions** | Een reasoning: count of contradictions wordt berekend als de individuals contradiction count plus de is parent of links contradiction count. |
| **DR-359 Count of Violations** | Een reasoning: count of violations wordt berekend als 0. |
| **DR-360 Is Consistent** | Een reasoning geldt als consistent als al het volgende geldt: de count of contradictions 0 is en de count of violations 0 is. |
| **DR-361 Count of Unsatisfiable Classes** | Een reasoning: count of unsatisfiable classes wordt berekend als 0. |
| **DR-362 Name** | Een is grandparent of paths: name wordt berekend als de path start label, gevolgd door ‘ is grandparent of ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. |
| **DR-363 Path Start** | Een is grandparent of paths: path start is de subject van de gekoppelde upper. |
| **DR-364 Middle** | Een is grandparent of paths: middle is de object van de gekoppelde upper. |
| **DR-365 Lower Start** | Een is grandparent of paths: lower start is de subject van de gekoppelde lower. |
| **DR-366 Path End** | Een is grandparent of paths: path end is de object van de gekoppelde lower. |
| **DR-367 Upper Holds** | Een is grandparent of paths: upper holds is waar wanneer de gekoppelde upper is een parent of holds. |
| **DR-368 Lower Holds** | Een is grandparent of paths: lower holds is waar wanneer de gekoppelde lower is een parent of holds. |
| **DR-369 Meets** | Een is grandparent of paths geldt als voldoend aan: als al het volgende geldt: de middle de lower start is en de path start niet de path end is. |
| **DR-370 Chain is on** | Een is grandparent of paths: chain is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-371 Holds** | Een is grandparent of paths geldt als voldoend aan: als al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. |
| **DR-372 Is Grandparent of is in** | Een is grandparent of paths: is grandparent of is in is waar wanneer de gekoppelde reasoning is een grandparent of is in. |
| **DR-373 Is Grandparent of Holds** | Een is grandparent of paths geldt als een grandparent of holds als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘grandparent of is in’ is gezet. |
| **DR-374 Path Start Label** | Een is grandparent of paths: path start label is de subject label van de gekoppelde upper. |
| **DR-375 Middle Label** | Een is grandparent of paths: middle label is de object label van de gekoppelde upper. |
| **DR-376 Path End Label** | Een is grandparent of paths: path end label is de object label van de gekoppelde lower. |
| **DR-377 Name** | Een spouse home path: name wordt berekend als de path start label, gevolgd door ‘ lives at their spouse's home ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. |
| **DR-378 Path Start** | Een spouse home path: path start is de subject van de gekoppelde upper. |
| **DR-379 Middle** | Een spouse home path: middle is de object van de gekoppelde upper. |
| **DR-380 Lower Start** | Een spouse home path: lower start is de subject van de gekoppelde lower. |
| **DR-381 Path End** | Een spouse home path: path end is de object van de gekoppelde lower. |
| **DR-382 Upper Holds** | Een spouse home path: upper holds is waar wanneer de gekoppelde upper is een spouse of holds. |
| **DR-383 Lower Holds** | Een spouse home path: lower holds is waar wanneer de gekoppelde lower heeft een home holds. |
| **DR-384 Meets** | Een spouse home path geldt als voldoend aan: als al het volgende geldt: de middle de lower start is en de path start niet de path end is. |
| **DR-385 Chain is on** | Een spouse home path: chain is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-386 Start is Has No Home Stated** | Een spouse home path: start is has no home stated geldt wanneer de gekoppelde path start is has no home stated. |
| **DR-387 Holds** | Een spouse home path geldt als voldoend aan: als al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; de vlag ‘lower holds’ is gezet; en de vlag ‘start is has no home stated’ is gezet. |
| **DR-388 Spouse Home is in** | Een spouse home path: spouse home is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-389 Spouse Home Holds** | Een spouse home path is gemarkeerd als spouse home holds als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘spouse home is in’ is gezet. |
| **DR-390 Keeps House At is in** | Een spouse home path: keeps house at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-391 Subproperty is on** | Een spouse home path: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-392 Keeps House At Holds** | Een spouse home path geldt als voldoend aan: house at holds als al het volgende geldt: de vlag ‘holds’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de path start niet de path end is. |
| **DR-393 Lives At is in** | Een spouse home path: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-394 Lives At Holds** | Een spouse home path geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘holds’ is gezet; de vlag ‘keeps house at is in’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘spouse home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de path start niet de path end is. |
| **DR-395 Path Start Label** | Een spouse home path: path start label is de subject label van de gekoppelde upper. |
| **DR-396 Middle Label** | Een spouse home path: middle label is de object label van de gekoppelde upper. |
| **DR-397 Path End Label** | Een spouse home path: path end label is de object label van de gekoppelde lower. |
| **DR-398 Name** | Een parent home path: name wordt berekend als de path start label, gevolgd door ‘ lives at a parent's home ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. |
| **DR-399 Path Start** | Een parent home path: path start is de object van de gekoppelde upper. |
| **DR-400 Middle** | Een parent home path: middle is de subject van de gekoppelde upper. |
| **DR-401 Lower Start** | Een parent home path: lower start is de subject van de gekoppelde lower. |
| **DR-402 Path End** | Een parent home path: path end is de object van de gekoppelde lower. |
| **DR-403 Upper Holds** | Een parent home path: upper holds is waar wanneer de gekoppelde upper is child of holds reversed. |
| **DR-404 Lower Holds** | Een parent home path: lower holds is waar wanneer de gekoppelde lower is keeps house at holds. |
| **DR-405 Meets** | Een parent home path geldt als voldoend aan: als al het volgende geldt: de middle de lower start is en de path start niet de path end is. |
| **DR-406 Chain is on** | Een parent home path: chain is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-407 Start is Child At Home** | Een parent home path: start is child at home is waar wanneer de gekoppelde path start is een child at home. |
| **DR-408 Holds** | Een parent home path geldt als voldoend aan: als al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; de vlag ‘lower holds’ is gezet; en de vlag ‘start is child at home’ is gezet. |
| **DR-409 Parent Home is in** | Een parent home path: parent home is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-410 Parent Home Holds** | Een parent home path is gemarkeerd als parent home holds als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘parent home is in’ is gezet. |
| **DR-411 Lives At is in** | Een parent home path: lives at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-412 Subproperty is on** | Een parent home path: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-413 Lives At Holds** | Een parent home path geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘holds’ is gezet; de vlag ‘lives at is in’ is gezet; de vlag ‘parent home is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de path start niet de path end is. |
| **DR-414 Path Start Label** | Een parent home path: path start label is de object label van de gekoppelde upper. |
| **DR-415 Middle Label** | Een parent home path: middle label is de subject label van de gekoppelde upper. |
| **DR-416 Path End Label** | Een parent home path: path end label is de object label van de gekoppelde lower. |
| **DR-417 Name** | Een teaches at path: name wordt berekend als de path start label, gevolgd door ‘ teaches at ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. |
| **DR-418 Path Start** | Een teaches at path: path start is de subject van de gekoppelde upper. |
| **DR-419 Middle** | Een teaches at path: middle is de object van de gekoppelde upper. |
| **DR-420 Lower Start** | Een teaches at path: lower start is de subject van de gekoppelde lower. |
| **DR-421 Path End** | Een teaches at path: path end is de object van de gekoppelde lower. |
| **DR-422 Upper Holds** | Een teaches at path: upper holds is waar wanneer de gekoppelde upper is teaches holds. |
| **DR-423 Lower Holds** | Een teaches at path: lower holds is waar wanneer de gekoppelde lower is attends holds. |
| **DR-424 Meets** | Een teaches at path geldt als voldoend aan: als al het volgende geldt: de middle de lower start is en de path start niet de path end is. |
| **DR-425 Chain is on** | Een teaches at path: chain is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-426 Holds** | Een teaches at path geldt als voldoend aan: als al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. |
| **DR-427 Teaches At is in** | Een teaches at path: teaches at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-428 Teaches At Holds** | Een teaches at path geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘teaches at is in’ is gezet. |
| **DR-429 Path Start Label** | Een teaches at path: path start label is de subject label van de gekoppelde upper. |
| **DR-430 Middle Label** | Een teaches at path: middle label is de object label van de gekoppelde upper. |
| **DR-431 Path End Label** | Een teaches at path: path end label is de object label van de gekoppelde lower. |

## 5 Herleidbaarheid naar het schema

_De expressiekolom is de definitie van de regel in Documentatie-notatie —
dezelfde logica die het regelboek opslaat, geschreven voor een zakelijke lezer._

| Schema-element | Soort | Expressie |
|----------------|------|------------|
| **Individuals.Name** | formule | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | opzoekwaarde | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | formule | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | opzoekwaarde | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formule | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | opzoekwaarde | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | formule | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formule | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | opzoekwaarde | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | formule | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | opzoekwaarde | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | opzoekwaarde | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | formule | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | opzoekwaarde | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | formule | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | opzoekwaarde | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formule | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | opzoekwaarde | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | formule | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | opzoekwaarde | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | formule | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | formule | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | opzoekwaarde | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | formule | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | rollup | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | rollup | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | rollup | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | rollup | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | rollup | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | rollup | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | rollup | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | rollup | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formule | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | formule | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | opzoekwaarde | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | formule | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | formule | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | opzoekwaarde | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formule | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | formule | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | formule | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | rollup | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | formule | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | formule | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | formule | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | formule | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | opzoekwaarde | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formule | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | rollup | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | rollup | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | rollup | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | rollup | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | rollup | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | formule | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | opzoekwaarde | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | formule | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | opzoekwaarde | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | formule | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | opzoekwaarde | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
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
| **Individuals.DisjointIsOn** | opzoekwaarde | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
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
| **IsParentOfLinks.IsChildOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | opzoekwaarde | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formule | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formule | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formule | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formule | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formule | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | rollup | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | opzoekwaarde | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formule | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formule | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formule | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formule | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formule | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formule | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formule | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formule | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formule | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | rollup | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formule | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formule | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formule | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formule | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formule | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | formule | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | opzoekwaarde | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | formule | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | opzoekwaarde | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | formule | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | formule | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | formule | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | formule | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | formule | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | formule | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formule | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formule | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formule | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | rollup | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formule | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formule | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formule | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formule | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formule | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | formule | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | opzoekwaarde | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | formule | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | rollup | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | formule | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | formule | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | formule | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | formule | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | formule | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | formule | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | formule | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | opzoekwaarde | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | formule | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | rollup | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | formule | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | opzoekwaarde | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | formule | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | formule | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | formule | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | formule | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | formule | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | formule | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formule | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | opzoekwaarde | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formule | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | opzoekwaarde | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | opzoekwaarde | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formule | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formule | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formule | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formule | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formule | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formule | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | rollup | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | formule | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | rollup | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | opzoekwaarde | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formule | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formule | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formule | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formule | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formule | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | formule | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | opzoekwaarde | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | formule | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | rollup | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | rollup | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | formule | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | formule | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | formule | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | formule | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | formule | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | formule | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formule | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formule | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | rollup | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formule | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formule | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formule | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formule | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formule | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formule | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formule | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formule | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | rollup | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formule | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formule | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formule | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formule | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formule | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | formule | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | formule | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | rollup | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | rollup | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | rollup | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | rollup | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | rollup | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | formule | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | formule | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | formule | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | formule | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | formule | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | formule | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | formule | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | rollup | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | formule | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | formule | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | formule | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | formule | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | formule | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formule | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formule | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formule | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | rollup | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formule | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formule | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formule | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formule | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formule | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formule | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | opzoekwaarde | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formule | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formule | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formule | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formule | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formule | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formule | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | opzoekwaarde | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formule | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formule | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formule | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formule | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formule | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | formule | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | rollup | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | rollup | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | rollup | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | rollup | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | rollup | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | rollup | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | rollup | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | rollup | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | rollup | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | rollup | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | rollup | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | rollup | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | rollup | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | rollup | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | rollup | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | rollup | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | rollup | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | rollup | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | rollup | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | rollup | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | rollup | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | rollup | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | rollup | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | rollup | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | rollup | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | rollup | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | rollup | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | rollup | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | rollup | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | rollup | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | rollup | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | rollup | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | rollup | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | rollup | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | rollup | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | rollup | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formule | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formule | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formule | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formule | `0` |
| **Reasoning.IsConsistent** | formule | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | formule | `0` |
| **IsGrandparentOfPaths.Name** | formule | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | opzoekwaarde | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | opzoekwaarde | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | opzoekwaarde | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | opzoekwaarde | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | opzoekwaarde | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | opzoekwaarde | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | opzoekwaarde | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formule | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | formule | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | opzoekwaarde | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | opzoekwaarde | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | opzoekwaarde | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | opzoekwaarde | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | opzoekwaarde | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | opzoekwaarde | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | opzoekwaarde | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | opzoekwaarde | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | opzoekwaarde | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | formule | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | opzoekwaarde | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | formule | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | formule | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | opzoekwaarde | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | opzoekwaarde | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | opzoekwaarde | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | formule | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | opzoekwaarde | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | opzoekwaarde | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | opzoekwaarde | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | opzoekwaarde | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | opzoekwaarde | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | opzoekwaarde | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | opzoekwaarde | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | opzoekwaarde | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | opzoekwaarde | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | formule | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | formule | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | opzoekwaarde | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | formule | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | opzoekwaarde | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | opzoekwaarde | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | opzoekwaarde | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | opzoekwaarde | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | opzoekwaarde | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | opzoekwaarde | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | opzoekwaarde | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | opzoekwaarde | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | formule | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | opzoekwaarde | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | opzoekwaarde | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | opzoekwaarde | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — de declaratieve notatie voor bedrijfsregels van **Ronald G. Ross**, volgens de conventies van **SBVR** — komt binnenkort. Tot die tijd toont deze pagina de gewone documentatie. [www.RonRoss.info](https://www.RonRoss.info)
