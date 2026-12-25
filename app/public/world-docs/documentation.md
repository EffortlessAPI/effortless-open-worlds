# 📘 Effortless Open Worlds, with a rulebook underneath — Docs

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determined by priority: the individual ID if the label is blank; in all other cases, the label. | _The individual's label, or its id when it has none._ |
| Label | A defined attribute. | _Its rdfs:label._ |
| Is Stated Bandstand | A defined attribute. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | A defined attribute. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | A defined attribute. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | A defined attribute. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | A defined attribute. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | A defined attribute. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | A defined attribute. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | A defined attribute. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | A defined attribute. | _Stated to be a Teacher (rdf:type)._ |
| See Also | A defined attribute. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | A defined attribute. | _hasFavoriteColor._ |
| Has Grade Level | A defined attribute. | _hasGradeLevel._ |
| Has Role | A defined attribute. | _hasRole._ |
| House Number | A defined attribute. | _houseNumber._ |
| Is Juggler | A defined attribute. | _isJuggler._ |
| On Street | A defined attribute. | _onStreet._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | True when the linked reasoning is in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | True when all of the following hold: the bandstand class is in flag is set and the stated bandstand flag is set. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | The number of the individual's attends links that attend a holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | True when the linked reasoning is on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | True when all of the following hold: the domain range is on flag is set and the attends as object count is greater than 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | True when the linked reasoning is in. | _Whether the class School is part of the ontology._ |
| Is School | True when all of the following hold: the school class is in flag is set and at least one of the following holds: the stated school flag is set or the school by domain flag is set. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | The number of the individual's attends links that attend a holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | True when all of the following hold: the domain range is on flag is set and at least one of the following holds: the attends as subject count is greater than 0; the has grade level has a value; or the has role has a value. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | True when the linked reasoning is in. | _Whether the class Student is part of the ontology._ |
| Is Student | True when all of the following hold: the student class is in flag is set and at least one of the following holds: the stated student flag is set or the student by domain flag is set. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Taken from the linked reasoning. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | The number of the individual's attends links that attend a holds and are subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | True when the linked reasoning is in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | True when all of the following hold: the big school class is in flag is set and all of the following hold: the school flag is set and the big school count is at least the big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | The number of the individual's attends links that attend a holds and are object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | True when the linked reasoning is in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | True when all of the following hold: the big school student class is in flag is set and the big school student count is greater than 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | True when all of the following hold: the subclass is on flag is set and the school flag is set. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | True when the linked reasoning is in. | _Whether the class Building is part of the ontology._ |
| Is Building | True when all of the following hold: the building class is in flag is set and at least one of the following holds: the stated building flag is set or the building by subclass flag is set. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | True when the linked reasoning is in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | True when all of the following hold: the child at home class is in flag is set and the stated child at home flag is set. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | True when all of the following hold: the subclass is on flag is set and the child at home itself flag is set. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | True when the linked reasoning has no home stated class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | True when all of the following hold: the no home stated class is in flag is set and at least one of the following holds: the stated has no home stated flag is set or the has no home stated by subclass flag is set. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | The number of the individual's has home links that have a home holds. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | The number of the individual's is ancestor of links that are ancestor of holdses. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | The number of the individual's is friend of links that are friend of holdses. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | The number of the individual's is parent of links that are parent of holdses. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | The number of the individual's is sibling of links that are sibling of holdses. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | The number of the individual's is spouse of links that are spouse of holdses. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | The number of the individual's is ancestor of links that are ancestor of holdses. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | The number of the individual's is friend of links that are friend of holdses. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | The number of the individual's is parent of links that are parent of holdses. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | True when all of the following hold: the domain range is on flag is set and at least one of the following holds: the has home as subject count is greater than 0; the is ancestor of as subject count is greater than 0; the is friend of as subject count is greater than 0; the is parent of as subject count is greater than 0; the is sibling of as subject count is greater than 0; the is spouse of as subject count is greater than 0; the is ancestor of as object count is greater than 0; the is friend of as object count is greater than 0; the is parent of as object count is greater than 0; the has favorite color has a value; or the is juggler, followed by an empty string has a value. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | True when all of the following hold: the subclass is on flag is set and the child at home itself flag is set. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | True when the linked reasoning is in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | True when all of the following hold: the not a parent class is in flag is set and the not a parent by subclass flag is set. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | True when all of the following hold: the subclass is on flag is set and at least one of the following holds: the has no home stated itself flag is set; the not a parent itself flag is set; or the student flag is set. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | True when the linked reasoning is in. | _Whether the class Person is part of the ontology._ |
| Is Person | True when all of the following hold: the person class is in flag is set and at least one of the following holds: the stated person flag is set; the person by domain flag is set; or the person by subclass flag is set. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | The number of the individual's has home links that have a home holds. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | True when all of the following hold: the person flag is set and the has no home stated count is 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | True when all of the following hold: the no home stated class is in flag is set and at least one of the following holds: the has no home stated itself flag is set or the has no home stated by definition flag is set. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | The number of the individual's is parent of links that are parent of holdses. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | True when all of the following hold: the person flag is set and the not a parent count is 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | True when all of the following hold: the not a parent class is in flag is set and at least one of the following holds: the not a parent itself flag is set or the not a parent by definition flag is set. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | True when all of the following hold: the has no home stated flag is set and the not a parent flag is set. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | True when all of the following hold: the child at home class is in flag is set and at least one of the following holds: the child at home itself flag is set or the child at home by definition flag is set. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | The number of the individual's attends links that attend a holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | True when the linked reasoning is in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | True when all of the following hold: the empty building class is in flag is set and all of the following hold: the building flag is set and the empty building count is 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | The number of the individual's has home links that have a home holds. | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | The number of the individual's lives at links that live at holds. | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | True when all of the following hold: the domain range is on flag is set and at least one of the following holds: the has home as object count is greater than 0; the lives at as object count is greater than 0; the house number has a value; or the on street has a value. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | True when the linked reasoning is in. | _Whether the class House is part of the ontology._ |
| Is House | True when all of the following hold: the house class is in flag is set and at least one of the following holds: the stated house flag is set or the house by domain flag is set. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | True when the linked reasoning is in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | True when all of the following hold: the juggles class is in flag is set and all of the following hold: the is juggler, followed by an empty string has a value and the is juggler is true. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | True when the linked reasoning is in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | True when all of the following hold: the teacher class is in flag is set and the stated teacher flag is set. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | True when all of the following hold: the bandstand flag is set and the stated bandstand flag is not set. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | True when all of the following hold: the building flag is set and the stated building flag is not set. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | True when all of the following hold: the child at home flag is set and the stated child at home flag is not set. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | True when all of the following hold: the has no home stated flag is set and the stated has no home stated flag is not set. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | True when all of the following hold: the house flag is set and the stated house flag is not set. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | True when all of the following hold: the person flag is set and the stated person flag is not set. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | True when all of the following hold: the school flag is set and the stated school flag is not set. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | True when all of the following hold: the student flag is set and the stated student flag is not set. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | True when all of the following hold: the teacher flag is set and the stated teacher flag is not set. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | True when the linked reasoning is on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | True when all of the following hold: the disjoint is on flag is set; the house flag is set; and the person flag is set. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | True when all of the following hold: the stated bandstand flag is set and the bandstand class is in flag is set. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | True when all of the following hold: the stated building flag is set and the building class is in flag is set. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | True when all of the following hold: the stated child at home flag is set and the child at home class is in flag is set. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | True when all of the following hold: the stated has no home stated flag is set and the no home stated class is in flag is set. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | True when all of the following hold: the stated house flag is set and the house class is in flag is set. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | True when all of the following hold: the stated person flag is set and the person class is in flag is set. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | True when all of the following hold: the stated school flag is set and the school class is in flag is set. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | True when all of the following hold: the stated student flag is set and the student class is in flag is set. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | True when all of the following hold: the stated teacher flag is set and the teacher class is in flag is set. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Computed as the count of the following that hold: the bandstand concluded flag is set; the big school flag is set; the big school student flag is set; the building concluded flag is set; the child at home concluded flag is set; the empty building flag is set; the has no home stated concluded flag is set; the house concluded flag is set; the juggles flag is set; the not a parent flag is set; the person concluded flag is set; the school concluded flag is set; the student concluded flag is set; and the teacher concluded flag is set. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determined by priority: 1 if the house and person flag is set; in all other cases, 0. | _How many contradictions this row shows._ |
| Stated Count | Computed as the count of the following that hold: the stated bandstand and in flag is set; the stated building and in flag is set; the stated child at home and in flag is set; the stated has no home stated and in flag is set; the stated house and in flag is set; the stated person and in flag is set; the stated school and in flag is set; the stated student and in flag is set; the stated teacher and in flag is set; the has favorite color has a value; the has grade level has a value; the has role has a value; the house number has a value; the is juggler, followed by an empty string has a value; and the on street has a value. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is parent of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Is Stated As Inverse | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | True when the is parent of links's reasoning is a child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | True when the linked reasoning is a parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | True when the linked reasoning is on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | True when at least one of the following holds: all of the following hold: the stated flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set and the child of is in flag is set. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | True when at least one of the following holds: all of the following hold: the stated flag is set and the parent of is in flag is set or all of the following hold: the stated as inverse flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | True when the linked reasoning is an ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | True when at least one of the following holds: all of the following hold: the stated flag is set; the ancestor of is in flag is set; the parent of is in flag is set; the subproperty is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set; the ancestor of is in flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; the subproperty is on flag is set; and the subject is not the object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | True when all of the following hold: the child of holds reversed flag is set and the stated as inverse flag is not set. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | True when all of the following hold: the parent of holds flag is set and the stated flag is not set. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | The number of is spouse of links related to the is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | True when the linked reasoning is on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | True when all of the following hold: the disjoint is on flag is set; the parent of holds flag is set; and the is parent of meets is spouse of count is greater than 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | The name of the is parent of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is parent of links's object. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | True when all of the following hold: the stated as inverse flag is set and the child of is in flag is set. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | True when all of the following hold: the stated flag is set and the parent of is in flag is set. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Computed as the count of the following that hold: the child of is concluded reversed flag is set and the parent of is concluded flag is set. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determined by priority: 1 if the parent of clashes is spouse of flag is set; in all other cases, 0. | _How many contradictions this row shows._ |
| Stated Count | Computed as the count of the following that hold: the child of is stated and in flag is set and the parent of is stated and in flag is set. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is friend of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | True when the is friend of links's reasoning is a friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | True when all of the following hold: the stated flag is set and the friend of is in flag is set. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | True when all of the following hold: the stated flag is set; the friend of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | The number of is friend of links related to the is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | True when at least one of the following holds: the friend of stated here flag is set or the is friend of from is friend of links reversed count is greater than 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | True when all of the following hold: the friend of holds flag is set and the stated flag is not set. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is friend of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is friend of links's object. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | True when all of the following hold: the stated flag is set and the friend of is in flag is set. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the friend of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the friend of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ has home ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | True when the linked reasoning has a home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | True when all of the following hold: the stated flag is set and the home is in flag is set. | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | True when the linked reasoning is in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | True when all of the following hold: the stated flag is set; the home is in flag is set; the lives at is in flag is set; the subproperty is on flag is set; and the subject is not the object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | True when all of the following hold: the home holds flag is set and the stated flag is not set. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the has home link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the has home link's object. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | True when all of the following hold: the stated flag is set and the home is in flag is set. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the home is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the home is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is spouse of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | True when the is spouse of links's reasoning is a spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | True when all of the following hold: the stated flag is set and the spouse of is in flag is set. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | True when all of the following hold: the stated flag is set; the spouse of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | The number of is spouse of links related to the is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | True when at least one of the following holds: the spouse of stated here flag is set or the is spouse of from is spouse of links reversed count is greater than 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | True when all of the following hold: the spouse of holds flag is set and the stated flag is not set. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is spouse of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is spouse of links's object. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | True when all of the following hold: the stated flag is set and the spouse of is in flag is set. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the spouse of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the spouse of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ attends ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | True when the linked reasoning is in. | _Whether attends is part of the ontology._ |
| Attends Holds | True when all of the following hold: the stated flag is set and the attends is in flag is set. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | True when the attends link's subject is a student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | True when the attends link's object is a big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | True when all of the following hold: the attends holds flag is set and the stated flag is not set. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the attends link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the attends link's object. | _The name of the individual the row ends at._ |
| Attends is Stated and in | True when all of the following hold: the stated flag is set and the attends is in flag is set. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the attends is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the attends is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is ancestor of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | True when the linked reasoning is an ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | True when all of the following hold: the stated flag is set and the ancestor of is in flag is set. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | The number of is parent of links related to the is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | True when at least one of the following holds: the ancestor of stated here flag is set or the is ancestor of from is parent of links count is greater than 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | A defined attribute. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | The number of vw is ancestor of links closure where holds directly related to the is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | True when the linked reasoning is on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | True when at least one of the following holds: the holds directly flag is set or all of the following hold: the transitive is on flag is set and the is ancestor of reach count is greater than 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | True when all of the following hold: the ancestor of holds flag is set and the stated flag is not set. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is ancestor of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is ancestor of links's object. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | True when all of the following hold: the stated flag is set and the ancestor of is in flag is set. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the ancestor of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the ancestor of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is a child at home of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | True when the linked reasoning is a child at home of is in. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | True when all of the following hold: the stated flag is set and the child at home of is in flag is set. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | The number of is child at home of paths related to the is child at home of links. | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | True when at least one of the following holds: the child at home of stated here flag is set or the is child at home of from is child at home of paths count is greater than 0. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | True when the linked reasoning is in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | True when all of the following hold: the stated flag is set; the child at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the subject is not the object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | True when all of the following hold: the child at home of holds flag is set and the stated flag is not set. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is child at home of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is child at home of links's object. | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | True when all of the following hold: the stated flag is set and the child at home of is in flag is set. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the child at home of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the child at home of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is a spouse at home of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | True when the linked reasoning is a spouse at home of is in. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | True when all of the following hold: the stated flag is set and the spouse at home of is in flag is set. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | The number of is spouse at home of paths related to the is spouse at home of links. | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | True when at least one of the following holds: the spouse at home of stated here flag is set or the is spouse at home of from is spouse at home of paths count is greater than 0. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | True when the linked reasoning is in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | True when all of the following hold: the stated flag is set; the spouse at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the subject is not the object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | True when all of the following hold: the spouse at home of holds flag is set and the stated flag is not set. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is spouse at home of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is spouse at home of links's object. | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | True when all of the following hold: the stated flag is set and the spouse at home of is in flag is set. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the spouse at home of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the spouse at home of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ lives at ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | True when the linked reasoning is in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | True when all of the following hold: the stated flag is set and the lives at is in flag is set. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | The number of has home links related to the lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | The number of lives at paths related to the lives at link. | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | True when at least one of the following holds: the lives at stated here flag is set; the lives at from has home links count is greater than 0; or the lives at from lives at paths count is greater than 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | True when all of the following hold: the lives at holds flag is set and the stated flag is not set. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the lives at link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the lives at link's object. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | True when all of the following hold: the stated flag is set and the lives at is in flag is set. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the lives at is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the lives at is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is grandparent of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | True when the linked reasoning is a grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | True when all of the following hold: the stated flag is set and the grandparent of is in flag is set. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | The number of is grandparent of paths related to the is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | True when at least one of the following holds: the grandparent of stated here flag is set or the is grandparent of from is grandparent of paths count is greater than 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | True when all of the following hold: the grandparent of holds flag is set and the stated flag is not set. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is grandparent of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is grandparent of links's object. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | True when all of the following hold: the stated flag is set and the grandparent of is in flag is set. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the grandparent of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the grandparent of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is sibling of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | True when the is sibling of links's reasoning is a sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | True when all of the following hold: the stated flag is set and the sibling of is in flag is set. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | True when all of the following hold: the stated flag is set; the sibling of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | The number of is sibling of links related to the is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | True when at least one of the following holds: the sibling of stated here flag is set or the is sibling of from is sibling of links reversed count is greater than 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | True when all of the following hold: the sibling of holds flag is set and the stated flag is not set. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is sibling of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is sibling of links's object. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | True when all of the following hold: the stated flag is set and the sibling of is in flag is set. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the sibling of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the sibling of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ teaches at ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | True when the linked reasoning is in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | True when all of the following hold: the stated flag is set and the teaches at is in flag is set. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | The number of teaches at paths related to the teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | True when at least one of the following holds: the teaches at stated here flag is set or the teaches at from teaches at paths count is greater than 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | True when all of the following hold: the teaches at holds flag is set and the stated flag is not set. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the teaches at link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the teaches at link's object. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | True when all of the following hold: the stated flag is set and the teaches at is in flag is set. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the teaches at is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the teaches at is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is classmate of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | True when the linked reasoning is a classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | True when all of the following hold: the stated flag is set and the classmate of is in flag is set. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | True when all of the following hold: the stated flag is set; the classmate of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | The number of is classmate of links related to the is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | True when at least one of the following holds: the classmate of stated here flag is set or the is classmate of from is classmate of links reversed count is greater than 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | True when all of the following hold: the classmate of holds flag is set and the stated flag is not set. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is classmate of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is classmate of links's object. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | True when all of the following hold: the stated flag is set and the classmate of is in flag is set. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the classmate of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the classmate of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ makes their home with ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | True when the linked reasoning is in. | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | True when all of the following hold: the stated flag is set and the makes home with is in flag is set. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | The number of is child at home of links related to the makes home with link. | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | The number of is child at home of paths related to the makes home with link. | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | The number of is spouse at home of links related to the makes home with link. | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | The number of is spouse at home of paths related to the makes home with link. | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | True when at least one of the following holds: the makes home with stated here flag is set; the makes home with from is child at home of links count is greater than 0; the makes home with from is child at home of paths count is greater than 0; the makes home with from is spouse at home of links count is greater than 0; or the makes home with from is spouse at home of paths count is greater than 0. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | A defined attribute. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | The number of vw makes home with links closure where holds directly related to the makes home with link. | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | True when the linked reasoning is on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | True when at least one of the following holds: the holds directly flag is set or all of the following hold: the transitive is on flag is set and the makes home with reach count is greater than 0. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | True when all of the following hold: the makes home with holds flag is set and the stated flag is not set. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the makes home with link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the makes home with link's object. | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | True when all of the following hold: the stated flag is set and the makes home with is in flag is set. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the makes home with is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the makes home with is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ plays at ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | True when the linked reasoning is in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | True when all of the following hold: the stated flag is set and the plays at is in flag is set. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | True when all of the following hold: the plays at holds flag is set and the stated flag is not set. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the plays at link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the plays at link's object. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | True when all of the following hold: the stated flag is set and the plays at is in flag is set. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the plays at is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the plays at is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ teaches ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | A defined attribute. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | True when the linked reasoning is in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | True when all of the following hold: the stated flag is set and the teaches is in flag is set. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | True when all of the following hold: the teaches holds flag is set and the stated flag is not set. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the teaches link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the teaches link's object. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | True when all of the following hold: the stated flag is set and the teaches is in flag is set. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the teaches is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the teaches is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Table** | An ERB table is identified by its table name. | — |
| Table Name | A defined attribute. | — |
| Ontology Role | A defined attribute. | — |
| Ontology Label | A defined attribute. | — |
| Rdfs Label | A defined attribute. | — |
| Subject Field | A defined attribute. | — |
| Object Field | A defined attribute. | — |
| Value Field | A defined attribute. | — |
| Stated Field | A defined attribute. | — |
| Inverse Label | A defined attribute. | — |
| Inverse Rdfs Label | A defined attribute. | — |
| Inverse Stated Field | A defined attribute. | — |
| Is Symmetric | A defined attribute. | — |
| Is Transitive | A defined attribute. | — |
| Is Functional | A defined attribute. | — |
| Is Irreflexive | A defined attribute. | — |
| Is Asymmetric | A defined attribute. | — |
| Sub Property of | A defined attribute. | — |
| Disjoint With | A defined attribute. | — |
| Chain of | A defined attribute. | — |
| Chain From | A defined attribute. | — |
| Domain Class | A defined attribute. | — |
| Range Class | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Field** | An ERB field is identified by its ERB table. | — |
| ERB Table | A defined attribute. | — |
| Field Name | A defined attribute. | — |
| Ontology Role | A defined attribute. | — |
| Ontology Label | A defined attribute. | — |
| Type of | A defined attribute. | — |
| Rdfs Label | A defined attribute. | — |
| Disjoint Classes | A defined attribute. | — |
| Rows are Distinct | A defined attribute. | — |
| Is Functional | A defined attribute. | — |
| Is Symmetric | A defined attribute. | — |
| Is Transitive | A defined attribute. | — |
| Is Irreflexive | A defined attribute. | — |
| Is Asymmetric | A defined attribute. | — |
| Sub Property of | A defined attribute. | — |
| Disjoint With | A defined attribute. | — |
| Domain Class | A defined attribute. | — |
| Range Class | A defined attribute. | — |
| Intersection of | A defined attribute. | — |
| On Property | A defined attribute. | — |
| On Inverse | A defined attribute. | — |
| Has Value | A defined attribute. | — |
| Some Values From | A defined attribute. | — |
| Min Count | A defined attribute. | — |
| On Class | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | A defined attribute. | — |
| Predicate | A defined attribute. | — |
| Object | A defined attribute. | — |
| Object is Literal | A defined attribute. | — |
| Datatype | A defined attribute. | — |
| Turtle | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary** | A vocabulary is identified by its label. | — |
| Label | A defined attribute. | — |
| Namespace | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary Link** | A vocabulary link is identified by its thing. | — |
| Thing | A defined attribute. | — |
| Property | A defined attribute. | — |
| Relation | A defined attribute. | — |
| Vocabulary | A defined attribute. | — |
| Local Name | A defined attribute. | — |
| Outside Label | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | A defined attribute. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | A defined attribute. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | A defined attribute. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | A defined attribute. | _Property chain: a property follows from one link then another._ |
| Transitive is on | A defined attribute. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | A defined attribute. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | A defined attribute. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | A defined attribute. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | A defined attribute. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | A defined attribute. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | A defined attribute. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | A defined attribute. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | A defined attribute. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | A defined attribute. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | A defined attribute. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | A defined attribute. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | A defined attribute. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | A defined attribute. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | A defined attribute. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | A defined attribute. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | A defined attribute. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | A defined attribute. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | A defined attribute. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | A defined attribute. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | A defined attribute. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | A defined attribute. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | A defined attribute. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | A defined attribute. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | A defined attribute. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | A defined attribute. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | A defined attribute. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | A defined attribute. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | A defined attribute. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | A defined attribute. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | A defined attribute. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | A defined attribute. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | A defined attribute. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | A defined attribute. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | A defined attribute. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | A defined attribute. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | A defined attribute. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | A defined attribute. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | A defined attribute. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Computed as the number of seconds from the clock set at to the current date and time times the clock speed rounded to 0 decimal place(s) seconds after the clock instant if all of the following hold: the clock is running flag is set and the clock set at has a value, in all other cases the clock instant if the clock instant has a value, in all other cases no value. ⚠︎ mechanical <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | A defined attribute. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | The total conclusion count across the attends links related to the reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | The total stated count across the attends links related to the reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | The total conclusion count across the has home links related to the reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | The total stated count across the has home links related to the reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | The total conclusion count across the individuals related to the reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | The total contradiction count across the individuals related to the reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | The total stated count across the individuals related to the reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | The total conclusion count across the is ancestor of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | The total stated count across the is ancestor of links related to the reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | The total conclusion count across the is child at home of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | The total stated count across the is child at home of links related to the reasoning. | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | The total conclusion count across the is classmate of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | The total stated count across the is classmate of links related to the reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | The total conclusion count across the is friend of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | The total stated count across the is friend of links related to the reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | The total conclusion count across the is grandparent of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | The total stated count across the is grandparent of links related to the reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | The total conclusion count across the is parent of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | The total contradiction count across the is parent of links related to the reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | The total stated count across the is parent of links related to the reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | The total conclusion count across the is sibling of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | The total stated count across the is sibling of links related to the reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | The total conclusion count across the is spouse at home of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | The total stated count across the is spouse at home of links related to the reasoning. | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | The total conclusion count across the is spouse of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | The total stated count across the is spouse of links related to the reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | The total conclusion count across the lives at links related to the reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | The total stated count across the lives at links related to the reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | The total conclusion count across the makes home with links related to the reasoning. | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | The total stated count across the makes home with links related to the reasoning. | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | The total conclusion count across the plays at links related to the reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | The total stated count across the plays at links related to the reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | The total conclusion count across the teaches at links related to the reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | The total stated count across the teaches at links related to the reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | The total conclusion count across the teaches links related to the reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | The total stated count across the teaches links related to the reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | The number of the reasoning's individuals that are bandstands. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | The number of the reasoning's individuals that are big schools. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | The number of the reasoning's individuals that are big school students. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | The number of the reasoning's individuals that are building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | The number of the reasoning's individuals that are child at homes. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | The number of the reasoning's individuals that are empty-building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | The number of the reasoning's individuals that are has-no-home-stated. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | The number of the reasoning's individuals that are houses. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | The number of the reasoning's individuals that are juggleses. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | The number of the reasoning's individuals that are not a parents. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | The number of the reasoning's individuals that are people. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | The number of the reasoning's individuals that are schools. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | The number of the reasoning's individuals that are students. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | The number of the reasoning's individuals that are teachers. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Computed as the attends links stated count plus the has home links stated count plus the individuals stated count plus the is ancestor of links stated count plus the is child at home of links stated count plus the is classmate of links stated count plus the is friend of links stated count plus the is grandparent of links stated count plus the is parent of links stated count plus the is sibling of links stated count plus the is spouse at home of links stated count plus the is spouse of links stated count plus the lives at links stated count plus the makes home with links stated count plus the plays at links stated count plus the teaches at links stated count plus the teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Computed as the attends links conclusion count plus the has home links conclusion count plus the individuals conclusion count plus the is ancestor of links conclusion count plus the is child at home of links conclusion count plus the is classmate of links conclusion count plus the is friend of links conclusion count plus the is grandparent of links conclusion count plus the is parent of links conclusion count plus the is sibling of links conclusion count plus the is spouse at home of links conclusion count plus the is spouse of links conclusion count plus the lives at links conclusion count plus the makes home with links conclusion count plus the plays at links conclusion count plus the teaches at links conclusion count plus the teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Computed as the individuals contradiction count plus the is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Computed as 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | True when all of the following hold: the count of contradictions is 0 and the count of violations is 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Example data</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:51:00+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | Computed as the path start label, followed by “ is a spouse at home of ”, followed by the path end label. | _The row in words._ |
| Upper | A defined attribute. | _The row that makes isSpouseOf true._ |
| Path Start | The subject of the is spouse at home of paths's upper. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | The object of the is spouse at home of paths's upper. | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | True when the is spouse at home of paths's upper is a spouse of holds. | _Whether the isSpouseOf fact holds._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Meets | True when the path start is not the path end. | _Whether the path does not come back to where it began._ |
| Chain is on | True when the linked reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | True when the linked path start is has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | True when all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the start is has no home stated flag is set. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | True when the linked reasoning is a spouse at home of is in. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | True when all of the following hold: the holds flag is set and the spouse at home of is in flag is set. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | True when the linked reasoning is in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | True when all of the following hold: the holds flag is set; the spouse at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the path start is not the path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | The subject label of the is spouse at home of paths's upper. | _The name of the individual the path begins at._ |
| Path End Label | The object label of the is spouse at home of paths's upper. | _The name of the individual the path ends at._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Computed as the path start label, followed by “ is grandparent of ”, followed by the path end label, followed by “ through ”, followed by the middle label. | _The row in words._ |
| Upper | A defined attribute. | _The row that makes isParentOf true._ |
| Lower | A defined attribute. | _The row that makes isParentOf true._ |
| Path Start | The subject of the is grandparent of paths's upper. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | The object of the is grandparent of paths's upper. | _Where the isParentOf fact ends._ |
| Lower Start | The subject of the is grandparent of paths's lower. | _Where the isParentOf fact begins._ |
| Path End | The object of the is grandparent of paths's lower. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | True when the is grandparent of paths's upper is a parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | True when the is grandparent of paths's lower is a parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Meets | True when all of the following hold: the middle is the lower start and the path start is not the path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | True when the linked reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | True when all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | True when the linked reasoning is a grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | True when all of the following hold: the holds flag is set and the grandparent of is in flag is set. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | The subject label of the is grandparent of paths's upper. | _The name of the individual the path begins at._ |
| Middle Label | The object label of the is grandparent of paths's upper. | _The name of the individual the path passes through._ |
| Path End Label | The object label of the is grandparent of paths's lower. | _The name of the individual the path ends at._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | Computed as the path start label, followed by “ is a child at home of ”, followed by the path end label. | _The row in words._ |
| Upper | A defined attribute. | _The row that makes isChildOf true._ |
| Path Start | The object of the is child at home of paths's upper. | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | The subject of the is child at home of paths's upper. | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | True when the is child at home of paths's upper is child of holds reversed. | _Whether the isChildOf fact holds._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Meets | True when the path start is not the path end. | _Whether the path does not come back to where it began._ |
| Chain is on | True when the linked reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | True when the linked path start is a child at home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | True when all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the start is child at home flag is set. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | True when the linked reasoning is a child at home of is in. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | True when all of the following hold: the holds flag is set and the child at home of is in flag is set. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | True when the linked reasoning is in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | True when all of the following hold: the holds flag is set; the child at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the path start is not the path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | The object label of the is child at home of paths's upper. | _The name of the individual the path begins at._ |
| Path End Label | The subject label of the is child at home of paths's upper. | _The name of the individual the path ends at._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | Computed as the path start label, followed by “ lives at ”, followed by the path end label, followed by “ through ”, followed by the middle label. | _The row in words._ |
| Upper | A defined attribute. | _The row that makes makesHomeWith true._ |
| Lower | A defined attribute. | _The row that makes hasHome true._ |
| Path Start | The subject of the lives at path's upper. | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | The object of the lives at path's upper. | _Where the makesHomeWith fact ends._ |
| Lower Start | The subject of the lives at path's lower. | _Where the hasHome fact begins._ |
| Path End | The object of the lives at path's lower. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | True when the lives at path's upper is makes home with holds. | _Whether the makesHomeWith fact holds._ |
| Lower Holds | True when the lives at path's lower has a home holds. | _Whether the hasHome fact holds._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Meets | True when all of the following hold: the middle is the lower start and the path start is not the path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | True when the linked reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | True when all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | True when the linked reasoning is in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | True when all of the following hold: the holds flag is set and the lives at is in flag is set. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | The subject label of the lives at path's upper. | _The name of the individual the path begins at._ |
| Middle Label | The object label of the lives at path's upper. | _The name of the individual the path passes through._ |
| Path End Label | The object label of the lives at path's lower. | _The name of the individual the path ends at._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Computed as the path start label, followed by “ teaches at ”, followed by the path end label, followed by “ through ”, followed by the middle label. | _The row in words._ |
| Upper | A defined attribute. | _The row that makes teaches true._ |
| Lower | A defined attribute. | _The row that makes attends true._ |
| Path Start | The subject of the teaches at path's upper. | _Where the path begins: who the teaches fact is said of._ |
| Middle | The object of the teaches at path's upper. | _Where the teaches fact ends._ |
| Lower Start | The subject of the teaches at path's lower. | _Where the attends fact begins._ |
| Path End | The object of the teaches at path's lower. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | True when the teaches at path's upper is teaches holds. | _Whether the teaches fact holds._ |
| Lower Holds | True when the teaches at path's lower is attends holds. | _Whether the attends fact holds._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Meets | True when all of the following hold: the middle is the lower start and the path start is not the path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | True when the linked reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | True when all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | True when the linked reasoning is in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | True when all of the following hold: the holds flag is set and the teaches at is in flag is set. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | The subject label of the teaches at path's upper. | _The name of the individual the path begins at._ |
| Middle Label | The object label of the teaches at path's upper. | _The name of the individual the path passes through._ |
| Path End Label | The object label of the teaches at path's lower. | _The name of the individual the path ends at._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | A defined attribute. | _link (a property's fact) or class (a membership)._ |
| Term | A defined attribute. | _The property or the class._ |
| Words | A defined attribute. | _The term in words: its label where the ontology gives one._ |
| Table Name | A defined attribute. | _The table whose rows are its facts: one row for each._ |
| Subject Field | A defined attribute. | _The field holding who the fact is said of._ |
| Object Field | A defined attribute. | _The field holding what it links to; none for a class._ |
| Holds Field | A defined attribute. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | A defined attribute. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | A defined attribute. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | A defined attribute. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Example data</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | A defined attribute. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | A defined attribute. | _The property, the two properties or the two classes the check is about._ |
| Table Name | A defined attribute. | _The table whose rows can fail it._ |
| Subject Field | A defined attribute. | _The field holding the first individual._ |
| Object Field | A defined attribute. | _The field holding the second; none for classes._ |
| Flag Field | A defined attribute. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Example data</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | A defined attribute. | _What it says._ |
| Why | A defined attribute. | _Why no formula reads it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | A defined attribute. | _The class in words._ |
| Intersection of | A defined attribute. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | A defined attribute. | _The property the definition asks about._ |
| On Inverse | A defined attribute. | _TRUE when the property is read backwards._ |
| Has Value | A defined attribute. | _The value, or the individual, the property must have._ |
| Some Values From | A defined attribute. | _The class at least one of the property's values must be of._ |
| Min Count | A defined attribute. | _The least number of the property's values._ |
| Min Count From | A defined attribute. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | A defined attribute. | _The class the counted values must be of._ |
| Max Count | A defined attribute. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | A defined attribute. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | A defined attribute. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | A defined attribute. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | A defined attribute. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | A defined attribute. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Example data</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Fact Types

