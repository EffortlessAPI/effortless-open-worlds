# 📘 Effortless Open Worlds, with a rulebook underneath — Documentazione

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Regole di business dichiarative generate dal libro delle regole. Ogni enunciato
> esprime una verità del dominio di business — non è una procedura né un imperativo.
> Le formule del libro delle regole sono l'unica fonte di verità; questo documento
> ne è la lettura in linguaggio chiaro.

## 1 Vocabolario di business

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determinato per priorità: l'individual ID se il label è vuoto; in tutti gli altri casi, il label. | _The individual's label, or its id when it has none._ |
| Label | Un attributo definito. | _Its rdfs:label._ |
| Is Stated Bandstand | Un attributo definito. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Un attributo definito. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Un attributo definito. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Un attributo definito. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Un attributo definito. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Un attributo definito. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Un attributo definito. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Un attributo definito. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Un attributo definito. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Un attributo definito. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Un attributo definito. | _hasFavoriteColor._ |
| Has Grade Level | Un attributo definito. | _hasGradeLevel._ |
| Has Role | Un attributo definito. | _hasRole._ |
| House Number | Un attributo definito. | _houseNumber._ |
| Is Juggler | Un attributo definito. | _isJuggler._ |
| On Street | Un attributo definito. | _onStreet._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Vero quando il reasoning collegato è in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Vero quando vale tutto quanto segue: l'indicatore “bandstand class is in” è attivo e l'indicatore “stated bandstand” è attivo. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Il numero di attends links dell'individual che soddisfano: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e l'attends as object count è maggiore di 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Vero quando il reasoning collegato è in. | _Whether the class School is part of the ontology._ |
| Is School | Vero quando vale tutto quanto segue: l'indicatore “school class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated school” è attivo o l'indicatore “school by domain” è attivo. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Il numero di attends links dell'individual che soddisfano: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: l'attends as subject count è maggiore di 0; il has grade level ha un valore; o il has role ha un valore. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Vero quando il reasoning collegato è in. | _Whether the class Student is part of the ontology._ |
| Is Student | Vero quando vale tutto quanto segue: l'indicatore “student class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated student” è attivo o l'indicatore “student by domain” è attivo. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Ripreso dal reasoning collegato. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Il numero di attends links dell'individual che soddisfano: holds e sono subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Vero quando il reasoning collegato è in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Vero quando vale tutto quanto segue: l'indicatore “big school class is in” è attivo e vale tutto quanto segue: l'indicatore “school” è attivo e il big school count è almeno il big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Il numero di attends links dell'individual che soddisfano: holds e sono object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Vero quando il reasoning collegato è in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Vero quando vale tutto quanto segue: l'indicatore “big school student class is in” è attivo e il big school student count è maggiore di 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “school” è attivo. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Vero quando il reasoning collegato è in. | _Whether the class Building is part of the ontology._ |
| Is Building | Vero quando vale tutto quanto segue: l'indicatore “building class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated building” è attivo o l'indicatore “building by subclass” è attivo. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Vero quando il reasoning collegato è in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Vero quando vale tutto quanto segue: l'indicatore “child at home class is in” è attivo e l'indicatore “stated child at home” è attivo. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “child at home itself” è attivo. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Vero quando il reasoning collegato ha un no home stated class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Vero quando vale tutto quanto segue: l'indicatore “no home stated class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated has no home stated” è attivo o l'indicatore “has no home stated by subclass” è attivo. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Il numero di has home links dell'individual che hanno home holds. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Il numero di is ancestor of links dell'individual che sono ancestor of holds. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Il numero di is friend of links dell'individual che sono friend of holds. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Il numero di is parent of links dell'individual che sono parent of holds. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Il numero di is sibling of links dell'individual che sono sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Il numero di is spouse of links dell'individual che sono spouse of holds. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Il numero di is ancestor of links dell'individual che sono ancestor of holds. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Il numero di is friend of links dell'individual che sono friend of holds. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Il numero di is parent of links dell'individual che sono parent of holds. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: il has home as subject count è maggiore di 0; l'is ancestor of as subject count è maggiore di 0; l'is friend of as subject count è maggiore di 0; l'is parent of as subject count è maggiore di 0; l'is sibling of as subject count è maggiore di 0; l'is spouse of as subject count è maggiore di 0; l'is ancestor of as object count è maggiore di 0; l'is friend of as object count è maggiore di 0; l'is parent of as object count è maggiore di 0; il has favorite color ha un valore; o l'is juggler, seguito da una stringa vuota ha un valore. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “child at home itself” è attivo. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Vero quando il reasoning collegato è in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Vero quando vale tutto quanto segue: l'indicatore “not a parent class is in” è attivo e l'indicatore “not a parent by subclass” è attivo. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e vale almeno una delle seguenti: l'indicatore “has no home stated itself” è attivo; l'indicatore “not a parent itself” è attivo; o l'indicatore “student” è attivo. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Vero quando il reasoning collegato è in. | _Whether the class Person is part of the ontology._ |
| Is Person | Vero quando vale tutto quanto segue: l'indicatore “person class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated person” è attivo; l'indicatore “person by domain” è attivo; o l'indicatore “person by subclass” è attivo. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Il numero di has home links dell'individual che hanno home holds. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Vero quando vale tutto quanto segue: l'indicatore “person” è attivo e il has no home stated count è 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Vero quando vale tutto quanto segue: l'indicatore “no home stated class is in” è attivo e vale almeno una delle seguenti: l'indicatore “has no home stated itself” è attivo o l'indicatore “has no home stated by definition” è attivo. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Il numero di is parent of links dell'individual che sono parent of holds. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Vero quando vale tutto quanto segue: l'indicatore “person” è attivo e il not a parent count è 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Vero quando vale tutto quanto segue: l'indicatore “not a parent class is in” è attivo e vale almeno una delle seguenti: l'indicatore “not a parent itself” è attivo o l'indicatore “not a parent by definition” è attivo. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Vero quando vale tutto quanto segue: l'indicatore “has no home stated” è attivo e l'indicatore “not a parent” è attivo. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Vero quando vale tutto quanto segue: l'indicatore “child at home class is in” è attivo e vale almeno una delle seguenti: l'indicatore “child at home itself” è attivo o l'indicatore “child at home by definition” è attivo. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Il numero di attends links dell'individual che soddisfano: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Vero quando il reasoning collegato è in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Vero quando vale tutto quanto segue: l'indicatore “empty building class is in” è attivo e vale tutto quanto segue: l'indicatore “building” è attivo e l'empty building count è 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Il numero di has home links dell'individual che hanno home holds. | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | Il numero di keeps house at links dell'individual che soddisfano: house at holds. | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | Il numero di lives at links dell'individual che soddisfano: at holds. | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | Il numero di parent home links dell'individual che sono parent home holds. | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | Il numero di spouse home links dell'individual che sono spouse home holds. | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: il has home as object count è maggiore di 0; il keeps house at as object count è maggiore di 0; il lives at as object count è maggiore di 0; il parent home as object count è maggiore di 0; il spouse home as object count è maggiore di 0; il house number ha un valore; o l'on street ha un valore. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Vero quando il reasoning collegato è in. | _Whether the class House is part of the ontology._ |
| Is House | Vero quando vale tutto quanto segue: l'indicatore “house class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated house” è attivo o l'indicatore “house by domain” è attivo. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Vero quando il reasoning collegato è in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Vero quando vale tutto quanto segue: l'indicatore “juggles class is in” è attivo e vale tutto quanto segue: l'is juggler, seguito da una stringa vuota ha un valore e l'is juggler è vero. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Vero quando il reasoning collegato è in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Vero quando vale tutto quanto segue: l'indicatore “teacher class is in” è attivo e l'indicatore “stated teacher” è attivo. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Vero quando vale tutto quanto segue: l'indicatore “bandstand” è attivo e l'indicatore “stated bandstand” non è attivo. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Vero quando vale tutto quanto segue: l'indicatore “building” è attivo e l'indicatore “stated building” non è attivo. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Vero quando vale tutto quanto segue: l'indicatore “child at home” è attivo e l'indicatore “stated child at home” non è attivo. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Vero quando vale tutto quanto segue: l'indicatore “has no home stated” è attivo e l'indicatore “stated has no home stated” non è attivo. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Vero quando vale tutto quanto segue: l'indicatore “house” è attivo e l'indicatore “stated house” non è attivo. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Vero quando vale tutto quanto segue: l'indicatore “person” è attivo e l'indicatore “stated person” non è attivo. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Vero quando vale tutto quanto segue: l'indicatore “school” è attivo e l'indicatore “stated school” non è attivo. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Vero quando vale tutto quanto segue: l'indicatore “student” è attivo e l'indicatore “stated student” non è attivo. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Vero quando vale tutto quanto segue: l'indicatore “teacher” è attivo e l'indicatore “stated teacher” non è attivo. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Vero quando vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “house” è attivo; e l'indicatore “person” è attivo. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Vero quando vale tutto quanto segue: l'indicatore “stated bandstand” è attivo e l'indicatore “bandstand class is in” è attivo. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Vero quando vale tutto quanto segue: l'indicatore “stated building” è attivo e l'indicatore “building class is in” è attivo. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Vero quando vale tutto quanto segue: l'indicatore “stated child at home” è attivo e l'indicatore “child at home class is in” è attivo. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated has no home stated” è attivo e l'indicatore “no home stated class is in” è attivo. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Vero quando vale tutto quanto segue: l'indicatore “stated house” è attivo e l'indicatore “house class is in” è attivo. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Vero quando vale tutto quanto segue: l'indicatore “stated person” è attivo e l'indicatore “person class is in” è attivo. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Vero quando vale tutto quanto segue: l'indicatore “stated school” è attivo e l'indicatore “school class is in” è attivo. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Vero quando vale tutto quanto segue: l'indicatore “stated student” è attivo e l'indicatore “student class is in” è attivo. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Vero quando vale tutto quanto segue: l'indicatore “stated teacher” è attivo e l'indicatore “teacher class is in” è attivo. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “bandstand concluded” è attivo; l'indicatore “big school” è attivo; l'indicatore “big school student” è attivo; l'indicatore “building concluded” è attivo; l'indicatore “child at home concluded” è attivo; l'indicatore “empty building” è attivo; l'indicatore “has no home stated concluded” è attivo; l'indicatore “house concluded” è attivo; l'indicatore “juggles” è attivo; l'indicatore “not a parent” è attivo; l'indicatore “person concluded” è attivo; l'indicatore “school concluded” è attivo; l'indicatore “student concluded” è attivo; e l'indicatore “teacher concluded” è attivo. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinato per priorità: 1 se l'indicatore “house and person” è attivo; in tutti gli altri casi, 0. | _How many contradictions this row shows._ |
| Stated Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “stated bandstand and in” è attivo; l'indicatore “stated building and in” è attivo; l'indicatore “stated child at home and in” è attivo; l'indicatore “stated has no home stated and in” è attivo; l'indicatore “stated house and in” è attivo; l'indicatore “stated person and in” è attivo; l'indicatore “stated school and in” è attivo; l'indicatore “stated student and in” è attivo; l'indicatore “stated teacher and in” è attivo; il has favorite color ha un valore; il has grade level ha un valore; il has role ha un valore; il house number ha un valore; l'is juggler, seguito da una stringa vuota ha un valore; e l'on street ha un valore. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is parent of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Is Stated As Inverse | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Vero quando il reasoning collegato è un child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Vero quando il reasoning collegato è un parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Vero quando vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Vero quando vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Vero quando il reasoning collegato è un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Vero quando vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Vero quando vale tutto quanto segue: l'indicatore “child of holds reversed” è attivo e l'indicatore “stated as inverse” non è attivo. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “parent of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Il numero di is spouse of links collegati a l'is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Vero quando vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “parent of holds” è attivo; e l'is parent of meets is spouse of count è maggiore di 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Il name del subject collegato dell'is parent of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is concluded reversed” è attivo e l'indicatore “parent of is concluded” è attivo. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinato per priorità: 1 se l'indicatore “parent of clashes is spouse of” è attivo; in tutti gli altri casi, 0. | _How many contradictions this row shows._ |
| Stated Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is stated and in” è attivo e l'indicatore “parent of is stated and in” è attivo. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is friend of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Vero quando il reasoning collegato è un friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “friend of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Il numero di is friend of links collegati a l'is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “friend of stated here” è attivo o l'is friend of from is friend of links reversed count è maggiore di 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “friend of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is friend of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “friend of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “friend of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « has home », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Vero quando il reasoning collegato ha un home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “home is in” è attivo. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | Vero quando il reasoning collegato è in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “home is in” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “home is in” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Vero quando vale tutto quanto segue: l'indicatore “home holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del has home link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del has home link. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “home is in” è attivo. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “home is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “home is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is spouse of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Vero quando il reasoning collegato è un spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “spouse of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Il numero di is spouse of links collegati a l'is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “spouse of stated here” è attivo o l'is spouse of from is spouse of links reversed count è maggiore di 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “spouse of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “spouse of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “spouse of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « lives at a parent's home », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | Vero quando il reasoning collegato è in. | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent home is in” è attivo. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | Il numero di parent home paths collegati a il parent home link. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | Vero quando vale almeno una delle seguenti: l'indicatore “parent home stated here” è attivo o il parent home from parent home paths count è maggiore di 0. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “parent home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | Vero quando vale tutto quanto segue: l'indicatore “parent home holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del parent home link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del parent home link. | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent home is in” è attivo. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “parent home is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “parent home is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « lives at their spouse's home », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | Vero quando il reasoning collegato è in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse home is in” è attivo. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | Il numero di spouse home paths collegati a il spouse home link. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | Vero quando vale almeno una delle seguenti: l'indicatore “spouse home stated here” è attivo o il spouse home from spouse home paths count è maggiore di 0. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | Vero quando il reasoning collegato è in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | Vero quando vale tutto quanto segue: l'indicatore “spouse home holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del spouse home link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del spouse home link. | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse home is in” è attivo. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “spouse home is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “spouse home is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « attends », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Vero quando il reasoning collegato è in. | _Whether attends is part of the ontology._ |
| Attends Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Vero quando il subject collegato è un student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Vero quando il object collegato è un big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Vero quando vale tutto quanto segue: l'indicatore “attends holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'attends link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “attends is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “attends is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is ancestor of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Vero quando il reasoning collegato è un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Il numero di is parent of links collegati a l'is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Vero quando vale almeno una delle seguenti: l'indicatore “ancestor of stated here” è attivo o l'is ancestor of from is parent of links count è maggiore di 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Un attributo definito. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Il numero di vw is ancestor of links closure where holds directly collegati a l'is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “holds directly” è attivo o vale tutto quanto segue: l'indicatore “transitive is on” è attivo e l'is ancestor of reach count è maggiore di 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “ancestor of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “ancestor of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “ancestor of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « keeps house at », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | Vero quando il reasoning collegato è in. | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “keeps house at is in” è attivo. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | Il numero di has home links collegati a il keeps house at link. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | Il numero di spouse home links collegati a il keeps house at link. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | Il numero di spouse home paths collegati a il keeps house at link. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | Vero quando vale almeno una delle seguenti: l'indicatore “keeps house at stated here” è attivo; il keeps house at from has home links count è maggiore di 0; il keeps house at from spouse home links count è maggiore di 0; o il keeps house at from spouse home paths count è maggiore di 0. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | Vero quando vale tutto quanto segue: l'indicatore “keeps house at holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del keeps house at link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del keeps house at link. | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “keeps house at is in” è attivo. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “keeps house at is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “keeps house at is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is grandparent of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Vero quando il reasoning collegato è un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Il numero di is grandparent of paths collegati a l'is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “grandparent of stated here” è attivo o l'is grandparent of from is grandparent of paths count è maggiore di 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “grandparent of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “grandparent of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “grandparent of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is sibling of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Vero quando il reasoning collegato è un sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “sibling of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Il numero di is sibling of links collegati a l'is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “sibling of stated here” è attivo o l'is sibling of from is sibling of links reversed count è maggiore di 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “sibling of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “sibling of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “sibling of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « lives at », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “lives at is in” è attivo. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Il numero di has home links collegati a il lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | Il numero di keeps house at links collegati a il lives at link. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | Il numero di parent home links collegati a il lives at link. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | Il numero di parent home paths collegati a il lives at link. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | Il numero di spouse home links collegati a il lives at link. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | Il numero di spouse home paths collegati a il lives at link. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | Vero quando vale almeno una delle seguenti: l'indicatore “lives at stated here” è attivo; il lives at from has home links count è maggiore di 0; il lives at from keeps house at links count è maggiore di 0; il lives at from parent home links count è maggiore di 0; il lives at from parent home paths count è maggiore di 0; il lives at from spouse home links count è maggiore di 0; o il lives at from spouse home paths count è maggiore di 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Vero quando vale tutto quanto segue: l'indicatore “lives at holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del lives at link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del lives at link. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “lives at is in” è attivo. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “lives at is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “lives at is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « teaches at », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Vero quando il reasoning collegato è in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches at is in” è attivo. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Il numero di teaches at paths collegati a il teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Vero quando vale almeno una delle seguenti: l'indicatore “teaches at stated here” è attivo o il teaches at from teaches at paths count è maggiore di 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Vero quando vale tutto quanto segue: l'indicatore “teaches at holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del teaches at link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del teaches at link. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches at is in” è attivo. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “teaches at is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “teaches at is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is classmate of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Vero quando il reasoning collegato è un classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “classmate of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Il numero di is classmate of links collegati a l'is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “classmate of stated here” è attivo o l'is classmate of from is classmate of links reversed count è maggiore di 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “classmate of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “classmate of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “classmate of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « plays at », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Vero quando il reasoning collegato è in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Vero quando vale tutto quanto segue: l'indicatore “plays at holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del plays at link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “plays at is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “plays at is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « teaches », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Un attributo definito. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Vero quando il reasoning collegato è in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Vero quando vale tutto quanto segue: l'indicatore “teaches holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del teaches link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “teaches is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “teaches is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Table** | Un ERB table è identificato dal suo table name. | — |
| Table Name | Un attributo definito. | — |
| Ontology Role | Un attributo definito. | — |
| Ontology Label | Un attributo definito. | — |
| Rdfs Label | Un attributo definito. | — |
| Subject Field | Un attributo definito. | — |
| Object Field | Un attributo definito. | — |
| Value Field | Un attributo definito. | — |
| Stated Field | Un attributo definito. | — |
| Inverse Label | Un attributo definito. | — |
| Inverse Rdfs Label | Un attributo definito. | — |
| Inverse Stated Field | Un attributo definito. | — |
| Is Symmetric | Un attributo definito. | — |
| Is Transitive | Un attributo definito. | — |
| Is Functional | Un attributo definito. | — |
| Is Irreflexive | Un attributo definito. | — |
| Is Asymmetric | Un attributo definito. | — |
| Sub Property of | Un attributo definito. | — |
| Disjoint With | Un attributo definito. | — |
| Chain of | Un attributo definito. | — |
| Chain From | Un attributo definito. | — |
| Domain Class | Un attributo definito. | — |
| Range Class | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Field** | Un ERB field è identificato dal suo ERB table. | — |
| ERB Table | Un attributo definito. | — |
| Field Name | Un attributo definito. | — |
| Ontology Role | Un attributo definito. | — |
| Ontology Label | Un attributo definito. | — |
| Type of | Un attributo definito. | — |
| Rdfs Label | Un attributo definito. | — |
| Disjoint Classes | Un attributo definito. | — |
| Rows are Distinct | Un attributo definito. | — |
| Is Functional | Un attributo definito. | — |
| Is Symmetric | Un attributo definito. | — |
| Is Transitive | Un attributo definito. | — |
| Is Irreflexive | Un attributo definito. | — |
| Is Asymmetric | Un attributo definito. | — |
| Sub Property of | Un attributo definito. | — |
| Disjoint With | Un attributo definito. | — |
| Domain Class | Un attributo definito. | — |
| Range Class | Un attributo definito. | — |
| Intersection of | Un attributo definito. | — |
| On Property | Un attributo definito. | — |
| On Inverse | Un attributo definito. | — |
| Has Value | Un attributo definito. | — |
| Some Values From | Un attributo definito. | — |
| Min Count | Un attributo definito. | — |
| On Class | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Un attributo definito. | — |
| Predicate | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Object is Literal | Un attributo definito. | — |
| Datatype | Un attributo definito. | — |
| Turtle | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary** | Un vocabulary è identificato dal suo label. | — |
| Label | Un attributo definito. | — |
| Namespace | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | Un vocabulary link è identificato dal suo thing. | — |
| Thing | Un attributo definito. | — |
| Property | Un attributo definito. | — |
| Relation | Un attributo definito. | — |
| Vocabulary | Un attributo definito. | — |
| Local Name | Un attributo definito. | — |
| Outside Label | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Un attributo definito. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Un attributo definito. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Un attributo definito. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Un attributo definito. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Un attributo definito. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Un attributo definito. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Un attributo definito. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Un attributo definito. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Un attributo definito. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Un attributo definito. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Un attributo definito. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Un attributo definito. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Un attributo definito. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Un attributo definito. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Un attributo definito. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Un attributo definito. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Un attributo definito. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Un attributo definito. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | Un attributo definito. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Un attributo definito. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | Un attributo definito. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Un attributo definito. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | Un attributo definito. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Un attributo definito. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Un attributo definito. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Un attributo definito. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Un attributo definito. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Un attributo definito. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Un attributo definito. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Un attributo definito. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Un attributo definito. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Un attributo definito. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Un attributo definito. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Un attributo definito. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Un attributo definito. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Un attributo definito. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Un attributo definito. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Un attributo definito. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Un attributo definito. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Un attributo definito. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Un attributo definito. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Un attributo definito. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Un attributo definito. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Calcolato come il numero di secondi da il clock set at a la data e l'ora correnti per il clock speed arrotondato a 0 decimale/i secondi dopo il clock instant se vale tutto quanto segue: l'indicatore “clock is running” è attivo e il clock set at ha un valore, in tutti gli altri casi il clock instant se il clock instant ha un valore, in tutti gli altri casi nessun valore. ⚠︎ meccanica <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Un attributo definito. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Il totale di conclusion count tra i attends links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Il totale di stated count tra i attends links collegati a il reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Il totale di conclusion count tra i has home links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Il totale di stated count tra i has home links collegati a il reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Il totale di conclusion count tra i individuals collegati a il reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Il totale di contradiction count tra i individuals collegati a il reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Il totale di stated count tra i individuals collegati a il reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Il totale di conclusion count tra i is ancestor of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Il totale di stated count tra i is ancestor of links collegati a il reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Il totale di conclusion count tra i is classmate of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Il totale di stated count tra i is classmate of links collegati a il reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Il totale di conclusion count tra i is friend of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Il totale di stated count tra i is friend of links collegati a il reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Il totale di conclusion count tra i is grandparent of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Il totale di stated count tra i is grandparent of links collegati a il reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Il totale di conclusion count tra i is parent of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Il totale di contradiction count tra i is parent of links collegati a il reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Il totale di stated count tra i is parent of links collegati a il reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Il totale di conclusion count tra i is sibling of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Il totale di stated count tra i is sibling of links collegati a il reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Il totale di conclusion count tra i is spouse of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Il totale di stated count tra i is spouse of links collegati a il reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | Il totale di conclusion count tra i keeps house at links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | Il totale di stated count tra i keeps house at links collegati a il reasoning. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | Il totale di conclusion count tra i lives at links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Il totale di stated count tra i lives at links collegati a il reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | Il totale di conclusion count tra i parent home links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | Il totale di stated count tra i parent home links collegati a il reasoning. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | Il totale di conclusion count tra i plays at links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Il totale di stated count tra i plays at links collegati a il reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | Il totale di conclusion count tra i spouse home links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | Il totale di stated count tra i spouse home links collegati a il reasoning. | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | Il totale di conclusion count tra i teaches at links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Il totale di stated count tra i teaches at links collegati a il reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Il totale di conclusion count tra i teaches links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Il totale di stated count tra i teaches links collegati a il reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Il numero di individuals del reasoning che sono bandstand. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Il numero di individuals del reasoning che sono big school. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Il numero di individuals del reasoning che sono big school student. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Il numero di individuals del reasoning che sono building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Il numero di individuals del reasoning che sono child at home. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Il numero di individuals del reasoning che sono empty building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Il numero di individuals del reasoning che sono has no home stated. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Il numero di individuals del reasoning che sono house. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Il numero di individuals del reasoning che sono juggles. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Il numero di individuals del reasoning che sono not a parent. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Il numero di individuals del reasoning che sono person. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Il numero di individuals del reasoning che sono school. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Il numero di individuals del reasoning che sono student. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Il numero di individuals del reasoning che sono teacher. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Calcolato come l'attends links stated count più il has home links stated count più l'individuals stated count più l'is ancestor of links stated count più l'is classmate of links stated count più l'is friend of links stated count più l'is grandparent of links stated count più l'is parent of links stated count più l'is sibling of links stated count più l'is spouse of links stated count più il keeps house at links stated count più il lives at links stated count più il parent home links stated count più il plays at links stated count più il spouse home links stated count più il teaches at links stated count più il teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calcolato come l'attends links conclusion count più il has home links conclusion count più l'individuals conclusion count più l'is ancestor of links conclusion count più l'is classmate of links conclusion count più l'is friend of links conclusion count più l'is grandparent of links conclusion count più l'is parent of links conclusion count più l'is sibling of links conclusion count più l'is spouse of links conclusion count più il keeps house at links conclusion count più il lives at links conclusion count più il parent home links conclusion count più il plays at links conclusion count più il spouse home links conclusion count più il teaches at links conclusion count più il teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Calcolato come l'individuals contradiction count più l'is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calcolato come 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Vero quando vale tutto quanto segue: il count of contradictions è 0 e il count of violations è 0. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | Calcolato come 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>Dati di esempio</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-28T11:16:52+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calcolato come il path start label, seguito da « is grandparent of », seguito da il path end label, seguito da « through », seguito da il middle label. | _The row in words._ |
| Upper | Un attributo definito. | _The row that makes isParentOf true._ |
| Lower | Un attributo definito. | _The row that makes isParentOf true._ |
| Path Start | Il subject del upper collegato dell'is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Il object del upper collegato dell'is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | Il subject del lower collegato dell'is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | Il object del lower collegato dell'is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Vero quando il upper collegato è un parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Vero quando il lower collegato è un parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vero quando vale tutto quanto segue: il middle è il lower start e il path start non è il path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Vero quando vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Vero quando il reasoning collegato è un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “grandparent of is in” è attivo. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | Il subject label del upper collegato dell'is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | Il object label del upper collegato dell'is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | Il object label del lower collegato dell'is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | Calcolato come il path start label, seguito da « lives at their spouse's home », seguito da il path end label, seguito da « through », seguito da il middle label. | _The row in words._ |
| Upper | Un attributo definito. | _The row that makes isSpouseOf true._ |
| Lower | Un attributo definito. | _The row that makes hasHome true._ |
| Path Start | Il subject del upper collegato del spouse home path. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | Il object del upper collegato del spouse home path. | _Where the isSpouseOf fact ends._ |
| Lower Start | Il subject del lower collegato del spouse home path. | _Where the hasHome fact begins._ |
| Path End | Il object del lower collegato del spouse home path. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Vero quando il upper collegato è un spouse of holds. | _Whether the isSpouseOf fact holds._ |
| Lower Holds | Vero quando il lower collegato ha un home holds. | _Whether the hasHome fact holds._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vero quando vale tutto quanto segue: il middle è il lower start e il path start non è il path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Vero quando il path start collegato è has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Vero quando vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; l'indicatore “lower holds” è attivo; e l'indicatore “start is has no home stated” è attivo. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | Vero quando il reasoning collegato è in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “spouse home is in” è attivo. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | Vero quando il reasoning collegato è in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il path start non è il path end. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il path start non è il path end. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Il subject label del upper collegato del spouse home path. | _The name of the individual the path begins at._ |
| Middle Label | Il object label del upper collegato del spouse home path. | _The name of the individual the path passes through._ |
| Path End Label | Il object label del lower collegato del spouse home path. | _The name of the individual the path ends at._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | Calcolato come il path start label, seguito da « lives at a parent's home », seguito da il path end label, seguito da « through », seguito da il middle label. | _The row in words._ |
| Upper | Un attributo definito. | _The row that makes isChildOf true._ |
| Lower | Un attributo definito. | _The row that makes keepsHouseAt true._ |
| Path Start | Il object del upper collegato del parent home path. | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | Il subject del upper collegato del parent home path. | _Where the isChildOf fact ends._ |
| Lower Start | Il subject del lower collegato del parent home path. | _Where the keepsHouseAt fact begins._ |
| Path End | Il object del lower collegato del parent home path. | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | Vero quando il upper collegato è child of holds reversed. | _Whether the isChildOf fact holds._ |
| Lower Holds | Vero quando il lower collegato è keeps house at holds. | _Whether the keepsHouseAt fact holds._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vero quando vale tutto quanto segue: il middle è il lower start e il path start non è il path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Vero quando il path start collegato è un child at home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Vero quando vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; l'indicatore “lower holds” è attivo; e l'indicatore “start is child at home” è attivo. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | Vero quando il reasoning collegato è in. | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “parent home is in” è attivo. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | Vero quando il reasoning collegato è in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “parent home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il path start non è il path end. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Il object label del upper collegato del parent home path. | _The name of the individual the path begins at._ |
| Middle Label | Il subject label del upper collegato del parent home path. | _The name of the individual the path passes through._ |
| Path End Label | Il object label del lower collegato del parent home path. | _The name of the individual the path ends at._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Calcolato come il path start label, seguito da « teaches at », seguito da il path end label, seguito da « through », seguito da il middle label. | _The row in words._ |
| Upper | Un attributo definito. | _The row that makes teaches true._ |
| Lower | Un attributo definito. | _The row that makes attends true._ |
| Path Start | Il subject del upper collegato del teaches at path. | _Where the path begins: who the teaches fact is said of._ |
| Middle | Il object del upper collegato del teaches at path. | _Where the teaches fact ends._ |
| Lower Start | Il subject del lower collegato del teaches at path. | _Where the attends fact begins._ |
| Path End | Il object del lower collegato del teaches at path. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Vero quando il upper collegato è teaches holds. | _Whether the teaches fact holds._ |
| Lower Holds | Vero quando il lower collegato è attends holds. | _Whether the attends fact holds._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vero quando vale tutto quanto segue: il middle è il lower start e il path start non è il path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Vero quando vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Vero quando il reasoning collegato è in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “teaches at is in” è attivo. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | Il subject label del upper collegato del teaches at path. | _The name of the individual the path begins at._ |
| Middle Label | Il object label del upper collegato del teaches at path. | _The name of the individual the path passes through._ |
| Path End Label | Il object label del lower collegato del teaches at path. | _The name of the individual the path ends at._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Un attributo definito. | _link (a property's fact) or class (a membership)._ |
| Term | Un attributo definito. | _The property or the class._ |
| Words | Un attributo definito. | _The term in words: its label where the ontology gives one._ |
| Table Name | Un attributo definito. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Un attributo definito. | _The field holding who the fact is said of._ |
| Object Field | Un attributo definito. | _The field holding what it links to; none for a class._ |
| Holds Field | Un attributo definito. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Un attributo definito. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Un attributo definito. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Un attributo definito. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Dati di esempio</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Un attributo definito. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | Un attributo definito. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Un attributo definito. | _The table whose rows can fail it._ |
| Subject Field | Un attributo definito. | _The field holding the first individual._ |
| Object Field | Un attributo definito. | _The field holding the second; none for classes._ |
| Flag Field | Un attributo definito. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Dati di esempio</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | Un attributo definito. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | Un attributo definito. | _The class._ |
| Terms | Un attributo definito. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | Un attributo definito. | _The table whose rows say it._ |
| Flag Field | Un attributo definito. | _The yes/no field that is TRUE on a row that says it._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Un attributo definito. | _What it says._ |
| Why | Un attributo definito. | _Why no formula reads it._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Un attributo definito. | _The class in words._ |
| Intersection of | Un attributo definito. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Un attributo definito. | _The property the definition asks about._ |
| On Inverse | Un attributo definito. | _TRUE when the property is read backwards._ |
| Has Value | Un attributo definito. | _The value, or the individual, the property must have._ |
| Some Values From | Un attributo definito. | _The class at least one of the property's values must be of._ |
| Min Count | Un attributo definito. | _The least number of the property's values._ |
| Min Count From | Un attributo definito. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Un attributo definito. | _The class the counted values must be of._ |
| Max Count | Un attributo definito. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Un attributo definito. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Un attributo definito. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Un attributo definito. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Un attributo definito. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Un attributo definito. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | Un attributo definito. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | Un attributo definito. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 Tipi di fatto

- un **is parent of links** può referenziare un **individual**
- un **is friend of links** può referenziare un **individual**
- un **has home link** può referenziare un **individual**
- un **is spouse of links** può referenziare un **individual**
- un **parent home link** può referenziare un **individual**
- un **spouse home link** può referenziare un **individual**
- un **attends link** può referenziare un **individual**
- un **is ancestor of links** può referenziare un **individual**
- un **keeps house at link** può referenziare un **individual**
- un **is grandparent of links** può referenziare un **individual**
- un **is sibling of links** può referenziare un **individual**
- un **lives at link** può referenziare un **individual**
- un **teaches at link** può referenziare un **individual**
- un **is classmate of links** può referenziare un **individual**
- un **plays at link** può referenziare un **individual**
- un **teaches link** può referenziare un **individual**
- un **is grandparent of paths** può referenziare un **is parent of links**
- un **spouse home path** può referenziare un **is spouse of links**
- un **spouse home path** può referenziare un **has home link**
- un **parent home path** può referenziare un **is parent of links**
- un **parent home path** può referenziare un **keeps house at link**
- un **teaches at path** può referenziare un **teaches link**
- un **teaches at path** può referenziare un **attends link**

## 2b Regole di raggiungibilità

_Una regola di raggiungibilità è una chiusura transitiva: relazioni valide non solo
direttamente ma attraverso qualsiasi catena della stessa relazione. Gli archi asseriti
sono l'unica fonte di verità; quelli inferiti ne sono le conseguenze necessarie._

- **Is Ancestor of Closure** — un is ancestor of links è raggiungibile da un altro tramite la relazione **is ancestor of**
  quando il secondo può essere raggiunto dal primo seguendo uno o più archi **is ancestor of**
  (dal suo subject al suo object), sia asserita direttamente sia raggiunta transitivamente.
  - Un arco è **asserito** quando esiste direttamente in is ancestor of links; è **inferito**
    quando nessun arco diretto lo enuncia ma discende da una catena di archi asseriti.
  - La **distanza in salti** di una coppia raggiungibile è la lunghezza della catena più corta
    (1 per un arco asserito direttamente).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Regole operative

_Ancora nessuna regola operativa. I campi obbligatori e le chiavi esterne implicano
automaticamente regole `deve` strutturali; per dichiarare obblighi semantici
(`deve` / `non deve` / `dovrebbe`), aggiungete una tabella **Constraints** le cui righe
puntino a campi booleani calcolati. Si veda il README dello strumento._

## 4 Regole definitorie

_Tutti gli enunciati esprimono verità del dominio di business; non sono procedure
né imperativi. Si evita «se e solo se» a favore di «solo se», affinché una necessità
unidirezionale non venga scambiata per un'equivalenza. Un contrassegno
**⚠︎ meccanica** segnala una regola la cui formulazione deterministica è fedele ma
legnosa — un segnale per una riscrittura opzionale, non un difetto._

| ID | Regola dichiarativa |
|----|------------------|
| **DR-1 Name** | Il campo “name” dell'individual è determinato secondo la seguente priorità:<br>1. l'individual ID, se il label è vuoto;<br>2. in tutti gli altri casi, il label. |
| **DR-2 Bandstand Class is in** | Un individual: bandstand class is in è vero quando il reasoning collegato è in. |
| **DR-3 Is Bandstand** | Un individual è considerato un bandstand se vale tutto quanto segue: l'indicatore “bandstand class is in” è attivo e l'indicatore “stated bandstand” è attivo. |
| **DR-4 Attends As Object Count** | Un individual: attends as object count è il numero di attends links dell'individual che soddisfano: holds. |
| **DR-5 Domain Range is on** | Un individual: domain range is on è vero quando il reasoning collegato è on. |
| **DR-6 Is School by Domain** | Un individual è considerato un school by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e l'attends as object count è maggiore di 0. |
| **DR-7 School Class is in** | Un individual: school class is in è vero quando il reasoning collegato è in. |
| **DR-8 Is School** | Un individual è considerato un school se vale tutto quanto segue: l'indicatore “school class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated school” è attivo o l'indicatore “school by domain” è attivo. |
| **DR-9 Attends As Subject Count** | Un individual: attends as subject count è il numero di attends links dell'individual che soddisfano: holds. |
| **DR-10 Is Student by Domain** | Un individual è considerato un student by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: l'attends as subject count è maggiore di 0; il has grade level ha un valore; o il has role ha un valore. |
| **DR-11 Student Class is in** | Un individual: student class is in è vero quando il reasoning collegato è in. |
| **DR-12 Is Student** | Un individual è considerato un student se vale tutto quanto segue: l'indicatore “student class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated student” è attivo o l'indicatore “student by domain” è attivo. |
| **DR-13 Big School Min Size** | Un individual: big school min size — ripreso dal reasoning collegato. |
| **DR-14 Big School Count** | Un individual: big school count è il numero di attends links dell'individual che soddisfano: holds e sono subject is student. |
| **DR-15 Big School Class is in** | Un individual: big school class is in è vero quando il reasoning collegato è in. |
| **DR-16 Is Big School** | Un individual è considerato un big school se vale tutto quanto segue: l'indicatore “big school class is in” è attivo e vale tutto quanto segue: l'indicatore “school” è attivo e il big school count è almeno il big school min size. |
| **DR-17 Big School Student Count** | Un individual: big school student count è il numero di attends links dell'individual che soddisfano: holds e sono object is big school. |
| **DR-18 Big School Student Class is in** | Un individual: big school student class is in è vero quando il reasoning collegato è in. |
| **DR-19 Is Big School Student** | Un individual è considerato un big school student se vale tutto quanto segue: l'indicatore “big school student class is in” è attivo e il big school student count è maggiore di 0. |
| **DR-20 Subclass is on** | Un individual: subclass is on è vero quando il reasoning collegato è on. |
| **DR-21 Is Building by Subclass** | Un individual è considerato un building by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “school” è attivo. |
| **DR-22 Building Class is in** | Un individual: building class is in è vero quando il reasoning collegato è in. |
| **DR-23 Is Building** | Un individual è considerato building se vale tutto quanto segue: l'indicatore “building class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated building” è attivo o l'indicatore “building by subclass” è attivo. |
| **DR-24 Child At Home Class is in** | Un individual: child at home class is in è vero quando il reasoning collegato è in. |
| **DR-25 Is Child At Home Itself** | Un individual è considerato un child at home itself se vale tutto quanto segue: l'indicatore “child at home class is in” è attivo e l'indicatore “stated child at home” è attivo. |
| **DR-26 Is Has No Home Stated by Subclass** | Un individual è considerato un has no home stated by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “child at home itself” è attivo. |
| **DR-27 Has No Home Stated Class is in** | Un individual: has no home stated class is in è vero quando il reasoning collegato ha un no home stated class is in. |
| **DR-28 Is Has No Home Stated Itself** | Un individual è considerato un has no home stated itself se vale tutto quanto segue: l'indicatore “no home stated class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated has no home stated” è attivo o l'indicatore “has no home stated by subclass” è attivo. |
| **DR-29 Has Home As Subject Count** | Un individual: has home as subject count è il numero di has home links dell'individual che hanno home holds. |
| **DR-30 Is Ancestor of As Subject Count** | Un individual: is ancestor of as subject count è il numero di is ancestor of links dell'individual che sono ancestor of holds. |
| **DR-31 Is Friend of As Subject Count** | Un individual: is friend of as subject count è il numero di is friend of links dell'individual che sono friend of holds. |
| **DR-32 Is Parent of As Subject Count** | Un individual: is parent of as subject count è il numero di is parent of links dell'individual che sono parent of holds. |
| **DR-33 Is Sibling of As Subject Count** | Un individual: is sibling of as subject count è il numero di is sibling of links dell'individual che sono sibling of holds. |
| **DR-34 Is Spouse of As Subject Count** | Un individual: is spouse of as subject count è il numero di is spouse of links dell'individual che sono spouse of holds. |
| **DR-35 Is Ancestor of As Object Count** | Un individual: is ancestor of as object count è il numero di is ancestor of links dell'individual che sono ancestor of holds. |
| **DR-36 Is Friend of As Object Count** | Un individual: is friend of as object count è il numero di is friend of links dell'individual che sono friend of holds. |
| **DR-37 Is Parent of As Object Count** | Un individual: is parent of as object count è il numero di is parent of links dell'individual che sono parent of holds. |
| **DR-38 Is Person by Domain** | Un individual è considerato un person by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: il has home as subject count è maggiore di 0; l'is ancestor of as subject count è maggiore di 0; l'is friend of as subject count è maggiore di 0; l'is parent of as subject count è maggiore di 0; l'is sibling of as subject count è maggiore di 0; l'is spouse of as subject count è maggiore di 0; l'is ancestor of as object count è maggiore di 0; l'is friend of as object count è maggiore di 0; l'is parent of as object count è maggiore di 0; il has favorite color ha un valore; o l'is juggler, seguito da una stringa vuota ha un valore. |
| **DR-39 Is Not a Parent by Subclass** | Un individual è considerato un not a parent by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “child at home itself” è attivo. |
| **DR-40 Not a Parent Class is in** | Un individual: not a parent class is in è vero quando il reasoning collegato è in. |
| **DR-41 Is Not a Parent Itself** | Un individual è considerato un not a parent itself se vale tutto quanto segue: l'indicatore “not a parent class is in” è attivo e l'indicatore “not a parent by subclass” è attivo. |
| **DR-42 Is Person by Subclass** | Un individual è considerato un person by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e vale almeno una delle seguenti: l'indicatore “has no home stated itself” è attivo; l'indicatore “not a parent itself” è attivo; o l'indicatore “student” è attivo. |
| **DR-43 Person Class is in** | Un individual: person class is in è vero quando il reasoning collegato è in. |
| **DR-44 Is Person** | Un individual è considerato un person se vale tutto quanto segue: l'indicatore “person class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated person” è attivo; l'indicatore “person by domain” è attivo; o l'indicatore “person by subclass” è attivo. |
| **DR-45 Has No Home Stated Count** | Un individual: has no home stated count è il numero di has home links dell'individual che hanno home holds. |
| **DR-46 Is Has No Home Stated by Definition** | Un individual è considerato un has no home stated by definition se vale tutto quanto segue: l'indicatore “person” è attivo e il has no home stated count è 0. |
| **DR-47 Is Has No Home Stated** | Un individual è considerato has no home stated se vale tutto quanto segue: l'indicatore “no home stated class is in” è attivo e vale almeno una delle seguenti: l'indicatore “has no home stated itself” è attivo o l'indicatore “has no home stated by definition” è attivo. |
| **DR-48 Not a Parent Count** | Un individual: not a parent count è il numero di is parent of links dell'individual che sono parent of holds. |
| **DR-49 Is Not a Parent by Definition** | Un individual è considerato un not a parent by definition se vale tutto quanto segue: l'indicatore “person” è attivo e il not a parent count è 0. |
| **DR-50 Is Not a Parent** | Un individual è considerato un not a parent se vale tutto quanto segue: l'indicatore “not a parent class is in” è attivo e vale almeno una delle seguenti: l'indicatore “not a parent itself” è attivo o l'indicatore “not a parent by definition” è attivo. |
| **DR-51 Is Child At Home by Definition** | Un individual è considerato un child at home by definition se vale tutto quanto segue: l'indicatore “has no home stated” è attivo e l'indicatore “not a parent” è attivo. |
| **DR-52 Is Child At Home** | Un individual è considerato un child at home se vale tutto quanto segue: l'indicatore “child at home class is in” è attivo e vale almeno una delle seguenti: l'indicatore “child at home itself” è attivo o l'indicatore “child at home by definition” è attivo. |
| **DR-53 Empty Building Count** | Un individual: empty building count è il numero di attends links dell'individual che soddisfano: holds. |
| **DR-54 Empty Building Class is in** | Un individual: empty building class is in è vero quando il reasoning collegato è in. |
| **DR-55 Is Empty Building** | Un individual è considerato empty building se vale tutto quanto segue: l'indicatore “empty building class is in” è attivo e vale tutto quanto segue: l'indicatore “building” è attivo e l'empty building count è 0. |
| **DR-56 Has Home As Object Count** | Un individual: has home as object count è il numero di has home links dell'individual che hanno home holds. |
| **DR-57 Keeps House At As Object Count** | Un individual: keeps house at as object count è il numero di keeps house at links dell'individual che soddisfano: house at holds. |
| **DR-58 Lives At As Object Count** | Un individual: lives at as object count è il numero di lives at links dell'individual che soddisfano: at holds. |
| **DR-59 Parent Home As Object Count** | Un individual: parent home as object count è il numero di parent home links dell'individual che sono parent home holds. |
| **DR-60 Spouse Home As Object Count** | Un individual: spouse home as object count è il numero di spouse home links dell'individual che sono spouse home holds. |
| **DR-61 Is House by Domain** | Un individual è considerato un house by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: il has home as object count è maggiore di 0; il keeps house at as object count è maggiore di 0; il lives at as object count è maggiore di 0; il parent home as object count è maggiore di 0; il spouse home as object count è maggiore di 0; il house number ha un valore; o l'on street ha un valore. |
| **DR-62 House Class is in** | Un individual: house class is in è vero quando il reasoning collegato è in. |
| **DR-63 Is House** | Un individual è considerato un house se vale tutto quanto segue: l'indicatore “house class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated house” è attivo o l'indicatore “house by domain” è attivo. |
| **DR-64 Juggles Class is in** | Un individual: juggles class is in è vero quando il reasoning collegato è in. |
| **DR-65 Is Juggles** | Un individual è considerato un juggles se vale tutto quanto segue: l'indicatore “juggles class is in” è attivo e vale tutto quanto segue: l'is juggler, seguito da una stringa vuota ha un valore e l'is juggler è vero. |
| **DR-66 Teacher Class is in** | Un individual: teacher class is in è vero quando il reasoning collegato è in. |
| **DR-67 Is Teacher** | Un individual è considerato un teacher se vale tutto quanto segue: l'indicatore “teacher class is in” è attivo e l'indicatore “stated teacher” è attivo. |
| **DR-68 Is Bandstand Concluded** | Un individual è considerato bandstand concluded se vale tutto quanto segue: l'indicatore “bandstand” è attivo e l'indicatore “stated bandstand” non è attivo. |
| **DR-69 Is Building Concluded** | Un individual è considerato building concluded se vale tutto quanto segue: l'indicatore “building” è attivo e l'indicatore “stated building” non è attivo. |
| **DR-70 Is Child At Home Concluded** | Un individual è considerato child at home concluded se vale tutto quanto segue: l'indicatore “child at home” è attivo e l'indicatore “stated child at home” non è attivo. |
| **DR-71 Is Has No Home Stated Concluded** | Un individual è considerato has no home stated concluded se vale tutto quanto segue: l'indicatore “has no home stated” è attivo e l'indicatore “stated has no home stated” non è attivo. |
| **DR-72 Is House Concluded** | Un individual è considerato house concluded se vale tutto quanto segue: l'indicatore “house” è attivo e l'indicatore “stated house” non è attivo. |
| **DR-73 Is Person Concluded** | Un individual è considerato person concluded se vale tutto quanto segue: l'indicatore “person” è attivo e l'indicatore “stated person” non è attivo. |
| **DR-74 Is School Concluded** | Un individual è considerato school concluded se vale tutto quanto segue: l'indicatore “school” è attivo e l'indicatore “stated school” non è attivo. |
| **DR-75 Is Student Concluded** | Un individual è considerato student concluded se vale tutto quanto segue: l'indicatore “student” è attivo e l'indicatore “stated student” non è attivo. |
| **DR-76 Is Teacher Concluded** | Un individual è considerato teacher concluded se vale tutto quanto segue: l'indicatore “teacher” è attivo e l'indicatore “stated teacher” non è attivo. |
| **DR-77 Disjoint is on** | Un individual: disjoint is on è vero quando il reasoning collegato è on. |
| **DR-78 Is House and Person** | Un individual è considerato un house and person se vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “house” è attivo; e l'indicatore “person” è attivo. |
| **DR-79 Is Stated Bandstand and in** | Un individual è considerato un stated bandstand and in se vale tutto quanto segue: l'indicatore “stated bandstand” è attivo e l'indicatore “bandstand class is in” è attivo. |
| **DR-80 Is Stated Building and in** | Un individual è considerato un stated building and in se vale tutto quanto segue: l'indicatore “stated building” è attivo e l'indicatore “building class is in” è attivo. |
| **DR-81 Is Stated Child At Home and in** | Un individual è considerato un stated child at home and in se vale tutto quanto segue: l'indicatore “stated child at home” è attivo e l'indicatore “child at home class is in” è attivo. |
| **DR-82 Is Stated Has No Home Stated and in** | Un individual è considerato un stated has no home stated and in se vale tutto quanto segue: l'indicatore “stated has no home stated” è attivo e l'indicatore “no home stated class is in” è attivo. |
| **DR-83 Is Stated House and in** | Un individual è considerato un stated house and in se vale tutto quanto segue: l'indicatore “stated house” è attivo e l'indicatore “house class is in” è attivo. |
| **DR-84 Is Stated Person and in** | Un individual è considerato un stated person and in se vale tutto quanto segue: l'indicatore “stated person” è attivo e l'indicatore “person class is in” è attivo. |
| **DR-85 Is Stated School and in** | Un individual è considerato un stated school and in se vale tutto quanto segue: l'indicatore “stated school” è attivo e l'indicatore “school class is in” è attivo. |
| **DR-86 Is Stated Student and in** | Un individual è considerato un stated student and in se vale tutto quanto segue: l'indicatore “stated student” è attivo e l'indicatore “student class is in” è attivo. |
| **DR-87 Is Stated Teacher and in** | Un individual è considerato un stated teacher and in se vale tutto quanto segue: l'indicatore “stated teacher” è attivo e l'indicatore “teacher class is in” è attivo. |
| **DR-88 Conclusion Count** | Un individual: conclusion count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “bandstand concluded” è attivo; l'indicatore “big school” è attivo; l'indicatore “big school student” è attivo; l'indicatore “building concluded” è attivo; l'indicatore “child at home concluded” è attivo; l'indicatore “empty building” è attivo; l'indicatore “has no home stated concluded” è attivo; l'indicatore “house concluded” è attivo; l'indicatore “juggles” è attivo; l'indicatore “not a parent” è attivo; l'indicatore “person concluded” è attivo; l'indicatore “school concluded” è attivo; l'indicatore “student concluded” è attivo; e l'indicatore “teacher concluded” è attivo. |
| **DR-89 Contradiction Count** | Il campo “contradiction count” dell'individual è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “house and person” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-90 Stated Count** | Un individual: stated count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “stated bandstand and in” è attivo; l'indicatore “stated building and in” è attivo; l'indicatore “stated child at home and in” è attivo; l'indicatore “stated has no home stated and in” è attivo; l'indicatore “stated house and in” è attivo; l'indicatore “stated person and in” è attivo; l'indicatore “stated school and in” è attivo; l'indicatore “stated student and in” è attivo; l'indicatore “stated teacher and in” è attivo; il has favorite color ha un valore; il has grade level ha un valore; il has role ha un valore; il house number ha un valore; l'is juggler, seguito da una stringa vuota ha un valore; e l'on street ha un valore. |
| **DR-91 Name** | Un is parent of links: name è calcolato come il subject label, seguito da « is parent of », seguito da l'object label. |
| **DR-92 Is Child of is in** | Un is parent of links: is child of is in è vero quando il reasoning collegato è un child of is in. |
| **DR-93 Is Parent of is in** | Un is parent of links: is parent of is in è vero quando il reasoning collegato è un parent of is in. |
| **DR-94 Inverse is on** | Un is parent of links: inverse is on è vero quando il reasoning collegato è on. |
| **DR-95 Is Child of Holds Reversed** | Un is parent of links è considerato child of holds reversed se vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. |
| **DR-96 Is Parent of Holds** | Un is parent of links è considerato un parent of holds se vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object. |
| **DR-97 Is Ancestor of is in** | Un is parent of links: is ancestor of is in è vero quando il reasoning collegato è un ancestor of is in. |
| **DR-98 Subproperty is on** | Un is parent of links: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-99 Is Ancestor of Holds** | Un is parent of links è considerato un ancestor of holds se vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-100 Is Child of is Concluded Reversed** | Un is parent of links è considerato child of is concluded reversed se vale tutto quanto segue: l'indicatore “child of holds reversed” è attivo e l'indicatore “stated as inverse” non è attivo. |
| **DR-101 Is Parent of is Concluded** | Un is parent of links è considerato parent of is concluded se vale tutto quanto segue: l'indicatore “parent of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-102 Is Parent of Meets is Spouse of Count** | Un is parent of links: is parent of meets is spouse of count è il numero di is spouse of links collegati a l'is parent of links. |
| **DR-103 Disjoint is on** | Un is parent of links: disjoint is on è vero quando il reasoning collegato è on. |
| **DR-104 Is Parent of Clashes is Spouse of** | Un is parent of links è considerato un parent of clashes is spouse of se vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “parent of holds” è attivo; e l'is parent of meets is spouse of count è maggiore di 0. |
| **DR-105 Subject Label** | Un is parent of links: subject label è il name del subject collegato. |
| **DR-106 Object Label** | Un is parent of links: object label è il name del object collegato. |
| **DR-107 Is Child of is Stated and in** | Un is parent of links è considerato un child of is stated and in se vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. |
| **DR-108 Is Parent of is Stated and in** | Un is parent of links è considerato un parent of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo. |
| **DR-109 Conclusion Count** | Un is parent of links: conclusion count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is concluded reversed” è attivo e l'indicatore “parent of is concluded” è attivo. |
| **DR-110 Contradiction Count** | Il campo “contradiction count” dell'is parent of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “parent of clashes is spouse of” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-111 Stated Count** | Un is parent of links: stated count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is stated and in” è attivo e l'indicatore “parent of is stated and in” è attivo. |
| **DR-112 Name** | Un is friend of links: name è calcolato come il subject label, seguito da « is friend of », seguito da l'object label. |
| **DR-113 Is Friend of is in** | Un is friend of links: is friend of is in è vero quando il reasoning collegato è un friend of is in. |
| **DR-114 Is Friend of Stated Here** | Un is friend of links è considerato un friend of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. |
| **DR-115 Symmetric is on** | Un is friend of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-116 Is Friend of Holds Reversed** | Un is friend of links è considerato friend of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “friend of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | Un is friend of links: is friend of from is friend of links reversed count è il numero di is friend of links collegati a l'is friend of links. |
| **DR-118 Is Friend of Holds** | Un is friend of links è considerato un friend of holds se vale almeno una delle seguenti: l'indicatore “friend of stated here” è attivo o l'is friend of from is friend of links reversed count è maggiore di 0. |
| **DR-119 Is Friend of is Concluded** | Un is friend of links è considerato friend of is concluded se vale tutto quanto segue: l'indicatore “friend of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-120 Subject Label** | Un is friend of links: subject label è il name del subject collegato. |
| **DR-121 Object Label** | Un is friend of links: object label è il name del object collegato. |
| **DR-122 Is Friend of is Stated and in** | Un is friend of links è considerato un friend of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. |
| **DR-123 Conclusion Count** | Il campo “conclusion count” dell'is friend of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “friend of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-124 Stated Count** | Il campo “stated count” dell'is friend of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “friend of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-125 Name** | Un has home link: name è calcolato come il subject label, seguito da « has home », seguito da l'object label. |
| **DR-126 Has Home is in** | Un has home link: has home is in è vero quando il reasoning collegato ha un home is in. |
| **DR-127 Has Home Holds** | Un has home link è considerato come dotato di un home holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “home is in” è attivo. |
| **DR-128 Keeps House At is in** | Un has home link: keeps house at is in è vero quando il reasoning collegato è in. |
| **DR-129 Subproperty is on** | Un has home link: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-130 Keeps House At Holds** | Un has home link è considerato come soddisfacente: house at holds se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “home is in” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-131 Lives At is in** | Un has home link: lives at is in è vero quando il reasoning collegato è in. |
| **DR-132 Lives At Holds** | Un has home link è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “home is in” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-133 Has Home is Concluded** | Un has home link è considerato come dotato di un home is concluded se vale tutto quanto segue: l'indicatore “home holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-134 Subject Label** | Un has home link: subject label è il name del subject collegato. |
| **DR-135 Object Label** | Un has home link: object label è il name del object collegato. |
| **DR-136 Has Home is Stated and in** | Un has home link è considerato come dotato di un home is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “home is in” è attivo. |
| **DR-137 Conclusion Count** | Il campo “conclusion count” del has home link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “home is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-138 Stated Count** | Il campo “stated count” del has home link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “home is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-139 Name** | Un is spouse of links: name è calcolato come il subject label, seguito da « is spouse of », seguito da l'object label. |
| **DR-140 Is Spouse of is in** | Un is spouse of links: is spouse of is in è vero quando il reasoning collegato è un spouse of is in. |
| **DR-141 Is Spouse of Stated Here** | Un is spouse of links è considerato un spouse of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. |
| **DR-142 Symmetric is on** | Un is spouse of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-143 Is Spouse of Holds Reversed** | Un is spouse of links è considerato spouse of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “spouse of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | Un is spouse of links: is spouse of from is spouse of links reversed count è il numero di is spouse of links collegati a l'is spouse of links. |
| **DR-145 Is Spouse of Holds** | Un is spouse of links è considerato un spouse of holds se vale almeno una delle seguenti: l'indicatore “spouse of stated here” è attivo o l'is spouse of from is spouse of links reversed count è maggiore di 0. |
| **DR-146 Is Spouse of is Concluded** | Un is spouse of links è considerato spouse of is concluded se vale tutto quanto segue: l'indicatore “spouse of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-147 Subject Label** | Un is spouse of links: subject label è il name del subject collegato. |
| **DR-148 Object Label** | Un is spouse of links: object label è il name del object collegato. |
| **DR-149 Is Spouse of is Stated and in** | Un is spouse of links è considerato un spouse of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. |
| **DR-150 Conclusion Count** | Il campo “conclusion count” dell'is spouse of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “spouse of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-151 Stated Count** | Il campo “stated count” dell'is spouse of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “spouse of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-152 Name** | Un parent home link: name è calcolato come il subject label, seguito da « lives at a parent's home », seguito da l'object label. |
| **DR-153 Parent Home is in** | Un parent home link: parent home is in è vero quando il reasoning collegato è in. |
| **DR-154 Parent Home Stated Here** | Un parent home link è contrassegnato come parent home stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent home is in” è attivo. |
| **DR-155 Parent Home From Parent Home Paths Count** | Un parent home link: parent home from parent home paths count è il numero di parent home paths collegati a il parent home link. |
| **DR-156 Parent Home Holds** | Un parent home link è contrassegnato come parent home holds se vale almeno una delle seguenti: l'indicatore “parent home stated here” è attivo o il parent home from parent home paths count è maggiore di 0. |
| **DR-157 Lives At is in** | Un parent home link: lives at is in è vero quando il reasoning collegato è in. |
| **DR-158 Subproperty is on** | Un parent home link: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-159 Lives At Holds** | Un parent home link è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “parent home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-160 Parent Home is Concluded** | Un parent home link è contrassegnato come parent home is concluded se vale tutto quanto segue: l'indicatore “parent home holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-161 Subject Label** | Un parent home link: subject label è il name del subject collegato. |
| **DR-162 Object Label** | Un parent home link: object label è il name del object collegato. |
| **DR-163 Parent Home is Stated and in** | Un parent home link è contrassegnato come parent home is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent home is in” è attivo. |
| **DR-164 Conclusion Count** | Il campo “conclusion count” del parent home link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “parent home is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-165 Stated Count** | Il campo “stated count” del parent home link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “parent home is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-166 Name** | Un spouse home link: name è calcolato come il subject label, seguito da « lives at their spouse's home », seguito da l'object label. |
| **DR-167 Spouse Home is in** | Un spouse home link: spouse home is in è vero quando il reasoning collegato è in. |
| **DR-168 Spouse Home Stated Here** | Un spouse home link è contrassegnato come spouse home stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse home is in” è attivo. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | Un spouse home link: spouse home from spouse home paths count è il numero di spouse home paths collegati a il spouse home link. |
| **DR-170 Spouse Home Holds** | Un spouse home link è contrassegnato come spouse home holds se vale almeno una delle seguenti: l'indicatore “spouse home stated here” è attivo o il spouse home from spouse home paths count è maggiore di 0. |
| **DR-171 Keeps House At is in** | Un spouse home link: keeps house at is in è vero quando il reasoning collegato è in. |
| **DR-172 Subproperty is on** | Un spouse home link: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-173 Keeps House At Holds** | Un spouse home link è considerato come soddisfacente: house at holds se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-174 Lives At is in** | Un spouse home link: lives at is in è vero quando il reasoning collegato è in. |
| **DR-175 Lives At Holds** | Un spouse home link è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-176 Spouse Home is Concluded** | Un spouse home link è contrassegnato come spouse home is concluded se vale tutto quanto segue: l'indicatore “spouse home holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-177 Subject Label** | Un spouse home link: subject label è il name del subject collegato. |
| **DR-178 Object Label** | Un spouse home link: object label è il name del object collegato. |
| **DR-179 Spouse Home is Stated and in** | Un spouse home link è contrassegnato come spouse home is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse home is in” è attivo. |
| **DR-180 Conclusion Count** | Il campo “conclusion count” del spouse home link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “spouse home is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-181 Stated Count** | Il campo “stated count” del spouse home link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “spouse home is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-182 Name** | Un attends link: name è calcolato come il subject label, seguito da « attends », seguito da l'object label. |
| **DR-183 Attends is in** | Un attends link: attends is in è vero quando il reasoning collegato è in. |
| **DR-184 Attends Holds** | Un attends link è considerato come soddisfacente: holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. |
| **DR-185 Subject is Student** | Un attends link: subject is student è vero quando il subject collegato è un student. |
| **DR-186 Object is Big School** | Un attends link: object is big school è vero quando il object collegato è un big school. |
| **DR-187 Attends is Concluded** | Un attends link è considerato come soddisfacente: is concluded se vale tutto quanto segue: l'indicatore “attends holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-188 Subject Label** | Un attends link: subject label è il name del subject collegato. |
| **DR-189 Object Label** | Un attends link: object label è il name del object collegato. |
| **DR-190 Attends is Stated and in** | Un attends link è considerato come soddisfacente: is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. |
| **DR-191 Conclusion Count** | Il campo “conclusion count” dell'attends link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “attends is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-192 Stated Count** | Il campo “stated count” dell'attends link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “attends is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-193 Name** | Un is ancestor of links: name è calcolato come il subject label, seguito da « is ancestor of », seguito da l'object label. |
| **DR-194 Is Ancestor of is in** | Un is ancestor of links: is ancestor of is in è vero quando il reasoning collegato è un ancestor of is in. |
| **DR-195 Is Ancestor of Stated Here** | Un is ancestor of links è considerato un ancestor of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | Un is ancestor of links: is ancestor of from is parent of links count è il numero di is parent of links collegati a l'is ancestor of links. |
| **DR-197 Holds Directly** | Un is ancestor of links è considerato come soddisfacente: directly se vale almeno una delle seguenti: l'indicatore “ancestor of stated here” è attivo o l'is ancestor of from is parent of links count è maggiore di 0. |
| **DR-198 Is Ancestor of Reach Count** | Un is ancestor of links: is ancestor of reach count è il numero di vw is ancestor of links closure where holds directly collegati a l'is ancestor of links. |
| **DR-199 Transitive is on** | Un is ancestor of links: transitive is on è vero quando il reasoning collegato è on. |
| **DR-200 Is Ancestor of Holds** | Un is ancestor of links è considerato un ancestor of holds se vale almeno una delle seguenti: l'indicatore “holds directly” è attivo o vale tutto quanto segue: l'indicatore “transitive is on” è attivo e l'is ancestor of reach count è maggiore di 0. |
| **DR-201 Is Ancestor of is Concluded** | Un is ancestor of links è considerato ancestor of is concluded se vale tutto quanto segue: l'indicatore “ancestor of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-202 Subject Label** | Un is ancestor of links: subject label è il name del subject collegato. |
| **DR-203 Object Label** | Un is ancestor of links: object label è il name del object collegato. |
| **DR-204 Is Ancestor of is Stated and in** | Un is ancestor of links è considerato un ancestor of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. |
| **DR-205 Conclusion Count** | Il campo “conclusion count” dell'is ancestor of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “ancestor of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-206 Stated Count** | Il campo “stated count” dell'is ancestor of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “ancestor of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-207 Name** | Un keeps house at link: name è calcolato come il subject label, seguito da « keeps house at », seguito da l'object label. |
| **DR-208 Keeps House At is in** | Un keeps house at link: keeps house at is in è vero quando il reasoning collegato è in. |
| **DR-209 Keeps House At Stated Here** | Un keeps house at link è considerato come soddisfacente: house at stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “keeps house at is in” è attivo. |
| **DR-210 Keeps House At From Has Home Links Count** | Un keeps house at link: keeps house at from has home links count è il numero di has home links collegati a il keeps house at link. |
| **DR-211 Keeps House At From Spouse Home Links Count** | Un keeps house at link: keeps house at from spouse home links count è il numero di spouse home links collegati a il keeps house at link. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | Un keeps house at link: keeps house at from spouse home paths count è il numero di spouse home paths collegati a il keeps house at link. |
| **DR-213 Keeps House At Holds** | Un keeps house at link è considerato come soddisfacente: house at holds se vale almeno una delle seguenti: l'indicatore “keeps house at stated here” è attivo; il keeps house at from has home links count è maggiore di 0; il keeps house at from spouse home links count è maggiore di 0; o il keeps house at from spouse home paths count è maggiore di 0. |
| **DR-214 Lives At is in** | Un keeps house at link: lives at is in è vero quando il reasoning collegato è in. |
| **DR-215 Subproperty is on** | Un keeps house at link: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-216 Lives At Holds** | Un keeps house at link è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-217 Keeps House At is Concluded** | Un keeps house at link è considerato come soddisfacente: house at is concluded se vale tutto quanto segue: l'indicatore “keeps house at holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-218 Subject Label** | Un keeps house at link: subject label è il name del subject collegato. |
| **DR-219 Object Label** | Un keeps house at link: object label è il name del object collegato. |
| **DR-220 Keeps House At is Stated and in** | Un keeps house at link è considerato come soddisfacente: house at is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “keeps house at is in” è attivo. |
| **DR-221 Conclusion Count** | Il campo “conclusion count” del keeps house at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “keeps house at is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-222 Stated Count** | Il campo “stated count” del keeps house at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “keeps house at is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-223 Name** | Un is grandparent of links: name è calcolato come il subject label, seguito da « is grandparent of », seguito da l'object label. |
| **DR-224 Is Grandparent of is in** | Un is grandparent of links: is grandparent of is in è vero quando il reasoning collegato è un grandparent of is in. |
| **DR-225 Is Grandparent of Stated Here** | Un is grandparent of links è considerato un grandparent of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | Un is grandparent of links: is grandparent of from is grandparent of paths count è il numero di is grandparent of paths collegati a l'is grandparent of links. |
| **DR-227 Is Grandparent of Holds** | Un is grandparent of links è considerato un grandparent of holds se vale almeno una delle seguenti: l'indicatore “grandparent of stated here” è attivo o l'is grandparent of from is grandparent of paths count è maggiore di 0. |
| **DR-228 Is Grandparent of is Concluded** | Un is grandparent of links è considerato grandparent of is concluded se vale tutto quanto segue: l'indicatore “grandparent of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-229 Subject Label** | Un is grandparent of links: subject label è il name del subject collegato. |
| **DR-230 Object Label** | Un is grandparent of links: object label è il name del object collegato. |
| **DR-231 Is Grandparent of is Stated and in** | Un is grandparent of links è considerato un grandparent of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. |
| **DR-232 Conclusion Count** | Il campo “conclusion count” dell'is grandparent of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “grandparent of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-233 Stated Count** | Il campo “stated count” dell'is grandparent of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “grandparent of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-234 Name** | Un is sibling of links: name è calcolato come il subject label, seguito da « is sibling of », seguito da l'object label. |
| **DR-235 Is Sibling of is in** | Un is sibling of links: is sibling of is in è vero quando il reasoning collegato è un sibling of is in. |
| **DR-236 Is Sibling of Stated Here** | Un is sibling of links è considerato un sibling of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. |
| **DR-237 Symmetric is on** | Un is sibling of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-238 Is Sibling of Holds Reversed** | Un is sibling of links è considerato sibling of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “sibling of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | Un is sibling of links: is sibling of from is sibling of links reversed count è il numero di is sibling of links collegati a l'is sibling of links. |
| **DR-240 Is Sibling of Holds** | Un is sibling of links è considerato un sibling of holds se vale almeno una delle seguenti: l'indicatore “sibling of stated here” è attivo o l'is sibling of from is sibling of links reversed count è maggiore di 0. |
| **DR-241 Is Sibling of is Concluded** | Un is sibling of links è considerato sibling of is concluded se vale tutto quanto segue: l'indicatore “sibling of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-242 Subject Label** | Un is sibling of links: subject label è il name del subject collegato. |
| **DR-243 Object Label** | Un is sibling of links: object label è il name del object collegato. |
| **DR-244 Is Sibling of is Stated and in** | Un is sibling of links è considerato un sibling of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. |
| **DR-245 Conclusion Count** | Il campo “conclusion count” dell'is sibling of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “sibling of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-246 Stated Count** | Il campo “stated count” dell'is sibling of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “sibling of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-247 Name** | Un lives at link: name è calcolato come il subject label, seguito da « lives at », seguito da l'object label. |
| **DR-248 Lives At is in** | Un lives at link: lives at is in è vero quando il reasoning collegato è in. |
| **DR-249 Lives At Stated Here** | Un lives at link è considerato come soddisfacente: at stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “lives at is in” è attivo. |
| **DR-250 Lives At From Has Home Links Count** | Un lives at link: lives at from has home links count è il numero di has home links collegati a il lives at link. |
| **DR-251 Lives At From Keeps House At Links Count** | Un lives at link: lives at from keeps house at links count è il numero di keeps house at links collegati a il lives at link. |
| **DR-252 Lives At From Parent Home Links Count** | Un lives at link: lives at from parent home links count è il numero di parent home links collegati a il lives at link. |
| **DR-253 Lives At From Parent Home Paths Count** | Un lives at link: lives at from parent home paths count è il numero di parent home paths collegati a il lives at link. |
| **DR-254 Lives At From Spouse Home Links Count** | Un lives at link: lives at from spouse home links count è il numero di spouse home links collegati a il lives at link. |
| **DR-255 Lives At From Spouse Home Paths Count** | Un lives at link: lives at from spouse home paths count è il numero di spouse home paths collegati a il lives at link. |
| **DR-256 Lives At Holds** | Un lives at link è considerato come soddisfacente: at holds se vale almeno una delle seguenti: l'indicatore “lives at stated here” è attivo; il lives at from has home links count è maggiore di 0; il lives at from keeps house at links count è maggiore di 0; il lives at from parent home links count è maggiore di 0; il lives at from parent home paths count è maggiore di 0; il lives at from spouse home links count è maggiore di 0; o il lives at from spouse home paths count è maggiore di 0. |
| **DR-257 Lives At is Concluded** | Un lives at link è considerato come soddisfacente: at is concluded se vale tutto quanto segue: l'indicatore “lives at holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-258 Subject Label** | Un lives at link: subject label è il name del subject collegato. |
| **DR-259 Object Label** | Un lives at link: object label è il name del object collegato. |
| **DR-260 Lives At is Stated and in** | Un lives at link è considerato come soddisfacente: at is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “lives at is in” è attivo. |
| **DR-261 Conclusion Count** | Il campo “conclusion count” del lives at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “lives at is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-262 Stated Count** | Il campo “stated count” del lives at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “lives at is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-263 Name** | Un teaches at link: name è calcolato come il subject label, seguito da « teaches at », seguito da l'object label. |
| **DR-264 Teaches At is in** | Un teaches at link: teaches at is in è vero quando il reasoning collegato è in. |
| **DR-265 Teaches At Stated Here** | Un teaches at link è considerato come soddisfacente: at stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches at is in” è attivo. |
| **DR-266 Teaches At From Teaches At Paths Count** | Un teaches at link: teaches at from teaches at paths count è il numero di teaches at paths collegati a il teaches at link. |
| **DR-267 Teaches At Holds** | Un teaches at link è considerato come soddisfacente: at holds se vale almeno una delle seguenti: l'indicatore “teaches at stated here” è attivo o il teaches at from teaches at paths count è maggiore di 0. |
| **DR-268 Teaches At is Concluded** | Un teaches at link è considerato come soddisfacente: at is concluded se vale tutto quanto segue: l'indicatore “teaches at holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-269 Subject Label** | Un teaches at link: subject label è il name del subject collegato. |
| **DR-270 Object Label** | Un teaches at link: object label è il name del object collegato. |
| **DR-271 Teaches At is Stated and in** | Un teaches at link è considerato come soddisfacente: at is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches at is in” è attivo. |
| **DR-272 Conclusion Count** | Il campo “conclusion count” del teaches at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “teaches at is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-273 Stated Count** | Il campo “stated count” del teaches at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “teaches at is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-274 Name** | Un is classmate of links: name è calcolato come il subject label, seguito da « is classmate of », seguito da l'object label. |
| **DR-275 Is Classmate of is in** | Un is classmate of links: is classmate of is in è vero quando il reasoning collegato è un classmate of is in. |
| **DR-276 Is Classmate of Stated Here** | Un is classmate of links è considerato un classmate of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. |
| **DR-277 Symmetric is on** | Un is classmate of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-278 Is Classmate of Holds Reversed** | Un is classmate of links è considerato classmate of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “classmate of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | Un is classmate of links: is classmate of from is classmate of links reversed count è il numero di is classmate of links collegati a l'is classmate of links. |
| **DR-280 Is Classmate of Holds** | Un is classmate of links è considerato un classmate of holds se vale almeno una delle seguenti: l'indicatore “classmate of stated here” è attivo o l'is classmate of from is classmate of links reversed count è maggiore di 0. |
| **DR-281 Is Classmate of is Concluded** | Un is classmate of links è considerato classmate of is concluded se vale tutto quanto segue: l'indicatore “classmate of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-282 Subject Label** | Un is classmate of links: subject label è il name del subject collegato. |
| **DR-283 Object Label** | Un is classmate of links: object label è il name del object collegato. |
| **DR-284 Is Classmate of is Stated and in** | Un is classmate of links è considerato un classmate of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. |
| **DR-285 Conclusion Count** | Il campo “conclusion count” dell'is classmate of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “classmate of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-286 Stated Count** | Il campo “stated count” dell'is classmate of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “classmate of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-287 Name** | Un plays at link: name è calcolato come il subject label, seguito da « plays at », seguito da l'object label. |
| **DR-288 Plays At is in** | Un plays at link: plays at is in è vero quando il reasoning collegato è in. |
| **DR-289 Plays At Holds** | Un plays at link è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. |
| **DR-290 Plays At is Concluded** | Un plays at link è considerato come soddisfacente: at is concluded se vale tutto quanto segue: l'indicatore “plays at holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-291 Subject Label** | Un plays at link: subject label è il name del subject collegato. |
| **DR-292 Object Label** | Un plays at link: object label è il name del object collegato. |
| **DR-293 Plays At is Stated and in** | Un plays at link è considerato come soddisfacente: at is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. |
| **DR-294 Conclusion Count** | Il campo “conclusion count” del plays at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “plays at is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-295 Stated Count** | Il campo “stated count” del plays at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “plays at is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-296 Name** | Un teaches link: name è calcolato come il subject label, seguito da « teaches », seguito da l'object label. |
| **DR-297 Teaches is in** | Un teaches link: teaches is in è vero quando il reasoning collegato è in. |
| **DR-298 Teaches Holds** | Un teaches link è considerato come soddisfacente: holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. |
| **DR-299 Teaches is Concluded** | Un teaches link è considerato come soddisfacente: is concluded se vale tutto quanto segue: l'indicatore “teaches holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-300 Subject Label** | Un teaches link: subject label è il name del subject collegato. |
| **DR-301 Object Label** | Un teaches link: object label è il name del object collegato. |
| **DR-302 Teaches is Stated and in** | Un teaches link è considerato come soddisfacente: is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. |
| **DR-303 Conclusion Count** | Il campo “conclusion count” del teaches link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “teaches is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-304 Stated Count** | Il campo “stated count” del teaches link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “teaches is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-305 World Now** | Un reasoning: world now è calcolato come il numero di secondi da il clock set at a la data e l'ora correnti per il clock speed arrotondato a 0 decimale/i secondi dopo il clock instant se vale tutto quanto segue: l'indicatore “clock is running” è attivo e il clock set at ha un valore, in tutti gli altri casi il clock instant se il clock instant ha un valore, in tutti gli altri casi nessun valore. ⚠︎ meccanica <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | Un reasoning: attends links conclusion count è il totale di conclusion count tra i attends links collegati a il reasoning. |
| **DR-307 Attends Links Stated Count** | Un reasoning: attends links stated count è il totale di stated count tra i attends links collegati a il reasoning. |
| **DR-308 Has Home Links Conclusion Count** | Un reasoning: has home links conclusion count è il totale di conclusion count tra i has home links collegati a il reasoning. |
| **DR-309 Has Home Links Stated Count** | Un reasoning: has home links stated count è il totale di stated count tra i has home links collegati a il reasoning. |
| **DR-310 Individuals Conclusion Count** | Un reasoning: individuals conclusion count è il totale di conclusion count tra i individuals collegati a il reasoning. |
| **DR-311 Individuals Contradiction Count** | Un reasoning: individuals contradiction count è il totale di contradiction count tra i individuals collegati a il reasoning. |
| **DR-312 Individuals Stated Count** | Un reasoning: individuals stated count è il totale di stated count tra i individuals collegati a il reasoning. |
| **DR-313 Is Ancestor of Links Conclusion Count** | Un reasoning: is ancestor of links conclusion count è il totale di conclusion count tra i is ancestor of links collegati a il reasoning. |
| **DR-314 Is Ancestor of Links Stated Count** | Un reasoning: is ancestor of links stated count è il totale di stated count tra i is ancestor of links collegati a il reasoning. |
| **DR-315 Is Classmate of Links Conclusion Count** | Un reasoning: is classmate of links conclusion count è il totale di conclusion count tra i is classmate of links collegati a il reasoning. |
| **DR-316 Is Classmate of Links Stated Count** | Un reasoning: is classmate of links stated count è il totale di stated count tra i is classmate of links collegati a il reasoning. |
| **DR-317 Is Friend of Links Conclusion Count** | Un reasoning: is friend of links conclusion count è il totale di conclusion count tra i is friend of links collegati a il reasoning. |
| **DR-318 Is Friend of Links Stated Count** | Un reasoning: is friend of links stated count è il totale di stated count tra i is friend of links collegati a il reasoning. |
| **DR-319 Is Grandparent of Links Conclusion Count** | Un reasoning: is grandparent of links conclusion count è il totale di conclusion count tra i is grandparent of links collegati a il reasoning. |
| **DR-320 Is Grandparent of Links Stated Count** | Un reasoning: is grandparent of links stated count è il totale di stated count tra i is grandparent of links collegati a il reasoning. |
| **DR-321 Is Parent of Links Conclusion Count** | Un reasoning: is parent of links conclusion count è il totale di conclusion count tra i is parent of links collegati a il reasoning. |
| **DR-322 Is Parent of Links Contradiction Count** | Un reasoning: is parent of links contradiction count è il totale di contradiction count tra i is parent of links collegati a il reasoning. |
| **DR-323 Is Parent of Links Stated Count** | Un reasoning: is parent of links stated count è il totale di stated count tra i is parent of links collegati a il reasoning. |
| **DR-324 Is Sibling of Links Conclusion Count** | Un reasoning: is sibling of links conclusion count è il totale di conclusion count tra i is sibling of links collegati a il reasoning. |
| **DR-325 Is Sibling of Links Stated Count** | Un reasoning: is sibling of links stated count è il totale di stated count tra i is sibling of links collegati a il reasoning. |
| **DR-326 Is Spouse of Links Conclusion Count** | Un reasoning: is spouse of links conclusion count è il totale di conclusion count tra i is spouse of links collegati a il reasoning. |
| **DR-327 Is Spouse of Links Stated Count** | Un reasoning: is spouse of links stated count è il totale di stated count tra i is spouse of links collegati a il reasoning. |
| **DR-328 Keeps House At Links Conclusion Count** | Un reasoning: keeps house at links conclusion count è il totale di conclusion count tra i keeps house at links collegati a il reasoning. |
| **DR-329 Keeps House At Links Stated Count** | Un reasoning: keeps house at links stated count è il totale di stated count tra i keeps house at links collegati a il reasoning. |
| **DR-330 Lives At Links Conclusion Count** | Un reasoning: lives at links conclusion count è il totale di conclusion count tra i lives at links collegati a il reasoning. |
| **DR-331 Lives At Links Stated Count** | Un reasoning: lives at links stated count è il totale di stated count tra i lives at links collegati a il reasoning. |
| **DR-332 Parent Home Links Conclusion Count** | Un reasoning: parent home links conclusion count è il totale di conclusion count tra i parent home links collegati a il reasoning. |
| **DR-333 Parent Home Links Stated Count** | Un reasoning: parent home links stated count è il totale di stated count tra i parent home links collegati a il reasoning. |
| **DR-334 Plays At Links Conclusion Count** | Un reasoning: plays at links conclusion count è il totale di conclusion count tra i plays at links collegati a il reasoning. |
| **DR-335 Plays At Links Stated Count** | Un reasoning: plays at links stated count è il totale di stated count tra i plays at links collegati a il reasoning. |
| **DR-336 Spouse Home Links Conclusion Count** | Un reasoning: spouse home links conclusion count è il totale di conclusion count tra i spouse home links collegati a il reasoning. |
| **DR-337 Spouse Home Links Stated Count** | Un reasoning: spouse home links stated count è il totale di stated count tra i spouse home links collegati a il reasoning. |
| **DR-338 Teaches At Links Conclusion Count** | Un reasoning: teaches at links conclusion count è il totale di conclusion count tra i teaches at links collegati a il reasoning. |
| **DR-339 Teaches At Links Stated Count** | Un reasoning: teaches at links stated count è il totale di stated count tra i teaches at links collegati a il reasoning. |
| **DR-340 Teaches Links Conclusion Count** | Un reasoning: teaches links conclusion count è il totale di conclusion count tra i teaches links collegati a il reasoning. |
| **DR-341 Teaches Links Stated Count** | Un reasoning: teaches links stated count è il totale di stated count tra i teaches links collegati a il reasoning. |
| **DR-342 Bandstand Member Count** | Un reasoning: bandstand member count è il numero di individuals del reasoning che sono bandstand. |
| **DR-343 Big School Member Count** | Un reasoning: big school member count è il numero di individuals del reasoning che sono big school. |
| **DR-344 Big School Student Member Count** | Un reasoning: big school student member count è il numero di individuals del reasoning che sono big school student. |
| **DR-345 Building Member Count** | Un reasoning: building member count è il numero di individuals del reasoning che sono building. |
| **DR-346 Child At Home Member Count** | Un reasoning: child at home member count è il numero di individuals del reasoning che sono child at home. |
| **DR-347 Empty Building Member Count** | Un reasoning: empty building member count è il numero di individuals del reasoning che sono empty building. |
| **DR-348 Has No Home Stated Member Count** | Un reasoning: has no home stated member count è il numero di individuals del reasoning che sono has no home stated. |
| **DR-349 House Member Count** | Un reasoning: house member count è il numero di individuals del reasoning che sono house. |
| **DR-350 Juggles Member Count** | Un reasoning: juggles member count è il numero di individuals del reasoning che sono juggles. |
| **DR-351 Not a Parent Member Count** | Un reasoning: not a parent member count è il numero di individuals del reasoning che sono not a parent. |
| **DR-352 Person Member Count** | Un reasoning: person member count è il numero di individuals del reasoning che sono person. |
| **DR-353 School Member Count** | Un reasoning: school member count è il numero di individuals del reasoning che sono school. |
| **DR-354 Student Member Count** | Un reasoning: student member count è il numero di individuals del reasoning che sono student. |
| **DR-355 Teacher Member Count** | Un reasoning: teacher member count è il numero di individuals del reasoning che sono teacher. |
| **DR-356 Count of Stated Facts** | Un reasoning: count of stated facts è calcolato come l'attends links stated count più il has home links stated count più l'individuals stated count più l'is ancestor of links stated count più l'is classmate of links stated count più l'is friend of links stated count più l'is grandparent of links stated count più l'is parent of links stated count più l'is sibling of links stated count più l'is spouse of links stated count più il keeps house at links stated count più il lives at links stated count più il parent home links stated count più il plays at links stated count più il spouse home links stated count più il teaches at links stated count più il teaches links stated count. |
| **DR-357 Count of Conclusions** | Un reasoning: count of conclusions è calcolato come l'attends links conclusion count più il has home links conclusion count più l'individuals conclusion count più l'is ancestor of links conclusion count più l'is classmate of links conclusion count più l'is friend of links conclusion count più l'is grandparent of links conclusion count più l'is parent of links conclusion count più l'is sibling of links conclusion count più l'is spouse of links conclusion count più il keeps house at links conclusion count più il lives at links conclusion count più il parent home links conclusion count più il plays at links conclusion count più il spouse home links conclusion count più il teaches at links conclusion count più il teaches links conclusion count. |
| **DR-358 Count of Contradictions** | Un reasoning: count of contradictions è calcolato come l'individuals contradiction count più l'is parent of links contradiction count. |
| **DR-359 Count of Violations** | Un reasoning: count of violations è calcolato come 0. |
| **DR-360 Is Consistent** | Un reasoning è considerato consistent se vale tutto quanto segue: il count of contradictions è 0 e il count of violations è 0. |
| **DR-361 Count of Unsatisfiable Classes** | Un reasoning: count of unsatisfiable classes è calcolato come 0. |
| **DR-362 Name** | Un is grandparent of paths: name è calcolato come il path start label, seguito da « is grandparent of », seguito da il path end label, seguito da « through », seguito da il middle label. |
| **DR-363 Path Start** | Un is grandparent of paths: path start è il subject del upper collegato. |
| **DR-364 Middle** | Un is grandparent of paths: middle è il object del upper collegato. |
| **DR-365 Lower Start** | Un is grandparent of paths: lower start è il subject del lower collegato. |
| **DR-366 Path End** | Un is grandparent of paths: path end è il object del lower collegato. |
| **DR-367 Upper Holds** | Un is grandparent of paths: upper holds è vero quando il upper collegato è un parent of holds. |
| **DR-368 Lower Holds** | Un is grandparent of paths: lower holds è vero quando il lower collegato è un parent of holds. |
| **DR-369 Meets** | Un is grandparent of paths è considerato come soddisfacente: se vale tutto quanto segue: il middle è il lower start e il path start non è il path end. |
| **DR-370 Chain is on** | Un is grandparent of paths: chain is on è vero quando il reasoning collegato è on. |
| **DR-371 Holds** | Un is grandparent of paths è considerato come soddisfacente: se vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. |
| **DR-372 Is Grandparent of is in** | Un is grandparent of paths: is grandparent of is in è vero quando il reasoning collegato è un grandparent of is in. |
| **DR-373 Is Grandparent of Holds** | Un is grandparent of paths è considerato un grandparent of holds se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “grandparent of is in” è attivo. |
| **DR-374 Path Start Label** | Un is grandparent of paths: path start label è il subject label del upper collegato. |
| **DR-375 Middle Label** | Un is grandparent of paths: middle label è il object label del upper collegato. |
| **DR-376 Path End Label** | Un is grandparent of paths: path end label è il object label del lower collegato. |
| **DR-377 Name** | Un spouse home path: name è calcolato come il path start label, seguito da « lives at their spouse's home », seguito da il path end label, seguito da « through », seguito da il middle label. |
| **DR-378 Path Start** | Un spouse home path: path start è il subject del upper collegato. |
| **DR-379 Middle** | Un spouse home path: middle è il object del upper collegato. |
| **DR-380 Lower Start** | Un spouse home path: lower start è il subject del lower collegato. |
| **DR-381 Path End** | Un spouse home path: path end è il object del lower collegato. |
| **DR-382 Upper Holds** | Un spouse home path: upper holds è vero quando il upper collegato è un spouse of holds. |
| **DR-383 Lower Holds** | Un spouse home path: lower holds è vero quando il lower collegato ha un home holds. |
| **DR-384 Meets** | Un spouse home path è considerato come soddisfacente: se vale tutto quanto segue: il middle è il lower start e il path start non è il path end. |
| **DR-385 Chain is on** | Un spouse home path: chain is on è vero quando il reasoning collegato è on. |
| **DR-386 Start is Has No Home Stated** | Un spouse home path: start is has no home stated è vero quando il path start collegato è has no home stated. |
| **DR-387 Holds** | Un spouse home path è considerato come soddisfacente: se vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; l'indicatore “lower holds” è attivo; e l'indicatore “start is has no home stated” è attivo. |
| **DR-388 Spouse Home is in** | Un spouse home path: spouse home is in è vero quando il reasoning collegato è in. |
| **DR-389 Spouse Home Holds** | Un spouse home path è contrassegnato come spouse home holds se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “spouse home is in” è attivo. |
| **DR-390 Keeps House At is in** | Un spouse home path: keeps house at is in è vero quando il reasoning collegato è in. |
| **DR-391 Subproperty is on** | Un spouse home path: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-392 Keeps House At Holds** | Un spouse home path è considerato come soddisfacente: house at holds se vale tutto quanto segue: l'indicatore “holds” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il path start non è il path end. |
| **DR-393 Lives At is in** | Un spouse home path: lives at is in è vero quando il reasoning collegato è in. |
| **DR-394 Lives At Holds** | Un spouse home path è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “holds” è attivo; l'indicatore “keeps house at is in” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “spouse home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il path start non è il path end. |
| **DR-395 Path Start Label** | Un spouse home path: path start label è il subject label del upper collegato. |
| **DR-396 Middle Label** | Un spouse home path: middle label è il object label del upper collegato. |
| **DR-397 Path End Label** | Un spouse home path: path end label è il object label del lower collegato. |
| **DR-398 Name** | Un parent home path: name è calcolato come il path start label, seguito da « lives at a parent's home », seguito da il path end label, seguito da « through », seguito da il middle label. |
| **DR-399 Path Start** | Un parent home path: path start è il object del upper collegato. |
| **DR-400 Middle** | Un parent home path: middle è il subject del upper collegato. |
| **DR-401 Lower Start** | Un parent home path: lower start è il subject del lower collegato. |
| **DR-402 Path End** | Un parent home path: path end è il object del lower collegato. |
| **DR-403 Upper Holds** | Un parent home path: upper holds è vero quando il upper collegato è child of holds reversed. |
| **DR-404 Lower Holds** | Un parent home path: lower holds è vero quando il lower collegato è keeps house at holds. |
| **DR-405 Meets** | Un parent home path è considerato come soddisfacente: se vale tutto quanto segue: il middle è il lower start e il path start non è il path end. |
| **DR-406 Chain is on** | Un parent home path: chain is on è vero quando il reasoning collegato è on. |
| **DR-407 Start is Child At Home** | Un parent home path: start is child at home è vero quando il path start collegato è un child at home. |
| **DR-408 Holds** | Un parent home path è considerato come soddisfacente: se vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; l'indicatore “lower holds” è attivo; e l'indicatore “start is child at home” è attivo. |
| **DR-409 Parent Home is in** | Un parent home path: parent home is in è vero quando il reasoning collegato è in. |
| **DR-410 Parent Home Holds** | Un parent home path è contrassegnato come parent home holds se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “parent home is in” è attivo. |
| **DR-411 Lives At is in** | Un parent home path: lives at is in è vero quando il reasoning collegato è in. |
| **DR-412 Subproperty is on** | Un parent home path: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-413 Lives At Holds** | Un parent home path è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “holds” è attivo; l'indicatore “lives at is in” è attivo; l'indicatore “parent home is in” è attivo; l'indicatore “subproperty is on” è attivo; e il path start non è il path end. |
| **DR-414 Path Start Label** | Un parent home path: path start label è il object label del upper collegato. |
| **DR-415 Middle Label** | Un parent home path: middle label è il subject label del upper collegato. |
| **DR-416 Path End Label** | Un parent home path: path end label è il object label del lower collegato. |
| **DR-417 Name** | Un teaches at path: name è calcolato come il path start label, seguito da « teaches at », seguito da il path end label, seguito da « through », seguito da il middle label. |
| **DR-418 Path Start** | Un teaches at path: path start è il subject del upper collegato. |
| **DR-419 Middle** | Un teaches at path: middle è il object del upper collegato. |
| **DR-420 Lower Start** | Un teaches at path: lower start è il subject del lower collegato. |
| **DR-421 Path End** | Un teaches at path: path end è il object del lower collegato. |
| **DR-422 Upper Holds** | Un teaches at path: upper holds è vero quando il upper collegato è teaches holds. |
| **DR-423 Lower Holds** | Un teaches at path: lower holds è vero quando il lower collegato è attends holds. |
| **DR-424 Meets** | Un teaches at path è considerato come soddisfacente: se vale tutto quanto segue: il middle è il lower start e il path start non è il path end. |
| **DR-425 Chain is on** | Un teaches at path: chain is on è vero quando il reasoning collegato è on. |
| **DR-426 Holds** | Un teaches at path è considerato come soddisfacente: se vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. |
| **DR-427 Teaches At is in** | Un teaches at path: teaches at is in è vero quando il reasoning collegato è in. |
| **DR-428 Teaches At Holds** | Un teaches at path è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “teaches at is in” è attivo. |
| **DR-429 Path Start Label** | Un teaches at path: path start label è il subject label del upper collegato. |
| **DR-430 Middle Label** | Un teaches at path: middle label è il object label del upper collegato. |
| **DR-431 Path End Label** | Un teaches at path: path end label è il object label del lower collegato. |

## 5 Tracciabilità allo schema

_La colonna espressione è la definizione della regola in notazione Documentazione —
la stessa logica che il libro delle regole memorizza, scritta per un lettore di business._

| Elemento dello schema | Tipo | Espressione |
|----------------|------|------------|
| **Individuals.Name** | formula | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | ricerca | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | formula | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | aggregato | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | ricerca | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | ricerca | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | formula | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | aggregato | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | ricerca | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | formula | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | ricerca | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | aggregato | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | ricerca | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | formula | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | aggregato | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | ricerca | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | formula | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | ricerca | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | ricerca | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | formula | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | ricerca | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | formula | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | formula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | ricerca | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | formula | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | aggregato | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | aggregato | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | aggregato | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | aggregato | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | aggregato | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | aggregato | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | aggregato | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | aggregato | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | aggregato | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formula | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | formula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | ricerca | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | formula | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | formula | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | ricerca | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formula | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | aggregato | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | formula | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | formula | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | aggregato | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | formula | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | formula | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | formula | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | formula | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | aggregato | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | ricerca | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formula | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | aggregato | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | aggregato | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | aggregato | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | aggregato | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | aggregato | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | formula | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | ricerca | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | formula | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | ricerca | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | formula | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | ricerca | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | formula | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | formula | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formula | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | formula | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | formula | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | formula | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | formula | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formula | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formula | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formula | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | ricerca | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | formula | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | formula | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | formula | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | formula | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | formula | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | formula | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | formula | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | formula | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | formula | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | formula | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | formula | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | formula | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | formula | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formula | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | ricerca | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | ricerca | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | ricerca | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | ricerca | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | aggregato | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | ricerca | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | ricerca | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | aggregato | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | formula | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | ricerca | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | formula | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | ricerca | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | formula | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | formula | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | formula | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | formula | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | formula | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | formula | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | ricerca | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | aggregato | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | formula | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | ricerca | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | formula | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | aggregato | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | formula | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | formula | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | formula | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | formula | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | formula | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | formula | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | formula | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | ricerca | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | formula | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | aggregato | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | formula | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | ricerca | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | formula | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | formula | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | formula | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | formula | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | formula | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | formula | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | ricerca | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | ricerca | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | ricerca | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | ricerca | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | aggregato | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | formula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | aggregato | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | ricerca | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | formula | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | ricerca | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | formula | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | aggregato | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | aggregato | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | aggregato | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | formula | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | formula | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | formula | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | formula | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | formula | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | formula | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | ricerca | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | aggregato | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | ricerca | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | aggregato | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | formula | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | formula | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | aggregato | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | aggregato | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | aggregato | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | aggregato | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | aggregato | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | aggregato | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | formula | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | formula | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | formula | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | formula | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | formula | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | formula | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | ricerca | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | formula | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | aggregato | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | formula | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | formula | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | formula | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | formula | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | formula | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | ricerca | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | aggregato | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | ricerca | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | ricerca | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formula | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formula | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formula | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | formula | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | aggregato | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | aggregato | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | aggregato | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | aggregato | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | aggregato | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | aggregato | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | aggregato | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | aggregato | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | aggregato | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | aggregato | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | aggregato | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | aggregato | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | aggregato | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | aggregato | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | aggregato | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | aggregato | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | aggregato | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | aggregato | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | aggregato | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | aggregato | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | aggregato | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | aggregato | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | aggregato | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | aggregato | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | aggregato | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | aggregato | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | aggregato | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | aggregato | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | aggregato | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | aggregato | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | aggregato | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | aggregato | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | aggregato | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | aggregato | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | aggregato | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | aggregato | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formula | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formula | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formula | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formula | `0` |
| **Reasoning.IsConsistent** | formula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | formula | `0` |
| **IsGrandparentOfPaths.Name** | formula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | ricerca | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | ricerca | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | ricerca | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | ricerca | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | ricerca | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | ricerca | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | ricerca | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | ricerca | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | ricerca | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | ricerca | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | ricerca | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | formula | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | ricerca | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | ricerca | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | ricerca | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | ricerca | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | ricerca | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | ricerca | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | ricerca | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | ricerca | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | ricerca | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | formula | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | ricerca | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | formula | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | formula | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | ricerca | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | ricerca | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | ricerca | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | formula | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | ricerca | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | ricerca | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | ricerca | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | ricerca | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | ricerca | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | ricerca | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | ricerca | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | ricerca | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | ricerca | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | formula | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | ricerca | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | formula | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | ricerca | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | ricerca | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | ricerca | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | formula | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | ricerca | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | ricerca | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | ricerca | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | ricerca | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | ricerca | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | ricerca | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | ricerca | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | ricerca | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | formula | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | ricerca | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | ricerca | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | ricerca | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — la notazione dichiarativa delle regole di business creata da **Ronald G. Ross**, secondo le convenzioni di **SBVR** — arriverà presto. Fino ad allora questa pagina mostra la documentazione normale. [www.RonRoss.info](https://www.RonRoss.info)
