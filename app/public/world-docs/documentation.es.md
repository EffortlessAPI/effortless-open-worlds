# 📘 Effortless Open Worlds, with a rulebook underneath — Documentación

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Reglas de negocio declarativas generadas a partir del libro de reglas. Cada
> enunciado expresa una verdad del dominio de negocio — no es un procedimiento
> ni un imperativo. Las fórmulas del libro de reglas son la única fuente de la
> verdad; este documento es su lectura en lenguaje claro.

## 1 Vocabulario de negocio

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determinado por prioridad: el individual ID si el label está vacío; en todos los demás casos, el label. | _The individual's label, or its id when it has none._ |
| Label | Un atributo definido. | _Its rdfs:label._ |
| Is Stated Bandstand | Un atributo definido. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Un atributo definido. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Un atributo definido. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Un atributo definido. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Un atributo definido. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Un atributo definido. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Un atributo definido. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Un atributo definido. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Un atributo definido. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Un atributo definido. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Un atributo definido. | _hasFavoriteColor._ |
| Has Grade Level | Un atributo definido. | _hasGradeLevel._ |
| Has Role | Un atributo definido. | _hasRole._ |
| House Number | Un atributo definido. | _houseNumber._ |
| Is Juggler | Un atributo definido. | _isJuggler._ |
| On Street | Un atributo definido. | _onStreet._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Verdadero cuando se cumple todo lo siguiente: el indicador «bandstand class is in» está activado y el indicador «stated bandstand» está activado. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | El número de attends links del individual que cumplen: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y el attends as object count es mayor que 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class School is part of the ontology._ |
| Is School | Verdadero cuando se cumple todo lo siguiente: el indicador «school class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated school» está activado o el indicador «school by domain» está activado. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | El número de attends links del individual que cumplen: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el attends as subject count es mayor que 0; el has grade level tiene valor; o el has role tiene valor. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class Student is part of the ontology._ |
| Is Student | Verdadero cuando se cumple todo lo siguiente: el indicador «student class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated student» está activado o el indicador «student by domain» está activado. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Tomado del reasoning vinculado. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | El número de attends links del individual que cumplen: holds y son subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Verdadero cuando se cumple todo lo siguiente: el indicador «big school class is in» está activado y se cumple todo lo siguiente: el indicador «school» está activado y el big school count es al menos el big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | El número de attends links del individual que cumplen: holds y son object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Verdadero cuando se cumple todo lo siguiente: el indicador «big school student class is in» está activado y el big school student count es mayor que 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «school» está activado. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class Building is part of the ontology._ |
| Is Building | Verdadero cuando se cumple todo lo siguiente: el indicador «building class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated building» está activado o el indicador «building by subclass» está activado. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Verdadero cuando se cumple todo lo siguiente: el indicador «child at home class is in» está activado y el indicador «stated child at home» está activado. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «child at home itself» está activado. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Verdadero cuando el reasoning vinculado tiene un no home stated class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Verdadero cuando se cumple todo lo siguiente: el indicador «no home stated class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated has no home stated» está activado o el indicador «has no home stated by subclass» está activado. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | El número de has home links del individual que tienen home holds. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | El número de is ancestor of links del individual que son ancestor of holds. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | El número de is friend of links del individual que son friend of holds. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | El número de is parent of links del individual que son parent of holds. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | El número de is sibling of links del individual que son sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | El número de is spouse of links del individual que son spouse of holds. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | El número de is ancestor of links del individual que son ancestor of holds. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | El número de is friend of links del individual que son friend of holds. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | El número de is parent of links del individual que son parent of holds. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el has home as subject count es mayor que 0; el is ancestor of as subject count es mayor que 0; el is friend of as subject count es mayor que 0; el is parent of as subject count es mayor que 0; el is sibling of as subject count es mayor que 0; el is spouse of as subject count es mayor que 0; el is ancestor of as object count es mayor que 0; el is friend of as object count es mayor que 0; el is parent of as object count es mayor que 0; el has favorite color tiene valor; o el is juggler, seguido de una cadena vacía tiene valor. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «child at home itself» está activado. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Verdadero cuando se cumple todo lo siguiente: el indicador «not a parent class is in» está activado y el indicador «not a parent by subclass» está activado. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y se cumple al menos una de las siguientes: el indicador «has no home stated itself» está activado; el indicador «not a parent itself» está activado; o el indicador «student» está activado. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class Person is part of the ontology._ |
| Is Person | Verdadero cuando se cumple todo lo siguiente: el indicador «person class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated person» está activado; el indicador «person by domain» está activado; o el indicador «person by subclass» está activado. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | El número de has home links del individual que tienen home holds. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Verdadero cuando se cumple todo lo siguiente: el indicador «person» está activado y el has no home stated count es 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Verdadero cuando se cumple todo lo siguiente: el indicador «no home stated class is in» está activado y se cumple al menos una de las siguientes: el indicador «has no home stated itself» está activado o el indicador «has no home stated by definition» está activado. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | El número de is parent of links del individual que son parent of holds. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Verdadero cuando se cumple todo lo siguiente: el indicador «person» está activado y el not a parent count es 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Verdadero cuando se cumple todo lo siguiente: el indicador «not a parent class is in» está activado y se cumple al menos una de las siguientes: el indicador «not a parent itself» está activado o el indicador «not a parent by definition» está activado. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Verdadero cuando se cumple todo lo siguiente: el indicador «has no home stated» está activado y el indicador «not a parent» está activado. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Verdadero cuando se cumple todo lo siguiente: el indicador «child at home class is in» está activado y se cumple al menos una de las siguientes: el indicador «child at home itself» está activado o el indicador «child at home by definition» está activado. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | El número de attends links del individual que cumplen: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Verdadero cuando se cumple todo lo siguiente: el indicador «empty building class is in» está activado y se cumple todo lo siguiente: el indicador «building» está activado y el empty building count es 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | El número de has home links del individual que tienen home holds. | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | El número de lives at links del individual que cumplen: at holds. | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el has home as object count es mayor que 0; el lives at as object count es mayor que 0; el house number tiene valor; o el on street tiene valor. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class House is part of the ontology._ |
| Is House | Verdadero cuando se cumple todo lo siguiente: el indicador «house class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated house» está activado o el indicador «house by domain» está activado. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Verdadero cuando se cumple todo lo siguiente: el indicador «juggles class is in» está activado y se cumple todo lo siguiente: el is juggler, seguido de una cadena vacía tiene valor y el is juggler es verdadero. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Verdadero cuando el reasoning vinculado es in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Verdadero cuando se cumple todo lo siguiente: el indicador «teacher class is in» está activado y el indicador «stated teacher» está activado. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «bandstand» está activado y el indicador «stated bandstand» no está activado. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «building» está activado y el indicador «stated building» no está activado. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «child at home» está activado y el indicador «stated child at home» no está activado. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «has no home stated» está activado y el indicador «stated has no home stated» no está activado. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «house» está activado y el indicador «stated house» no está activado. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «person» está activado y el indicador «stated person» no está activado. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «school» está activado y el indicador «stated school» no está activado. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «student» está activado y el indicador «stated student» no está activado. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «teacher» está activado y el indicador «stated teacher» no está activado. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Verdadero cuando se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «house» está activado; y el indicador «person» está activado. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated bandstand» está activado y el indicador «bandstand class is in» está activado. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated building» está activado y el indicador «building class is in» está activado. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated child at home» está activado y el indicador «child at home class is in» está activado. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated has no home stated» está activado y el indicador «no home stated class is in» está activado. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated house» está activado y el indicador «house class is in» está activado. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated person» está activado y el indicador «person class is in» está activado. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated school» está activado y el indicador «school class is in» está activado. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated student» está activado y el indicador «student class is in» está activado. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated teacher» está activado y el indicador «teacher class is in» está activado. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «bandstand concluded» está activado; el indicador «big school» está activado; el indicador «big school student» está activado; el indicador «building concluded» está activado; el indicador «child at home concluded» está activado; el indicador «empty building» está activado; el indicador «has no home stated concluded» está activado; el indicador «house concluded» está activado; el indicador «juggles» está activado; el indicador «not a parent» está activado; el indicador «person concluded» está activado; el indicador «school concluded» está activado; el indicador «student concluded» está activado; y el indicador «teacher concluded» está activado. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinado por prioridad: 1 si el indicador «house and person» está activado; en todos los demás casos, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «stated bandstand and in» está activado; el indicador «stated building and in» está activado; el indicador «stated child at home and in» está activado; el indicador «stated has no home stated and in» está activado; el indicador «stated house and in» está activado; el indicador «stated person and in» está activado; el indicador «stated school and in» está activado; el indicador «stated student and in» está activado; el indicador «stated teacher and in» está activado; el has favorite color tiene valor; el has grade level tiene valor; el has role tiene valor; el house number tiene valor; el is juggler, seguido de una cadena vacía tiene valor; y el on street tiene valor. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is parent of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Is Stated As Inverse | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Verdadero cuando el reasoning vinculado es un child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Verdadero cuando el reasoning vinculado es un parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Verdadero cuando se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Verdadero cuando se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Verdadero cuando el reasoning vinculado es un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Verdadero cuando se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «ancestor of is in» está activado; el indicador «parent of is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «ancestor of is in» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «child of holds reversed» está activado y el indicador «stated as inverse» no está activado. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «parent of holds» está activado y el indicador «stated» no está activado. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | El número de is spouse of links relacionados con el is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Verdadero cuando se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «parent of holds» está activado; y el is parent of meets is spouse of count es mayor que 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | El name del subject vinculado del is parent of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «child of is concluded reversed» está activado y el indicador «parent of is concluded» está activado. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinado por prioridad: 1 si el indicador «parent of clashes is spouse of» está activado; en todos los demás casos, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «child of is stated and in» está activado y el indicador «parent of is stated and in» está activado. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is friend of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Verdadero cuando el reasoning vinculado es un friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «friend of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | El número de is friend of links relacionados con el is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «friend of stated here» está activado o el is friend of from is friend of links reversed count es mayor que 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «friend of holds» está activado y el indicador «stated» no está activado. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is friend of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «friend of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «friend of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « has home », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Verdadero cuando el reasoning vinculado tiene un home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «home is in» está activado. | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | Verdadero cuando el reasoning vinculado es in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «home is in» está activado; el indicador «lives at is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «home holds» está activado y el indicador «stated» no está activado. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del has home link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del has home link. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «home is in» está activado. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «home is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «home is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is spouse of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Verdadero cuando el reasoning vinculado es un spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «spouse of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | El número de is spouse of links relacionados con el is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «spouse of stated here» está activado o el is spouse of from is spouse of links reversed count es mayor que 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «spouse of holds» está activado y el indicador «stated» no está activado. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «spouse of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «spouse of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « attends », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Verdadero cuando el reasoning vinculado es in. | _Whether attends is part of the ontology._ |
| Attends Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Verdadero cuando el subject vinculado es un student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Verdadero cuando el object vinculado es un big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «attends holds» está activado y el indicador «stated» no está activado. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del attends link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «attends is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «attends is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is ancestor of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Verdadero cuando el reasoning vinculado es un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | El número de is parent of links relacionados con el is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Verdadero cuando se cumple al menos una de las siguientes: el indicador «ancestor of stated here» está activado o el is ancestor of from is parent of links count es mayor que 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Un atributo definido. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | El número de vw is ancestor of links closure where holds directly relacionados con el is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «holds directly» está activado o se cumple todo lo siguiente: el indicador «transitive is on» está activado y el is ancestor of reach count es mayor que 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «ancestor of holds» está activado y el indicador «stated» no está activado. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «ancestor of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «ancestor of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is a child at home of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | Verdadero cuando el reasoning vinculado es un child at home of is in. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «child at home of is in» está activado. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | El número de is child at home of paths relacionados con el is child at home of links. | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «child at home of stated here» está activado o el is child at home of from is child at home of paths count es mayor que 0. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Verdadero cuando el reasoning vinculado es in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «child at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «child at home of holds» está activado y el indicador «stated» no está activado. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is child at home of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is child at home of links. | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «child at home of is in» está activado. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «child at home of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «child at home of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is a spouse at home of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | Verdadero cuando el reasoning vinculado es un spouse at home of is in. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse at home of is in» está activado. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | El número de is spouse at home of paths relacionados con el is spouse at home of links. | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «spouse at home of stated here» está activado o el is spouse at home of from is spouse at home of paths count es mayor que 0. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Verdadero cuando el reasoning vinculado es in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «spouse at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «spouse at home of holds» está activado y el indicador «stated» no está activado. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is spouse at home of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is spouse at home of links. | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse at home of is in» está activado. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «spouse at home of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «spouse at home of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « lives at », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Verdadero cuando el reasoning vinculado es in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «lives at is in» está activado. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | El número de has home links relacionados con el lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | El número de lives at paths relacionados con el lives at link. | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «lives at stated here» está activado; el lives at from has home links count es mayor que 0; o el lives at from lives at paths count es mayor que 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «lives at holds» está activado y el indicador «stated» no está activado. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del lives at link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del lives at link. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «lives at is in» está activado. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «lives at is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «lives at is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is grandparent of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Verdadero cuando el reasoning vinculado es un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | El número de is grandparent of paths relacionados con el is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «grandparent of stated here» está activado o el is grandparent of from is grandparent of paths count es mayor que 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «grandparent of holds» está activado y el indicador «stated» no está activado. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «grandparent of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «grandparent of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is sibling of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Verdadero cuando el reasoning vinculado es un sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «sibling of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | El número de is sibling of links relacionados con el is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «sibling of stated here» está activado o el is sibling of from is sibling of links reversed count es mayor que 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «sibling of holds» está activado y el indicador «stated» no está activado. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «sibling of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «sibling of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « teaches at », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Verdadero cuando el reasoning vinculado es in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches at is in» está activado. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | El número de teaches at paths relacionados con el teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «teaches at stated here» está activado o el teaches at from teaches at paths count es mayor que 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «teaches at holds» está activado y el indicador «stated» no está activado. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del teaches at link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del teaches at link. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches at is in» está activado. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «teaches at is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «teaches at is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is classmate of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Verdadero cuando el reasoning vinculado es un classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «classmate of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | El número de is classmate of links relacionados con el is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «classmate of stated here» está activado o el is classmate of from is classmate of links reversed count es mayor que 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «classmate of holds» está activado y el indicador «stated» no está activado. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «classmate of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «classmate of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « makes their home with », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | Verdadero cuando el reasoning vinculado es in. | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «makes home with is in» está activado. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | El número de is child at home of links relacionados con el makes home with link. | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | El número de is child at home of paths relacionados con el makes home with link. | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | El número de is spouse at home of links relacionados con el makes home with link. | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | El número de is spouse at home of paths relacionados con el makes home with link. | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | Verdadero cuando se cumple al menos una de las siguientes: el indicador «makes home with stated here» está activado; el makes home with from is child at home of links count es mayor que 0; el makes home with from is child at home of paths count es mayor que 0; el makes home with from is spouse at home of links count es mayor que 0; o el makes home with from is spouse at home of paths count es mayor que 0. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | Un atributo definido. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | El número de vw makes home with links closure where holds directly relacionados con el makes home with link. | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «holds directly» está activado o se cumple todo lo siguiente: el indicador «transitive is on» está activado y el makes home with reach count es mayor que 0. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «makes home with holds» está activado y el indicador «stated» no está activado. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del makes home with link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del makes home with link. | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «makes home with is in» está activado. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «makes home with is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «makes home with is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « plays at », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Verdadero cuando el reasoning vinculado es in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «plays at holds» está activado y el indicador «stated» no está activado. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del plays at link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «plays at is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «plays at is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « teaches », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Un atributo definido. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Verdadero cuando el reasoning vinculado es in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «teaches holds» está activado y el indicador «stated» no está activado. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del teaches link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «teaches is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «teaches is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Table** | Un ERB table se identifica por su table name. | — |
| Table Name | Un atributo definido. | — |
| Ontology Role | Un atributo definido. | — |
| Ontology Label | Un atributo definido. | — |
| Rdfs Label | Un atributo definido. | — |
| Subject Field | Un atributo definido. | — |
| Object Field | Un atributo definido. | — |
| Value Field | Un atributo definido. | — |
| Stated Field | Un atributo definido. | — |
| Inverse Label | Un atributo definido. | — |
| Inverse Rdfs Label | Un atributo definido. | — |
| Inverse Stated Field | Un atributo definido. | — |
| Is Symmetric | Un atributo definido. | — |
| Is Transitive | Un atributo definido. | — |
| Is Functional | Un atributo definido. | — |
| Is Irreflexive | Un atributo definido. | — |
| Is Asymmetric | Un atributo definido. | — |
| Sub Property of | Un atributo definido. | — |
| Disjoint With | Un atributo definido. | — |
| Chain of | Un atributo definido. | — |
| Chain From | Un atributo definido. | — |
| Domain Class | Un atributo definido. | — |
| Range Class | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Field** | Un ERB field se identifica por su ERB table. | — |
| ERB Table | Un atributo definido. | — |
| Field Name | Un atributo definido. | — |
| Ontology Role | Un atributo definido. | — |
| Ontology Label | Un atributo definido. | — |
| Type of | Un atributo definido. | — |
| Rdfs Label | Un atributo definido. | — |
| Disjoint Classes | Un atributo definido. | — |
| Rows are Distinct | Un atributo definido. | — |
| Is Functional | Un atributo definido. | — |
| Is Symmetric | Un atributo definido. | — |
| Is Transitive | Un atributo definido. | — |
| Is Irreflexive | Un atributo definido. | — |
| Is Asymmetric | Un atributo definido. | — |
| Sub Property of | Un atributo definido. | — |
| Disjoint With | Un atributo definido. | — |
| Domain Class | Un atributo definido. | — |
| Range Class | Un atributo definido. | — |
| Intersection of | Un atributo definido. | — |
| On Property | Un atributo definido. | — |
| On Inverse | Un atributo definido. | — |
| Has Value | Un atributo definido. | — |
| Some Values From | Un atributo definido. | — |
| Min Count | Un atributo definido. | — |
| On Class | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Un atributo definido. | — |
| Predicate | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Object is Literal | Un atributo definido. | — |
| Datatype | Un atributo definido. | — |
| Turtle | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary** | Un vocabulary se identifica por su label. | — |
| Label | Un atributo definido. | — |
| Namespace | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | Un vocabulary link se identifica por su thing. | — |
| Thing | Un atributo definido. | — |
| Property | Un atributo definido. | — |
| Relation | Un atributo definido. | — |
| Vocabulary | Un atributo definido. | — |
| Local Name | Un atributo definido. | — |
| Outside Label | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Un atributo definido. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Un atributo definido. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Un atributo definido. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Un atributo definido. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Un atributo definido. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Un atributo definido. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Un atributo definido. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Un atributo definido. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Un atributo definido. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Un atributo definido. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Un atributo definido. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | Un atributo definido. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Un atributo definido. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Un atributo definido. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Un atributo definido. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Un atributo definido. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Un atributo definido. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Un atributo definido. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | Un atributo definido. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Un atributo definido. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Un atributo definido. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | Un atributo definido. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Un atributo definido. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Un atributo definido. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Un atributo definido. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Un atributo definido. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Un atributo definido. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Un atributo definido. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Un atributo definido. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Un atributo definido. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Un atributo definido. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Un atributo definido. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Un atributo definido. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Un atributo definido. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Un atributo definido. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Un atributo definido. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Un atributo definido. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Un atributo definido. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Un atributo definido. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Un atributo definido. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Un atributo definido. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Un atributo definido. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Un atributo definido. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Calculado como el número de segundos desde el clock set at hasta la fecha y hora actuales por el clock speed redondeado a 0 decimal(es) segundos después de el clock instant si se cumple todo lo siguiente: el indicador «clock is running» está activado y el clock set at tiene valor, en todos los demás casos el clock instant si el clock instant tiene valor, en todos los demás casos ningún valor. ⚠︎ mecánica <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Un atributo definido. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | El total de conclusion count entre los attends links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | El total de stated count entre los attends links relacionados con el reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | El total de conclusion count entre los has home links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | El total de stated count entre los has home links relacionados con el reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | El total de conclusion count entre los individuals relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | El total de contradiction count entre los individuals relacionados con el reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | El total de stated count entre los individuals relacionados con el reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | El total de conclusion count entre los is ancestor of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | El total de stated count entre los is ancestor of links relacionados con el reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | El total de conclusion count entre los is child at home of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | El total de stated count entre los is child at home of links relacionados con el reasoning. | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | El total de conclusion count entre los is classmate of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | El total de stated count entre los is classmate of links relacionados con el reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | El total de conclusion count entre los is friend of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | El total de stated count entre los is friend of links relacionados con el reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | El total de conclusion count entre los is grandparent of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | El total de stated count entre los is grandparent of links relacionados con el reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | El total de conclusion count entre los is parent of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | El total de contradiction count entre los is parent of links relacionados con el reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | El total de stated count entre los is parent of links relacionados con el reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | El total de conclusion count entre los is sibling of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | El total de stated count entre los is sibling of links relacionados con el reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | El total de conclusion count entre los is spouse at home of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | El total de stated count entre los is spouse at home of links relacionados con el reasoning. | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | El total de conclusion count entre los is spouse of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | El total de stated count entre los is spouse of links relacionados con el reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | El total de conclusion count entre los lives at links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | El total de stated count entre los lives at links relacionados con el reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | El total de conclusion count entre los makes home with links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | El total de stated count entre los makes home with links relacionados con el reasoning. | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | El total de conclusion count entre los plays at links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | El total de stated count entre los plays at links relacionados con el reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | El total de conclusion count entre los teaches at links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | El total de stated count entre los teaches at links relacionados con el reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | El total de conclusion count entre los teaches links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | El total de stated count entre los teaches links relacionados con el reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | El número de individuals del reasoning que son bandstand. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | El número de individuals del reasoning que son big school. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | El número de individuals del reasoning que son big school student. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | El número de individuals del reasoning que son building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | El número de individuals del reasoning que son child at home. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | El número de individuals del reasoning que son empty building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | El número de individuals del reasoning que son has no home stated. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | El número de individuals del reasoning que son house. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | El número de individuals del reasoning que son juggles. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | El número de individuals del reasoning que son not a parent. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | El número de individuals del reasoning que son person. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | El número de individuals del reasoning que son school. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | El número de individuals del reasoning que son student. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | El número de individuals del reasoning que son teacher. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Calculado como el attends links stated count más el has home links stated count más el individuals stated count más el is ancestor of links stated count más el is child at home of links stated count más el is classmate of links stated count más el is friend of links stated count más el is grandparent of links stated count más el is parent of links stated count más el is sibling of links stated count más el is spouse at home of links stated count más el is spouse of links stated count más el lives at links stated count más el makes home with links stated count más el plays at links stated count más el teaches at links stated count más el teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calculado como el attends links conclusion count más el has home links conclusion count más el individuals conclusion count más el is ancestor of links conclusion count más el is child at home of links conclusion count más el is classmate of links conclusion count más el is friend of links conclusion count más el is grandparent of links conclusion count más el is parent of links conclusion count más el is sibling of links conclusion count más el is spouse at home of links conclusion count más el is spouse of links conclusion count más el lives at links conclusion count más el makes home with links conclusion count más el plays at links conclusion count más el teaches at links conclusion count más el teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Calculado como el individuals contradiction count más el is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calculado como 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Verdadero cuando se cumple todo lo siguiente: el count of contradictions es 0 y el count of violations es 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Datos de ejemplo</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:51:00+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | Calculado como el path start label, seguido de « is a spouse at home of », seguido de el path end label. | _The row in words._ |
| Upper | Un atributo definido. | _The row that makes isSpouseOf true._ |
| Path Start | El subject del upper vinculado del is spouse at home of paths. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | El object del upper vinculado del is spouse at home of paths. | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | Verdadero cuando el upper vinculado es un spouse of holds. | _Whether the isSpouseOf fact holds._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadero cuando el path start no es el path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Verdadero cuando el path start vinculado es has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «start is has no home stated» está activado. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | Verdadero cuando el reasoning vinculado es un spouse at home of is in. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «spouse at home of is in» está activado. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Verdadero cuando el reasoning vinculado es in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado; el indicador «spouse at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el path start no es el path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | El subject label del upper vinculado del is spouse at home of paths. | _The name of the individual the path begins at._ |
| Path End Label | El object label del upper vinculado del is spouse at home of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calculado como el path start label, seguido de « is grandparent of », seguido de el path end label, seguido de « through », seguido de el middle label. | _The row in words._ |
| Upper | Un atributo definido. | _The row that makes isParentOf true._ |
| Lower | Un atributo definido. | _The row that makes isParentOf true._ |
| Path Start | El subject del upper vinculado del is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | El object del upper vinculado del is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | El subject del lower vinculado del is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | El object del lower vinculado del is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Verdadero cuando el upper vinculado es un parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Verdadero cuando el lower vinculado es un parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadero cuando se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Verdadero cuando el reasoning vinculado es un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «grandparent of is in» está activado. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | El subject label del upper vinculado del is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | El object label del upper vinculado del is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | El object label del lower vinculado del is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | Calculado como el path start label, seguido de « is a child at home of », seguido de el path end label. | _The row in words._ |
| Upper | Un atributo definido. | _The row that makes isChildOf true._ |
| Path Start | El object del upper vinculado del is child at home of paths. | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | El subject del upper vinculado del is child at home of paths. | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | Verdadero cuando el upper vinculado es child of holds reversed. | _Whether the isChildOf fact holds._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadero cuando el path start no es el path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Verdadero cuando el path start vinculado es un child at home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «start is child at home» está activado. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | Verdadero cuando el reasoning vinculado es un child at home of is in. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «child at home of is in» está activado. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Verdadero cuando el reasoning vinculado es in. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado; el indicador «child at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el path start no es el path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | El object label del upper vinculado del is child at home of paths. | _The name of the individual the path begins at._ |
| Path End Label | El subject label del upper vinculado del is child at home of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | Calculado como el path start label, seguido de « lives at », seguido de el path end label, seguido de « through », seguido de el middle label. | _The row in words._ |
| Upper | Un atributo definido. | _The row that makes makesHomeWith true._ |
| Lower | Un atributo definido. | _The row that makes hasHome true._ |
| Path Start | El subject del upper vinculado del lives at path. | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | El object del upper vinculado del lives at path. | _Where the makesHomeWith fact ends._ |
| Lower Start | El subject del lower vinculado del lives at path. | _Where the hasHome fact begins._ |
| Path End | El object del lower vinculado del lives at path. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Verdadero cuando el upper vinculado es makes home with holds. | _Whether the makesHomeWith fact holds._ |
| Lower Holds | Verdadero cuando el lower vinculado tiene un home holds. | _Whether the hasHome fact holds._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadero cuando se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | Verdadero cuando el reasoning vinculado es in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «lives at is in» está activado. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | El subject label del upper vinculado del lives at path. | _The name of the individual the path begins at._ |
| Middle Label | El object label del upper vinculado del lives at path. | _The name of the individual the path passes through._ |
| Path End Label | El object label del lower vinculado del lives at path. | _The name of the individual the path ends at._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Calculado como el path start label, seguido de « teaches at », seguido de el path end label, seguido de « through », seguido de el middle label. | _The row in words._ |
| Upper | Un atributo definido. | _The row that makes teaches true._ |
| Lower | Un atributo definido. | _The row that makes attends true._ |
| Path Start | El subject del upper vinculado del teaches at path. | _Where the path begins: who the teaches fact is said of._ |
| Middle | El object del upper vinculado del teaches at path. | _Where the teaches fact ends._ |
| Lower Start | El subject del lower vinculado del teaches at path. | _Where the attends fact begins._ |
| Path End | El object del lower vinculado del teaches at path. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Verdadero cuando el upper vinculado es teaches holds. | _Whether the teaches fact holds._ |
| Lower Holds | Verdadero cuando el lower vinculado es attends holds. | _Whether the attends fact holds._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadero cuando se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Verdadero cuando el reasoning vinculado es in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «teaches at is in» está activado. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | El subject label del upper vinculado del teaches at path. | _The name of the individual the path begins at._ |
| Middle Label | El object label del upper vinculado del teaches at path. | _The name of the individual the path passes through._ |
| Path End Label | El object label del lower vinculado del teaches at path. | _The name of the individual the path ends at._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Un atributo definido. | _link (a property's fact) or class (a membership)._ |
| Term | Un atributo definido. | _The property or the class._ |
| Words | Un atributo definido. | _The term in words: its label where the ontology gives one._ |
| Table Name | Un atributo definido. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Un atributo definido. | _The field holding who the fact is said of._ |
| Object Field | Un atributo definido. | _The field holding what it links to; none for a class._ |
| Holds Field | Un atributo definido. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Un atributo definido. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Un atributo definido. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Un atributo definido. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Un atributo definido. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Un atributo definido. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Un atributo definido. | _The table whose rows can fail it._ |
| Subject Field | Un atributo definido. | _The field holding the first individual._ |
| Object Field | Un atributo definido. | _The field holding the second; none for classes._ |
| Flag Field | Un atributo definido. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Datos de ejemplo</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Un atributo definido. | _What it says._ |
| Why | Un atributo definido. | _Why no formula reads it._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Un atributo definido. | _The class in words._ |
| Intersection of | Un atributo definido. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Un atributo definido. | _The property the definition asks about._ |
| On Inverse | Un atributo definido. | _TRUE when the property is read backwards._ |
| Has Value | Un atributo definido. | _The value, or the individual, the property must have._ |
| Some Values From | Un atributo definido. | _The class at least one of the property's values must be of._ |
| Min Count | Un atributo definido. | _The least number of the property's values._ |
| Min Count From | Un atributo definido. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Un atributo definido. | _The class the counted values must be of._ |
| Max Count | Un atributo definido. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Un atributo definido. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Un atributo definido. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Un atributo definido. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Un atributo definido. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Un atributo definido. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Tipos de hechos

- un **is parent of links** puede referenciar un **individual**
- un **is friend of links** puede referenciar un **individual**
- un **has home link** puede referenciar un **individual**
- un **is spouse of links** puede referenciar un **individual**
- un **attends link** puede referenciar un **individual**
- un **is ancestor of links** puede referenciar un **individual**
- un **is child at home of links** puede referenciar un **individual**
- un **is spouse at home of links** puede referenciar un **individual**
- un **lives at link** puede referenciar un **individual**
- un **is grandparent of links** puede referenciar un **individual**
- un **is sibling of links** puede referenciar un **individual**
- un **teaches at link** puede referenciar un **individual**
- un **is classmate of links** puede referenciar un **individual**
- un **makes home with link** puede referenciar un **individual**
- un **plays at link** puede referenciar un **individual**
- un **teaches link** puede referenciar un **individual**
- un **is spouse at home of paths** puede referenciar un **is spouse of links**
- un **is grandparent of paths** puede referenciar un **is parent of links**
- un **is child at home of paths** puede referenciar un **is parent of links**
- un **lives at path** puede referenciar un **makes home with link**
- un **lives at path** puede referenciar un **has home link**
- un **teaches at path** puede referenciar un **teaches link**
- un **teaches at path** puede referenciar un **attends link**

## 2b Reglas de alcanzabilidad

_Una regla de alcanzabilidad es un cierre transitivo: relaciones que se cumplen no solo
directamente sino a través de cualquier cadena de la misma relación. Las aristas afirmadas
son la única fuente de la verdad; las inferidas son sus consecuencias necesarias._

- **Is Ancestor of Closure** — un is ancestor of links es alcanzable desde otro por la relación **is ancestor of**
  cuando el segundo puede alcanzarse desde el primero siguiendo una o más aristas **is ancestor of**
  (de su subject a su object), ya sea afirmada directamente o alcanzada transitivamente.
  - Una arista es **afirmada** cuando existe directamente en is ancestor of links; es **inferida**
    cuando ninguna arista directa la enuncia pero se sigue de una cadena de aristas afirmadas.
  - La **distancia en saltos** de un par alcanzable es la longitud de la cadena más corta
    (1 para una arista afirmada directamente).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — un makes home with link es alcanzable desde otro por la relación **makes home with**
  cuando el segundo puede alcanzarse desde el primero siguiendo una o más aristas **makes home with**
  (de su subject a su object), ya sea afirmada directamente o alcanzada transitivamente.
  - Una arista es **afirmada** cuando existe directamente en makes home with links; es **inferida**
    cuando ninguna arista directa la enuncia pero se sigue de una cadena de aristas afirmadas.
  - La **distancia en saltos** de un par alcanzable es la longitud de la cadena más corta
    (1 para una arista afirmada directamente).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 Reglas operativas

_Aún no hay reglas operativas. Los campos obligatorios y las claves foráneas implican
automáticamente reglas `debe` estructurales; para declarar obligaciones semánticas
(`debe` / `no debe` / `debería`), añada una tabla **Constraints** cuyas filas apunten a
campos booleanos calculados. Consulte el README de la herramienta._

## 4 Reglas definitorias

_Todos los enunciados expresan verdades del dominio de negocio; no son procedimientos
ni imperativos. Se evita «si y solo si» en favor de «solo si» para que una necesidad
unidireccional no se confunda con una equivalencia. Una marca
**⚠︎ mecánica** señala una regla cuya redacción determinista es fiel pero
tosca — una señal para una reescritura opcional, no un defecto._

| ID | Regla declarativa |
|----|------------------|
| **DR-1 Name** | El campo «name» del individual se determina según la siguiente prioridad:<br>1. el individual ID, si el label está vacío;<br>2. en todos los demás casos, el label. |
| **DR-2 Bandstand Class is in** | Un individual: bandstand class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-3 Is Bandstand** | Un individual se considera un bandstand si se cumple todo lo siguiente: el indicador «bandstand class is in» está activado y el indicador «stated bandstand» está activado. |
| **DR-4 Attends As Object Count** | Un individual: attends as object count es el número de attends links del individual que cumplen: holds. |
| **DR-5 Domain Range is on** | Un individual: domain range is on es verdadero cuando el reasoning vinculado es on. |
| **DR-6 Is School by Domain** | Un individual se considera un school by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y el attends as object count es mayor que 0. |
| **DR-7 School Class is in** | Un individual: school class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-8 Is School** | Un individual se considera un school si se cumple todo lo siguiente: el indicador «school class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated school» está activado o el indicador «school by domain» está activado. |
| **DR-9 Attends As Subject Count** | Un individual: attends as subject count es el número de attends links del individual que cumplen: holds. |
| **DR-10 Is Student by Domain** | Un individual se considera un student by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el attends as subject count es mayor que 0; el has grade level tiene valor; o el has role tiene valor. |
| **DR-11 Student Class is in** | Un individual: student class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-12 Is Student** | Un individual se considera un student si se cumple todo lo siguiente: el indicador «student class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated student» está activado o el indicador «student by domain» está activado. |
| **DR-13 Big School Min Size** | Un individual: big school min size — tomado del reasoning vinculado. |
| **DR-14 Big School Count** | Un individual: big school count es el número de attends links del individual que cumplen: holds y son subject is student. |
| **DR-15 Big School Class is in** | Un individual: big school class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-16 Is Big School** | Un individual se considera un big school si se cumple todo lo siguiente: el indicador «big school class is in» está activado y se cumple todo lo siguiente: el indicador «school» está activado y el big school count es al menos el big school min size. |
| **DR-17 Big School Student Count** | Un individual: big school student count es el número de attends links del individual que cumplen: holds y son object is big school. |
| **DR-18 Big School Student Class is in** | Un individual: big school student class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-19 Is Big School Student** | Un individual se considera un big school student si se cumple todo lo siguiente: el indicador «big school student class is in» está activado y el big school student count es mayor que 0. |
| **DR-20 Subclass is on** | Un individual: subclass is on es verdadero cuando el reasoning vinculado es on. |
| **DR-21 Is Building by Subclass** | Un individual se considera un building by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «school» está activado. |
| **DR-22 Building Class is in** | Un individual: building class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-23 Is Building** | Un individual se considera building si se cumple todo lo siguiente: el indicador «building class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated building» está activado o el indicador «building by subclass» está activado. |
| **DR-24 Child At Home Class is in** | Un individual: child at home class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-25 Is Child At Home Itself** | Un individual se considera un child at home itself si se cumple todo lo siguiente: el indicador «child at home class is in» está activado y el indicador «stated child at home» está activado. |
| **DR-26 Is Has No Home Stated by Subclass** | Un individual se considera un has no home stated by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «child at home itself» está activado. |
| **DR-27 Has No Home Stated Class is in** | Un individual: has no home stated class is in es verdadero cuando el reasoning vinculado tiene un no home stated class is in. |
| **DR-28 Is Has No Home Stated Itself** | Un individual se considera un has no home stated itself si se cumple todo lo siguiente: el indicador «no home stated class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated has no home stated» está activado o el indicador «has no home stated by subclass» está activado. |
| **DR-29 Has Home As Subject Count** | Un individual: has home as subject count es el número de has home links del individual que tienen home holds. |
| **DR-30 Is Ancestor of As Subject Count** | Un individual: is ancestor of as subject count es el número de is ancestor of links del individual que son ancestor of holds. |
| **DR-31 Is Friend of As Subject Count** | Un individual: is friend of as subject count es el número de is friend of links del individual que son friend of holds. |
| **DR-32 Is Parent of As Subject Count** | Un individual: is parent of as subject count es el número de is parent of links del individual que son parent of holds. |
| **DR-33 Is Sibling of As Subject Count** | Un individual: is sibling of as subject count es el número de is sibling of links del individual que son sibling of holds. |
| **DR-34 Is Spouse of As Subject Count** | Un individual: is spouse of as subject count es el número de is spouse of links del individual que son spouse of holds. |
| **DR-35 Is Ancestor of As Object Count** | Un individual: is ancestor of as object count es el número de is ancestor of links del individual que son ancestor of holds. |
| **DR-36 Is Friend of As Object Count** | Un individual: is friend of as object count es el número de is friend of links del individual que son friend of holds. |
| **DR-37 Is Parent of As Object Count** | Un individual: is parent of as object count es el número de is parent of links del individual que son parent of holds. |
| **DR-38 Is Person by Domain** | Un individual se considera un person by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el has home as subject count es mayor que 0; el is ancestor of as subject count es mayor que 0; el is friend of as subject count es mayor que 0; el is parent of as subject count es mayor que 0; el is sibling of as subject count es mayor que 0; el is spouse of as subject count es mayor que 0; el is ancestor of as object count es mayor que 0; el is friend of as object count es mayor que 0; el is parent of as object count es mayor que 0; el has favorite color tiene valor; o el is juggler, seguido de una cadena vacía tiene valor. |
| **DR-39 Is Not a Parent by Subclass** | Un individual se considera un not a parent by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «child at home itself» está activado. |
| **DR-40 Not a Parent Class is in** | Un individual: not a parent class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-41 Is Not a Parent Itself** | Un individual se considera un not a parent itself si se cumple todo lo siguiente: el indicador «not a parent class is in» está activado y el indicador «not a parent by subclass» está activado. |
| **DR-42 Is Person by Subclass** | Un individual se considera un person by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y se cumple al menos una de las siguientes: el indicador «has no home stated itself» está activado; el indicador «not a parent itself» está activado; o el indicador «student» está activado. |
| **DR-43 Person Class is in** | Un individual: person class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-44 Is Person** | Un individual se considera un person si se cumple todo lo siguiente: el indicador «person class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated person» está activado; el indicador «person by domain» está activado; o el indicador «person by subclass» está activado. |
| **DR-45 Has No Home Stated Count** | Un individual: has no home stated count es el número de has home links del individual que tienen home holds. |
| **DR-46 Is Has No Home Stated by Definition** | Un individual se considera un has no home stated by definition si se cumple todo lo siguiente: el indicador «person» está activado y el has no home stated count es 0. |
| **DR-47 Is Has No Home Stated** | Un individual se considera has no home stated si se cumple todo lo siguiente: el indicador «no home stated class is in» está activado y se cumple al menos una de las siguientes: el indicador «has no home stated itself» está activado o el indicador «has no home stated by definition» está activado. |
| **DR-48 Not a Parent Count** | Un individual: not a parent count es el número de is parent of links del individual que son parent of holds. |
| **DR-49 Is Not a Parent by Definition** | Un individual se considera un not a parent by definition si se cumple todo lo siguiente: el indicador «person» está activado y el not a parent count es 0. |
| **DR-50 Is Not a Parent** | Un individual se considera un not a parent si se cumple todo lo siguiente: el indicador «not a parent class is in» está activado y se cumple al menos una de las siguientes: el indicador «not a parent itself» está activado o el indicador «not a parent by definition» está activado. |
| **DR-51 Is Child At Home by Definition** | Un individual se considera un child at home by definition si se cumple todo lo siguiente: el indicador «has no home stated» está activado y el indicador «not a parent» está activado. |
| **DR-52 Is Child At Home** | Un individual se considera un child at home si se cumple todo lo siguiente: el indicador «child at home class is in» está activado y se cumple al menos una de las siguientes: el indicador «child at home itself» está activado o el indicador «child at home by definition» está activado. |
| **DR-53 Empty Building Count** | Un individual: empty building count es el número de attends links del individual que cumplen: holds. |
| **DR-54 Empty Building Class is in** | Un individual: empty building class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-55 Is Empty Building** | Un individual se considera empty building si se cumple todo lo siguiente: el indicador «empty building class is in» está activado y se cumple todo lo siguiente: el indicador «building» está activado y el empty building count es 0. |
| **DR-56 Has Home As Object Count** | Un individual: has home as object count es el número de has home links del individual que tienen home holds. |
| **DR-57 Lives At As Object Count** | Un individual: lives at as object count es el número de lives at links del individual que cumplen: at holds. |
| **DR-58 Is House by Domain** | Un individual se considera un house by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el has home as object count es mayor que 0; el lives at as object count es mayor que 0; el house number tiene valor; o el on street tiene valor. |
| **DR-59 House Class is in** | Un individual: house class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-60 Is House** | Un individual se considera un house si se cumple todo lo siguiente: el indicador «house class is in» está activado y se cumple al menos una de las siguientes: el indicador «stated house» está activado o el indicador «house by domain» está activado. |
| **DR-61 Juggles Class is in** | Un individual: juggles class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-62 Is Juggles** | Un individual se considera un juggles si se cumple todo lo siguiente: el indicador «juggles class is in» está activado y se cumple todo lo siguiente: el is juggler, seguido de una cadena vacía tiene valor y el is juggler es verdadero. |
| **DR-63 Teacher Class is in** | Un individual: teacher class is in es verdadero cuando el reasoning vinculado es in. |
| **DR-64 Is Teacher** | Un individual se considera un teacher si se cumple todo lo siguiente: el indicador «teacher class is in» está activado y el indicador «stated teacher» está activado. |
| **DR-65 Is Bandstand Concluded** | Un individual se considera bandstand concluded si se cumple todo lo siguiente: el indicador «bandstand» está activado y el indicador «stated bandstand» no está activado. |
| **DR-66 Is Building Concluded** | Un individual se considera building concluded si se cumple todo lo siguiente: el indicador «building» está activado y el indicador «stated building» no está activado. |
| **DR-67 Is Child At Home Concluded** | Un individual se considera child at home concluded si se cumple todo lo siguiente: el indicador «child at home» está activado y el indicador «stated child at home» no está activado. |
| **DR-68 Is Has No Home Stated Concluded** | Un individual se considera has no home stated concluded si se cumple todo lo siguiente: el indicador «has no home stated» está activado y el indicador «stated has no home stated» no está activado. |
| **DR-69 Is House Concluded** | Un individual se considera house concluded si se cumple todo lo siguiente: el indicador «house» está activado y el indicador «stated house» no está activado. |
| **DR-70 Is Person Concluded** | Un individual se considera person concluded si se cumple todo lo siguiente: el indicador «person» está activado y el indicador «stated person» no está activado. |
| **DR-71 Is School Concluded** | Un individual se considera school concluded si se cumple todo lo siguiente: el indicador «school» está activado y el indicador «stated school» no está activado. |
| **DR-72 Is Student Concluded** | Un individual se considera student concluded si se cumple todo lo siguiente: el indicador «student» está activado y el indicador «stated student» no está activado. |
| **DR-73 Is Teacher Concluded** | Un individual se considera teacher concluded si se cumple todo lo siguiente: el indicador «teacher» está activado y el indicador «stated teacher» no está activado. |
| **DR-74 Disjoint is on** | Un individual: disjoint is on es verdadero cuando el reasoning vinculado es on. |
| **DR-75 Is House and Person** | Un individual se considera un house and person si se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «house» está activado; y el indicador «person» está activado. |
| **DR-76 Is Stated Bandstand and in** | Un individual se considera un stated bandstand and in si se cumple todo lo siguiente: el indicador «stated bandstand» está activado y el indicador «bandstand class is in» está activado. |
| **DR-77 Is Stated Building and in** | Un individual se considera un stated building and in si se cumple todo lo siguiente: el indicador «stated building» está activado y el indicador «building class is in» está activado. |
| **DR-78 Is Stated Child At Home and in** | Un individual se considera un stated child at home and in si se cumple todo lo siguiente: el indicador «stated child at home» está activado y el indicador «child at home class is in» está activado. |
| **DR-79 Is Stated Has No Home Stated and in** | Un individual se considera un stated has no home stated and in si se cumple todo lo siguiente: el indicador «stated has no home stated» está activado y el indicador «no home stated class is in» está activado. |
| **DR-80 Is Stated House and in** | Un individual se considera un stated house and in si se cumple todo lo siguiente: el indicador «stated house» está activado y el indicador «house class is in» está activado. |
| **DR-81 Is Stated Person and in** | Un individual se considera un stated person and in si se cumple todo lo siguiente: el indicador «stated person» está activado y el indicador «person class is in» está activado. |
| **DR-82 Is Stated School and in** | Un individual se considera un stated school and in si se cumple todo lo siguiente: el indicador «stated school» está activado y el indicador «school class is in» está activado. |
| **DR-83 Is Stated Student and in** | Un individual se considera un stated student and in si se cumple todo lo siguiente: el indicador «stated student» está activado y el indicador «student class is in» está activado. |
| **DR-84 Is Stated Teacher and in** | Un individual se considera un stated teacher and in si se cumple todo lo siguiente: el indicador «stated teacher» está activado y el indicador «teacher class is in» está activado. |
| **DR-85 Conclusion Count** | Un individual: conclusion count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «bandstand concluded» está activado; el indicador «big school» está activado; el indicador «big school student» está activado; el indicador «building concluded» está activado; el indicador «child at home concluded» está activado; el indicador «empty building» está activado; el indicador «has no home stated concluded» está activado; el indicador «house concluded» está activado; el indicador «juggles» está activado; el indicador «not a parent» está activado; el indicador «person concluded» está activado; el indicador «school concluded» está activado; el indicador «student concluded» está activado; y el indicador «teacher concluded» está activado. |
| **DR-86 Contradiction Count** | El campo «contradiction count» del individual se determina según la siguiente prioridad:<br>1. 1, si el indicador «house and person» está activado;<br>2. en todos los demás casos, 0. |
| **DR-87 Stated Count** | Un individual: stated count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «stated bandstand and in» está activado; el indicador «stated building and in» está activado; el indicador «stated child at home and in» está activado; el indicador «stated has no home stated and in» está activado; el indicador «stated house and in» está activado; el indicador «stated person and in» está activado; el indicador «stated school and in» está activado; el indicador «stated student and in» está activado; el indicador «stated teacher and in» está activado; el has favorite color tiene valor; el has grade level tiene valor; el has role tiene valor; el house number tiene valor; el is juggler, seguido de una cadena vacía tiene valor; y el on street tiene valor. |
| **DR-88 Name** | Un is parent of links: name se calcula como el subject label, seguido de « is parent of », seguido de el object label. |
| **DR-89 Is Child of is in** | Un is parent of links: is child of is in es verdadero cuando el reasoning vinculado es un child of is in. |
| **DR-90 Is Parent of is in** | Un is parent of links: is parent of is in es verdadero cuando el reasoning vinculado es un parent of is in. |
| **DR-91 Inverse is on** | Un is parent of links: inverse is on es verdadero cuando el reasoning vinculado es on. |
| **DR-92 Is Child of Holds Reversed** | Un is parent of links se considera child of holds reversed si se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. |
| **DR-93 Is Parent of Holds** | Un is parent of links se considera un parent of holds si se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object. |
| **DR-94 Is Ancestor of is in** | Un is parent of links: is ancestor of is in es verdadero cuando el reasoning vinculado es un ancestor of is in. |
| **DR-95 Subproperty is on** | Un is parent of links: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-96 Is Ancestor of Holds** | Un is parent of links se considera un ancestor of holds si se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «ancestor of is in» está activado; el indicador «parent of is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «ancestor of is in» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. |
| **DR-97 Is Child of is Concluded Reversed** | Un is parent of links se considera child of is concluded reversed si se cumple todo lo siguiente: el indicador «child of holds reversed» está activado y el indicador «stated as inverse» no está activado. |
| **DR-98 Is Parent of is Concluded** | Un is parent of links se considera parent of is concluded si se cumple todo lo siguiente: el indicador «parent of holds» está activado y el indicador «stated» no está activado. |
| **DR-99 Is Parent of Meets is Spouse of Count** | Un is parent of links: is parent of meets is spouse of count es el número de is spouse of links relacionados con el is parent of links. |
| **DR-100 Disjoint is on** | Un is parent of links: disjoint is on es verdadero cuando el reasoning vinculado es on. |
| **DR-101 Is Parent of Clashes is Spouse of** | Un is parent of links se considera un parent of clashes is spouse of si se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «parent of holds» está activado; y el is parent of meets is spouse of count es mayor que 0. |
| **DR-102 Subject Label** | Un is parent of links: subject label es el name del subject vinculado. |
| **DR-103 Object Label** | Un is parent of links: object label es el name del object vinculado. |
| **DR-104 Is Child of is Stated and in** | Un is parent of links se considera un child of is stated and in si se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. |
| **DR-105 Is Parent of is Stated and in** | Un is parent of links se considera un parent of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado. |
| **DR-106 Conclusion Count** | Un is parent of links: conclusion count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «child of is concluded reversed» está activado y el indicador «parent of is concluded» está activado. |
| **DR-107 Contradiction Count** | El campo «contradiction count» del is parent of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «parent of clashes is spouse of» está activado;<br>2. en todos los demás casos, 0. |
| **DR-108 Stated Count** | Un is parent of links: stated count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «child of is stated and in» está activado y el indicador «parent of is stated and in» está activado. |
| **DR-109 Name** | Un is friend of links: name se calcula como el subject label, seguido de « is friend of », seguido de el object label. |
| **DR-110 Is Friend of is in** | Un is friend of links: is friend of is in es verdadero cuando el reasoning vinculado es un friend of is in. |
| **DR-111 Is Friend of Stated Here** | Un is friend of links se considera un friend of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. |
| **DR-112 Symmetric is on** | Un is friend of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-113 Is Friend of Holds Reversed** | Un is friend of links se considera friend of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «friend of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | Un is friend of links: is friend of from is friend of links reversed count es el número de is friend of links relacionados con el is friend of links. |
| **DR-115 Is Friend of Holds** | Un is friend of links se considera un friend of holds si se cumple al menos una de las siguientes: el indicador «friend of stated here» está activado o el is friend of from is friend of links reversed count es mayor que 0. |
| **DR-116 Is Friend of is Concluded** | Un is friend of links se considera friend of is concluded si se cumple todo lo siguiente: el indicador «friend of holds» está activado y el indicador «stated» no está activado. |
| **DR-117 Subject Label** | Un is friend of links: subject label es el name del subject vinculado. |
| **DR-118 Object Label** | Un is friend of links: object label es el name del object vinculado. |
| **DR-119 Is Friend of is Stated and in** | Un is friend of links se considera un friend of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. |
| **DR-120 Conclusion Count** | El campo «conclusion count» del is friend of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «friend of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-121 Stated Count** | El campo «stated count» del is friend of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «friend of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-122 Name** | Un has home link: name se calcula como el subject label, seguido de « has home », seguido de el object label. |
| **DR-123 Has Home is in** | Un has home link: has home is in es verdadero cuando el reasoning vinculado tiene un home is in. |
| **DR-124 Has Home Holds** | Un has home link se considera que tiene un home holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «home is in» está activado. |
| **DR-125 Lives At is in** | Un has home link: lives at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-126 Subproperty is on** | Un has home link: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-127 Lives At Holds** | Un has home link se considera que cumple: at holds si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «home is in» está activado; el indicador «lives at is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. |
| **DR-128 Has Home is Concluded** | Un has home link se considera que tiene un home is concluded si se cumple todo lo siguiente: el indicador «home holds» está activado y el indicador «stated» no está activado. |
| **DR-129 Subject Label** | Un has home link: subject label es el name del subject vinculado. |
| **DR-130 Object Label** | Un has home link: object label es el name del object vinculado. |
| **DR-131 Has Home is Stated and in** | Un has home link se considera que tiene un home is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «home is in» está activado. |
| **DR-132 Conclusion Count** | El campo «conclusion count» del has home link se determina según la siguiente prioridad:<br>1. 1, si el indicador «home is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-133 Stated Count** | El campo «stated count» del has home link se determina según la siguiente prioridad:<br>1. 1, si el indicador «home is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-134 Name** | Un is spouse of links: name se calcula como el subject label, seguido de « is spouse of », seguido de el object label. |
| **DR-135 Is Spouse of is in** | Un is spouse of links: is spouse of is in es verdadero cuando el reasoning vinculado es un spouse of is in. |
| **DR-136 Is Spouse of Stated Here** | Un is spouse of links se considera un spouse of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. |
| **DR-137 Symmetric is on** | Un is spouse of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-138 Is Spouse of Holds Reversed** | Un is spouse of links se considera spouse of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «spouse of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | Un is spouse of links: is spouse of from is spouse of links reversed count es el número de is spouse of links relacionados con el is spouse of links. |
| **DR-140 Is Spouse of Holds** | Un is spouse of links se considera un spouse of holds si se cumple al menos una de las siguientes: el indicador «spouse of stated here» está activado o el is spouse of from is spouse of links reversed count es mayor que 0. |
| **DR-141 Is Spouse of is Concluded** | Un is spouse of links se considera spouse of is concluded si se cumple todo lo siguiente: el indicador «spouse of holds» está activado y el indicador «stated» no está activado. |
| **DR-142 Subject Label** | Un is spouse of links: subject label es el name del subject vinculado. |
| **DR-143 Object Label** | Un is spouse of links: object label es el name del object vinculado. |
| **DR-144 Is Spouse of is Stated and in** | Un is spouse of links se considera un spouse of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. |
| **DR-145 Conclusion Count** | El campo «conclusion count» del is spouse of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «spouse of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-146 Stated Count** | El campo «stated count» del is spouse of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «spouse of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-147 Name** | Un attends link: name se calcula como el subject label, seguido de « attends », seguido de el object label. |
| **DR-148 Attends is in** | Un attends link: attends is in es verdadero cuando el reasoning vinculado es in. |
| **DR-149 Attends Holds** | Un attends link se considera que cumple: holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. |
| **DR-150 Subject is Student** | Un attends link: subject is student es verdadero cuando el subject vinculado es un student. |
| **DR-151 Object is Big School** | Un attends link: object is big school es verdadero cuando el object vinculado es un big school. |
| **DR-152 Attends is Concluded** | Un attends link se considera que cumple: is concluded si se cumple todo lo siguiente: el indicador «attends holds» está activado y el indicador «stated» no está activado. |
| **DR-153 Subject Label** | Un attends link: subject label es el name del subject vinculado. |
| **DR-154 Object Label** | Un attends link: object label es el name del object vinculado. |
| **DR-155 Attends is Stated and in** | Un attends link se considera que cumple: is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. |
| **DR-156 Conclusion Count** | El campo «conclusion count» del attends link se determina según la siguiente prioridad:<br>1. 1, si el indicador «attends is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-157 Stated Count** | El campo «stated count» del attends link se determina según la siguiente prioridad:<br>1. 1, si el indicador «attends is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-158 Name** | Un is ancestor of links: name se calcula como el subject label, seguido de « is ancestor of », seguido de el object label. |
| **DR-159 Is Ancestor of is in** | Un is ancestor of links: is ancestor of is in es verdadero cuando el reasoning vinculado es un ancestor of is in. |
| **DR-160 Is Ancestor of Stated Here** | Un is ancestor of links se considera un ancestor of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | Un is ancestor of links: is ancestor of from is parent of links count es el número de is parent of links relacionados con el is ancestor of links. |
| **DR-162 Holds Directly** | Un is ancestor of links se considera que cumple: directly si se cumple al menos una de las siguientes: el indicador «ancestor of stated here» está activado o el is ancestor of from is parent of links count es mayor que 0. |
| **DR-163 Is Ancestor of Reach Count** | Un is ancestor of links: is ancestor of reach count es el número de vw is ancestor of links closure where holds directly relacionados con el is ancestor of links. |
| **DR-164 Transitive is on** | Un is ancestor of links: transitive is on es verdadero cuando el reasoning vinculado es on. |
| **DR-165 Is Ancestor of Holds** | Un is ancestor of links se considera un ancestor of holds si se cumple al menos una de las siguientes: el indicador «holds directly» está activado o se cumple todo lo siguiente: el indicador «transitive is on» está activado y el is ancestor of reach count es mayor que 0. |
| **DR-166 Is Ancestor of is Concluded** | Un is ancestor of links se considera ancestor of is concluded si se cumple todo lo siguiente: el indicador «ancestor of holds» está activado y el indicador «stated» no está activado. |
| **DR-167 Subject Label** | Un is ancestor of links: subject label es el name del subject vinculado. |
| **DR-168 Object Label** | Un is ancestor of links: object label es el name del object vinculado. |
| **DR-169 Is Ancestor of is Stated and in** | Un is ancestor of links se considera un ancestor of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. |
| **DR-170 Conclusion Count** | El campo «conclusion count» del is ancestor of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «ancestor of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-171 Stated Count** | El campo «stated count» del is ancestor of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «ancestor of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-172 Name** | Un is child at home of links: name se calcula como el subject label, seguido de « is a child at home of », seguido de el object label. |
| **DR-173 Is Child At Home of is in** | Un is child at home of links: is child at home of is in es verdadero cuando el reasoning vinculado es un child at home of is in. |
| **DR-174 Is Child At Home of Stated Here** | Un is child at home of links se considera un child at home of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «child at home of is in» está activado. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | Un is child at home of links: is child at home of from is child at home of paths count es el número de is child at home of paths relacionados con el is child at home of links. |
| **DR-176 Is Child At Home of Holds** | Un is child at home of links se considera un child at home of holds si se cumple al menos una de las siguientes: el indicador «child at home of stated here» está activado o el is child at home of from is child at home of paths count es mayor que 0. |
| **DR-177 Makes Home With is in** | Un is child at home of links: makes home with is in es verdadero cuando el reasoning vinculado es in. |
| **DR-178 Subproperty is on** | Un is child at home of links: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-179 Makes Home With Holds** | Un is child at home of links se considera que cumple: home with holds si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «child at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. |
| **DR-180 Is Child At Home of is Concluded** | Un is child at home of links se considera child at home of is concluded si se cumple todo lo siguiente: el indicador «child at home of holds» está activado y el indicador «stated» no está activado. |
| **DR-181 Subject Label** | Un is child at home of links: subject label es el name del subject vinculado. |
| **DR-182 Object Label** | Un is child at home of links: object label es el name del object vinculado. |
| **DR-183 Is Child At Home of is Stated and in** | Un is child at home of links se considera un child at home of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «child at home of is in» está activado. |
| **DR-184 Conclusion Count** | El campo «conclusion count» del is child at home of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «child at home of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-185 Stated Count** | El campo «stated count» del is child at home of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «child at home of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-186 Name** | Un is spouse at home of links: name se calcula como el subject label, seguido de « is a spouse at home of », seguido de el object label. |
| **DR-187 Is Spouse At Home of is in** | Un is spouse at home of links: is spouse at home of is in es verdadero cuando el reasoning vinculado es un spouse at home of is in. |
| **DR-188 Is Spouse At Home of Stated Here** | Un is spouse at home of links se considera un spouse at home of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse at home of is in» está activado. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | Un is spouse at home of links: is spouse at home of from is spouse at home of paths count es el número de is spouse at home of paths relacionados con el is spouse at home of links. |
| **DR-190 Is Spouse At Home of Holds** | Un is spouse at home of links se considera un spouse at home of holds si se cumple al menos una de las siguientes: el indicador «spouse at home of stated here» está activado o el is spouse at home of from is spouse at home of paths count es mayor que 0. |
| **DR-191 Makes Home With is in** | Un is spouse at home of links: makes home with is in es verdadero cuando el reasoning vinculado es in. |
| **DR-192 Subproperty is on** | Un is spouse at home of links: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-193 Makes Home With Holds** | Un is spouse at home of links se considera que cumple: home with holds si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «spouse at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. |
| **DR-194 Is Spouse At Home of is Concluded** | Un is spouse at home of links se considera spouse at home of is concluded si se cumple todo lo siguiente: el indicador «spouse at home of holds» está activado y el indicador «stated» no está activado. |
| **DR-195 Subject Label** | Un is spouse at home of links: subject label es el name del subject vinculado. |
| **DR-196 Object Label** | Un is spouse at home of links: object label es el name del object vinculado. |
| **DR-197 Is Spouse At Home of is Stated and in** | Un is spouse at home of links se considera un spouse at home of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse at home of is in» está activado. |
| **DR-198 Conclusion Count** | El campo «conclusion count» del is spouse at home of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «spouse at home of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-199 Stated Count** | El campo «stated count» del is spouse at home of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «spouse at home of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-200 Name** | Un lives at link: name se calcula como el subject label, seguido de « lives at », seguido de el object label. |
| **DR-201 Lives At is in** | Un lives at link: lives at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-202 Lives At Stated Here** | Un lives at link se considera que cumple: at stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «lives at is in» está activado. |
| **DR-203 Lives At From Has Home Links Count** | Un lives at link: lives at from has home links count es el número de has home links relacionados con el lives at link. |
| **DR-204 Lives At From Lives At Paths Count** | Un lives at link: lives at from lives at paths count es el número de lives at paths relacionados con el lives at link. |
| **DR-205 Lives At Holds** | Un lives at link se considera que cumple: at holds si se cumple al menos una de las siguientes: el indicador «lives at stated here» está activado; el lives at from has home links count es mayor que 0; o el lives at from lives at paths count es mayor que 0. |
| **DR-206 Lives At is Concluded** | Un lives at link se considera que cumple: at is concluded si se cumple todo lo siguiente: el indicador «lives at holds» está activado y el indicador «stated» no está activado. |
| **DR-207 Subject Label** | Un lives at link: subject label es el name del subject vinculado. |
| **DR-208 Object Label** | Un lives at link: object label es el name del object vinculado. |
| **DR-209 Lives At is Stated and in** | Un lives at link se considera que cumple: at is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «lives at is in» está activado. |
| **DR-210 Conclusion Count** | El campo «conclusion count» del lives at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «lives at is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-211 Stated Count** | El campo «stated count» del lives at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «lives at is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-212 Name** | Un is grandparent of links: name se calcula como el subject label, seguido de « is grandparent of », seguido de el object label. |
| **DR-213 Is Grandparent of is in** | Un is grandparent of links: is grandparent of is in es verdadero cuando el reasoning vinculado es un grandparent of is in. |
| **DR-214 Is Grandparent of Stated Here** | Un is grandparent of links se considera un grandparent of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | Un is grandparent of links: is grandparent of from is grandparent of paths count es el número de is grandparent of paths relacionados con el is grandparent of links. |
| **DR-216 Is Grandparent of Holds** | Un is grandparent of links se considera un grandparent of holds si se cumple al menos una de las siguientes: el indicador «grandparent of stated here» está activado o el is grandparent of from is grandparent of paths count es mayor que 0. |
| **DR-217 Is Grandparent of is Concluded** | Un is grandparent of links se considera grandparent of is concluded si se cumple todo lo siguiente: el indicador «grandparent of holds» está activado y el indicador «stated» no está activado. |
| **DR-218 Subject Label** | Un is grandparent of links: subject label es el name del subject vinculado. |
| **DR-219 Object Label** | Un is grandparent of links: object label es el name del object vinculado. |
| **DR-220 Is Grandparent of is Stated and in** | Un is grandparent of links se considera un grandparent of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. |
| **DR-221 Conclusion Count** | El campo «conclusion count» del is grandparent of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «grandparent of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-222 Stated Count** | El campo «stated count» del is grandparent of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «grandparent of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-223 Name** | Un is sibling of links: name se calcula como el subject label, seguido de « is sibling of », seguido de el object label. |
| **DR-224 Is Sibling of is in** | Un is sibling of links: is sibling of is in es verdadero cuando el reasoning vinculado es un sibling of is in. |
| **DR-225 Is Sibling of Stated Here** | Un is sibling of links se considera un sibling of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. |
| **DR-226 Symmetric is on** | Un is sibling of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-227 Is Sibling of Holds Reversed** | Un is sibling of links se considera sibling of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «sibling of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | Un is sibling of links: is sibling of from is sibling of links reversed count es el número de is sibling of links relacionados con el is sibling of links. |
| **DR-229 Is Sibling of Holds** | Un is sibling of links se considera un sibling of holds si se cumple al menos una de las siguientes: el indicador «sibling of stated here» está activado o el is sibling of from is sibling of links reversed count es mayor que 0. |
| **DR-230 Is Sibling of is Concluded** | Un is sibling of links se considera sibling of is concluded si se cumple todo lo siguiente: el indicador «sibling of holds» está activado y el indicador «stated» no está activado. |
| **DR-231 Subject Label** | Un is sibling of links: subject label es el name del subject vinculado. |
| **DR-232 Object Label** | Un is sibling of links: object label es el name del object vinculado. |
| **DR-233 Is Sibling of is Stated and in** | Un is sibling of links se considera un sibling of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. |
| **DR-234 Conclusion Count** | El campo «conclusion count» del is sibling of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «sibling of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-235 Stated Count** | El campo «stated count» del is sibling of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «sibling of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-236 Name** | Un teaches at link: name se calcula como el subject label, seguido de « teaches at », seguido de el object label. |
| **DR-237 Teaches At is in** | Un teaches at link: teaches at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-238 Teaches At Stated Here** | Un teaches at link se considera que cumple: at stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches at is in» está activado. |
| **DR-239 Teaches At From Teaches At Paths Count** | Un teaches at link: teaches at from teaches at paths count es el número de teaches at paths relacionados con el teaches at link. |
| **DR-240 Teaches At Holds** | Un teaches at link se considera que cumple: at holds si se cumple al menos una de las siguientes: el indicador «teaches at stated here» está activado o el teaches at from teaches at paths count es mayor que 0. |
| **DR-241 Teaches At is Concluded** | Un teaches at link se considera que cumple: at is concluded si se cumple todo lo siguiente: el indicador «teaches at holds» está activado y el indicador «stated» no está activado. |
| **DR-242 Subject Label** | Un teaches at link: subject label es el name del subject vinculado. |
| **DR-243 Object Label** | Un teaches at link: object label es el name del object vinculado. |
| **DR-244 Teaches At is Stated and in** | Un teaches at link se considera que cumple: at is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches at is in» está activado. |
| **DR-245 Conclusion Count** | El campo «conclusion count» del teaches at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «teaches at is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-246 Stated Count** | El campo «stated count» del teaches at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «teaches at is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-247 Name** | Un is classmate of links: name se calcula como el subject label, seguido de « is classmate of », seguido de el object label. |
| **DR-248 Is Classmate of is in** | Un is classmate of links: is classmate of is in es verdadero cuando el reasoning vinculado es un classmate of is in. |
| **DR-249 Is Classmate of Stated Here** | Un is classmate of links se considera un classmate of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. |
| **DR-250 Symmetric is on** | Un is classmate of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-251 Is Classmate of Holds Reversed** | Un is classmate of links se considera classmate of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «classmate of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | Un is classmate of links: is classmate of from is classmate of links reversed count es el número de is classmate of links relacionados con el is classmate of links. |
| **DR-253 Is Classmate of Holds** | Un is classmate of links se considera un classmate of holds si se cumple al menos una de las siguientes: el indicador «classmate of stated here» está activado o el is classmate of from is classmate of links reversed count es mayor que 0. |
| **DR-254 Is Classmate of is Concluded** | Un is classmate of links se considera classmate of is concluded si se cumple todo lo siguiente: el indicador «classmate of holds» está activado y el indicador «stated» no está activado. |
| **DR-255 Subject Label** | Un is classmate of links: subject label es el name del subject vinculado. |
| **DR-256 Object Label** | Un is classmate of links: object label es el name del object vinculado. |
| **DR-257 Is Classmate of is Stated and in** | Un is classmate of links se considera un classmate of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. |
| **DR-258 Conclusion Count** | El campo «conclusion count» del is classmate of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «classmate of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-259 Stated Count** | El campo «stated count» del is classmate of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «classmate of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-260 Name** | Un makes home with link: name se calcula como el subject label, seguido de « makes their home with », seguido de el object label. |
| **DR-261 Makes Home With is in** | Un makes home with link: makes home with is in es verdadero cuando el reasoning vinculado es in. |
| **DR-262 Makes Home With Stated Here** | Un makes home with link se considera que cumple: home with stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «makes home with is in» está activado. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | Un makes home with link: makes home with from is child at home of links count es el número de is child at home of links relacionados con el makes home with link. |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | Un makes home with link: makes home with from is child at home of paths count es el número de is child at home of paths relacionados con el makes home with link. |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | Un makes home with link: makes home with from is spouse at home of links count es el número de is spouse at home of links relacionados con el makes home with link. |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | Un makes home with link: makes home with from is spouse at home of paths count es el número de is spouse at home of paths relacionados con el makes home with link. |
| **DR-267 Holds Directly** | Un makes home with link se considera que cumple: directly si se cumple al menos una de las siguientes: el indicador «makes home with stated here» está activado; el makes home with from is child at home of links count es mayor que 0; el makes home with from is child at home of paths count es mayor que 0; el makes home with from is spouse at home of links count es mayor que 0; o el makes home with from is spouse at home of paths count es mayor que 0. |
| **DR-268 Makes Home With Reach Count** | Un makes home with link: makes home with reach count es el número de vw makes home with links closure where holds directly relacionados con el makes home with link. |
| **DR-269 Transitive is on** | Un makes home with link: transitive is on es verdadero cuando el reasoning vinculado es on. |
| **DR-270 Makes Home With Holds** | Un makes home with link se considera que cumple: home with holds si se cumple al menos una de las siguientes: el indicador «holds directly» está activado o se cumple todo lo siguiente: el indicador «transitive is on» está activado y el makes home with reach count es mayor que 0. |
| **DR-271 Makes Home With is Concluded** | Un makes home with link se considera que cumple: home with is concluded si se cumple todo lo siguiente: el indicador «makes home with holds» está activado y el indicador «stated» no está activado. |
| **DR-272 Subject Label** | Un makes home with link: subject label es el name del subject vinculado. |
| **DR-273 Object Label** | Un makes home with link: object label es el name del object vinculado. |
| **DR-274 Makes Home With is Stated and in** | Un makes home with link se considera que cumple: home with is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «makes home with is in» está activado. |
| **DR-275 Conclusion Count** | El campo «conclusion count» del makes home with link se determina según la siguiente prioridad:<br>1. 1, si el indicador «makes home with is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-276 Stated Count** | El campo «stated count» del makes home with link se determina según la siguiente prioridad:<br>1. 1, si el indicador «makes home with is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-277 Name** | Un plays at link: name se calcula como el subject label, seguido de « plays at », seguido de el object label. |
| **DR-278 Plays At is in** | Un plays at link: plays at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-279 Plays At Holds** | Un plays at link se considera que cumple: at holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. |
| **DR-280 Plays At is Concluded** | Un plays at link se considera que cumple: at is concluded si se cumple todo lo siguiente: el indicador «plays at holds» está activado y el indicador «stated» no está activado. |
| **DR-281 Subject Label** | Un plays at link: subject label es el name del subject vinculado. |
| **DR-282 Object Label** | Un plays at link: object label es el name del object vinculado. |
| **DR-283 Plays At is Stated and in** | Un plays at link se considera que cumple: at is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. |
| **DR-284 Conclusion Count** | El campo «conclusion count» del plays at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «plays at is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-285 Stated Count** | El campo «stated count» del plays at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «plays at is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-286 Name** | Un teaches link: name se calcula como el subject label, seguido de « teaches », seguido de el object label. |
| **DR-287 Teaches is in** | Un teaches link: teaches is in es verdadero cuando el reasoning vinculado es in. |
| **DR-288 Teaches Holds** | Un teaches link se considera que cumple: holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. |
| **DR-289 Teaches is Concluded** | Un teaches link se considera que cumple: is concluded si se cumple todo lo siguiente: el indicador «teaches holds» está activado y el indicador «stated» no está activado. |
| **DR-290 Subject Label** | Un teaches link: subject label es el name del subject vinculado. |
| **DR-291 Object Label** | Un teaches link: object label es el name del object vinculado. |
| **DR-292 Teaches is Stated and in** | Un teaches link se considera que cumple: is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. |
| **DR-293 Conclusion Count** | El campo «conclusion count» del teaches link se determina según la siguiente prioridad:<br>1. 1, si el indicador «teaches is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-294 Stated Count** | El campo «stated count» del teaches link se determina según la siguiente prioridad:<br>1. 1, si el indicador «teaches is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-295 World Now** | Un reasoning: world now se calcula como el número de segundos desde el clock set at hasta la fecha y hora actuales por el clock speed redondeado a 0 decimal(es) segundos después de el clock instant si se cumple todo lo siguiente: el indicador «clock is running» está activado y el clock set at tiene valor, en todos los demás casos el clock instant si el clock instant tiene valor, en todos los demás casos ningún valor. ⚠︎ mecánica <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | Un reasoning: attends links conclusion count es el total de conclusion count entre los attends links relacionados con el reasoning. |
| **DR-297 Attends Links Stated Count** | Un reasoning: attends links stated count es el total de stated count entre los attends links relacionados con el reasoning. |
| **DR-298 Has Home Links Conclusion Count** | Un reasoning: has home links conclusion count es el total de conclusion count entre los has home links relacionados con el reasoning. |
| **DR-299 Has Home Links Stated Count** | Un reasoning: has home links stated count es el total de stated count entre los has home links relacionados con el reasoning. |
| **DR-300 Individuals Conclusion Count** | Un reasoning: individuals conclusion count es el total de conclusion count entre los individuals relacionados con el reasoning. |
| **DR-301 Individuals Contradiction Count** | Un reasoning: individuals contradiction count es el total de contradiction count entre los individuals relacionados con el reasoning. |
| **DR-302 Individuals Stated Count** | Un reasoning: individuals stated count es el total de stated count entre los individuals relacionados con el reasoning. |
| **DR-303 Is Ancestor of Links Conclusion Count** | Un reasoning: is ancestor of links conclusion count es el total de conclusion count entre los is ancestor of links relacionados con el reasoning. |
| **DR-304 Is Ancestor of Links Stated Count** | Un reasoning: is ancestor of links stated count es el total de stated count entre los is ancestor of links relacionados con el reasoning. |
| **DR-305 Is Child At Home of Links Conclusion Count** | Un reasoning: is child at home of links conclusion count es el total de conclusion count entre los is child at home of links relacionados con el reasoning. |
| **DR-306 Is Child At Home of Links Stated Count** | Un reasoning: is child at home of links stated count es el total de stated count entre los is child at home of links relacionados con el reasoning. |
| **DR-307 Is Classmate of Links Conclusion Count** | Un reasoning: is classmate of links conclusion count es el total de conclusion count entre los is classmate of links relacionados con el reasoning. |
| **DR-308 Is Classmate of Links Stated Count** | Un reasoning: is classmate of links stated count es el total de stated count entre los is classmate of links relacionados con el reasoning. |
| **DR-309 Is Friend of Links Conclusion Count** | Un reasoning: is friend of links conclusion count es el total de conclusion count entre los is friend of links relacionados con el reasoning. |
| **DR-310 Is Friend of Links Stated Count** | Un reasoning: is friend of links stated count es el total de stated count entre los is friend of links relacionados con el reasoning. |
| **DR-311 Is Grandparent of Links Conclusion Count** | Un reasoning: is grandparent of links conclusion count es el total de conclusion count entre los is grandparent of links relacionados con el reasoning. |
| **DR-312 Is Grandparent of Links Stated Count** | Un reasoning: is grandparent of links stated count es el total de stated count entre los is grandparent of links relacionados con el reasoning. |
| **DR-313 Is Parent of Links Conclusion Count** | Un reasoning: is parent of links conclusion count es el total de conclusion count entre los is parent of links relacionados con el reasoning. |
| **DR-314 Is Parent of Links Contradiction Count** | Un reasoning: is parent of links contradiction count es el total de contradiction count entre los is parent of links relacionados con el reasoning. |
| **DR-315 Is Parent of Links Stated Count** | Un reasoning: is parent of links stated count es el total de stated count entre los is parent of links relacionados con el reasoning. |
| **DR-316 Is Sibling of Links Conclusion Count** | Un reasoning: is sibling of links conclusion count es el total de conclusion count entre los is sibling of links relacionados con el reasoning. |
| **DR-317 Is Sibling of Links Stated Count** | Un reasoning: is sibling of links stated count es el total de stated count entre los is sibling of links relacionados con el reasoning. |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | Un reasoning: is spouse at home of links conclusion count es el total de conclusion count entre los is spouse at home of links relacionados con el reasoning. |
| **DR-319 Is Spouse At Home of Links Stated Count** | Un reasoning: is spouse at home of links stated count es el total de stated count entre los is spouse at home of links relacionados con el reasoning. |
| **DR-320 Is Spouse of Links Conclusion Count** | Un reasoning: is spouse of links conclusion count es el total de conclusion count entre los is spouse of links relacionados con el reasoning. |
| **DR-321 Is Spouse of Links Stated Count** | Un reasoning: is spouse of links stated count es el total de stated count entre los is spouse of links relacionados con el reasoning. |
| **DR-322 Lives At Links Conclusion Count** | Un reasoning: lives at links conclusion count es el total de conclusion count entre los lives at links relacionados con el reasoning. |
| **DR-323 Lives At Links Stated Count** | Un reasoning: lives at links stated count es el total de stated count entre los lives at links relacionados con el reasoning. |
| **DR-324 Makes Home With Links Conclusion Count** | Un reasoning: makes home with links conclusion count es el total de conclusion count entre los makes home with links relacionados con el reasoning. |
| **DR-325 Makes Home With Links Stated Count** | Un reasoning: makes home with links stated count es el total de stated count entre los makes home with links relacionados con el reasoning. |
| **DR-326 Plays At Links Conclusion Count** | Un reasoning: plays at links conclusion count es el total de conclusion count entre los plays at links relacionados con el reasoning. |
| **DR-327 Plays At Links Stated Count** | Un reasoning: plays at links stated count es el total de stated count entre los plays at links relacionados con el reasoning. |
| **DR-328 Teaches At Links Conclusion Count** | Un reasoning: teaches at links conclusion count es el total de conclusion count entre los teaches at links relacionados con el reasoning. |
| **DR-329 Teaches At Links Stated Count** | Un reasoning: teaches at links stated count es el total de stated count entre los teaches at links relacionados con el reasoning. |
| **DR-330 Teaches Links Conclusion Count** | Un reasoning: teaches links conclusion count es el total de conclusion count entre los teaches links relacionados con el reasoning. |
| **DR-331 Teaches Links Stated Count** | Un reasoning: teaches links stated count es el total de stated count entre los teaches links relacionados con el reasoning. |
| **DR-332 Bandstand Member Count** | Un reasoning: bandstand member count es el número de individuals del reasoning que son bandstand. |
| **DR-333 Big School Member Count** | Un reasoning: big school member count es el número de individuals del reasoning que son big school. |
| **DR-334 Big School Student Member Count** | Un reasoning: big school student member count es el número de individuals del reasoning que son big school student. |
| **DR-335 Building Member Count** | Un reasoning: building member count es el número de individuals del reasoning que son building. |
| **DR-336 Child At Home Member Count** | Un reasoning: child at home member count es el número de individuals del reasoning que son child at home. |
| **DR-337 Empty Building Member Count** | Un reasoning: empty building member count es el número de individuals del reasoning que son empty building. |
| **DR-338 Has No Home Stated Member Count** | Un reasoning: has no home stated member count es el número de individuals del reasoning que son has no home stated. |
| **DR-339 House Member Count** | Un reasoning: house member count es el número de individuals del reasoning que son house. |
| **DR-340 Juggles Member Count** | Un reasoning: juggles member count es el número de individuals del reasoning que son juggles. |
| **DR-341 Not a Parent Member Count** | Un reasoning: not a parent member count es el número de individuals del reasoning que son not a parent. |
| **DR-342 Person Member Count** | Un reasoning: person member count es el número de individuals del reasoning que son person. |
| **DR-343 School Member Count** | Un reasoning: school member count es el número de individuals del reasoning que son school. |
| **DR-344 Student Member Count** | Un reasoning: student member count es el número de individuals del reasoning que son student. |
| **DR-345 Teacher Member Count** | Un reasoning: teacher member count es el número de individuals del reasoning que son teacher. |
| **DR-346 Count of Stated Facts** | Un reasoning: count of stated facts se calcula como el attends links stated count más el has home links stated count más el individuals stated count más el is ancestor of links stated count más el is child at home of links stated count más el is classmate of links stated count más el is friend of links stated count más el is grandparent of links stated count más el is parent of links stated count más el is sibling of links stated count más el is spouse at home of links stated count más el is spouse of links stated count más el lives at links stated count más el makes home with links stated count más el plays at links stated count más el teaches at links stated count más el teaches links stated count. |
| **DR-347 Count of Conclusions** | Un reasoning: count of conclusions se calcula como el attends links conclusion count más el has home links conclusion count más el individuals conclusion count más el is ancestor of links conclusion count más el is child at home of links conclusion count más el is classmate of links conclusion count más el is friend of links conclusion count más el is grandparent of links conclusion count más el is parent of links conclusion count más el is sibling of links conclusion count más el is spouse at home of links conclusion count más el is spouse of links conclusion count más el lives at links conclusion count más el makes home with links conclusion count más el plays at links conclusion count más el teaches at links conclusion count más el teaches links conclusion count. |
| **DR-348 Count of Contradictions** | Un reasoning: count of contradictions se calcula como el individuals contradiction count más el is parent of links contradiction count. |
| **DR-349 Count of Violations** | Un reasoning: count of violations se calcula como 0. |
| **DR-350 Is Consistent** | Un reasoning se considera consistent si se cumple todo lo siguiente: el count of contradictions es 0 y el count of violations es 0. |
| **DR-351 Name** | Un is spouse at home of paths: name se calcula como el path start label, seguido de « is a spouse at home of », seguido de el path end label. |
| **DR-352 Path Start** | Un is spouse at home of paths: path start es el subject del upper vinculado. |
| **DR-353 Path End** | Un is spouse at home of paths: path end es el object del upper vinculado. |
| **DR-354 Upper Holds** | Un is spouse at home of paths: upper holds es verdadero cuando el upper vinculado es un spouse of holds. |
| **DR-355 Meets** | Un is spouse at home of paths se considera que cumple: si el path start no es el path end. |
| **DR-356 Chain is on** | Un is spouse at home of paths: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-357 Start is Has No Home Stated** | Un is spouse at home of paths: start is has no home stated es verdadero cuando el path start vinculado es has no home stated. |
| **DR-358 Holds** | Un is spouse at home of paths se considera que cumple: si se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «start is has no home stated» está activado. |
| **DR-359 Is Spouse At Home of is in** | Un is spouse at home of paths: is spouse at home of is in es verdadero cuando el reasoning vinculado es un spouse at home of is in. |
| **DR-360 Is Spouse At Home of Holds** | Un is spouse at home of paths se considera un spouse at home of holds si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «spouse at home of is in» está activado. |
| **DR-361 Makes Home With is in** | Un is spouse at home of paths: makes home with is in es verdadero cuando el reasoning vinculado es in. |
| **DR-362 Subproperty is on** | Un is spouse at home of paths: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-363 Makes Home With Holds** | Un is spouse at home of paths se considera que cumple: home with holds si se cumple todo lo siguiente: el indicador «holds» está activado; el indicador «spouse at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el path start no es el path end. |
| **DR-364 Path Start Label** | Un is spouse at home of paths: path start label es el subject label del upper vinculado. |
| **DR-365 Path End Label** | Un is spouse at home of paths: path end label es el object label del upper vinculado. |
| **DR-366 Name** | Un is grandparent of paths: name se calcula como el path start label, seguido de « is grandparent of », seguido de el path end label, seguido de « through », seguido de el middle label. |
| **DR-367 Path Start** | Un is grandparent of paths: path start es el subject del upper vinculado. |
| **DR-368 Middle** | Un is grandparent of paths: middle es el object del upper vinculado. |
| **DR-369 Lower Start** | Un is grandparent of paths: lower start es el subject del lower vinculado. |
| **DR-370 Path End** | Un is grandparent of paths: path end es el object del lower vinculado. |
| **DR-371 Upper Holds** | Un is grandparent of paths: upper holds es verdadero cuando el upper vinculado es un parent of holds. |
| **DR-372 Lower Holds** | Un is grandparent of paths: lower holds es verdadero cuando el lower vinculado es un parent of holds. |
| **DR-373 Meets** | Un is grandparent of paths se considera que cumple: si se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. |
| **DR-374 Chain is on** | Un is grandparent of paths: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-375 Holds** | Un is grandparent of paths se considera que cumple: si se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. |
| **DR-376 Is Grandparent of is in** | Un is grandparent of paths: is grandparent of is in es verdadero cuando el reasoning vinculado es un grandparent of is in. |
| **DR-377 Is Grandparent of Holds** | Un is grandparent of paths se considera un grandparent of holds si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «grandparent of is in» está activado. |
| **DR-378 Path Start Label** | Un is grandparent of paths: path start label es el subject label del upper vinculado. |
| **DR-379 Middle Label** | Un is grandparent of paths: middle label es el object label del upper vinculado. |
| **DR-380 Path End Label** | Un is grandparent of paths: path end label es el object label del lower vinculado. |
| **DR-381 Name** | Un is child at home of paths: name se calcula como el path start label, seguido de « is a child at home of », seguido de el path end label. |
| **DR-382 Path Start** | Un is child at home of paths: path start es el object del upper vinculado. |
| **DR-383 Path End** | Un is child at home of paths: path end es el subject del upper vinculado. |
| **DR-384 Upper Holds** | Un is child at home of paths: upper holds es verdadero cuando el upper vinculado es child of holds reversed. |
| **DR-385 Meets** | Un is child at home of paths se considera que cumple: si el path start no es el path end. |
| **DR-386 Chain is on** | Un is child at home of paths: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-387 Start is Child At Home** | Un is child at home of paths: start is child at home es verdadero cuando el path start vinculado es un child at home. |
| **DR-388 Holds** | Un is child at home of paths se considera que cumple: si se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «start is child at home» está activado. |
| **DR-389 Is Child At Home of is in** | Un is child at home of paths: is child at home of is in es verdadero cuando el reasoning vinculado es un child at home of is in. |
| **DR-390 Is Child At Home of Holds** | Un is child at home of paths se considera un child at home of holds si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «child at home of is in» está activado. |
| **DR-391 Makes Home With is in** | Un is child at home of paths: makes home with is in es verdadero cuando el reasoning vinculado es in. |
| **DR-392 Subproperty is on** | Un is child at home of paths: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-393 Makes Home With Holds** | Un is child at home of paths se considera que cumple: home with holds si se cumple todo lo siguiente: el indicador «holds» está activado; el indicador «child at home of is in» está activado; el indicador «makes home with is in» está activado; el indicador «subproperty is on» está activado; y el path start no es el path end. |
| **DR-394 Path Start Label** | Un is child at home of paths: path start label es el object label del upper vinculado. |
| **DR-395 Path End Label** | Un is child at home of paths: path end label es el subject label del upper vinculado. |
| **DR-396 Name** | Un lives at path: name se calcula como el path start label, seguido de « lives at », seguido de el path end label, seguido de « through », seguido de el middle label. |
| **DR-397 Path Start** | Un lives at path: path start es el subject del upper vinculado. |
| **DR-398 Middle** | Un lives at path: middle es el object del upper vinculado. |
| **DR-399 Lower Start** | Un lives at path: lower start es el subject del lower vinculado. |
| **DR-400 Path End** | Un lives at path: path end es el object del lower vinculado. |
| **DR-401 Upper Holds** | Un lives at path: upper holds es verdadero cuando el upper vinculado es makes home with holds. |
| **DR-402 Lower Holds** | Un lives at path: lower holds es verdadero cuando el lower vinculado tiene un home holds. |
| **DR-403 Meets** | Un lives at path se considera que cumple: si se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. |
| **DR-404 Chain is on** | Un lives at path: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-405 Holds** | Un lives at path se considera que cumple: si se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. |
| **DR-406 Lives At is in** | Un lives at path: lives at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-407 Lives At Holds** | Un lives at path se considera que cumple: at holds si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «lives at is in» está activado. |
| **DR-408 Path Start Label** | Un lives at path: path start label es el subject label del upper vinculado. |
| **DR-409 Middle Label** | Un lives at path: middle label es el object label del upper vinculado. |
| **DR-410 Path End Label** | Un lives at path: path end label es el object label del lower vinculado. |
| **DR-411 Name** | Un teaches at path: name se calcula como el path start label, seguido de « teaches at », seguido de el path end label, seguido de « through », seguido de el middle label. |
| **DR-412 Path Start** | Un teaches at path: path start es el subject del upper vinculado. |
| **DR-413 Middle** | Un teaches at path: middle es el object del upper vinculado. |
| **DR-414 Lower Start** | Un teaches at path: lower start es el subject del lower vinculado. |
| **DR-415 Path End** | Un teaches at path: path end es el object del lower vinculado. |
| **DR-416 Upper Holds** | Un teaches at path: upper holds es verdadero cuando el upper vinculado es teaches holds. |
| **DR-417 Lower Holds** | Un teaches at path: lower holds es verdadero cuando el lower vinculado es attends holds. |
| **DR-418 Meets** | Un teaches at path se considera que cumple: si se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. |
| **DR-419 Chain is on** | Un teaches at path: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-420 Holds** | Un teaches at path se considera que cumple: si se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. |
| **DR-421 Teaches At is in** | Un teaches at path: teaches at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-422 Teaches At Holds** | Un teaches at path se considera que cumple: at holds si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «teaches at is in» está activado. |
| **DR-423 Path Start Label** | Un teaches at path: path start label es el subject label del upper vinculado. |
| **DR-424 Middle Label** | Un teaches at path: middle label es el object label del upper vinculado. |
| **DR-425 Path End Label** | Un teaches at path: path end label es el object label del lower vinculado. |

## 5 Trazabilidad al esquema

_La columna de expresión es la definición de la regla en notación Documentación —
la misma lógica que almacena el libro de reglas, escrita para un lector de negocio._

| Elemento del esquema | Tipo | Expresión |
|----------------|------|------------|
| **Individuals.Name** | fórmula | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | búsqueda | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | fórmula | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | búsqueda | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | fórmula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | búsqueda | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | fórmula | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | fórmula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | búsqueda | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | fórmula | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | búsqueda | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | búsqueda | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | fórmula | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | búsqueda | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | fórmula | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | búsqueda | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | fórmula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | búsqueda | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | fórmula | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | búsqueda | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | fórmula | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | fórmula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | búsqueda | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | fórmula | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | agregado | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | agregado | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | agregado | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | agregado | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | agregado | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | agregado | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | agregado | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | agregado | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | agregado | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | fórmula | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | fórmula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | búsqueda | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | fórmula | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | fórmula | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | búsqueda | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | fórmula | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | agregado | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | fórmula | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | fórmula | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | agregado | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | fórmula | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | fórmula | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | fórmula | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | fórmula | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | búsqueda | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | fórmula | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | agregado | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | agregado | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | fórmula | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | búsqueda | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | fórmula | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | búsqueda | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | fórmula | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | búsqueda | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | fórmula | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | fórmula | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | fórmula | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | fórmula | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | fórmula | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | fórmula | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | fórmula | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | fórmula | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | fórmula | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | fórmula | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | búsqueda | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | fórmula | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | fórmula | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | fórmula | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | fórmula | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | fórmula | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | fórmula | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | fórmula | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | fórmula | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | fórmula | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | fórmula | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | fórmula | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | fórmula | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | fórmula | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | búsqueda | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | búsqueda | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | búsqueda | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | fórmula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | fórmula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | búsqueda | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | fórmula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | fórmula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agregado | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | búsqueda | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | fórmula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | fórmula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | fórmula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | fórmula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | fórmula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | fórmula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | búsqueda | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | fórmula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | fórmula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agregado | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | fórmula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | fórmula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | fórmula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | fórmula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | fórmula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | fórmula | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | búsqueda | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | fórmula | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | búsqueda | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | fórmula | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | fórmula | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | fórmula | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | fórmula | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | fórmula | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | búsqueda | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | fórmula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | fórmula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agregado | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | fórmula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | fórmula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | fórmula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | fórmula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | fórmula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | fórmula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | búsqueda | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | fórmula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | búsqueda | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | búsqueda | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | fórmula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | fórmula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | fórmula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | fórmula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | búsqueda | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | fórmula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agregado | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | fórmula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agregado | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | búsqueda | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | fórmula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | fórmula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | fórmula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | fórmula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | búsqueda | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | fórmula | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | agregado | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | fórmula | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | búsqueda | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | fórmula | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | fórmula | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | fórmula | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | fórmula | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | fórmula | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | búsqueda | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | fórmula | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | agregado | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | fórmula | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | búsqueda | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | fórmula | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | fórmula | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | fórmula | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | fórmula | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | fórmula | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | fórmula | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | búsqueda | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | fórmula | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | agregado | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | agregado | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | fórmula | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | fórmula | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | fórmula | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | fórmula | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | fórmula | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | búsqueda | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | fórmula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agregado | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | fórmula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | fórmula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | fórmula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | fórmula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | fórmula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | búsqueda | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | fórmula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | fórmula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agregado | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | fórmula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | fórmula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | fórmula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | fórmula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | fórmula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | fórmula | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | búsqueda | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | fórmula | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | agregado | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | fórmula | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | fórmula | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | fórmula | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | fórmula | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | fórmula | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | búsqueda | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | fórmula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | fórmula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agregado | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | fórmula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | fórmula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | fórmula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | fórmula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | fórmula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | fórmula | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | búsqueda | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | fórmula | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | agregado | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | agregado | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | agregado | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | agregado | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | fórmula | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | agregado | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | búsqueda | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | fórmula | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | fórmula | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | fórmula | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | fórmula | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | fórmula | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | fórmula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | búsqueda | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | fórmula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | fórmula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | fórmula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | fórmula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | fórmula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | fórmula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | búsqueda | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | fórmula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | fórmula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | fórmula | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | fórmula | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | fórmula | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | fórmula | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | agregado | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | agregado | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | agregado | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | agregado | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | agregado | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | agregado | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agregado | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agregado | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agregado | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | agregado | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | agregado | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | agregado | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | agregado | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | agregado | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | agregado | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | agregado | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | agregado | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | agregado | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | agregado | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | agregado | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | agregado | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | agregado | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | agregado | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | agregado | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | agregado | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agregado | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | agregado | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | agregado | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | agregado | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | agregado | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agregado | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agregado | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | agregado | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | agregado | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agregado | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agregado | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | fórmula | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | fórmula | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | fórmula | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | fórmula | `0` |
| **Reasoning.IsConsistent** | fórmula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | fórmula | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | búsqueda | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | búsqueda | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | búsqueda | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | fórmula | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | búsqueda | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | búsqueda | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | fórmula | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | búsqueda | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | fórmula | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | búsqueda | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | búsqueda | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | fórmula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | búsqueda | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | búsqueda | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | búsqueda | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | búsqueda | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | búsqueda | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | búsqueda | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | búsqueda | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | fórmula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | búsqueda | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | búsqueda | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | búsqueda | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | fórmula | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | búsqueda | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | búsqueda | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | búsqueda | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | fórmula | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | búsqueda | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | búsqueda | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | fórmula | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | búsqueda | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | fórmula | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | búsqueda | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | búsqueda | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | fórmula | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | búsqueda | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | búsqueda | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | búsqueda | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | búsqueda | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | búsqueda | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | búsqueda | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | búsqueda | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | fórmula | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | búsqueda | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | búsqueda | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | búsqueda | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | fórmula | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | búsqueda | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | búsqueda | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | búsqueda | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | búsqueda | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | búsqueda | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | búsqueda | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | búsqueda | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | fórmula | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | búsqueda | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | búsqueda | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | búsqueda | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — la notación declarativa de reglas de negocio creada por **Ronald G. Ross**, conforme a las convenciones de **SBVR** — llegará pronto. Mientras tanto, esta página muestra la documentación habitual. [www.RonRoss.info](https://www.RonRoss.info)