- an **is parent of links** may reference one **individual**
- an **is friend of links** may reference one **individual**
- a **has home link** may reference one **individual**
- an **is spouse of links** may reference one **individual**
- an **attends link** may reference one **individual**
- an **is ancestor of links** may reference one **individual**
- an **is child at home of links** may reference one **individual**
- an **is spouse at home of links** may reference one **individual**
- a **lives at link** may reference one **individual**
- an **is grandparent of links** may reference one **individual**
- an **is sibling of links** may reference one **individual**
- a **teaches at link** may reference one **individual**
- an **is classmate of links** may reference one **individual**
- a **makes home with link** may reference one **individual**
- a **plays at link** may reference one **individual**
- a **teaches link** may reference one **individual**
- an **is spouse at home of paths** may reference one **is spouse of links**
- an **is grandparent of paths** may reference one **is parent of links**
- an **is child at home of paths** may reference one **is parent of links**
- a **lives at path** may reference one **makes home with link**
- a **lives at path** may reference one **has home link**
- a **teaches at path** may reference one **teaches link**
- a **teaches at path** may reference one **attends link**

## 2b Reachability Rules

_A reachability rule is a transitive closure: relationships that hold not only
directly but through any chain of the same relationship. The asserted edges are
the single source of truth; the inferred edges are necessary consequences of them._

- **Is Ancestor of Closure** — one is ancestor of links is reachable from another by the **is ancestor of** relationship
  when the second can be reached from the first by following one or more **is ancestor of** edges
  (from its subject to its object), whether directly asserted or reached transitively.
  - An edge is **asserted** when it exists directly in the is ancestor of links; it is **inferred**
    when no direct edge states it but it follows from a chain of asserted edges.
  - The **hop distance** of a reachable pair is the length of the shortest such chain
    (1 for a directly-asserted edge).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — one makes home with link is reachable from another by the **makes home with** relationship
  when the second can be reached from the first by following one or more **makes home with** edges
  (from its subject to its object), whether directly asserted or reached transitively.
  - An edge is **asserted** when it exists directly in the makes home with links; it is **inferred**
    when no direct edge states it but it follows from a chain of asserted edges.
  - The **hop distance** of a reachable pair is the length of the shortest such chain
    (1 for a directly-asserted edge).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 Operative Rules

_No operative rules yet. Required fields and foreign keys imply structural
`must`-rules automatically; to declare semantic obligations (`must` / `must not` / `should`), add a **Constraints** table whose rows point at
boolean calculated fields. See the tool README for the column contract._

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Name** | The individual's name is determined by the following priority:<br>1. the individual ID, if the label is blank;<br>2. in all other cases, the label. |
| **DR-2 Bandstand Class is in** | An individual's bandstand class is in when the linked reasoning is in. |
| **DR-3 Is Bandstand** | An individual is considered a bandstand if all of the following hold: the bandstand class is in flag is set and the stated bandstand flag is set. |
| **DR-4 Attends As Object Count** | An individual's attends as object count is the number of the individual's attends links that attend a holds. |
| **DR-5 Domain Range is on** | An individual's domain range is on when the linked reasoning is on. |
| **DR-6 Is School by Domain** | An individual is considered a school by domain if all of the following hold: the domain range is on flag is set and the attends as object count is greater than 0. |
| **DR-7 School Class is in** | An individual's school class is in when the linked reasoning is in. |
| **DR-8 Is School** | An individual is considered a school if all of the following hold: the school class is in flag is set and at least one of the following holds: the stated school flag is set or the school by domain flag is set. |
| **DR-9 Attends As Subject Count** | An individual's attends as subject count is the number of the individual's attends links that attend a holds. |
| **DR-10 Is Student by Domain** | An individual is considered a student by domain if all of the following hold: the domain range is on flag is set and at least one of the following holds: the attends as subject count is greater than 0; the has grade level has a value; or the has role has a value. |
| **DR-11 Student Class is in** | An individual's student class is in when the linked reasoning is in. |
| **DR-12 Is Student** | An individual is considered a student if all of the following hold: the student class is in flag is set and at least one of the following holds: the stated student flag is set or the student by domain flag is set. |
| **DR-13 Big School Min Size** | An individual's big school min size — taken from the linked reasoning. |
| **DR-14 Big School Count** | An individual's big school count is the number of the individual's attends links that attend a holds and are subject is student. |
| **DR-15 Big School Class is in** | An individual's big school class is in when the linked reasoning is in. |
| **DR-16 Is Big School** | An individual is considered a big school if all of the following hold: the big school class is in flag is set and all of the following hold: the school flag is set and the big school count is at least the big school min size. |
| **DR-17 Big School Student Count** | An individual's big school student count is the number of the individual's attends links that attend a holds and are object is big school. |
| **DR-18 Big School Student Class is in** | An individual's big school student class is in when the linked reasoning is in. |
| **DR-19 Is Big School Student** | An individual is considered a big school student if all of the following hold: the big school student class is in flag is set and the big school student count is greater than 0. |
| **DR-20 Subclass is on** | An individual's subclass is on when the linked reasoning is on. |
| **DR-21 Is Building by Subclass** | An individual is considered a building by subclass if all of the following hold: the subclass is on flag is set and the school flag is set. |
| **DR-22 Building Class is in** | An individual's building class is in when the linked reasoning is in. |
| **DR-23 Is Building** | An individual is considered building if all of the following hold: the building class is in flag is set and at least one of the following holds: the stated building flag is set or the building by subclass flag is set. |
| **DR-24 Child At Home Class is in** | An individual's child at home class is in when the linked reasoning is in. |
| **DR-25 Is Child At Home Itself** | An individual is considered a child at home itself if all of the following hold: the child at home class is in flag is set and the stated child at home flag is set. |
| **DR-26 Is Has No Home Stated by Subclass** | An individual is considered a has no home stated by subclass if all of the following hold: the subclass is on flag is set and the child at home itself flag is set. |
| **DR-27 Has No Home Stated Class is in** | An individual's has no home stated class is in when the linked reasoning has no home stated class is in. |
| **DR-28 Is Has No Home Stated Itself** | An individual is considered a has no home stated itself if all of the following hold: the no home stated class is in flag is set and at least one of the following holds: the stated has no home stated flag is set or the has no home stated by subclass flag is set. |
| **DR-29 Has Home As Subject Count** | An individual's has home as subject count is the number of the individual's has home links that have a home holds. |
| **DR-30 Is Ancestor of As Subject Count** | An individual's is ancestor of as subject count is the number of the individual's is ancestor of links that are ancestor of holdses. |
| **DR-31 Is Friend of As Subject Count** | An individual's is friend of as subject count is the number of the individual's is friend of links that are friend of holdses. |
| **DR-32 Is Parent of As Subject Count** | An individual's is parent of as subject count is the number of the individual's is parent of links that are parent of holdses. |
| **DR-33 Is Sibling of As Subject Count** | An individual's is sibling of as subject count is the number of the individual's is sibling of links that are sibling of holdses. |
| **DR-34 Is Spouse of As Subject Count** | An individual's is spouse of as subject count is the number of the individual's is spouse of links that are spouse of holdses. |
| **DR-35 Is Ancestor of As Object Count** | An individual's is ancestor of as object count is the number of the individual's is ancestor of links that are ancestor of holdses. |
| **DR-36 Is Friend of As Object Count** | An individual's is friend of as object count is the number of the individual's is friend of links that are friend of holdses. |
| **DR-37 Is Parent of As Object Count** | An individual's is parent of as object count is the number of the individual's is parent of links that are parent of holdses. |
| **DR-38 Is Person by Domain** | An individual is considered a person by domain if all of the following hold: the domain range is on flag is set and at least one of the following holds: the has home as subject count is greater than 0; the is ancestor of as subject count is greater than 0; the is friend of as subject count is greater than 0; the is parent of as subject count is greater than 0; the is sibling of as subject count is greater than 0; the is spouse of as subject count is greater than 0; the is ancestor of as object count is greater than 0; the is friend of as object count is greater than 0; the is parent of as object count is greater than 0; the has favorite color has a value; or the is juggler, followed by an empty string has a value. |
| **DR-39 Is Not a Parent by Subclass** | An individual is considered a not a parent by subclass if all of the following hold: the subclass is on flag is set and the child at home itself flag is set. |
| **DR-40 Not a Parent Class is in** | An individual's not a parent class is in when the linked reasoning is in. |
| **DR-41 Is Not a Parent Itself** | An individual is considered a not a parent itself if all of the following hold: the not a parent class is in flag is set and the not a parent by subclass flag is set. |
| **DR-42 Is Person by Subclass** | An individual is considered a person by subclass if all of the following hold: the subclass is on flag is set and at least one of the following holds: the has no home stated itself flag is set; the not a parent itself flag is set; or the student flag is set. |
| **DR-43 Person Class is in** | An individual's person class is in when the linked reasoning is in. |
| **DR-44 Is Person** | An individual is considered a person if all of the following hold: the person class is in flag is set and at least one of the following holds: the stated person flag is set; the person by domain flag is set; or the person by subclass flag is set. |
| **DR-45 Has No Home Stated Count** | An individual's has no home stated count is the number of the individual's has home links that have a home holds. |
| **DR-46 Is Has No Home Stated by Definition** | An individual is considered a has no home stated by definition if all of the following hold: the person flag is set and the has no home stated count is 0. |
| **DR-47 Is Has No Home Stated** | An individual is considered has-no-home-stated if all of the following hold: the no home stated class is in flag is set and at least one of the following holds: the has no home stated itself flag is set or the has no home stated by definition flag is set. |
| **DR-48 Not a Parent Count** | An individual's not a parent count is the number of the individual's is parent of links that are parent of holdses. |
| **DR-49 Is Not a Parent by Definition** | An individual is considered a not a parent by definition if all of the following hold: the person flag is set and the not a parent count is 0. |
| **DR-50 Is Not a Parent** | An individual is considered a not a parent if all of the following hold: the not a parent class is in flag is set and at least one of the following holds: the not a parent itself flag is set or the not a parent by definition flag is set. |
| **DR-51 Is Child At Home by Definition** | An individual is considered a child at home by definition if all of the following hold: the has no home stated flag is set and the not a parent flag is set. |
| **DR-52 Is Child At Home** | An individual is considered a child at home if all of the following hold: the child at home class is in flag is set and at least one of the following holds: the child at home itself flag is set or the child at home by definition flag is set. |
| **DR-53 Empty Building Count** | An individual's empty building count is the number of the individual's attends links that attend a holds. |
| **DR-54 Empty Building Class is in** | An individual's empty building class is in when the linked reasoning is in. |
| **DR-55 Is Empty Building** | An individual is considered empty-building if all of the following hold: the empty building class is in flag is set and all of the following hold: the building flag is set and the empty building count is 0. |
| **DR-56 Has Home As Object Count** | An individual's has home as object count is the number of the individual's has home links that have a home holds. |
| **DR-57 Lives At As Object Count** | An individual's lives at as object count is the number of the individual's lives at links that live at holds. |
| **DR-58 Is House by Domain** | An individual is considered a house by domain if all of the following hold: the domain range is on flag is set and at least one of the following holds: the has home as object count is greater than 0; the lives at as object count is greater than 0; the house number has a value; or the on street has a value. |
| **DR-59 House Class is in** | An individual's house class is in when the linked reasoning is in. |
| **DR-60 Is House** | An individual is considered a house if all of the following hold: the house class is in flag is set and at least one of the following holds: the stated house flag is set or the house by domain flag is set. |
| **DR-61 Juggles Class is in** | An individual's juggles class is in when the linked reasoning is in. |
| **DR-62 Is Juggles** | An individual is considered a juggles if all of the following hold: the juggles class is in flag is set and all of the following hold: the is juggler, followed by an empty string has a value and the is juggler is true. |
| **DR-63 Teacher Class is in** | An individual's teacher class is in when the linked reasoning is in. |
| **DR-64 Is Teacher** | An individual is considered a teacher if all of the following hold: the teacher class is in flag is set and the stated teacher flag is set. |
| **DR-65 Is Bandstand Concluded** | An individual is considered bandstand-concluded if all of the following hold: the bandstand flag is set and the stated bandstand flag is not set. |
| **DR-66 Is Building Concluded** | An individual is considered building-concluded if all of the following hold: the building flag is set and the stated building flag is not set. |
| **DR-67 Is Child At Home Concluded** | An individual is considered child-at-home-concluded if all of the following hold: the child at home flag is set and the stated child at home flag is not set. |
| **DR-68 Is Has No Home Stated Concluded** | An individual is considered has-no-home-stated-concluded if all of the following hold: the has no home stated flag is set and the stated has no home stated flag is not set. |
| **DR-69 Is House Concluded** | An individual is considered house-concluded if all of the following hold: the house flag is set and the stated house flag is not set. |
| **DR-70 Is Person Concluded** | An individual is considered person-concluded if all of the following hold: the person flag is set and the stated person flag is not set. |
| **DR-71 Is School Concluded** | An individual is considered school-concluded if all of the following hold: the school flag is set and the stated school flag is not set. |
| **DR-72 Is Student Concluded** | An individual is considered student-concluded if all of the following hold: the student flag is set and the stated student flag is not set. |
| **DR-73 Is Teacher Concluded** | An individual is considered teacher-concluded if all of the following hold: the teacher flag is set and the stated teacher flag is not set. |
| **DR-74 Disjoint is on** | An individual's disjoint is on when the linked reasoning is on. |
| **DR-75 Is House and Person** | An individual is considered a house and person if all of the following hold: the disjoint is on flag is set; the house flag is set; and the person flag is set. |
| **DR-76 Is Stated Bandstand and in** | An individual is considered a stated bandstand and in if all of the following hold: the stated bandstand flag is set and the bandstand class is in flag is set. |
| **DR-77 Is Stated Building and in** | An individual is considered a stated building and in if all of the following hold: the stated building flag is set and the building class is in flag is set. |
| **DR-78 Is Stated Child At Home and in** | An individual is considered a stated child at home and in if all of the following hold: the stated child at home flag is set and the child at home class is in flag is set. |
| **DR-79 Is Stated Has No Home Stated and in** | An individual is considered a stated has no home stated and in if all of the following hold: the stated has no home stated flag is set and the no home stated class is in flag is set. |
| **DR-80 Is Stated House and in** | An individual is considered a stated house and in if all of the following hold: the stated house flag is set and the house class is in flag is set. |
| **DR-81 Is Stated Person and in** | An individual is considered a stated person and in if all of the following hold: the stated person flag is set and the person class is in flag is set. |
| **DR-82 Is Stated School and in** | An individual is considered a stated school and in if all of the following hold: the stated school flag is set and the school class is in flag is set. |
| **DR-83 Is Stated Student and in** | An individual is considered a stated student and in if all of the following hold: the stated student flag is set and the student class is in flag is set. |
| **DR-84 Is Stated Teacher and in** | An individual is considered a stated teacher and in if all of the following hold: the stated teacher flag is set and the teacher class is in flag is set. |
| **DR-85 Conclusion Count** | An individual's conclusion count is computed as the count of the following that hold: the bandstand concluded flag is set; the big school flag is set; the big school student flag is set; the building concluded flag is set; the child at home concluded flag is set; the empty building flag is set; the has no home stated concluded flag is set; the house concluded flag is set; the juggles flag is set; the not a parent flag is set; the person concluded flag is set; the school concluded flag is set; the student concluded flag is set; and the teacher concluded flag is set. |
| **DR-86 Contradiction Count** | The individual's contradiction count is determined by the following priority:<br>1. 1, if the house and person flag is set;<br>2. in all other cases, 0. |
| **DR-87 Stated Count** | An individual's stated count is computed as the count of the following that hold: the stated bandstand and in flag is set; the stated building and in flag is set; the stated child at home and in flag is set; the stated has no home stated and in flag is set; the stated house and in flag is set; the stated person and in flag is set; the stated school and in flag is set; the stated student and in flag is set; the stated teacher and in flag is set; the has favorite color has a value; the has grade level has a value; the has role has a value; the house number has a value; the is juggler, followed by an empty string has a value; and the on street has a value. |
| **DR-88 Name** | An is parent of links's name is computed as the subject label, followed by “ is parent of ”, followed by the object label. |
| **DR-89 Is Child of is in** | An is parent of links's is child of is in is true when the is parent of links's reasoning is a child of is in. |
| **DR-90 Is Parent of is in** | An is parent of links's is parent of is in when the linked reasoning is a parent of is in. |
| **DR-91 Inverse is on** | An is parent of links's inverse is on when the linked reasoning is on. |
| **DR-92 Is Child of Holds Reversed** | An is parent of links is considered child-of-holds-reversed if at least one of the following holds: all of the following hold: the stated flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set and the child of is in flag is set. |
| **DR-93 Is Parent of Holds** | An is parent of links is considered a parent of holds if at least one of the following holds: all of the following hold: the stated flag is set and the parent of is in flag is set or all of the following hold: the stated as inverse flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object. |
| **DR-94 Is Ancestor of is in** | An is parent of links's is ancestor of is in when the linked reasoning is an ancestor of is in. |
| **DR-95 Subproperty is on** | An is parent of links's subproperty is on when the linked reasoning is on. |
| **DR-96 Is Ancestor of Holds** | An is parent of links is considered an ancestor of holds if at least one of the following holds: all of the following hold: the stated flag is set; the ancestor of is in flag is set; the parent of is in flag is set; the subproperty is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set; the ancestor of is in flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; the subproperty is on flag is set; and the subject is not the object. |
| **DR-97 Is Child of is Concluded Reversed** | An is parent of links is considered child-of-is-concluded-reversed if all of the following hold: the child of holds reversed flag is set and the stated as inverse flag is not set. |
| **DR-98 Is Parent of is Concluded** | An is parent of links is considered parent-of-is-concluded if all of the following hold: the parent of holds flag is set and the stated flag is not set. |
| **DR-99 Is Parent of Meets is Spouse of Count** | An is parent of links's is parent of meets is spouse of count is the number of is spouse of links related to the is parent of links. |
| **DR-100 Disjoint is on** | An is parent of links's disjoint is on when the linked reasoning is on. |
| **DR-101 Is Parent of Clashes is Spouse of** | An is parent of links is considered a parent of clashes is spouse of if all of the following hold: the disjoint is on flag is set; the parent of holds flag is set; and the is parent of meets is spouse of count is greater than 0. |
| **DR-102 Subject Label** | An is parent of links's subject label is the name of the is parent of links's subject. |
| **DR-103 Object Label** | An is parent of links's object label is the name of the is parent of links's object. |
| **DR-104 Is Child of is Stated and in** | An is parent of links is considered a child of is stated and in if all of the following hold: the stated as inverse flag is set and the child of is in flag is set. |
| **DR-105 Is Parent of is Stated and in** | An is parent of links is considered a parent of is stated and in if all of the following hold: the stated flag is set and the parent of is in flag is set. |
| **DR-106 Conclusion Count** | An is parent of links's conclusion count is computed as the count of the following that hold: the child of is concluded reversed flag is set and the parent of is concluded flag is set. |
| **DR-107 Contradiction Count** | The is parent of links's contradiction count is determined by the following priority:<br>1. 1, if the parent of clashes is spouse of flag is set;<br>2. in all other cases, 0. |
| **DR-108 Stated Count** | An is parent of links's stated count is computed as the count of the following that hold: the child of is stated and in flag is set and the parent of is stated and in flag is set. |
| **DR-109 Name** | An is friend of links's name is computed as the subject label, followed by “ is friend of ”, followed by the object label. |
| **DR-110 Is Friend of is in** | An is friend of links's is friend of is in is true when the is friend of links's reasoning is a friend of is in. |
| **DR-111 Is Friend of Stated Here** | An is friend of links is considered a friend of stated here if all of the following hold: the stated flag is set and the friend of is in flag is set. |
| **DR-112 Symmetric is on** | An is friend of links's symmetric is on when the linked reasoning is on. |
| **DR-113 Is Friend of Holds Reversed** | An is friend of links is considered friend-of-holds-reversed if all of the following hold: the stated flag is set; the friend of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | An is friend of links's is friend of from is friend of links reversed count is the number of is friend of links related to the is friend of links. |
| **DR-115 Is Friend of Holds** | An is friend of links is considered a friend of holds if at least one of the following holds: the friend of stated here flag is set or the is friend of from is friend of links reversed count is greater than 0. |
| **DR-116 Is Friend of is Concluded** | An is friend of links is considered friend-of-is-concluded if all of the following hold: the friend of holds flag is set and the stated flag is not set. |
| **DR-117 Subject Label** | An is friend of links's subject label is the name of the is friend of links's subject. |
| **DR-118 Object Label** | An is friend of links's object label is the name of the is friend of links's object. |
| **DR-119 Is Friend of is Stated and in** | An is friend of links is considered a friend of is stated and in if all of the following hold: the stated flag is set and the friend of is in flag is set. |
| **DR-120 Conclusion Count** | The is friend of links's conclusion count is determined by the following priority:<br>1. 1, if the friend of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-121 Stated Count** | The is friend of links's stated count is determined by the following priority:<br>1. 1, if the friend of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-122 Name** | A has home link's name is computed as the subject label, followed by “ has home ”, followed by the object label. |
| **DR-123 Has Home is in** | A has home link's has home is in when the linked reasoning has a home is in. |
| **DR-124 Has Home Holds** | A has home link is considered to have a home holds if all of the following hold: the stated flag is set and the home is in flag is set. |
| **DR-125 Lives At is in** | A has home link's lives at is in when the linked reasoning is in. |
| **DR-126 Subproperty is on** | A has home link's subproperty is on when the linked reasoning is on. |
| **DR-127 Lives At Holds** | A has home link is considered to live at holds if all of the following hold: the stated flag is set; the home is in flag is set; the lives at is in flag is set; the subproperty is on flag is set; and the subject is not the object. |
| **DR-128 Has Home is Concluded** | A has home link is considered to have home is concluded if all of the following hold: the home holds flag is set and the stated flag is not set. |
| **DR-129 Subject Label** | A has home link's subject label is the name of the has home link's subject. |
| **DR-130 Object Label** | A has home link's object label is the name of the has home link's object. |
| **DR-131 Has Home is Stated and in** | A has home link is considered to have a home is stated and in if all of the following hold: the stated flag is set and the home is in flag is set. |
| **DR-132 Conclusion Count** | The has home link's conclusion count is determined by the following priority:<br>1. 1, if the home is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-133 Stated Count** | The has home link's stated count is determined by the following priority:<br>1. 1, if the home is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-134 Name** | An is spouse of links's name is computed as the subject label, followed by “ is spouse of ”, followed by the object label. |
| **DR-135 Is Spouse of is in** | An is spouse of links's is spouse of is in is true when the is spouse of links's reasoning is a spouse of is in. |
| **DR-136 Is Spouse of Stated Here** | An is spouse of links is considered a spouse of stated here if all of the following hold: the stated flag is set and the spouse of is in flag is set. |
| **DR-137 Symmetric is on** | An is spouse of links's symmetric is on when the linked reasoning is on. |
| **DR-138 Is Spouse of Holds Reversed** | An is spouse of links is considered spouse-of-holds-reversed if all of the following hold: the stated flag is set; the spouse of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | An is spouse of links's is spouse of from is spouse of links reversed count is the number of is spouse of links related to the is spouse of links. |
| **DR-140 Is Spouse of Holds** | An is spouse of links is considered a spouse of holds if at least one of the following holds: the spouse of stated here flag is set or the is spouse of from is spouse of links reversed count is greater than 0. |
| **DR-141 Is Spouse of is Concluded** | An is spouse of links is considered spouse-of-is-concluded if all of the following hold: the spouse of holds flag is set and the stated flag is not set. |
| **DR-142 Subject Label** | An is spouse of links's subject label is the name of the is spouse of links's subject. |
| **DR-143 Object Label** | An is spouse of links's object label is the name of the is spouse of links's object. |
| **DR-144 Is Spouse of is Stated and in** | An is spouse of links is considered a spouse of is stated and in if all of the following hold: the stated flag is set and the spouse of is in flag is set. |
| **DR-145 Conclusion Count** | The is spouse of links's conclusion count is determined by the following priority:<br>1. 1, if the spouse of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-146 Stated Count** | The is spouse of links's stated count is determined by the following priority:<br>1. 1, if the spouse of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-147 Name** | An attends link's name is computed as the subject label, followed by “ attends ”, followed by the object label. |
| **DR-148 Attends is in** | An attends link's attends is in when the linked reasoning is in. |
| **DR-149 Attends Holds** | An attends link is considered to attend a holds if all of the following hold: the stated flag is set and the attends is in flag is set. |
| **DR-150 Subject is Student** | An attends link's subject is student is true when the attends link's subject is a student. |
| **DR-151 Object is Big School** | An attends link's object is big school is true when the attends link's object is a big school. |
| **DR-152 Attends is Concluded** | An attends link is considered to attend is concluded if all of the following hold: the attends holds flag is set and the stated flag is not set. |
| **DR-153 Subject Label** | An attends link's subject label is the name of the attends link's subject. |
| **DR-154 Object Label** | An attends link's object label is the name of the attends link's object. |
| **DR-155 Attends is Stated and in** | An attends link is considered to attend is stated and in if all of the following hold: the stated flag is set and the attends is in flag is set. |
| **DR-156 Conclusion Count** | The attends link's conclusion count is determined by the following priority:<br>1. 1, if the attends is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-157 Stated Count** | The attends link's stated count is determined by the following priority:<br>1. 1, if the attends is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-158 Name** | An is ancestor of links's name is computed as the subject label, followed by “ is ancestor of ”, followed by the object label. |
| **DR-159 Is Ancestor of is in** | An is ancestor of links's is ancestor of is in when the linked reasoning is an ancestor of is in. |
| **DR-160 Is Ancestor of Stated Here** | An is ancestor of links is considered an ancestor of stated here if all of the following hold: the stated flag is set and the ancestor of is in flag is set. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | An is ancestor of links's is ancestor of from is parent of links count is the number of is parent of links related to the is ancestor of links. |
| **DR-162 Holds Directly** | An is ancestor of links is considered to hold a directly if at least one of the following holds: the ancestor of stated here flag is set or the is ancestor of from is parent of links count is greater than 0. |
| **DR-163 Is Ancestor of Reach Count** | An is ancestor of links's is ancestor of reach count is the number of vw is ancestor of links closure where holds directly related to the is ancestor of links. |
| **DR-164 Transitive is on** | An is ancestor of links's transitive is on when the linked reasoning is on. |
| **DR-165 Is Ancestor of Holds** | An is ancestor of links is considered an ancestor of holds if at least one of the following holds: the holds directly flag is set or all of the following hold: the transitive is on flag is set and the is ancestor of reach count is greater than 0. |
| **DR-166 Is Ancestor of is Concluded** | An is ancestor of links is considered ancestor-of-is-concluded if all of the following hold: the ancestor of holds flag is set and the stated flag is not set. |
| **DR-167 Subject Label** | An is ancestor of links's subject label is the name of the is ancestor of links's subject. |
| **DR-168 Object Label** | An is ancestor of links's object label is the name of the is ancestor of links's object. |
| **DR-169 Is Ancestor of is Stated and in** | An is ancestor of links is considered an ancestor of is stated and in if all of the following hold: the stated flag is set and the ancestor of is in flag is set. |
| **DR-170 Conclusion Count** | The is ancestor of links's conclusion count is determined by the following priority:<br>1. 1, if the ancestor of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-171 Stated Count** | The is ancestor of links's stated count is determined by the following priority:<br>1. 1, if the ancestor of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-172 Name** | An is child at home of links's name is computed as the subject label, followed by “ is a child at home of ”, followed by the object label. |
| **DR-173 Is Child At Home of is in** | An is child at home of links's is child at home of is in when the linked reasoning is a child at home of is in. |
| **DR-174 Is Child At Home of Stated Here** | An is child at home of links is considered a child at home of stated here if all of the following hold: the stated flag is set and the child at home of is in flag is set. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | An is child at home of links's is child at home of from is child at home of paths count is the number of is child at home of paths related to the is child at home of links. |
| **DR-176 Is Child At Home of Holds** | An is child at home of links is considered a child at home of holds if at least one of the following holds: the child at home of stated here flag is set or the is child at home of from is child at home of paths count is greater than 0. |
| **DR-177 Makes Home With is in** | An is child at home of links's makes home with is in when the linked reasoning is in. |
| **DR-178 Subproperty is on** | An is child at home of links's subproperty is on when the linked reasoning is on. |
| **DR-179 Makes Home With Holds** | An is child at home of links is considered to make a home with holds if all of the following hold: the stated flag is set; the child at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the subject is not the object. |
| **DR-180 Is Child At Home of is Concluded** | An is child at home of links is considered child-at-home-of-is-concluded if all of the following hold: the child at home of holds flag is set and the stated flag is not set. |
| **DR-181 Subject Label** | An is child at home of links's subject label is the name of the is child at home of links's subject. |
| **DR-182 Object Label** | An is child at home of links's object label is the name of the is child at home of links's object. |
| **DR-183 Is Child At Home of is Stated and in** | An is child at home of links is considered a child at home of is stated and in if all of the following hold: the stated flag is set and the child at home of is in flag is set. |
| **DR-184 Conclusion Count** | The is child at home of links's conclusion count is determined by the following priority:<br>1. 1, if the child at home of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-185 Stated Count** | The is child at home of links's stated count is determined by the following priority:<br>1. 1, if the child at home of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-186 Name** | An is spouse at home of links's name is computed as the subject label, followed by “ is a spouse at home of ”, followed by the object label. |
| **DR-187 Is Spouse At Home of is in** | An is spouse at home of links's is spouse at home of is in when the linked reasoning is a spouse at home of is in. |
| **DR-188 Is Spouse At Home of Stated Here** | An is spouse at home of links is considered a spouse at home of stated here if all of the following hold: the stated flag is set and the spouse at home of is in flag is set. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | An is spouse at home of links's is spouse at home of from is spouse at home of paths count is the number of is spouse at home of paths related to the is spouse at home of links. |
| **DR-190 Is Spouse At Home of Holds** | An is spouse at home of links is considered a spouse at home of holds if at least one of the following holds: the spouse at home of stated here flag is set or the is spouse at home of from is spouse at home of paths count is greater than 0. |
| **DR-191 Makes Home With is in** | An is spouse at home of links's makes home with is in when the linked reasoning is in. |
| **DR-192 Subproperty is on** | An is spouse at home of links's subproperty is on when the linked reasoning is on. |
| **DR-193 Makes Home With Holds** | An is spouse at home of links is considered to make a home with holds if all of the following hold: the stated flag is set; the spouse at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the subject is not the object. |
| **DR-194 Is Spouse At Home of is Concluded** | An is spouse at home of links is considered spouse-at-home-of-is-concluded if all of the following hold: the spouse at home of holds flag is set and the stated flag is not set. |
| **DR-195 Subject Label** | An is spouse at home of links's subject label is the name of the is spouse at home of links's subject. |
| **DR-196 Object Label** | An is spouse at home of links's object label is the name of the is spouse at home of links's object. |
| **DR-197 Is Spouse At Home of is Stated and in** | An is spouse at home of links is considered a spouse at home of is stated and in if all of the following hold: the stated flag is set and the spouse at home of is in flag is set. |
| **DR-198 Conclusion Count** | The is spouse at home of links's conclusion count is determined by the following priority:<br>1. 1, if the spouse at home of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-199 Stated Count** | The is spouse at home of links's stated count is determined by the following priority:<br>1. 1, if the spouse at home of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-200 Name** | A lives at link's name is computed as the subject label, followed by “ lives at ”, followed by the object label. |
| **DR-201 Lives At is in** | A lives at link's lives at is in when the linked reasoning is in. |
| **DR-202 Lives At Stated Here** | A lives at link is considered to live at stated here if all of the following hold: the stated flag is set and the lives at is in flag is set. |
| **DR-203 Lives At From Has Home Links Count** | A lives at link's lives at from has home links count is the number of has home links related to the lives at link. |
| **DR-204 Lives At From Lives At Paths Count** | A lives at link's lives at from lives at paths count is the number of lives at paths related to the lives at link. |
| **DR-205 Lives At Holds** | A lives at link is considered to live at holds if at least one of the following holds: the lives at stated here flag is set; the lives at from has home links count is greater than 0; or the lives at from lives at paths count is greater than 0. |
| **DR-206 Lives At is Concluded** | A lives at link is considered to live at is concluded if all of the following hold: the lives at holds flag is set and the stated flag is not set. |
| **DR-207 Subject Label** | A lives at link's subject label is the name of the lives at link's subject. |
| **DR-208 Object Label** | A lives at link's object label is the name of the lives at link's object. |
| **DR-209 Lives At is Stated and in** | A lives at link is considered to live at is stated and in if all of the following hold: the stated flag is set and the lives at is in flag is set. |
| **DR-210 Conclusion Count** | The lives at link's conclusion count is determined by the following priority:<br>1. 1, if the lives at is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-211 Stated Count** | The lives at link's stated count is determined by the following priority:<br>1. 1, if the lives at is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-212 Name** | An is grandparent of links's name is computed as the subject label, followed by “ is grandparent of ”, followed by the object label. |
| **DR-213 Is Grandparent of is in** | An is grandparent of links's is grandparent of is in when the linked reasoning is a grandparent of is in. |
| **DR-214 Is Grandparent of Stated Here** | An is grandparent of links is considered a grandparent of stated here if all of the following hold: the stated flag is set and the grandparent of is in flag is set. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | An is grandparent of links's is grandparent of from is grandparent of paths count is the number of is grandparent of paths related to the is grandparent of links. |
| **DR-216 Is Grandparent of Holds** | An is grandparent of links is considered a grandparent of holds if at least one of the following holds: the grandparent of stated here flag is set or the is grandparent of from is grandparent of paths count is greater than 0. |
| **DR-217 Is Grandparent of is Concluded** | An is grandparent of links is considered grandparent-of-is-concluded if all of the following hold: the grandparent of holds flag is set and the stated flag is not set. |
| **DR-218 Subject Label** | An is grandparent of links's subject label is the name of the is grandparent of links's subject. |
| **DR-219 Object Label** | An is grandparent of links's object label is the name of the is grandparent of links's object. |
| **DR-220 Is Grandparent of is Stated and in** | An is grandparent of links is considered a grandparent of is stated and in if all of the following hold: the stated flag is set and the grandparent of is in flag is set. |
| **DR-221 Conclusion Count** | The is grandparent of links's conclusion count is determined by the following priority:<br>1. 1, if the grandparent of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-222 Stated Count** | The is grandparent of links's stated count is determined by the following priority:<br>1. 1, if the grandparent of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-223 Name** | An is sibling of links's name is computed as the subject label, followed by “ is sibling of ”, followed by the object label. |
| **DR-224 Is Sibling of is in** | An is sibling of links's is sibling of is in is true when the is sibling of links's reasoning is a sibling of is in. |
| **DR-225 Is Sibling of Stated Here** | An is sibling of links is considered a sibling of stated here if all of the following hold: the stated flag is set and the sibling of is in flag is set. |
| **DR-226 Symmetric is on** | An is sibling of links's symmetric is on when the linked reasoning is on. |
| **DR-227 Is Sibling of Holds Reversed** | An is sibling of links is considered sibling-of-holds-reversed if all of the following hold: the stated flag is set; the sibling of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | An is sibling of links's is sibling of from is sibling of links reversed count is the number of is sibling of links related to the is sibling of links. |
| **DR-229 Is Sibling of Holds** | An is sibling of links is considered a sibling of holds if at least one of the following holds: the sibling of stated here flag is set or the is sibling of from is sibling of links reversed count is greater than 0. |
| **DR-230 Is Sibling of is Concluded** | An is sibling of links is considered sibling-of-is-concluded if all of the following hold: the sibling of holds flag is set and the stated flag is not set. |
| **DR-231 Subject Label** | An is sibling of links's subject label is the name of the is sibling of links's subject. |
| **DR-232 Object Label** | An is sibling of links's object label is the name of the is sibling of links's object. |
| **DR-233 Is Sibling of is Stated and in** | An is sibling of links is considered a sibling of is stated and in if all of the following hold: the stated flag is set and the sibling of is in flag is set. |
| **DR-234 Conclusion Count** | The is sibling of links's conclusion count is determined by the following priority:<br>1. 1, if the sibling of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-235 Stated Count** | The is sibling of links's stated count is determined by the following priority:<br>1. 1, if the sibling of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-236 Name** | A teaches at link's name is computed as the subject label, followed by “ teaches at ”, followed by the object label. |
| **DR-237 Teaches At is in** | A teaches at link's teaches at is in when the linked reasoning is in. |
| **DR-238 Teaches At Stated Here** | A teaches at link is considered to teache at stated here if all of the following hold: the stated flag is set and the teaches at is in flag is set. |
| **DR-239 Teaches At From Teaches At Paths Count** | A teaches at link's teaches at from teaches at paths count is the number of teaches at paths related to the teaches at link. |
| **DR-240 Teaches At Holds** | A teaches at link is considered to teache at holds if at least one of the following holds: the teaches at stated here flag is set or the teaches at from teaches at paths count is greater than 0. |
| **DR-241 Teaches At is Concluded** | A teaches at link is considered to teache at is concluded if all of the following hold: the teaches at holds flag is set and the stated flag is not set. |
| **DR-242 Subject Label** | A teaches at link's subject label is the name of the teaches at link's subject. |
| **DR-243 Object Label** | A teaches at link's object label is the name of the teaches at link's object. |
| **DR-244 Teaches At is Stated and in** | A teaches at link is considered to teache at is stated and in if all of the following hold: the stated flag is set and the teaches at is in flag is set. |
| **DR-245 Conclusion Count** | The teaches at link's conclusion count is determined by the following priority:<br>1. 1, if the teaches at is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-246 Stated Count** | The teaches at link's stated count is determined by the following priority:<br>1. 1, if the teaches at is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-247 Name** | An is classmate of links's name is computed as the subject label, followed by “ is classmate of ”, followed by the object label. |
| **DR-248 Is Classmate of is in** | An is classmate of links's is classmate of is in when the linked reasoning is a classmate of is in. |
| **DR-249 Is Classmate of Stated Here** | An is classmate of links is considered a classmate of stated here if all of the following hold: the stated flag is set and the classmate of is in flag is set. |
| **DR-250 Symmetric is on** | An is classmate of links's symmetric is on when the linked reasoning is on. |
| **DR-251 Is Classmate of Holds Reversed** | An is classmate of links is considered classmate-of-holds-reversed if all of the following hold: the stated flag is set; the classmate of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | An is classmate of links's is classmate of from is classmate of links reversed count is the number of is classmate of links related to the is classmate of links. |
| **DR-253 Is Classmate of Holds** | An is classmate of links is considered a classmate of holds if at least one of the following holds: the classmate of stated here flag is set or the is classmate of from is classmate of links reversed count is greater than 0. |
| **DR-254 Is Classmate of is Concluded** | An is classmate of links is considered classmate-of-is-concluded if all of the following hold: the classmate of holds flag is set and the stated flag is not set. |
| **DR-255 Subject Label** | An is classmate of links's subject label is the name of the is classmate of links's subject. |
| **DR-256 Object Label** | An is classmate of links's object label is the name of the is classmate of links's object. |
| **DR-257 Is Classmate of is Stated and in** | An is classmate of links is considered a classmate of is stated and in if all of the following hold: the stated flag is set and the classmate of is in flag is set. |
| **DR-258 Conclusion Count** | The is classmate of links's conclusion count is determined by the following priority:<br>1. 1, if the classmate of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-259 Stated Count** | The is classmate of links's stated count is determined by the following priority:<br>1. 1, if the classmate of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-260 Name** | A makes home with link's name is computed as the subject label, followed by “ makes their home with ”, followed by the object label. |
| **DR-261 Makes Home With is in** | A makes home with link's makes home with is in when the linked reasoning is in. |
| **DR-262 Makes Home With Stated Here** | A makes home with link is considered to make a home with stated here if all of the following hold: the stated flag is set and the makes home with is in flag is set. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | A makes home with link's makes home with from is child at home of links count is the number of is child at home of links related to the makes home with link. |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | A makes home with link's makes home with from is child at home of paths count is the number of is child at home of paths related to the makes home with link. |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | A makes home with link's makes home with from is spouse at home of links count is the number of is spouse at home of links related to the makes home with link. |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | A makes home with link's makes home with from is spouse at home of paths count is the number of is spouse at home of paths related to the makes home with link. |
| **DR-267 Holds Directly** | A makes home with link is considered to hold a directly if at least one of the following holds: the makes home with stated here flag is set; the makes home with from is child at home of links count is greater than 0; the makes home with from is child at home of paths count is greater than 0; the makes home with from is spouse at home of links count is greater than 0; or the makes home with from is spouse at home of paths count is greater than 0. |
| **DR-268 Makes Home With Reach Count** | A makes home with link's makes home with reach count is the number of vw makes home with links closure where holds directly related to the makes home with link. |
| **DR-269 Transitive is on** | A makes home with link's transitive is on when the linked reasoning is on. |
| **DR-270 Makes Home With Holds** | A makes home with link is considered to make a home with holds if at least one of the following holds: the holds directly flag is set or all of the following hold: the transitive is on flag is set and the makes home with reach count is greater than 0. |
| **DR-271 Makes Home With is Concluded** | A makes home with link is considered to make home with is concluded if all of the following hold: the makes home with holds flag is set and the stated flag is not set. |
| **DR-272 Subject Label** | A makes home with link's subject label is the name of the makes home with link's subject. |
| **DR-273 Object Label** | A makes home with link's object label is the name of the makes home with link's object. |
| **DR-274 Makes Home With is Stated and in** | A makes home with link is considered to make a home with is stated and in if all of the following hold: the stated flag is set and the makes home with is in flag is set. |
| **DR-275 Conclusion Count** | The makes home with link's conclusion count is determined by the following priority:<br>1. 1, if the makes home with is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-276 Stated Count** | The makes home with link's stated count is determined by the following priority:<br>1. 1, if the makes home with is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-277 Name** | A plays at link's name is computed as the subject label, followed by “ plays at ”, followed by the object label. |
| **DR-278 Plays At is in** | A plays at link's plays at is in when the linked reasoning is in. |
| **DR-279 Plays At Holds** | A plays at link is considered to play at holds if all of the following hold: the stated flag is set and the plays at is in flag is set. |
| **DR-280 Plays At is Concluded** | A plays at link is considered to play at is concluded if all of the following hold: the plays at holds flag is set and the stated flag is not set. |
| **DR-281 Subject Label** | A plays at link's subject label is the name of the plays at link's subject. |
| **DR-282 Object Label** | A plays at link's object label is the name of the plays at link's object. |
| **DR-283 Plays At is Stated and in** | A plays at link is considered to play at is stated and in if all of the following hold: the stated flag is set and the plays at is in flag is set. |
| **DR-284 Conclusion Count** | The plays at link's conclusion count is determined by the following priority:<br>1. 1, if the plays at is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-285 Stated Count** | The plays at link's stated count is determined by the following priority:<br>1. 1, if the plays at is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-286 Name** | A teaches link's name is computed as the subject label, followed by “ teaches ”, followed by the object label. |
| **DR-287 Teaches is in** | A teaches link's teaches is in when the linked reasoning is in. |
| **DR-288 Teaches Holds** | A teaches link is considered to teache a holds if all of the following hold: the stated flag is set and the teaches is in flag is set. |
| **DR-289 Teaches is Concluded** | A teaches link is considered to teache is concluded if all of the following hold: the teaches holds flag is set and the stated flag is not set. |
| **DR-290 Subject Label** | A teaches link's subject label is the name of the teaches link's subject. |
| **DR-291 Object Label** | A teaches link's object label is the name of the teaches link's object. |
| **DR-292 Teaches is Stated and in** | A teaches link is considered to teache is stated and in if all of the following hold: the stated flag is set and the teaches is in flag is set. |
| **DR-293 Conclusion Count** | The teaches link's conclusion count is determined by the following priority:<br>1. 1, if the teaches is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-294 Stated Count** | The teaches link's stated count is determined by the following priority:<br>1. 1, if the teaches is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-295 World Now** | A reasoning's world now is computed as the number of seconds from the clock set at to the current date and time times the clock speed rounded to 0 decimal place(s) seconds after the clock instant if all of the following hold: the clock is running flag is set and the clock set at has a value, in all other cases the clock instant if the clock instant has a value, in all other cases no value. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | A reasoning's attends links conclusion count is the total conclusion count across the attends links related to the reasoning. |
| **DR-297 Attends Links Stated Count** | A reasoning's attends links stated count is the total stated count across the attends links related to the reasoning. |
| **DR-298 Has Home Links Conclusion Count** | A reasoning's has home links conclusion count is the total conclusion count across the has home links related to the reasoning. |
| **DR-299 Has Home Links Stated Count** | A reasoning's has home links stated count is the total stated count across the has home links related to the reasoning. |
| **DR-300 Individuals Conclusion Count** | A reasoning's individuals conclusion count is the total conclusion count across the individuals related to the reasoning. |
| **DR-301 Individuals Contradiction Count** | A reasoning's individuals contradiction count is the total contradiction count across the individuals related to the reasoning. |
| **DR-302 Individuals Stated Count** | A reasoning's individuals stated count is the total stated count across the individuals related to the reasoning. |
| **DR-303 Is Ancestor of Links Conclusion Count** | A reasoning's is ancestor of links conclusion count is the total conclusion count across the is ancestor of links related to the reasoning. |
| **DR-304 Is Ancestor of Links Stated Count** | A reasoning's is ancestor of links stated count is the total stated count across the is ancestor of links related to the reasoning. |
| **DR-305 Is Child At Home of Links Conclusion Count** | A reasoning's is child at home of links conclusion count is the total conclusion count across the is child at home of links related to the reasoning. |
| **DR-306 Is Child At Home of Links Stated Count** | A reasoning's is child at home of links stated count is the total stated count across the is child at home of links related to the reasoning. |
| **DR-307 Is Classmate of Links Conclusion Count** | A reasoning's is classmate of links conclusion count is the total conclusion count across the is classmate of links related to the reasoning. |
| **DR-308 Is Classmate of Links Stated Count** | A reasoning's is classmate of links stated count is the total stated count across the is classmate of links related to the reasoning. |
| **DR-309 Is Friend of Links Conclusion Count** | A reasoning's is friend of links conclusion count is the total conclusion count across the is friend of links related to the reasoning. |
| **DR-310 Is Friend of Links Stated Count** | A reasoning's is friend of links stated count is the total stated count across the is friend of links related to the reasoning. |
| **DR-311 Is Grandparent of Links Conclusion Count** | A reasoning's is grandparent of links conclusion count is the total conclusion count across the is grandparent of links related to the reasoning. |
| **DR-312 Is Grandparent of Links Stated Count** | A reasoning's is grandparent of links stated count is the total stated count across the is grandparent of links related to the reasoning. |
| **DR-313 Is Parent of Links Conclusion Count** | A reasoning's is parent of links conclusion count is the total conclusion count across the is parent of links related to the reasoning. |
| **DR-314 Is Parent of Links Contradiction Count** | A reasoning's is parent of links contradiction count is the total contradiction count across the is parent of links related to the reasoning. |
| **DR-315 Is Parent of Links Stated Count** | A reasoning's is parent of links stated count is the total stated count across the is parent of links related to the reasoning. |
| **DR-316 Is Sibling of Links Conclusion Count** | A reasoning's is sibling of links conclusion count is the total conclusion count across the is sibling of links related to the reasoning. |
| **DR-317 Is Sibling of Links Stated Count** | A reasoning's is sibling of links stated count is the total stated count across the is sibling of links related to the reasoning. |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | A reasoning's is spouse at home of links conclusion count is the total conclusion count across the is spouse at home of links related to the reasoning. |
| **DR-319 Is Spouse At Home of Links Stated Count** | A reasoning's is spouse at home of links stated count is the total stated count across the is spouse at home of links related to the reasoning. |
| **DR-320 Is Spouse of Links Conclusion Count** | A reasoning's is spouse of links conclusion count is the total conclusion count across the is spouse of links related to the reasoning. |
| **DR-321 Is Spouse of Links Stated Count** | A reasoning's is spouse of links stated count is the total stated count across the is spouse of links related to the reasoning. |
| **DR-322 Lives At Links Conclusion Count** | A reasoning's lives at links conclusion count is the total conclusion count across the lives at links related to the reasoning. |
| **DR-323 Lives At Links Stated Count** | A reasoning's lives at links stated count is the total stated count across the lives at links related to the reasoning. |
| **DR-324 Makes Home With Links Conclusion Count** | A reasoning's makes home with links conclusion count is the total conclusion count across the makes home with links related to the reasoning. |
| **DR-325 Makes Home With Links Stated Count** | A reasoning's makes home with links stated count is the total stated count across the makes home with links related to the reasoning. |
| **DR-326 Plays At Links Conclusion Count** | A reasoning's plays at links conclusion count is the total conclusion count across the plays at links related to the reasoning. |
| **DR-327 Plays At Links Stated Count** | A reasoning's plays at links stated count is the total stated count across the plays at links related to the reasoning. |
| **DR-328 Teaches At Links Conclusion Count** | A reasoning's teaches at links conclusion count is the total conclusion count across the teaches at links related to the reasoning. |
| **DR-329 Teaches At Links Stated Count** | A reasoning's teaches at links stated count is the total stated count across the teaches at links related to the reasoning. |
| **DR-330 Teaches Links Conclusion Count** | A reasoning's teaches links conclusion count is the total conclusion count across the teaches links related to the reasoning. |
| **DR-331 Teaches Links Stated Count** | A reasoning's teaches links stated count is the total stated count across the teaches links related to the reasoning. |
| **DR-332 Bandstand Member Count** | A reasoning's bandstand member count is the number of the reasoning's individuals that are bandstands. |
| **DR-333 Big School Member Count** | A reasoning's big school member count is the number of the reasoning's individuals that are big schools. |
| **DR-334 Big School Student Member Count** | A reasoning's big school student member count is the number of the reasoning's individuals that are big school students. |
| **DR-335 Building Member Count** | A reasoning's building member count is the number of the reasoning's individuals that are building. |
| **DR-336 Child At Home Member Count** | A reasoning's child at home member count is the number of the reasoning's individuals that are child at homes. |
| **DR-337 Empty Building Member Count** | A reasoning's empty building member count is the number of the reasoning's individuals that are empty-building. |
| **DR-338 Has No Home Stated Member Count** | A reasoning's has no home stated member count is the number of the reasoning's individuals that are has-no-home-stated. |
| **DR-339 House Member Count** | A reasoning's house member count is the number of the reasoning's individuals that are houses. |
| **DR-340 Juggles Member Count** | A reasoning's juggles member count is the number of the reasoning's individuals that are juggleses. |
| **DR-341 Not a Parent Member Count** | A reasoning's not a parent member count is the number of the reasoning's individuals that are not a parents. |
| **DR-342 Person Member Count** | A reasoning's person member count is the number of the reasoning's individuals that are people. |
| **DR-343 School Member Count** | A reasoning's school member count is the number of the reasoning's individuals that are schools. |
| **DR-344 Student Member Count** | A reasoning's student member count is the number of the reasoning's individuals that are students. |
| **DR-345 Teacher Member Count** | A reasoning's teacher member count is the number of the reasoning's individuals that are teachers. |
| **DR-346 Count of Stated Facts** | A reasoning's count of stated facts is computed as the attends links stated count plus the has home links stated count plus the individuals stated count plus the is ancestor of links stated count plus the is child at home of links stated count plus the is classmate of links stated count plus the is friend of links stated count plus the is grandparent of links stated count plus the is parent of links stated count plus the is sibling of links stated count plus the is spouse at home of links stated count plus the is spouse of links stated count plus the lives at links stated count plus the makes home with links stated count plus the plays at links stated count plus the teaches at links stated count plus the teaches links stated count. |
| **DR-347 Count of Conclusions** | A reasoning's count of conclusions is computed as the attends links conclusion count plus the has home links conclusion count plus the individuals conclusion count plus the is ancestor of links conclusion count plus the is child at home of links conclusion count plus the is classmate of links conclusion count plus the is friend of links conclusion count plus the is grandparent of links conclusion count plus the is parent of links conclusion count plus the is sibling of links conclusion count plus the is spouse at home of links conclusion count plus the is spouse of links conclusion count plus the lives at links conclusion count plus the makes home with links conclusion count plus the plays at links conclusion count plus the teaches at links conclusion count plus the teaches links conclusion count. |
| **DR-348 Count of Contradictions** | A reasoning's count of contradictions is computed as the individuals contradiction count plus the is parent of links contradiction count. |
| **DR-349 Count of Violations** | A reasoning's count of violations is computed as 0. |
| **DR-350 Is Consistent** | A reasoning is considered consistent if all of the following hold: the count of contradictions is 0 and the count of violations is 0. |
| **DR-351 Name** | An is spouse at home of paths's name is computed as the path start label, followed by “ is a spouse at home of ”, followed by the path end label. |
| **DR-352 Path Start** | An is spouse at home of paths's path start is the subject of the is spouse at home of paths's upper. |
| **DR-353 Path End** | An is spouse at home of paths's path end is the object of the is spouse at home of paths's upper. |
| **DR-354 Upper Holds** | An is spouse at home of paths's upper holds is true when the is spouse at home of paths's upper is a spouse of holds. |
| **DR-355 Meets** | An is spouse at home of paths is considered to meet if the path start is not the path end. |
| **DR-356 Chain is on** | An is spouse at home of paths's chain is on when the linked reasoning is on. |
| **DR-357 Start is Has No Home Stated** | An is spouse at home of paths's start is has no home stated when the linked path start is has no home stated. |
| **DR-358 Holds** | An is spouse at home of paths is considered to hold if all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the start is has no home stated flag is set. |
| **DR-359 Is Spouse At Home of is in** | An is spouse at home of paths's is spouse at home of is in when the linked reasoning is a spouse at home of is in. |
| **DR-360 Is Spouse At Home of Holds** | An is spouse at home of paths is considered a spouse at home of holds if all of the following hold: the holds flag is set and the spouse at home of is in flag is set. |
| **DR-361 Makes Home With is in** | An is spouse at home of paths's makes home with is in when the linked reasoning is in. |
| **DR-362 Subproperty is on** | An is spouse at home of paths's subproperty is on when the linked reasoning is on. |
| **DR-363 Makes Home With Holds** | An is spouse at home of paths is considered to make a home with holds if all of the following hold: the holds flag is set; the spouse at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the path start is not the path end. |
| **DR-364 Path Start Label** | An is spouse at home of paths's path start label is the subject label of the is spouse at home of paths's upper. |
| **DR-365 Path End Label** | An is spouse at home of paths's path end label is the object label of the is spouse at home of paths's upper. |
| **DR-366 Name** | An is grandparent of paths's name is computed as the path start label, followed by “ is grandparent of ”, followed by the path end label, followed by “ through ”, followed by the middle label. |
| **DR-367 Path Start** | An is grandparent of paths's path start is the subject of the is grandparent of paths's upper. |
| **DR-368 Middle** | An is grandparent of paths's middle is the object of the is grandparent of paths's upper. |
| **DR-369 Lower Start** | An is grandparent of paths's lower start is the subject of the is grandparent of paths's lower. |
| **DR-370 Path End** | An is grandparent of paths's path end is the object of the is grandparent of paths's lower. |
| **DR-371 Upper Holds** | An is grandparent of paths's upper holds is true when the is grandparent of paths's upper is a parent of holds. |
| **DR-372 Lower Holds** | An is grandparent of paths's lower holds is true when the is grandparent of paths's lower is a parent of holds. |
| **DR-373 Meets** | An is grandparent of paths is considered to meet if all of the following hold: the middle is the lower start and the path start is not the path end. |
| **DR-374 Chain is on** | An is grandparent of paths's chain is on when the linked reasoning is on. |
| **DR-375 Holds** | An is grandparent of paths is considered to hold if all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. |
| **DR-376 Is Grandparent of is in** | An is grandparent of paths's is grandparent of is in when the linked reasoning is a grandparent of is in. |
| **DR-377 Is Grandparent of Holds** | An is grandparent of paths is considered a grandparent of holds if all of the following hold: the holds flag is set and the grandparent of is in flag is set. |
| **DR-378 Path Start Label** | An is grandparent of paths's path start label is the subject label of the is grandparent of paths's upper. |
| **DR-379 Middle Label** | An is grandparent of paths's middle label is the object label of the is grandparent of paths's upper. |
| **DR-380 Path End Label** | An is grandparent of paths's path end label is the object label of the is grandparent of paths's lower. |
| **DR-381 Name** | An is child at home of paths's name is computed as the path start label, followed by “ is a child at home of ”, followed by the path end label. |
| **DR-382 Path Start** | An is child at home of paths's path start is the object of the is child at home of paths's upper. |
| **DR-383 Path End** | An is child at home of paths's path end is the subject of the is child at home of paths's upper. |
| **DR-384 Upper Holds** | An is child at home of paths's upper holds is true when the is child at home of paths's upper is child of holds reversed. |
| **DR-385 Meets** | An is child at home of paths is considered to meet if the path start is not the path end. |
| **DR-386 Chain is on** | An is child at home of paths's chain is on when the linked reasoning is on. |
| **DR-387 Start is Child At Home** | An is child at home of paths's start is child at home when the linked path start is a child at home. |
| **DR-388 Holds** | An is child at home of paths is considered to hold if all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the start is child at home flag is set. |
| **DR-389 Is Child At Home of is in** | An is child at home of paths's is child at home of is in when the linked reasoning is a child at home of is in. |
| **DR-390 Is Child At Home of Holds** | An is child at home of paths is considered a child at home of holds if all of the following hold: the holds flag is set and the child at home of is in flag is set. |
| **DR-391 Makes Home With is in** | An is child at home of paths's makes home with is in when the linked reasoning is in. |
| **DR-392 Subproperty is on** | An is child at home of paths's subproperty is on when the linked reasoning is on. |
| **DR-393 Makes Home With Holds** | An is child at home of paths is considered to make a home with holds if all of the following hold: the holds flag is set; the child at home of is in flag is set; the makes home with is in flag is set; the subproperty is on flag is set; and the path start is not the path end. |
| **DR-394 Path Start Label** | An is child at home of paths's path start label is the object label of the is child at home of paths's upper. |
| **DR-395 Path End Label** | An is child at home of paths's path end label is the subject label of the is child at home of paths's upper. |
| **DR-396 Name** | A lives at path's name is computed as the path start label, followed by “ lives at ”, followed by the path end label, followed by “ through ”, followed by the middle label. |
| **DR-397 Path Start** | A lives at path's path start is the subject of the lives at path's upper. |
| **DR-398 Middle** | A lives at path's middle is the object of the lives at path's upper. |
| **DR-399 Lower Start** | A lives at path's lower start is the subject of the lives at path's lower. |
| **DR-400 Path End** | A lives at path's path end is the object of the lives at path's lower. |
| **DR-401 Upper Holds** | A lives at path's upper holds is true when the lives at path's upper is makes home with holds. |
| **DR-402 Lower Holds** | A lives at path's lower holds is true when the lives at path's lower has a home holds. |
| **DR-403 Meets** | A lives at path is considered to meet if all of the following hold: the middle is the lower start and the path start is not the path end. |
| **DR-404 Chain is on** | A lives at path's chain is on when the linked reasoning is on. |
| **DR-405 Holds** | A lives at path is considered to hold if all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. |
| **DR-406 Lives At is in** | A lives at path's lives at is in when the linked reasoning is in. |
| **DR-407 Lives At Holds** | A lives at path is considered to live at holds if all of the following hold: the holds flag is set and the lives at is in flag is set. |
| **DR-408 Path Start Label** | A lives at path's path start label is the subject label of the lives at path's upper. |
| **DR-409 Middle Label** | A lives at path's middle label is the object label of the lives at path's upper. |
| **DR-410 Path End Label** | A lives at path's path end label is the object label of the lives at path's lower. |
| **DR-411 Name** | A teaches at path's name is computed as the path start label, followed by “ teaches at ”, followed by the path end label, followed by “ through ”, followed by the middle label. |
| **DR-412 Path Start** | A teaches at path's path start is the subject of the teaches at path's upper. |
| **DR-413 Middle** | A teaches at path's middle is the object of the teaches at path's upper. |
| **DR-414 Lower Start** | A teaches at path's lower start is the subject of the teaches at path's lower. |
| **DR-415 Path End** | A teaches at path's path end is the object of the teaches at path's lower. |
| **DR-416 Upper Holds** | A teaches at path's upper holds is true when the teaches at path's upper is teaches holds. |
| **DR-417 Lower Holds** | A teaches at path's lower holds is true when the teaches at path's lower is attends holds. |
| **DR-418 Meets** | A teaches at path is considered to meet if all of the following hold: the middle is the lower start and the path start is not the path end. |
| **DR-419 Chain is on** | A teaches at path's chain is on when the linked reasoning is on. |
| **DR-420 Holds** | A teaches at path is considered to hold if all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. |
| **DR-421 Teaches At is in** | A teaches at path's teaches at is in when the linked reasoning is in. |
| **DR-422 Teaches At Holds** | A teaches at path is considered to teache at holds if all of the following hold: the holds flag is set and the teaches at is in flag is set. |
| **DR-423 Path Start Label** | A teaches at path's path start label is the subject label of the teaches at path's upper. |
| **DR-424 Middle Label** | A teaches at path's middle label is the object label of the teaches at path's upper. |
| **DR-425 Path End Label** | A teaches at path's path end label is the object label of the teaches at path's lower. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **Individuals.Name** | formula | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | lookup | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | formula | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | lookup | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | lookup | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | formula | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | lookup | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | formula | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | lookup | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | lookup | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | formula | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | lookup | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | formula | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | lookup | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | lookup | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | formula | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | lookup | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | formula | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | formula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | lookup | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | formula | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | rollup | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | rollup | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | rollup | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | rollup | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | rollup | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | rollup | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | rollup | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | rollup | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formula | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | formula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | lookup | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | formula | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | formula | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | lookup | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formula | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | formula | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | formula | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | rollup | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | formula | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | formula | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | formula | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | formula | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | lookup | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formula | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | rollup | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | rollup | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | formula | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | lookup | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | formula | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | lookup | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | formula | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | lookup | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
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
| **Individuals.DisjointIsOn** | lookup | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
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
| **IsParentOfLinks.IsChildOfIsIn** | lookup | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | lookup | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | lookup | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | lookup | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | rollup | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | lookup | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | lookup | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | rollup | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | formula | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | lookup | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | formula | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | lookup | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | formula | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | formula | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | formula | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | formula | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | formula | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | lookup | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | rollup | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | lookup | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | lookup | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | lookup | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | lookup | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | rollup | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | formula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | rollup | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | lookup | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | formula | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | lookup | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | formula | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | rollup | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | formula | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | lookup | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | formula | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | formula | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | formula | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | formula | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | formula | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | formula | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | lookup | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | formula | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | rollup | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | formula | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | lookup | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | formula | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | formula | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | formula | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | formula | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | formula | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | formula | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | lookup | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | formula | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | rollup | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | rollup | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | formula | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | formula | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | formula | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | formula | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | formula | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | lookup | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | rollup | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | lookup | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | rollup | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | formula | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | lookup | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | formula | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | rollup | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | formula | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | formula | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | formula | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | formula | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | formula | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | lookup | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | rollup | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | formula | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | lookup | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | formula | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | rollup | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | rollup | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | rollup | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | rollup | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | formula | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | rollup | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | lookup | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | formula | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | formula | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | formula | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | formula | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | formula | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | lookup | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | lookup | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formula | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formula | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formula | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | formula | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | rollup | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | rollup | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | rollup | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | rollup | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | rollup | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | rollup | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | rollup | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | rollup | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | rollup | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | rollup | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | rollup | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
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
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | rollup | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | rollup | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | rollup | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | rollup | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | rollup | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | rollup | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | rollup | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | rollup | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | rollup | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | rollup | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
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
| **Reasoning.CountOfStatedFacts** | formula | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formula | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formula | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formula | `0` |
| **Reasoning.IsConsistent** | formula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | formula | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | lookup | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | lookup | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | lookup | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | formula | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | lookup | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | lookup | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | formula | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | lookup | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | formula | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | lookup | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | lookup | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | formula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | lookup | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | lookup | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | lookup | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | lookup | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | lookup | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | lookup | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | lookup | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | lookup | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | lookup | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | lookup | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | formula | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | lookup | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | lookup | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | lookup | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | formula | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | lookup | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | lookup | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | formula | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | lookup | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | formula | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | lookup | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | lookup | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | formula | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | lookup | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | lookup | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | lookup | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | lookup | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | lookup | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | lookup | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | lookup | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | formula | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | lookup | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | lookup | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | lookup | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | formula | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | lookup | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | lookup | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | lookup | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | lookup | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | lookup | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | lookup | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | lookup | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | formula | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | lookup | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | lookup | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | lookup | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
