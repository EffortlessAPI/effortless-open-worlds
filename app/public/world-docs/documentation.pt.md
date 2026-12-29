# 📘 Effortless Open Worlds, with a rulebook underneath — Documentação

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Regras de negócio declarativas geradas a partir do livro de regras. Cada
> enunciado expressa uma verdade do domínio de negócio — não é um procedimento
> nem um imperativo. As fórmulas do livro de regras são a única fonte da verdade;
> este documento é a sua leitura em linguagem clara.

## 1 Vocabulário de negócio

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determinado por prioridade: o individual ID se o label está vazio; em todos os outros casos, o label. | _The individual's label, or its id when it has none._ |
| Label | Um atributo definido. | _Its rdfs:label._ |
| Is Stated Bandstand | Um atributo definido. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Um atributo definido. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Um atributo definido. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Um atributo definido. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Um atributo definido. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Um atributo definido. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Um atributo definido. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Um atributo definido. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Um atributo definido. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Um atributo definido. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Um atributo definido. | _hasFavoriteColor._ |
| Has Grade Level | Um atributo definido. | _hasGradeLevel._ |
| Has Role | Um atributo definido. | _hasRole._ |
| House Number | Um atributo definido. | _houseNumber._ |
| Is Juggler | Um atributo definido. | _isJuggler._ |
| On Street | Um atributo definido. | _onStreet._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “bandstand class is in” está ativado e o indicador “stated bandstand” está ativado. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | O número de attends links do individual que satisfazem: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o attends as object count é maior que 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class School is part of the ontology._ |
| Is School | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated school” está ativado ou o indicador “school by domain” está ativado. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | O número de attends links do individual que satisfazem: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o attends as subject count é maior que 0; o has grade level tem valor; ou o has role tem valor. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class Student is part of the ontology._ |
| Is Student | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “student class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated student” está ativado ou o indicador “student by domain” está ativado. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Obtido do reasoning vinculado. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | O número de attends links do individual que satisfazem: holds e são subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “big school class is in” está ativado e tudo o que segue é verdadeiro: o indicador “school” está ativado e o big school count é pelo menos o big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | O número de attends links do individual que satisfazem: holds e são object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “big school student class is in” está ativado e o big school student count é maior que 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “school” está ativado. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class Building is part of the ontology._ |
| Is Building | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “building class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated building” está ativado ou o indicador “building by subclass” está ativado. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “child at home class is in” está ativado e o indicador “stated child at home” está ativado. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “child at home itself” está ativado. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Verdadeiro quando o reasoning vinculado tem um no home stated class is in. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “no home stated class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated has no home stated” está ativado ou o indicador “has no home stated by subclass” está ativado. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | O número de has home links do individual que têm home holds. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | O número de is ancestor of links do individual que são ancestor of holds. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | O número de is friend of links do individual que são friend of holds. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | O número de is parent of links do individual que são parent of holds. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | O número de is sibling of links do individual que são sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | O número de is spouse of links do individual que são spouse of holds. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | O número de is ancestor of links do individual que são ancestor of holds. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | O número de is friend of links do individual que são friend of holds. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | O número de is parent of links do individual que são parent of holds. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o has home as subject count é maior que 0; o is ancestor of as subject count é maior que 0; o is friend of as subject count é maior que 0; o is parent of as subject count é maior que 0; o is sibling of as subject count é maior que 0; o is spouse of as subject count é maior que 0; o is ancestor of as object count é maior que 0; o is friend of as object count é maior que 0; o is parent of as object count é maior que 0; o has favorite color tem valor; ou o is juggler, seguido de uma cadeia vazia tem valor. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “child at home itself” está ativado. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “not a parent class is in” está ativado e o indicador “not a parent by subclass” está ativado. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “has no home stated itself” está ativado; o indicador “not a parent itself” está ativado; ou o indicador “student” está ativado. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class Person is part of the ontology._ |
| Is Person | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “person class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated person” está ativado; o indicador “person by domain” está ativado; ou o indicador “person by subclass” está ativado. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | O número de has home links do individual que têm home holds. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “person” está ativado e o has no home stated count é 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “no home stated class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “has no home stated itself” está ativado ou o indicador “has no home stated by definition” está ativado. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | O número de is parent of links do individual que são parent of holds. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “person” está ativado e o not a parent count é 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “not a parent class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “not a parent itself” está ativado ou o indicador “not a parent by definition” está ativado. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “has no home stated” está ativado e o indicador “not a parent” está ativado. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “child at home class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “child at home itself” está ativado ou o indicador “child at home by definition” está ativado. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | O número de attends links do individual que satisfazem: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “empty building class is in” está ativado e tudo o que segue é verdadeiro: o indicador “building” está ativado e o empty building count é 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | O número de has home links do individual que têm home holds. | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | O número de keeps house at links do individual que satisfazem: house at holds. | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | O número de lives at links do individual que satisfazem: at holds. | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | O número de parent home links do individual que são parent home holds. | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | O número de spouse home links do individual que são spouse home holds. | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o has home as object count é maior que 0; o keeps house at as object count é maior que 0; o lives at as object count é maior que 0; o parent home as object count é maior que 0; o spouse home as object count é maior que 0; o house number tem valor; ou o on street tem valor. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class House is part of the ontology._ |
| Is House | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “house class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated house” está ativado ou o indicador “house by domain” está ativado. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “juggles class is in” está ativado e tudo o que segue é verdadeiro: o is juggler, seguido de uma cadeia vazia tem valor e o is juggler é verdadeiro. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Verdadeiro quando o reasoning vinculado é in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “teacher class is in” está ativado e o indicador “stated teacher” está ativado. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “bandstand” está ativado e o indicador “stated bandstand” não está ativado. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “building” está ativado e o indicador “stated building” não está ativado. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “child at home” está ativado e o indicador “stated child at home” não está ativado. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “has no home stated” está ativado e o indicador “stated has no home stated” não está ativado. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “house” está ativado e o indicador “stated house” não está ativado. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “person” está ativado e o indicador “stated person” não está ativado. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school” está ativado e o indicador “stated school” não está ativado. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “student” está ativado e o indicador “stated student” não está ativado. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “teacher” está ativado e o indicador “stated teacher” não está ativado. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “house” está ativado; e o indicador “person” está ativado. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated bandstand” está ativado e o indicador “bandstand class is in” está ativado. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated building” está ativado e o indicador “building class is in” está ativado. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated child at home” está ativado e o indicador “child at home class is in” está ativado. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated has no home stated” está ativado e o indicador “no home stated class is in” está ativado. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated house” está ativado e o indicador “house class is in” está ativado. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated person” está ativado e o indicador “person class is in” está ativado. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated school” está ativado e o indicador “school class is in” está ativado. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated student” está ativado e o indicador “student class is in” está ativado. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated teacher” está ativado e o indicador “teacher class is in” está ativado. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Calculado como o número das seguintes condições que se verificam: o indicador “bandstand concluded” está ativado; o indicador “big school” está ativado; o indicador “big school student” está ativado; o indicador “building concluded” está ativado; o indicador “child at home concluded” está ativado; o indicador “empty building” está ativado; o indicador “has no home stated concluded” está ativado; o indicador “house concluded” está ativado; o indicador “juggles” está ativado; o indicador “not a parent” está ativado; o indicador “person concluded” está ativado; o indicador “school concluded” está ativado; o indicador “student concluded” está ativado; e o indicador “teacher concluded” está ativado. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinado por prioridade: 1 se o indicador “house and person” está ativado; em todos os outros casos, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculado como o número das seguintes condições que se verificam: o indicador “stated bandstand and in” está ativado; o indicador “stated building and in” está ativado; o indicador “stated child at home and in” está ativado; o indicador “stated has no home stated and in” está ativado; o indicador “stated house and in” está ativado; o indicador “stated person and in” está ativado; o indicador “stated school and in” está ativado; o indicador “stated student and in” está ativado; o indicador “stated teacher and in” está ativado; o has favorite color tem valor; o has grade level tem valor; o has role tem valor; o house number tem valor; o is juggler, seguido de uma cadeia vazia tem valor; e o on street tem valor. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is parent of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Is Stated As Inverse | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Verdadeiro quando o reasoning vinculado é um child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Verdadeiro quando o reasoning vinculado é um parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Verdadeiro quando pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Verdadeiro quando o reasoning vinculado é um ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “ancestor of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “ancestor of is in” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “child of holds reversed” está ativado e o indicador “stated as inverse” não está ativado. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | O número de is spouse of links relacionados a o is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “parent of holds” está ativado; e o is parent of meets is spouse of count é maior que 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | O name do subject vinculado do is parent of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calculado como o número das seguintes condições que se verificam: o indicador “child of is concluded reversed” está ativado e o indicador “parent of is concluded” está ativado. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinado por prioridade: 1 se o indicador “parent of clashes is spouse of” está ativado; em todos os outros casos, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculado como o número das seguintes condições que se verificam: o indicador “child of is stated and in” está ativado e o indicador “parent of is stated and in” está ativado. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is friend of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Verdadeiro quando o reasoning vinculado é um friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “friend of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | O número de is friend of links relacionados a o is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “friend of stated here” está ativado ou o is friend of from is friend of links reversed count é maior que 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “friend of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is friend of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “friend of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “friend of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ has home ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Verdadeiro quando o reasoning vinculado tem um home is in. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “home is in” está ativado. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “home is in” está ativado; o indicador “keeps house at is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “home is in” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “home holds” está ativado e o indicador “stated” não está ativado. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do has home link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do has home link. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “home is in” está ativado. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “home is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “home is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is spouse of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Verdadeiro quando o reasoning vinculado é um spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “spouse of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | O número de is spouse of links relacionados a o is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “spouse of stated here” está ativado ou o is spouse of from is spouse of links reversed count é maior que 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “spouse of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “spouse of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “spouse of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ lives at a parent's home ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | Verdadeiro quando o reasoning vinculado é in. | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent home is in” está ativado. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | O número de parent home paths relacionados a o parent home link. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “parent home stated here” está ativado ou o parent home from parent home paths count é maior que 0. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “lives at is in” está ativado; o indicador “parent home is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “parent home holds” está ativado e o indicador “stated” não está ativado. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do parent home link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do parent home link. | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent home is in” está ativado. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “parent home is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “parent home is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ lives at their spouse's home ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | Verdadeiro quando o reasoning vinculado é in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse home is in” está ativado. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | O número de spouse home paths relacionados a o spouse home link. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “spouse home stated here” está ativado ou o spouse home from spouse home paths count é maior que 0. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “keeps house at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “spouse home holds” está ativado e o indicador “stated” não está ativado. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do spouse home link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do spouse home link. | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse home is in” está ativado. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “spouse home is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “spouse home is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ attends ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Verdadeiro quando o reasoning vinculado é in. | _Whether attends is part of the ontology._ |
| Attends Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Verdadeiro quando o subject vinculado é um student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Verdadeiro quando o object vinculado é um big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “attends holds” está ativado e o indicador “stated” não está ativado. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do attends link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “attends is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “attends is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is ancestor of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Verdadeiro quando o reasoning vinculado é um ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | O número de is parent of links relacionados a o is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “ancestor of stated here” está ativado ou o is ancestor of from is parent of links count é maior que 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Um atributo definido. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | O número de vw is ancestor of links closure where holds directly relacionados a o is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “holds directly” está ativado ou tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado e o is ancestor of reach count é maior que 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “ancestor of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “ancestor of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “ancestor of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ keeps house at ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “keeps house at is in” está ativado. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | O número de has home links relacionados a o keeps house at link. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | O número de spouse home links relacionados a o keeps house at link. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | O número de spouse home paths relacionados a o keeps house at link. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “keeps house at stated here” está ativado; o keeps house at from has home links count é maior que 0; o keeps house at from spouse home links count é maior que 0; ou o keeps house at from spouse home paths count é maior que 0. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “keeps house at holds” está ativado e o indicador “stated” não está ativado. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do keeps house at link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do keeps house at link. | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “keeps house at is in” está ativado. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “keeps house at is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “keeps house at is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is grandparent of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Verdadeiro quando o reasoning vinculado é um grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | O número de is grandparent of paths relacionados a o is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “grandparent of stated here” está ativado ou o is grandparent of from is grandparent of paths count é maior que 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “grandparent of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “grandparent of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “grandparent of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is sibling of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Verdadeiro quando o reasoning vinculado é um sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “sibling of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | O número de is sibling of links relacionados a o is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “sibling of stated here” está ativado ou o is sibling of from is sibling of links reversed count é maior que 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “sibling of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “sibling of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “sibling of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ lives at ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “lives at is in” está ativado. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | O número de has home links relacionados a o lives at link. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | O número de keeps house at links relacionados a o lives at link. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | O número de parent home links relacionados a o lives at link. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | O número de parent home paths relacionados a o lives at link. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | O número de spouse home links relacionados a o lives at link. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | O número de spouse home paths relacionados a o lives at link. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “lives at stated here” está ativado; o lives at from has home links count é maior que 0; o lives at from keeps house at links count é maior que 0; o lives at from parent home links count é maior que 0; o lives at from parent home paths count é maior que 0; o lives at from spouse home links count é maior que 0; ou o lives at from spouse home paths count é maior que 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “lives at holds” está ativado e o indicador “stated” não está ativado. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do lives at link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do lives at link. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “lives at is in” está ativado. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “lives at is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “lives at is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ teaches at ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches at is in” está ativado. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | O número de teaches at paths relacionados a o teaches at link. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “teaches at stated here” está ativado ou o teaches at from teaches at paths count é maior que 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “teaches at holds” está ativado e o indicador “stated” não está ativado. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do teaches at link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do teaches at link. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches at is in” está ativado. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “teaches at is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “teaches at is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is classmate of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Verdadeiro quando o reasoning vinculado é um classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “classmate of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | O número de is classmate of links relacionados a o is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “classmate of stated here” está ativado ou o is classmate of from is classmate of links reversed count é maior que 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “classmate of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “classmate of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “classmate of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ plays at ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “plays at holds” está ativado e o indicador “stated” não está ativado. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do plays at link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “plays at is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “plays at is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ teaches ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Um atributo definido. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Verdadeiro quando o reasoning vinculado é in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “teaches holds” está ativado e o indicador “stated” não está ativado. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do teaches link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “teaches is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “teaches is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Table** | Um ERB table é identificado pelo seu table name. | — |
| Table Name | Um atributo definido. | — |
| Ontology Role | Um atributo definido. | — |
| Ontology Label | Um atributo definido. | — |
| Rdfs Label | Um atributo definido. | — |
| Subject Field | Um atributo definido. | — |
| Object Field | Um atributo definido. | — |
| Value Field | Um atributo definido. | — |
| Stated Field | Um atributo definido. | — |
| Inverse Label | Um atributo definido. | — |
| Inverse Rdfs Label | Um atributo definido. | — |
| Inverse Stated Field | Um atributo definido. | — |
| Is Symmetric | Um atributo definido. | — |
| Is Transitive | Um atributo definido. | — |
| Is Functional | Um atributo definido. | — |
| Is Irreflexive | Um atributo definido. | — |
| Is Asymmetric | Um atributo definido. | — |
| Sub Property of | Um atributo definido. | — |
| Disjoint With | Um atributo definido. | — |
| Chain of | Um atributo definido. | — |
| Chain From | Um atributo definido. | — |
| Domain Class | Um atributo definido. | — |
| Range Class | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Field** | Um ERB field é identificado pelo seu ERB table. | — |
| ERB Table | Um atributo definido. | — |
| Field Name | Um atributo definido. | — |
| Ontology Role | Um atributo definido. | — |
| Ontology Label | Um atributo definido. | — |
| Type of | Um atributo definido. | — |
| Rdfs Label | Um atributo definido. | — |
| Disjoint Classes | Um atributo definido. | — |
| Rows are Distinct | Um atributo definido. | — |
| Is Functional | Um atributo definido. | — |
| Is Symmetric | Um atributo definido. | — |
| Is Transitive | Um atributo definido. | — |
| Is Irreflexive | Um atributo definido. | — |
| Is Asymmetric | Um atributo definido. | — |
| Sub Property of | Um atributo definido. | — |
| Disjoint With | Um atributo definido. | — |
| Domain Class | Um atributo definido. | — |
| Range Class | Um atributo definido. | — |
| Intersection of | Um atributo definido. | — |
| On Property | Um atributo definido. | — |
| On Inverse | Um atributo definido. | — |
| Has Value | Um atributo definido. | — |
| Some Values From | Um atributo definido. | — |
| Min Count | Um atributo definido. | — |
| On Class | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Um atributo definido. | — |
| Predicate | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Object is Literal | Um atributo definido. | — |
| Datatype | Um atributo definido. | — |
| Turtle | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary** | Um vocabulary é identificado pelo seu label. | — |
| Label | Um atributo definido. | — |
| Namespace | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | Um vocabulary link é identificado pelo seu thing. | — |
| Thing | Um atributo definido. | — |
| Property | Um atributo definido. | — |
| Relation | Um atributo definido. | — |
| Vocabulary | Um atributo definido. | — |
| Local Name | Um atributo definido. | — |
| Outside Label | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Um atributo definido. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Um atributo definido. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Um atributo definido. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Um atributo definido. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Um atributo definido. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Um atributo definido. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Um atributo definido. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Um atributo definido. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Um atributo definido. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Um atributo definido. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Um atributo definido. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Um atributo definido. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Um atributo definido. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Um atributo definido. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Um atributo definido. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Um atributo definido. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Um atributo definido. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Um atributo definido. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | Um atributo definido. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Um atributo definido. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | Um atributo definido. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Um atributo definido. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | Um atributo definido. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Um atributo definido. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Um atributo definido. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Um atributo definido. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Um atributo definido. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Um atributo definido. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Um atributo definido. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Um atributo definido. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Um atributo definido. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Um atributo definido. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Um atributo definido. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Um atributo definido. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Um atributo definido. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Um atributo definido. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Um atributo definido. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Um atributo definido. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Um atributo definido. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Um atributo definido. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Um atributo definido. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Um atributo definido. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Um atributo definido. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Calculado como o número de segundos de o clock set at até a data e hora atuais vezes o clock speed arredondado para 0 casa(s) decimal(is) segundos depois de o clock instant se tudo o que segue é verdadeiro: o indicador “clock is running” está ativado e o clock set at tem valor, em todos os outros casos o clock instant se o clock instant tem valor, em todos os outros casos nenhum valor. ⚠︎ mecânica <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Um atributo definido. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | O total de conclusion count entre os attends links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | O total de stated count entre os attends links relacionados a o reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | O total de conclusion count entre os has home links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | O total de stated count entre os has home links relacionados a o reasoning. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | O total de conclusion count entre os individuals relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | O total de contradiction count entre os individuals relacionados a o reasoning. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | O total de stated count entre os individuals relacionados a o reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | O total de conclusion count entre os is ancestor of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | O total de stated count entre os is ancestor of links relacionados a o reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | O total de conclusion count entre os is classmate of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | O total de stated count entre os is classmate of links relacionados a o reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | O total de conclusion count entre os is friend of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | O total de stated count entre os is friend of links relacionados a o reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | O total de conclusion count entre os is grandparent of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | O total de stated count entre os is grandparent of links relacionados a o reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | O total de conclusion count entre os is parent of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | O total de contradiction count entre os is parent of links relacionados a o reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | O total de stated count entre os is parent of links relacionados a o reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | O total de conclusion count entre os is sibling of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | O total de stated count entre os is sibling of links relacionados a o reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | O total de conclusion count entre os is spouse of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | O total de stated count entre os is spouse of links relacionados a o reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | O total de conclusion count entre os keeps house at links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | O total de stated count entre os keeps house at links relacionados a o reasoning. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | O total de conclusion count entre os lives at links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | O total de stated count entre os lives at links relacionados a o reasoning. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | O total de conclusion count entre os parent home links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | O total de stated count entre os parent home links relacionados a o reasoning. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | O total de conclusion count entre os plays at links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | O total de stated count entre os plays at links relacionados a o reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | O total de conclusion count entre os spouse home links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | O total de stated count entre os spouse home links relacionados a o reasoning. | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | O total de conclusion count entre os teaches at links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | O total de stated count entre os teaches at links relacionados a o reasoning. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | O total de conclusion count entre os teaches links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | O total de stated count entre os teaches links relacionados a o reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | O número de individuals do reasoning que são bandstand. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | O número de individuals do reasoning que são big school. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | O número de individuals do reasoning que são big school student. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | O número de individuals do reasoning que são building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | O número de individuals do reasoning que são child at home. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | O número de individuals do reasoning que são empty building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | O número de individuals do reasoning que são has no home stated. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | O número de individuals do reasoning que são house. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | O número de individuals do reasoning que são juggles. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | O número de individuals do reasoning que são not a parent. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | O número de individuals do reasoning que são person. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | O número de individuals do reasoning que são school. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | O número de individuals do reasoning que são student. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | O número de individuals do reasoning que são teacher. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Calculado como o attends links stated count mais o has home links stated count mais o individuals stated count mais o is ancestor of links stated count mais o is classmate of links stated count mais o is friend of links stated count mais o is grandparent of links stated count mais o is parent of links stated count mais o is sibling of links stated count mais o is spouse of links stated count mais o keeps house at links stated count mais o lives at links stated count mais o parent home links stated count mais o plays at links stated count mais o spouse home links stated count mais o teaches at links stated count mais o teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calculado como o attends links conclusion count mais o has home links conclusion count mais o individuals conclusion count mais o is ancestor of links conclusion count mais o is classmate of links conclusion count mais o is friend of links conclusion count mais o is grandparent of links conclusion count mais o is parent of links conclusion count mais o is sibling of links conclusion count mais o is spouse of links conclusion count mais o keeps house at links conclusion count mais o lives at links conclusion count mais o parent home links conclusion count mais o plays at links conclusion count mais o spouse home links conclusion count mais o teaches at links conclusion count mais o teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Calculado como o individuals contradiction count mais o is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calculado como 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Verdadeiro quando tudo o que segue é verdadeiro: o count of contradictions é 0 e o count of violations é 0. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | Calculado como 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>Dados de exemplo</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-29T06:58:14+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calculado como o path start label, seguido de “ is grandparent of ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. | _The row in words._ |
| Upper | Um atributo definido. | _The row that makes isParentOf true._ |
| Lower | Um atributo definido. | _The row that makes isParentOf true._ |
| Path Start | O subject do upper vinculado do is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | O object do upper vinculado do is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | O subject do lower vinculado do is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | O object do lower vinculado do is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Verdadeiro quando o upper vinculado é um parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Verdadeiro quando o lower vinculado é um parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadeiro quando tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Verdadeiro quando o reasoning vinculado é um grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “grandparent of is in” está ativado. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | O subject label do upper vinculado do is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | O object label do upper vinculado do is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | O object label do lower vinculado do is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | Calculado como o path start label, seguido de “ lives at their spouse's home ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. | _The row in words._ |
| Upper | Um atributo definido. | _The row that makes isSpouseOf true._ |
| Lower | Um atributo definido. | _The row that makes hasHome true._ |
| Path Start | O subject do upper vinculado do spouse home path. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | O object do upper vinculado do spouse home path. | _Where the isSpouseOf fact ends._ |
| Lower Start | O subject do lower vinculado do spouse home path. | _Where the hasHome fact begins._ |
| Path End | O object do lower vinculado do spouse home path. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Verdadeiro quando o upper vinculado é um spouse of holds. | _Whether the isSpouseOf fact holds._ |
| Lower Holds | Verdadeiro quando o lower vinculado tem um home holds. | _Whether the hasHome fact holds._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadeiro quando tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Verdadeiro quando o path start vinculado é has no home stated. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; o indicador “lower holds” está ativado; e o indicador “start is has no home stated” está ativado. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | Verdadeiro quando o reasoning vinculado é in. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “spouse home is in” está ativado. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado; o indicador “keeps house at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o path start não é o path end. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o path start não é o path end. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | O subject label do upper vinculado do spouse home path. | _The name of the individual the path begins at._ |
| Middle Label | O object label do upper vinculado do spouse home path. | _The name of the individual the path passes through._ |
| Path End Label | O object label do lower vinculado do spouse home path. | _The name of the individual the path ends at._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | Calculado como o path start label, seguido de “ lives at a parent's home ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. | _The row in words._ |
| Upper | Um atributo definido. | _The row that makes isChildOf true._ |
| Lower | Um atributo definido. | _The row that makes keepsHouseAt true._ |
| Path Start | O object do upper vinculado do parent home path. | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | O subject do upper vinculado do parent home path. | _Where the isChildOf fact ends._ |
| Lower Start | O subject do lower vinculado do parent home path. | _Where the keepsHouseAt fact begins._ |
| Path End | O object do lower vinculado do parent home path. | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | Verdadeiro quando o upper vinculado é child of holds reversed. | _Whether the isChildOf fact holds._ |
| Lower Holds | Verdadeiro quando o lower vinculado é keeps house at holds. | _Whether the keepsHouseAt fact holds._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadeiro quando tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Verdadeiro quando o path start vinculado é um child at home. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; o indicador “lower holds” está ativado; e o indicador “start is child at home” está ativado. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | Verdadeiro quando o reasoning vinculado é in. | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “parent home is in” está ativado. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado; o indicador “lives at is in” está ativado; o indicador “parent home is in” está ativado; o indicador “subproperty is on” está ativado; e o path start não é o path end. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | O object label do upper vinculado do parent home path. | _The name of the individual the path begins at._ |
| Middle Label | O subject label do upper vinculado do parent home path. | _The name of the individual the path passes through._ |
| Path End Label | O object label do lower vinculado do parent home path. | _The name of the individual the path ends at._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Calculado como o path start label, seguido de “ teaches at ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. | _The row in words._ |
| Upper | Um atributo definido. | _The row that makes teaches true._ |
| Lower | Um atributo definido. | _The row that makes attends true._ |
| Path Start | O subject do upper vinculado do teaches at path. | _Where the path begins: who the teaches fact is said of._ |
| Middle | O object do upper vinculado do teaches at path. | _Where the teaches fact ends._ |
| Lower Start | O subject do lower vinculado do teaches at path. | _Where the attends fact begins._ |
| Path End | O object do lower vinculado do teaches at path. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Verdadeiro quando o upper vinculado é teaches holds. | _Whether the teaches fact holds._ |
| Lower Holds | Verdadeiro quando o lower vinculado é attends holds. | _Whether the attends fact holds._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadeiro quando tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “teaches at is in” está ativado. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | O subject label do upper vinculado do teaches at path. | _The name of the individual the path begins at._ |
| Middle Label | O object label do upper vinculado do teaches at path. | _The name of the individual the path passes through._ |
| Path End Label | O object label do lower vinculado do teaches at path. | _The name of the individual the path ends at._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Um atributo definido. | _link (a property's fact) or class (a membership)._ |
| Term | Um atributo definido. | _The property or the class._ |
| Words | Um atributo definido. | _The term in words: its label where the ontology gives one._ |
| Table Name | Um atributo definido. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Um atributo definido. | _The field holding who the fact is said of._ |
| Object Field | Um atributo definido. | _The field holding what it links to; none for a class._ |
| Holds Field | Um atributo definido. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Um atributo definido. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Um atributo definido. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Um atributo definido. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Dados de exemplo</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Um atributo definido. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | Um atributo definido. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Um atributo definido. | _The table whose rows can fail it._ |
| Subject Field | Um atributo definido. | _The field holding the first individual._ |
| Object Field | Um atributo definido. | _The field holding the second; none for classes._ |
| Flag Field | Um atributo definido. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Dados de exemplo</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | Um atributo definido. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | Um atributo definido. | _The class._ |
| Terms | Um atributo definido. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | Um atributo definido. | _The table whose rows say it._ |
| Flag Field | Um atributo definido. | _The yes/no field that is TRUE on a row that says it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Um atributo definido. | _What it says._ |
| Why | Um atributo definido. | _Why no formula reads it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Um atributo definido. | _The class in words._ |
| Intersection of | Um atributo definido. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Um atributo definido. | _The property the definition asks about._ |
| On Inverse | Um atributo definido. | _TRUE when the property is read backwards._ |
| Has Value | Um atributo definido. | _The value, or the individual, the property must have._ |
| Some Values From | Um atributo definido. | _The class at least one of the property's values must be of._ |
| Min Count | Um atributo definido. | _The least number of the property's values._ |
| Min Count From | Um atributo definido. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Um atributo definido. | _The class the counted values must be of._ |
| Max Count | Um atributo definido. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Um atributo definido. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Um atributo definido. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Um atributo definido. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Um atributo definido. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Um atributo definido. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | Um atributo definido. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | Um atributo definido. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>Dados de exemplo</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 Tipos de fatos

- um **is parent of links** pode referenciar um **individual**
- um **is friend of links** pode referenciar um **individual**
- um **has home link** pode referenciar um **individual**
- um **is spouse of links** pode referenciar um **individual**
- um **parent home link** pode referenciar um **individual**
- um **spouse home link** pode referenciar um **individual**
- um **attends link** pode referenciar um **individual**
- um **is ancestor of links** pode referenciar um **individual**
- um **keeps house at link** pode referenciar um **individual**
- um **is grandparent of links** pode referenciar um **individual**
- um **is sibling of links** pode referenciar um **individual**
- um **lives at link** pode referenciar um **individual**
- um **teaches at link** pode referenciar um **individual**
- um **is classmate of links** pode referenciar um **individual**
- um **plays at link** pode referenciar um **individual**
- um **teaches link** pode referenciar um **individual**
- um **is grandparent of paths** pode referenciar um **is parent of links**
- um **spouse home path** pode referenciar um **is spouse of links**
- um **spouse home path** pode referenciar um **has home link**
- um **parent home path** pode referenciar um **is parent of links**
- um **parent home path** pode referenciar um **keeps house at link**
- um **teaches at path** pode referenciar um **teaches link**
- um **teaches at path** pode referenciar um **attends link**

## 2b Regras de alcançabilidade

_Uma regra de alcançabilidade é um fecho transitivo: relações que valem não só
diretamente, mas por qualquer cadeia da mesma relação. As arestas afirmadas são a
única fonte da verdade; as inferidas são suas consequências necessárias._

- **Is Ancestor of Closure** — um is ancestor of links é alcançável a partir de outro pela relação **is ancestor of**
  quando o segundo pode ser alcançado a partir do primeiro seguindo uma ou mais arestas **is ancestor of**
  (do seu subject para o seu object), seja afirmada diretamente ou alcançada transitivamente.
  - Uma aresta é **afirmada** quando existe diretamente em is ancestor of links; é **inferida**
    quando nenhuma aresta direta a enuncia, mas ela decorre de uma cadeia de arestas afirmadas.
  - A **distância em saltos** de um par alcançável é o comprimento da cadeia mais curta
    (1 para uma aresta afirmada diretamente).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Regras operativas

_Ainda não há regras operativas. Campos obrigatórios e chaves estrangeiras implicam
automaticamente regras `deve` estruturais; para declarar obrigações semânticas
(`deve` / `não deve` / `deveria`), adicione uma tabela **Constraints** cujas linhas
apontem para campos booleanos calculados. Consulte o README da ferramenta._

## 4 Regras definidoras

_Todos os enunciados expressam verdades do domínio de negócio; não são procedimentos
nem imperativos. Evita-se «se e somente se» em favor de «somente se», para que uma
necessidade unidirecional não seja confundida com uma equivalência. Uma marca
**⚠︎ mecânica** sinaliza uma regra cuja redação determinista é fiel mas
dura — um sinal para uma reescrita opcional, não um defeito._

| ID | Regra declarativa |
|----|------------------|
| **DR-1 Name** | O campo “name” do individual é determinado pela seguinte prioridade:<br>1. o individual ID, se o label está vazio;<br>2. em todos os outros casos, o label. |
| **DR-2 Bandstand Class is in** | Um individual: bandstand class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-3 Is Bandstand** | Um individual é considerado um bandstand se tudo o que segue é verdadeiro: o indicador “bandstand class is in” está ativado e o indicador “stated bandstand” está ativado. |
| **DR-4 Attends As Object Count** | Um individual: attends as object count é o número de attends links do individual que satisfazem: holds. |
| **DR-5 Domain Range is on** | Um individual: domain range is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-6 Is School by Domain** | Um individual é considerado um school by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o attends as object count é maior que 0. |
| **DR-7 School Class is in** | Um individual: school class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-8 Is School** | Um individual é considerado um school se tudo o que segue é verdadeiro: o indicador “school class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated school” está ativado ou o indicador “school by domain” está ativado. |
| **DR-9 Attends As Subject Count** | Um individual: attends as subject count é o número de attends links do individual que satisfazem: holds. |
| **DR-10 Is Student by Domain** | Um individual é considerado um student by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o attends as subject count é maior que 0; o has grade level tem valor; ou o has role tem valor. |
| **DR-11 Student Class is in** | Um individual: student class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-12 Is Student** | Um individual é considerado um student se tudo o que segue é verdadeiro: o indicador “student class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated student” está ativado ou o indicador “student by domain” está ativado. |
| **DR-13 Big School Min Size** | Um individual: big school min size — obtido do reasoning vinculado. |
| **DR-14 Big School Count** | Um individual: big school count é o número de attends links do individual que satisfazem: holds e são subject is student. |
| **DR-15 Big School Class is in** | Um individual: big school class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-16 Is Big School** | Um individual é considerado um big school se tudo o que segue é verdadeiro: o indicador “big school class is in” está ativado e tudo o que segue é verdadeiro: o indicador “school” está ativado e o big school count é pelo menos o big school min size. |
| **DR-17 Big School Student Count** | Um individual: big school student count é o número de attends links do individual que satisfazem: holds e são object is big school. |
| **DR-18 Big School Student Class is in** | Um individual: big school student class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-19 Is Big School Student** | Um individual é considerado um big school student se tudo o que segue é verdadeiro: o indicador “big school student class is in” está ativado e o big school student count é maior que 0. |
| **DR-20 Subclass is on** | Um individual: subclass is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-21 Is Building by Subclass** | Um individual é considerado um building by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “school” está ativado. |
| **DR-22 Building Class is in** | Um individual: building class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-23 Is Building** | Um individual é considerado building se tudo o que segue é verdadeiro: o indicador “building class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated building” está ativado ou o indicador “building by subclass” está ativado. |
| **DR-24 Child At Home Class is in** | Um individual: child at home class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-25 Is Child At Home Itself** | Um individual é considerado um child at home itself se tudo o que segue é verdadeiro: o indicador “child at home class is in” está ativado e o indicador “stated child at home” está ativado. |
| **DR-26 Is Has No Home Stated by Subclass** | Um individual é considerado um has no home stated by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “child at home itself” está ativado. |
| **DR-27 Has No Home Stated Class is in** | Um individual: has no home stated class is in é verdadeiro quando o reasoning vinculado tem um no home stated class is in. |
| **DR-28 Is Has No Home Stated Itself** | Um individual é considerado um has no home stated itself se tudo o que segue é verdadeiro: o indicador “no home stated class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated has no home stated” está ativado ou o indicador “has no home stated by subclass” está ativado. |
| **DR-29 Has Home As Subject Count** | Um individual: has home as subject count é o número de has home links do individual que têm home holds. |
| **DR-30 Is Ancestor of As Subject Count** | Um individual: is ancestor of as subject count é o número de is ancestor of links do individual que são ancestor of holds. |
| **DR-31 Is Friend of As Subject Count** | Um individual: is friend of as subject count é o número de is friend of links do individual que são friend of holds. |
| **DR-32 Is Parent of As Subject Count** | Um individual: is parent of as subject count é o número de is parent of links do individual que são parent of holds. |
| **DR-33 Is Sibling of As Subject Count** | Um individual: is sibling of as subject count é o número de is sibling of links do individual que são sibling of holds. |
| **DR-34 Is Spouse of As Subject Count** | Um individual: is spouse of as subject count é o número de is spouse of links do individual que são spouse of holds. |
| **DR-35 Is Ancestor of As Object Count** | Um individual: is ancestor of as object count é o número de is ancestor of links do individual que são ancestor of holds. |
| **DR-36 Is Friend of As Object Count** | Um individual: is friend of as object count é o número de is friend of links do individual que são friend of holds. |
| **DR-37 Is Parent of As Object Count** | Um individual: is parent of as object count é o número de is parent of links do individual que são parent of holds. |
| **DR-38 Is Person by Domain** | Um individual é considerado um person by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o has home as subject count é maior que 0; o is ancestor of as subject count é maior que 0; o is friend of as subject count é maior que 0; o is parent of as subject count é maior que 0; o is sibling of as subject count é maior que 0; o is spouse of as subject count é maior que 0; o is ancestor of as object count é maior que 0; o is friend of as object count é maior que 0; o is parent of as object count é maior que 0; o has favorite color tem valor; ou o is juggler, seguido de uma cadeia vazia tem valor. |
| **DR-39 Is Not a Parent by Subclass** | Um individual é considerado um not a parent by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “child at home itself” está ativado. |
| **DR-40 Not a Parent Class is in** | Um individual: not a parent class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-41 Is Not a Parent Itself** | Um individual é considerado um not a parent itself se tudo o que segue é verdadeiro: o indicador “not a parent class is in” está ativado e o indicador “not a parent by subclass” está ativado. |
| **DR-42 Is Person by Subclass** | Um individual é considerado um person by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “has no home stated itself” está ativado; o indicador “not a parent itself” está ativado; ou o indicador “student” está ativado. |
| **DR-43 Person Class is in** | Um individual: person class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-44 Is Person** | Um individual é considerado um person se tudo o que segue é verdadeiro: o indicador “person class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated person” está ativado; o indicador “person by domain” está ativado; ou o indicador “person by subclass” está ativado. |
| **DR-45 Has No Home Stated Count** | Um individual: has no home stated count é o número de has home links do individual que têm home holds. |
| **DR-46 Is Has No Home Stated by Definition** | Um individual é considerado um has no home stated by definition se tudo o que segue é verdadeiro: o indicador “person” está ativado e o has no home stated count é 0. |
| **DR-47 Is Has No Home Stated** | Um individual é considerado has no home stated se tudo o que segue é verdadeiro: o indicador “no home stated class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “has no home stated itself” está ativado ou o indicador “has no home stated by definition” está ativado. |
| **DR-48 Not a Parent Count** | Um individual: not a parent count é o número de is parent of links do individual que são parent of holds. |
| **DR-49 Is Not a Parent by Definition** | Um individual é considerado um not a parent by definition se tudo o que segue é verdadeiro: o indicador “person” está ativado e o not a parent count é 0. |
| **DR-50 Is Not a Parent** | Um individual é considerado um not a parent se tudo o que segue é verdadeiro: o indicador “not a parent class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “not a parent itself” está ativado ou o indicador “not a parent by definition” está ativado. |
| **DR-51 Is Child At Home by Definition** | Um individual é considerado um child at home by definition se tudo o que segue é verdadeiro: o indicador “has no home stated” está ativado e o indicador “not a parent” está ativado. |
| **DR-52 Is Child At Home** | Um individual é considerado um child at home se tudo o que segue é verdadeiro: o indicador “child at home class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “child at home itself” está ativado ou o indicador “child at home by definition” está ativado. |
| **DR-53 Empty Building Count** | Um individual: empty building count é o número de attends links do individual que satisfazem: holds. |
| **DR-54 Empty Building Class is in** | Um individual: empty building class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-55 Is Empty Building** | Um individual é considerado empty building se tudo o que segue é verdadeiro: o indicador “empty building class is in” está ativado e tudo o que segue é verdadeiro: o indicador “building” está ativado e o empty building count é 0. |
| **DR-56 Has Home As Object Count** | Um individual: has home as object count é o número de has home links do individual que têm home holds. |
| **DR-57 Keeps House At As Object Count** | Um individual: keeps house at as object count é o número de keeps house at links do individual que satisfazem: house at holds. |
| **DR-58 Lives At As Object Count** | Um individual: lives at as object count é o número de lives at links do individual que satisfazem: at holds. |
| **DR-59 Parent Home As Object Count** | Um individual: parent home as object count é o número de parent home links do individual que são parent home holds. |
| **DR-60 Spouse Home As Object Count** | Um individual: spouse home as object count é o número de spouse home links do individual que são spouse home holds. |
| **DR-61 Is House by Domain** | Um individual é considerado um house by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o has home as object count é maior que 0; o keeps house at as object count é maior que 0; o lives at as object count é maior que 0; o parent home as object count é maior que 0; o spouse home as object count é maior que 0; o house number tem valor; ou o on street tem valor. |
| **DR-62 House Class is in** | Um individual: house class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-63 Is House** | Um individual é considerado um house se tudo o que segue é verdadeiro: o indicador “house class is in” está ativado e pelo menos uma das seguintes é verdadeira: o indicador “stated house” está ativado ou o indicador “house by domain” está ativado. |
| **DR-64 Juggles Class is in** | Um individual: juggles class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-65 Is Juggles** | Um individual é considerado um juggles se tudo o que segue é verdadeiro: o indicador “juggles class is in” está ativado e tudo o que segue é verdadeiro: o is juggler, seguido de uma cadeia vazia tem valor e o is juggler é verdadeiro. |
| **DR-66 Teacher Class is in** | Um individual: teacher class is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-67 Is Teacher** | Um individual é considerado um teacher se tudo o que segue é verdadeiro: o indicador “teacher class is in” está ativado e o indicador “stated teacher” está ativado. |
| **DR-68 Is Bandstand Concluded** | Um individual é considerado bandstand concluded se tudo o que segue é verdadeiro: o indicador “bandstand” está ativado e o indicador “stated bandstand” não está ativado. |
| **DR-69 Is Building Concluded** | Um individual é considerado building concluded se tudo o que segue é verdadeiro: o indicador “building” está ativado e o indicador “stated building” não está ativado. |
| **DR-70 Is Child At Home Concluded** | Um individual é considerado child at home concluded se tudo o que segue é verdadeiro: o indicador “child at home” está ativado e o indicador “stated child at home” não está ativado. |
| **DR-71 Is Has No Home Stated Concluded** | Um individual é considerado has no home stated concluded se tudo o que segue é verdadeiro: o indicador “has no home stated” está ativado e o indicador “stated has no home stated” não está ativado. |
| **DR-72 Is House Concluded** | Um individual é considerado house concluded se tudo o que segue é verdadeiro: o indicador “house” está ativado e o indicador “stated house” não está ativado. |
| **DR-73 Is Person Concluded** | Um individual é considerado person concluded se tudo o que segue é verdadeiro: o indicador “person” está ativado e o indicador “stated person” não está ativado. |
| **DR-74 Is School Concluded** | Um individual é considerado school concluded se tudo o que segue é verdadeiro: o indicador “school” está ativado e o indicador “stated school” não está ativado. |
| **DR-75 Is Student Concluded** | Um individual é considerado student concluded se tudo o que segue é verdadeiro: o indicador “student” está ativado e o indicador “stated student” não está ativado. |
| **DR-76 Is Teacher Concluded** | Um individual é considerado teacher concluded se tudo o que segue é verdadeiro: o indicador “teacher” está ativado e o indicador “stated teacher” não está ativado. |
| **DR-77 Disjoint is on** | Um individual: disjoint is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-78 Is House and Person** | Um individual é considerado um house and person se tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “house” está ativado; e o indicador “person” está ativado. |
| **DR-79 Is Stated Bandstand and in** | Um individual é considerado um stated bandstand and in se tudo o que segue é verdadeiro: o indicador “stated bandstand” está ativado e o indicador “bandstand class is in” está ativado. |
| **DR-80 Is Stated Building and in** | Um individual é considerado um stated building and in se tudo o que segue é verdadeiro: o indicador “stated building” está ativado e o indicador “building class is in” está ativado. |
| **DR-81 Is Stated Child At Home and in** | Um individual é considerado um stated child at home and in se tudo o que segue é verdadeiro: o indicador “stated child at home” está ativado e o indicador “child at home class is in” está ativado. |
| **DR-82 Is Stated Has No Home Stated and in** | Um individual é considerado um stated has no home stated and in se tudo o que segue é verdadeiro: o indicador “stated has no home stated” está ativado e o indicador “no home stated class is in” está ativado. |
| **DR-83 Is Stated House and in** | Um individual é considerado um stated house and in se tudo o que segue é verdadeiro: o indicador “stated house” está ativado e o indicador “house class is in” está ativado. |
| **DR-84 Is Stated Person and in** | Um individual é considerado um stated person and in se tudo o que segue é verdadeiro: o indicador “stated person” está ativado e o indicador “person class is in” está ativado. |
| **DR-85 Is Stated School and in** | Um individual é considerado um stated school and in se tudo o que segue é verdadeiro: o indicador “stated school” está ativado e o indicador “school class is in” está ativado. |
| **DR-86 Is Stated Student and in** | Um individual é considerado um stated student and in se tudo o que segue é verdadeiro: o indicador “stated student” está ativado e o indicador “student class is in” está ativado. |
| **DR-87 Is Stated Teacher and in** | Um individual é considerado um stated teacher and in se tudo o que segue é verdadeiro: o indicador “stated teacher” está ativado e o indicador “teacher class is in” está ativado. |
| **DR-88 Conclusion Count** | Um individual: conclusion count é calculado como o número das seguintes condições que se verificam: o indicador “bandstand concluded” está ativado; o indicador “big school” está ativado; o indicador “big school student” está ativado; o indicador “building concluded” está ativado; o indicador “child at home concluded” está ativado; o indicador “empty building” está ativado; o indicador “has no home stated concluded” está ativado; o indicador “house concluded” está ativado; o indicador “juggles” está ativado; o indicador “not a parent” está ativado; o indicador “person concluded” está ativado; o indicador “school concluded” está ativado; o indicador “student concluded” está ativado; e o indicador “teacher concluded” está ativado. |
| **DR-89 Contradiction Count** | O campo “contradiction count” do individual é determinado pela seguinte prioridade:<br>1. 1, se o indicador “house and person” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-90 Stated Count** | Um individual: stated count é calculado como o número das seguintes condições que se verificam: o indicador “stated bandstand and in” está ativado; o indicador “stated building and in” está ativado; o indicador “stated child at home and in” está ativado; o indicador “stated has no home stated and in” está ativado; o indicador “stated house and in” está ativado; o indicador “stated person and in” está ativado; o indicador “stated school and in” está ativado; o indicador “stated student and in” está ativado; o indicador “stated teacher and in” está ativado; o has favorite color tem valor; o has grade level tem valor; o has role tem valor; o house number tem valor; o is juggler, seguido de uma cadeia vazia tem valor; e o on street tem valor. |
| **DR-91 Name** | Um is parent of links: name é calculado como o subject label, seguido de “ is parent of ”, seguido de o object label. |
| **DR-92 Is Child of is in** | Um is parent of links: is child of is in é verdadeiro quando o reasoning vinculado é um child of is in. |
| **DR-93 Is Parent of is in** | Um is parent of links: is parent of is in é verdadeiro quando o reasoning vinculado é um parent of is in. |
| **DR-94 Inverse is on** | Um is parent of links: inverse is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-95 Is Child of Holds Reversed** | Um is parent of links é considerado child of holds reversed se pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. |
| **DR-96 Is Parent of Holds** | Um is parent of links é considerado um parent of holds se pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object. |
| **DR-97 Is Ancestor of is in** | Um is parent of links: is ancestor of is in é verdadeiro quando o reasoning vinculado é um ancestor of is in. |
| **DR-98 Subproperty is on** | Um is parent of links: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-99 Is Ancestor of Holds** | Um is parent of links é considerado um ancestor of holds se pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “ancestor of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “ancestor of is in” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-100 Is Child of is Concluded Reversed** | Um is parent of links é considerado child of is concluded reversed se tudo o que segue é verdadeiro: o indicador “child of holds reversed” está ativado e o indicador “stated as inverse” não está ativado. |
| **DR-101 Is Parent of is Concluded** | Um is parent of links é considerado parent of is concluded se tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-102 Is Parent of Meets is Spouse of Count** | Um is parent of links: is parent of meets is spouse of count é o número de is spouse of links relacionados a o is parent of links. |
| **DR-103 Disjoint is on** | Um is parent of links: disjoint is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-104 Is Parent of Clashes is Spouse of** | Um is parent of links é considerado um parent of clashes is spouse of se tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “parent of holds” está ativado; e o is parent of meets is spouse of count é maior que 0. |
| **DR-105 Subject Label** | Um is parent of links: subject label é o name do subject vinculado. |
| **DR-106 Object Label** | Um is parent of links: object label é o name do object vinculado. |
| **DR-107 Is Child of is Stated and in** | Um is parent of links é considerado um child of is stated and in se tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. |
| **DR-108 Is Parent of is Stated and in** | Um is parent of links é considerado um parent of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado. |
| **DR-109 Conclusion Count** | Um is parent of links: conclusion count é calculado como o número das seguintes condições que se verificam: o indicador “child of is concluded reversed” está ativado e o indicador “parent of is concluded” está ativado. |
| **DR-110 Contradiction Count** | O campo “contradiction count” do is parent of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “parent of clashes is spouse of” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-111 Stated Count** | Um is parent of links: stated count é calculado como o número das seguintes condições que se verificam: o indicador “child of is stated and in” está ativado e o indicador “parent of is stated and in” está ativado. |
| **DR-112 Name** | Um is friend of links: name é calculado como o subject label, seguido de “ is friend of ”, seguido de o object label. |
| **DR-113 Is Friend of is in** | Um is friend of links: is friend of is in é verdadeiro quando o reasoning vinculado é um friend of is in. |
| **DR-114 Is Friend of Stated Here** | Um is friend of links é considerado um friend of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. |
| **DR-115 Symmetric is on** | Um is friend of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-116 Is Friend of Holds Reversed** | Um is friend of links é considerado friend of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “friend of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | Um is friend of links: is friend of from is friend of links reversed count é o número de is friend of links relacionados a o is friend of links. |
| **DR-118 Is Friend of Holds** | Um is friend of links é considerado um friend of holds se pelo menos uma das seguintes é verdadeira: o indicador “friend of stated here” está ativado ou o is friend of from is friend of links reversed count é maior que 0. |
| **DR-119 Is Friend of is Concluded** | Um is friend of links é considerado friend of is concluded se tudo o que segue é verdadeiro: o indicador “friend of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-120 Subject Label** | Um is friend of links: subject label é o name do subject vinculado. |
| **DR-121 Object Label** | Um is friend of links: object label é o name do object vinculado. |
| **DR-122 Is Friend of is Stated and in** | Um is friend of links é considerado um friend of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. |
| **DR-123 Conclusion Count** | O campo “conclusion count” do is friend of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “friend of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-124 Stated Count** | O campo “stated count” do is friend of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “friend of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-125 Name** | Um has home link: name é calculado como o subject label, seguido de “ has home ”, seguido de o object label. |
| **DR-126 Has Home is in** | Um has home link: has home is in é verdadeiro quando o reasoning vinculado tem um home is in. |
| **DR-127 Has Home Holds** | Um has home link é considerado como tendo um home holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “home is in” está ativado. |
| **DR-128 Keeps House At is in** | Um has home link: keeps house at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-129 Subproperty is on** | Um has home link: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-130 Keeps House At Holds** | Um has home link é considerado como satisfazendo: house at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “home is in” está ativado; o indicador “keeps house at is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-131 Lives At is in** | Um has home link: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-132 Lives At Holds** | Um has home link é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “home is in” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-133 Has Home is Concluded** | Um has home link é considerado como tendo um home is concluded se tudo o que segue é verdadeiro: o indicador “home holds” está ativado e o indicador “stated” não está ativado. |
| **DR-134 Subject Label** | Um has home link: subject label é o name do subject vinculado. |
| **DR-135 Object Label** | Um has home link: object label é o name do object vinculado. |
| **DR-136 Has Home is Stated and in** | Um has home link é considerado como tendo um home is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “home is in” está ativado. |
| **DR-137 Conclusion Count** | O campo “conclusion count” do has home link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “home is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-138 Stated Count** | O campo “stated count” do has home link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “home is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-139 Name** | Um is spouse of links: name é calculado como o subject label, seguido de “ is spouse of ”, seguido de o object label. |
| **DR-140 Is Spouse of is in** | Um is spouse of links: is spouse of is in é verdadeiro quando o reasoning vinculado é um spouse of is in. |
| **DR-141 Is Spouse of Stated Here** | Um is spouse of links é considerado um spouse of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. |
| **DR-142 Symmetric is on** | Um is spouse of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-143 Is Spouse of Holds Reversed** | Um is spouse of links é considerado spouse of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “spouse of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | Um is spouse of links: is spouse of from is spouse of links reversed count é o número de is spouse of links relacionados a o is spouse of links. |
| **DR-145 Is Spouse of Holds** | Um is spouse of links é considerado um spouse of holds se pelo menos uma das seguintes é verdadeira: o indicador “spouse of stated here” está ativado ou o is spouse of from is spouse of links reversed count é maior que 0. |
| **DR-146 Is Spouse of is Concluded** | Um is spouse of links é considerado spouse of is concluded se tudo o que segue é verdadeiro: o indicador “spouse of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-147 Subject Label** | Um is spouse of links: subject label é o name do subject vinculado. |
| **DR-148 Object Label** | Um is spouse of links: object label é o name do object vinculado. |
| **DR-149 Is Spouse of is Stated and in** | Um is spouse of links é considerado um spouse of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. |
| **DR-150 Conclusion Count** | O campo “conclusion count” do is spouse of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “spouse of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-151 Stated Count** | O campo “stated count” do is spouse of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “spouse of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-152 Name** | Um parent home link: name é calculado como o subject label, seguido de “ lives at a parent's home ”, seguido de o object label. |
| **DR-153 Parent Home is in** | Um parent home link: parent home is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-154 Parent Home Stated Here** | Um parent home link está marcado como parent home stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent home is in” está ativado. |
| **DR-155 Parent Home From Parent Home Paths Count** | Um parent home link: parent home from parent home paths count é o número de parent home paths relacionados a o parent home link. |
| **DR-156 Parent Home Holds** | Um parent home link está marcado como parent home holds se pelo menos uma das seguintes é verdadeira: o indicador “parent home stated here” está ativado ou o parent home from parent home paths count é maior que 0. |
| **DR-157 Lives At is in** | Um parent home link: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-158 Subproperty is on** | Um parent home link: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-159 Lives At Holds** | Um parent home link é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “lives at is in” está ativado; o indicador “parent home is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-160 Parent Home is Concluded** | Um parent home link está marcado como parent home is concluded se tudo o que segue é verdadeiro: o indicador “parent home holds” está ativado e o indicador “stated” não está ativado. |
| **DR-161 Subject Label** | Um parent home link: subject label é o name do subject vinculado. |
| **DR-162 Object Label** | Um parent home link: object label é o name do object vinculado. |
| **DR-163 Parent Home is Stated and in** | Um parent home link está marcado como parent home is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent home is in” está ativado. |
| **DR-164 Conclusion Count** | O campo “conclusion count” do parent home link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “parent home is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-165 Stated Count** | O campo “stated count” do parent home link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “parent home is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-166 Name** | Um spouse home link: name é calculado como o subject label, seguido de “ lives at their spouse's home ”, seguido de o object label. |
| **DR-167 Spouse Home is in** | Um spouse home link: spouse home is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-168 Spouse Home Stated Here** | Um spouse home link está marcado como spouse home stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse home is in” está ativado. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | Um spouse home link: spouse home from spouse home paths count é o número de spouse home paths relacionados a o spouse home link. |
| **DR-170 Spouse Home Holds** | Um spouse home link está marcado como spouse home holds se pelo menos uma das seguintes é verdadeira: o indicador “spouse home stated here” está ativado ou o spouse home from spouse home paths count é maior que 0. |
| **DR-171 Keeps House At is in** | Um spouse home link: keeps house at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-172 Subproperty is on** | Um spouse home link: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-173 Keeps House At Holds** | Um spouse home link é considerado como satisfazendo: house at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “keeps house at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-174 Lives At is in** | Um spouse home link: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-175 Lives At Holds** | Um spouse home link é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-176 Spouse Home is Concluded** | Um spouse home link está marcado como spouse home is concluded se tudo o que segue é verdadeiro: o indicador “spouse home holds” está ativado e o indicador “stated” não está ativado. |
| **DR-177 Subject Label** | Um spouse home link: subject label é o name do subject vinculado. |
| **DR-178 Object Label** | Um spouse home link: object label é o name do object vinculado. |
| **DR-179 Spouse Home is Stated and in** | Um spouse home link está marcado como spouse home is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse home is in” está ativado. |
| **DR-180 Conclusion Count** | O campo “conclusion count” do spouse home link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “spouse home is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-181 Stated Count** | O campo “stated count” do spouse home link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “spouse home is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-182 Name** | Um attends link: name é calculado como o subject label, seguido de “ attends ”, seguido de o object label. |
| **DR-183 Attends is in** | Um attends link: attends is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-184 Attends Holds** | Um attends link é considerado como satisfazendo: holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. |
| **DR-185 Subject is Student** | Um attends link: subject is student é verdadeiro quando o subject vinculado é um student. |
| **DR-186 Object is Big School** | Um attends link: object is big school é verdadeiro quando o object vinculado é um big school. |
| **DR-187 Attends is Concluded** | Um attends link é considerado como satisfazendo: is concluded se tudo o que segue é verdadeiro: o indicador “attends holds” está ativado e o indicador “stated” não está ativado. |
| **DR-188 Subject Label** | Um attends link: subject label é o name do subject vinculado. |
| **DR-189 Object Label** | Um attends link: object label é o name do object vinculado. |
| **DR-190 Attends is Stated and in** | Um attends link é considerado como satisfazendo: is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. |
| **DR-191 Conclusion Count** | O campo “conclusion count” do attends link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “attends is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-192 Stated Count** | O campo “stated count” do attends link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “attends is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-193 Name** | Um is ancestor of links: name é calculado como o subject label, seguido de “ is ancestor of ”, seguido de o object label. |
| **DR-194 Is Ancestor of is in** | Um is ancestor of links: is ancestor of is in é verdadeiro quando o reasoning vinculado é um ancestor of is in. |
| **DR-195 Is Ancestor of Stated Here** | Um is ancestor of links é considerado um ancestor of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | Um is ancestor of links: is ancestor of from is parent of links count é o número de is parent of links relacionados a o is ancestor of links. |
| **DR-197 Holds Directly** | Um is ancestor of links é considerado como satisfazendo: directly se pelo menos uma das seguintes é verdadeira: o indicador “ancestor of stated here” está ativado ou o is ancestor of from is parent of links count é maior que 0. |
| **DR-198 Is Ancestor of Reach Count** | Um is ancestor of links: is ancestor of reach count é o número de vw is ancestor of links closure where holds directly relacionados a o is ancestor of links. |
| **DR-199 Transitive is on** | Um is ancestor of links: transitive is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-200 Is Ancestor of Holds** | Um is ancestor of links é considerado um ancestor of holds se pelo menos uma das seguintes é verdadeira: o indicador “holds directly” está ativado ou tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado e o is ancestor of reach count é maior que 0. |
| **DR-201 Is Ancestor of is Concluded** | Um is ancestor of links é considerado ancestor of is concluded se tudo o que segue é verdadeiro: o indicador “ancestor of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-202 Subject Label** | Um is ancestor of links: subject label é o name do subject vinculado. |
| **DR-203 Object Label** | Um is ancestor of links: object label é o name do object vinculado. |
| **DR-204 Is Ancestor of is Stated and in** | Um is ancestor of links é considerado um ancestor of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. |
| **DR-205 Conclusion Count** | O campo “conclusion count” do is ancestor of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “ancestor of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-206 Stated Count** | O campo “stated count” do is ancestor of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “ancestor of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-207 Name** | Um keeps house at link: name é calculado como o subject label, seguido de “ keeps house at ”, seguido de o object label. |
| **DR-208 Keeps House At is in** | Um keeps house at link: keeps house at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-209 Keeps House At Stated Here** | Um keeps house at link é considerado como satisfazendo: house at stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “keeps house at is in” está ativado. |
| **DR-210 Keeps House At From Has Home Links Count** | Um keeps house at link: keeps house at from has home links count é o número de has home links relacionados a o keeps house at link. |
| **DR-211 Keeps House At From Spouse Home Links Count** | Um keeps house at link: keeps house at from spouse home links count é o número de spouse home links relacionados a o keeps house at link. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | Um keeps house at link: keeps house at from spouse home paths count é o número de spouse home paths relacionados a o keeps house at link. |
| **DR-213 Keeps House At Holds** | Um keeps house at link é considerado como satisfazendo: house at holds se pelo menos uma das seguintes é verdadeira: o indicador “keeps house at stated here” está ativado; o keeps house at from has home links count é maior que 0; o keeps house at from spouse home links count é maior que 0; ou o keeps house at from spouse home paths count é maior que 0. |
| **DR-214 Lives At is in** | Um keeps house at link: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-215 Subproperty is on** | Um keeps house at link: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-216 Lives At Holds** | Um keeps house at link é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-217 Keeps House At is Concluded** | Um keeps house at link é considerado como satisfazendo: house at is concluded se tudo o que segue é verdadeiro: o indicador “keeps house at holds” está ativado e o indicador “stated” não está ativado. |
| **DR-218 Subject Label** | Um keeps house at link: subject label é o name do subject vinculado. |
| **DR-219 Object Label** | Um keeps house at link: object label é o name do object vinculado. |
| **DR-220 Keeps House At is Stated and in** | Um keeps house at link é considerado como satisfazendo: house at is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “keeps house at is in” está ativado. |
| **DR-221 Conclusion Count** | O campo “conclusion count” do keeps house at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “keeps house at is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-222 Stated Count** | O campo “stated count” do keeps house at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “keeps house at is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-223 Name** | Um is grandparent of links: name é calculado como o subject label, seguido de “ is grandparent of ”, seguido de o object label. |
| **DR-224 Is Grandparent of is in** | Um is grandparent of links: is grandparent of is in é verdadeiro quando o reasoning vinculado é um grandparent of is in. |
| **DR-225 Is Grandparent of Stated Here** | Um is grandparent of links é considerado um grandparent of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | Um is grandparent of links: is grandparent of from is grandparent of paths count é o número de is grandparent of paths relacionados a o is grandparent of links. |
| **DR-227 Is Grandparent of Holds** | Um is grandparent of links é considerado um grandparent of holds se pelo menos uma das seguintes é verdadeira: o indicador “grandparent of stated here” está ativado ou o is grandparent of from is grandparent of paths count é maior que 0. |
| **DR-228 Is Grandparent of is Concluded** | Um is grandparent of links é considerado grandparent of is concluded se tudo o que segue é verdadeiro: o indicador “grandparent of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-229 Subject Label** | Um is grandparent of links: subject label é o name do subject vinculado. |
| **DR-230 Object Label** | Um is grandparent of links: object label é o name do object vinculado. |
| **DR-231 Is Grandparent of is Stated and in** | Um is grandparent of links é considerado um grandparent of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. |
| **DR-232 Conclusion Count** | O campo “conclusion count” do is grandparent of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “grandparent of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-233 Stated Count** | O campo “stated count” do is grandparent of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “grandparent of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-234 Name** | Um is sibling of links: name é calculado como o subject label, seguido de “ is sibling of ”, seguido de o object label. |
| **DR-235 Is Sibling of is in** | Um is sibling of links: is sibling of is in é verdadeiro quando o reasoning vinculado é um sibling of is in. |
| **DR-236 Is Sibling of Stated Here** | Um is sibling of links é considerado um sibling of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. |
| **DR-237 Symmetric is on** | Um is sibling of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-238 Is Sibling of Holds Reversed** | Um is sibling of links é considerado sibling of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “sibling of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | Um is sibling of links: is sibling of from is sibling of links reversed count é o número de is sibling of links relacionados a o is sibling of links. |
| **DR-240 Is Sibling of Holds** | Um is sibling of links é considerado um sibling of holds se pelo menos uma das seguintes é verdadeira: o indicador “sibling of stated here” está ativado ou o is sibling of from is sibling of links reversed count é maior que 0. |
| **DR-241 Is Sibling of is Concluded** | Um is sibling of links é considerado sibling of is concluded se tudo o que segue é verdadeiro: o indicador “sibling of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-242 Subject Label** | Um is sibling of links: subject label é o name do subject vinculado. |
| **DR-243 Object Label** | Um is sibling of links: object label é o name do object vinculado. |
| **DR-244 Is Sibling of is Stated and in** | Um is sibling of links é considerado um sibling of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. |
| **DR-245 Conclusion Count** | O campo “conclusion count” do is sibling of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “sibling of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-246 Stated Count** | O campo “stated count” do is sibling of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “sibling of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-247 Name** | Um lives at link: name é calculado como o subject label, seguido de “ lives at ”, seguido de o object label. |
| **DR-248 Lives At is in** | Um lives at link: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-249 Lives At Stated Here** | Um lives at link é considerado como satisfazendo: at stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “lives at is in” está ativado. |
| **DR-250 Lives At From Has Home Links Count** | Um lives at link: lives at from has home links count é o número de has home links relacionados a o lives at link. |
| **DR-251 Lives At From Keeps House At Links Count** | Um lives at link: lives at from keeps house at links count é o número de keeps house at links relacionados a o lives at link. |
| **DR-252 Lives At From Parent Home Links Count** | Um lives at link: lives at from parent home links count é o número de parent home links relacionados a o lives at link. |
| **DR-253 Lives At From Parent Home Paths Count** | Um lives at link: lives at from parent home paths count é o número de parent home paths relacionados a o lives at link. |
| **DR-254 Lives At From Spouse Home Links Count** | Um lives at link: lives at from spouse home links count é o número de spouse home links relacionados a o lives at link. |
| **DR-255 Lives At From Spouse Home Paths Count** | Um lives at link: lives at from spouse home paths count é o número de spouse home paths relacionados a o lives at link. |
| **DR-256 Lives At Holds** | Um lives at link é considerado como satisfazendo: at holds se pelo menos uma das seguintes é verdadeira: o indicador “lives at stated here” está ativado; o lives at from has home links count é maior que 0; o lives at from keeps house at links count é maior que 0; o lives at from parent home links count é maior que 0; o lives at from parent home paths count é maior que 0; o lives at from spouse home links count é maior que 0; ou o lives at from spouse home paths count é maior que 0. |
| **DR-257 Lives At is Concluded** | Um lives at link é considerado como satisfazendo: at is concluded se tudo o que segue é verdadeiro: o indicador “lives at holds” está ativado e o indicador “stated” não está ativado. |
| **DR-258 Subject Label** | Um lives at link: subject label é o name do subject vinculado. |
| **DR-259 Object Label** | Um lives at link: object label é o name do object vinculado. |
| **DR-260 Lives At is Stated and in** | Um lives at link é considerado como satisfazendo: at is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “lives at is in” está ativado. |
| **DR-261 Conclusion Count** | O campo “conclusion count” do lives at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “lives at is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-262 Stated Count** | O campo “stated count” do lives at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “lives at is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-263 Name** | Um teaches at link: name é calculado como o subject label, seguido de “ teaches at ”, seguido de o object label. |
| **DR-264 Teaches At is in** | Um teaches at link: teaches at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-265 Teaches At Stated Here** | Um teaches at link é considerado como satisfazendo: at stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches at is in” está ativado. |
| **DR-266 Teaches At From Teaches At Paths Count** | Um teaches at link: teaches at from teaches at paths count é o número de teaches at paths relacionados a o teaches at link. |
| **DR-267 Teaches At Holds** | Um teaches at link é considerado como satisfazendo: at holds se pelo menos uma das seguintes é verdadeira: o indicador “teaches at stated here” está ativado ou o teaches at from teaches at paths count é maior que 0. |
| **DR-268 Teaches At is Concluded** | Um teaches at link é considerado como satisfazendo: at is concluded se tudo o que segue é verdadeiro: o indicador “teaches at holds” está ativado e o indicador “stated” não está ativado. |
| **DR-269 Subject Label** | Um teaches at link: subject label é o name do subject vinculado. |
| **DR-270 Object Label** | Um teaches at link: object label é o name do object vinculado. |
| **DR-271 Teaches At is Stated and in** | Um teaches at link é considerado como satisfazendo: at is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches at is in” está ativado. |
| **DR-272 Conclusion Count** | O campo “conclusion count” do teaches at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “teaches at is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-273 Stated Count** | O campo “stated count” do teaches at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “teaches at is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-274 Name** | Um is classmate of links: name é calculado como o subject label, seguido de “ is classmate of ”, seguido de o object label. |
| **DR-275 Is Classmate of is in** | Um is classmate of links: is classmate of is in é verdadeiro quando o reasoning vinculado é um classmate of is in. |
| **DR-276 Is Classmate of Stated Here** | Um is classmate of links é considerado um classmate of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. |
| **DR-277 Symmetric is on** | Um is classmate of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-278 Is Classmate of Holds Reversed** | Um is classmate of links é considerado classmate of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “classmate of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | Um is classmate of links: is classmate of from is classmate of links reversed count é o número de is classmate of links relacionados a o is classmate of links. |
| **DR-280 Is Classmate of Holds** | Um is classmate of links é considerado um classmate of holds se pelo menos uma das seguintes é verdadeira: o indicador “classmate of stated here” está ativado ou o is classmate of from is classmate of links reversed count é maior que 0. |
| **DR-281 Is Classmate of is Concluded** | Um is classmate of links é considerado classmate of is concluded se tudo o que segue é verdadeiro: o indicador “classmate of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-282 Subject Label** | Um is classmate of links: subject label é o name do subject vinculado. |
| **DR-283 Object Label** | Um is classmate of links: object label é o name do object vinculado. |
| **DR-284 Is Classmate of is Stated and in** | Um is classmate of links é considerado um classmate of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. |
| **DR-285 Conclusion Count** | O campo “conclusion count” do is classmate of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “classmate of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-286 Stated Count** | O campo “stated count” do is classmate of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “classmate of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-287 Name** | Um plays at link: name é calculado como o subject label, seguido de “ plays at ”, seguido de o object label. |
| **DR-288 Plays At is in** | Um plays at link: plays at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-289 Plays At Holds** | Um plays at link é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. |
| **DR-290 Plays At is Concluded** | Um plays at link é considerado como satisfazendo: at is concluded se tudo o que segue é verdadeiro: o indicador “plays at holds” está ativado e o indicador “stated” não está ativado. |
| **DR-291 Subject Label** | Um plays at link: subject label é o name do subject vinculado. |
| **DR-292 Object Label** | Um plays at link: object label é o name do object vinculado. |
| **DR-293 Plays At is Stated and in** | Um plays at link é considerado como satisfazendo: at is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. |
| **DR-294 Conclusion Count** | O campo “conclusion count” do plays at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “plays at is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-295 Stated Count** | O campo “stated count” do plays at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “plays at is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-296 Name** | Um teaches link: name é calculado como o subject label, seguido de “ teaches ”, seguido de o object label. |
| **DR-297 Teaches is in** | Um teaches link: teaches is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-298 Teaches Holds** | Um teaches link é considerado como satisfazendo: holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. |
| **DR-299 Teaches is Concluded** | Um teaches link é considerado como satisfazendo: is concluded se tudo o que segue é verdadeiro: o indicador “teaches holds” está ativado e o indicador “stated” não está ativado. |
| **DR-300 Subject Label** | Um teaches link: subject label é o name do subject vinculado. |
| **DR-301 Object Label** | Um teaches link: object label é o name do object vinculado. |
| **DR-302 Teaches is Stated and in** | Um teaches link é considerado como satisfazendo: is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. |
| **DR-303 Conclusion Count** | O campo “conclusion count” do teaches link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “teaches is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-304 Stated Count** | O campo “stated count” do teaches link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “teaches is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-305 World Now** | Um reasoning: world now é calculado como o número de segundos de o clock set at até a data e hora atuais vezes o clock speed arredondado para 0 casa(s) decimal(is) segundos depois de o clock instant se tudo o que segue é verdadeiro: o indicador “clock is running” está ativado e o clock set at tem valor, em todos os outros casos o clock instant se o clock instant tem valor, em todos os outros casos nenhum valor. ⚠︎ mecânica <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | Um reasoning: attends links conclusion count é o total de conclusion count entre os attends links relacionados a o reasoning. |
| **DR-307 Attends Links Stated Count** | Um reasoning: attends links stated count é o total de stated count entre os attends links relacionados a o reasoning. |
| **DR-308 Has Home Links Conclusion Count** | Um reasoning: has home links conclusion count é o total de conclusion count entre os has home links relacionados a o reasoning. |
| **DR-309 Has Home Links Stated Count** | Um reasoning: has home links stated count é o total de stated count entre os has home links relacionados a o reasoning. |
| **DR-310 Individuals Conclusion Count** | Um reasoning: individuals conclusion count é o total de conclusion count entre os individuals relacionados a o reasoning. |
| **DR-311 Individuals Contradiction Count** | Um reasoning: individuals contradiction count é o total de contradiction count entre os individuals relacionados a o reasoning. |
| **DR-312 Individuals Stated Count** | Um reasoning: individuals stated count é o total de stated count entre os individuals relacionados a o reasoning. |
| **DR-313 Is Ancestor of Links Conclusion Count** | Um reasoning: is ancestor of links conclusion count é o total de conclusion count entre os is ancestor of links relacionados a o reasoning. |
| **DR-314 Is Ancestor of Links Stated Count** | Um reasoning: is ancestor of links stated count é o total de stated count entre os is ancestor of links relacionados a o reasoning. |
| **DR-315 Is Classmate of Links Conclusion Count** | Um reasoning: is classmate of links conclusion count é o total de conclusion count entre os is classmate of links relacionados a o reasoning. |
| **DR-316 Is Classmate of Links Stated Count** | Um reasoning: is classmate of links stated count é o total de stated count entre os is classmate of links relacionados a o reasoning. |
| **DR-317 Is Friend of Links Conclusion Count** | Um reasoning: is friend of links conclusion count é o total de conclusion count entre os is friend of links relacionados a o reasoning. |
| **DR-318 Is Friend of Links Stated Count** | Um reasoning: is friend of links stated count é o total de stated count entre os is friend of links relacionados a o reasoning. |
| **DR-319 Is Grandparent of Links Conclusion Count** | Um reasoning: is grandparent of links conclusion count é o total de conclusion count entre os is grandparent of links relacionados a o reasoning. |
| **DR-320 Is Grandparent of Links Stated Count** | Um reasoning: is grandparent of links stated count é o total de stated count entre os is grandparent of links relacionados a o reasoning. |
| **DR-321 Is Parent of Links Conclusion Count** | Um reasoning: is parent of links conclusion count é o total de conclusion count entre os is parent of links relacionados a o reasoning. |
| **DR-322 Is Parent of Links Contradiction Count** | Um reasoning: is parent of links contradiction count é o total de contradiction count entre os is parent of links relacionados a o reasoning. |
| **DR-323 Is Parent of Links Stated Count** | Um reasoning: is parent of links stated count é o total de stated count entre os is parent of links relacionados a o reasoning. |
| **DR-324 Is Sibling of Links Conclusion Count** | Um reasoning: is sibling of links conclusion count é o total de conclusion count entre os is sibling of links relacionados a o reasoning. |
| **DR-325 Is Sibling of Links Stated Count** | Um reasoning: is sibling of links stated count é o total de stated count entre os is sibling of links relacionados a o reasoning. |
| **DR-326 Is Spouse of Links Conclusion Count** | Um reasoning: is spouse of links conclusion count é o total de conclusion count entre os is spouse of links relacionados a o reasoning. |
| **DR-327 Is Spouse of Links Stated Count** | Um reasoning: is spouse of links stated count é o total de stated count entre os is spouse of links relacionados a o reasoning. |
| **DR-328 Keeps House At Links Conclusion Count** | Um reasoning: keeps house at links conclusion count é o total de conclusion count entre os keeps house at links relacionados a o reasoning. |
| **DR-329 Keeps House At Links Stated Count** | Um reasoning: keeps house at links stated count é o total de stated count entre os keeps house at links relacionados a o reasoning. |
| **DR-330 Lives At Links Conclusion Count** | Um reasoning: lives at links conclusion count é o total de conclusion count entre os lives at links relacionados a o reasoning. |
| **DR-331 Lives At Links Stated Count** | Um reasoning: lives at links stated count é o total de stated count entre os lives at links relacionados a o reasoning. |
| **DR-332 Parent Home Links Conclusion Count** | Um reasoning: parent home links conclusion count é o total de conclusion count entre os parent home links relacionados a o reasoning. |
| **DR-333 Parent Home Links Stated Count** | Um reasoning: parent home links stated count é o total de stated count entre os parent home links relacionados a o reasoning. |
| **DR-334 Plays At Links Conclusion Count** | Um reasoning: plays at links conclusion count é o total de conclusion count entre os plays at links relacionados a o reasoning. |
| **DR-335 Plays At Links Stated Count** | Um reasoning: plays at links stated count é o total de stated count entre os plays at links relacionados a o reasoning. |
| **DR-336 Spouse Home Links Conclusion Count** | Um reasoning: spouse home links conclusion count é o total de conclusion count entre os spouse home links relacionados a o reasoning. |
| **DR-337 Spouse Home Links Stated Count** | Um reasoning: spouse home links stated count é o total de stated count entre os spouse home links relacionados a o reasoning. |
| **DR-338 Teaches At Links Conclusion Count** | Um reasoning: teaches at links conclusion count é o total de conclusion count entre os teaches at links relacionados a o reasoning. |
| **DR-339 Teaches At Links Stated Count** | Um reasoning: teaches at links stated count é o total de stated count entre os teaches at links relacionados a o reasoning. |
| **DR-340 Teaches Links Conclusion Count** | Um reasoning: teaches links conclusion count é o total de conclusion count entre os teaches links relacionados a o reasoning. |
| **DR-341 Teaches Links Stated Count** | Um reasoning: teaches links stated count é o total de stated count entre os teaches links relacionados a o reasoning. |
| **DR-342 Bandstand Member Count** | Um reasoning: bandstand member count é o número de individuals do reasoning que são bandstand. |
| **DR-343 Big School Member Count** | Um reasoning: big school member count é o número de individuals do reasoning que são big school. |
| **DR-344 Big School Student Member Count** | Um reasoning: big school student member count é o número de individuals do reasoning que são big school student. |
| **DR-345 Building Member Count** | Um reasoning: building member count é o número de individuals do reasoning que são building. |
| **DR-346 Child At Home Member Count** | Um reasoning: child at home member count é o número de individuals do reasoning que são child at home. |
| **DR-347 Empty Building Member Count** | Um reasoning: empty building member count é o número de individuals do reasoning que são empty building. |
| **DR-348 Has No Home Stated Member Count** | Um reasoning: has no home stated member count é o número de individuals do reasoning que são has no home stated. |
| **DR-349 House Member Count** | Um reasoning: house member count é o número de individuals do reasoning que são house. |
| **DR-350 Juggles Member Count** | Um reasoning: juggles member count é o número de individuals do reasoning que são juggles. |
| **DR-351 Not a Parent Member Count** | Um reasoning: not a parent member count é o número de individuals do reasoning que são not a parent. |
| **DR-352 Person Member Count** | Um reasoning: person member count é o número de individuals do reasoning que são person. |
| **DR-353 School Member Count** | Um reasoning: school member count é o número de individuals do reasoning que são school. |
| **DR-354 Student Member Count** | Um reasoning: student member count é o número de individuals do reasoning que são student. |
| **DR-355 Teacher Member Count** | Um reasoning: teacher member count é o número de individuals do reasoning que são teacher. |
| **DR-356 Count of Stated Facts** | Um reasoning: count of stated facts é calculado como o attends links stated count mais o has home links stated count mais o individuals stated count mais o is ancestor of links stated count mais o is classmate of links stated count mais o is friend of links stated count mais o is grandparent of links stated count mais o is parent of links stated count mais o is sibling of links stated count mais o is spouse of links stated count mais o keeps house at links stated count mais o lives at links stated count mais o parent home links stated count mais o plays at links stated count mais o spouse home links stated count mais o teaches at links stated count mais o teaches links stated count. |
| **DR-357 Count of Conclusions** | Um reasoning: count of conclusions é calculado como o attends links conclusion count mais o has home links conclusion count mais o individuals conclusion count mais o is ancestor of links conclusion count mais o is classmate of links conclusion count mais o is friend of links conclusion count mais o is grandparent of links conclusion count mais o is parent of links conclusion count mais o is sibling of links conclusion count mais o is spouse of links conclusion count mais o keeps house at links conclusion count mais o lives at links conclusion count mais o parent home links conclusion count mais o plays at links conclusion count mais o spouse home links conclusion count mais o teaches at links conclusion count mais o teaches links conclusion count. |
| **DR-358 Count of Contradictions** | Um reasoning: count of contradictions é calculado como o individuals contradiction count mais o is parent of links contradiction count. |
| **DR-359 Count of Violations** | Um reasoning: count of violations é calculado como 0. |
| **DR-360 Is Consistent** | Um reasoning é considerado consistent se tudo o que segue é verdadeiro: o count of contradictions é 0 e o count of violations é 0. |
| **DR-361 Count of Unsatisfiable Classes** | Um reasoning: count of unsatisfiable classes é calculado como 0. |
| **DR-362 Name** | Um is grandparent of paths: name é calculado como o path start label, seguido de “ is grandparent of ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. |
| **DR-363 Path Start** | Um is grandparent of paths: path start é o subject do upper vinculado. |
| **DR-364 Middle** | Um is grandparent of paths: middle é o object do upper vinculado. |
| **DR-365 Lower Start** | Um is grandparent of paths: lower start é o subject do lower vinculado. |
| **DR-366 Path End** | Um is grandparent of paths: path end é o object do lower vinculado. |
| **DR-367 Upper Holds** | Um is grandparent of paths: upper holds é verdadeiro quando o upper vinculado é um parent of holds. |
| **DR-368 Lower Holds** | Um is grandparent of paths: lower holds é verdadeiro quando o lower vinculado é um parent of holds. |
| **DR-369 Meets** | Um is grandparent of paths é considerado como satisfazendo: se tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. |
| **DR-370 Chain is on** | Um is grandparent of paths: chain is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-371 Holds** | Um is grandparent of paths é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. |
| **DR-372 Is Grandparent of is in** | Um is grandparent of paths: is grandparent of is in é verdadeiro quando o reasoning vinculado é um grandparent of is in. |
| **DR-373 Is Grandparent of Holds** | Um is grandparent of paths é considerado um grandparent of holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “grandparent of is in” está ativado. |
| **DR-374 Path Start Label** | Um is grandparent of paths: path start label é o subject label do upper vinculado. |
| **DR-375 Middle Label** | Um is grandparent of paths: middle label é o object label do upper vinculado. |
| **DR-376 Path End Label** | Um is grandparent of paths: path end label é o object label do lower vinculado. |
| **DR-377 Name** | Um spouse home path: name é calculado como o path start label, seguido de “ lives at their spouse's home ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. |
| **DR-378 Path Start** | Um spouse home path: path start é o subject do upper vinculado. |
| **DR-379 Middle** | Um spouse home path: middle é o object do upper vinculado. |
| **DR-380 Lower Start** | Um spouse home path: lower start é o subject do lower vinculado. |
| **DR-381 Path End** | Um spouse home path: path end é o object do lower vinculado. |
| **DR-382 Upper Holds** | Um spouse home path: upper holds é verdadeiro quando o upper vinculado é um spouse of holds. |
| **DR-383 Lower Holds** | Um spouse home path: lower holds é verdadeiro quando o lower vinculado tem um home holds. |
| **DR-384 Meets** | Um spouse home path é considerado como satisfazendo: se tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. |
| **DR-385 Chain is on** | Um spouse home path: chain is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-386 Start is Has No Home Stated** | Um spouse home path: start is has no home stated é verdadeiro quando o path start vinculado é has no home stated. |
| **DR-387 Holds** | Um spouse home path é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; o indicador “lower holds” está ativado; e o indicador “start is has no home stated” está ativado. |
| **DR-388 Spouse Home is in** | Um spouse home path: spouse home is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-389 Spouse Home Holds** | Um spouse home path está marcado como spouse home holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “spouse home is in” está ativado. |
| **DR-390 Keeps House At is in** | Um spouse home path: keeps house at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-391 Subproperty is on** | Um spouse home path: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-392 Keeps House At Holds** | Um spouse home path é considerado como satisfazendo: house at holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado; o indicador “keeps house at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o path start não é o path end. |
| **DR-393 Lives At is in** | Um spouse home path: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-394 Lives At Holds** | Um spouse home path é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado; o indicador “keeps house at is in” está ativado; o indicador “lives at is in” está ativado; o indicador “spouse home is in” está ativado; o indicador “subproperty is on” está ativado; e o path start não é o path end. |
| **DR-395 Path Start Label** | Um spouse home path: path start label é o subject label do upper vinculado. |
| **DR-396 Middle Label** | Um spouse home path: middle label é o object label do upper vinculado. |
| **DR-397 Path End Label** | Um spouse home path: path end label é o object label do lower vinculado. |
| **DR-398 Name** | Um parent home path: name é calculado como o path start label, seguido de “ lives at a parent's home ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. |
| **DR-399 Path Start** | Um parent home path: path start é o object do upper vinculado. |
| **DR-400 Middle** | Um parent home path: middle é o subject do upper vinculado. |
| **DR-401 Lower Start** | Um parent home path: lower start é o subject do lower vinculado. |
| **DR-402 Path End** | Um parent home path: path end é o object do lower vinculado. |
| **DR-403 Upper Holds** | Um parent home path: upper holds é verdadeiro quando o upper vinculado é child of holds reversed. |
| **DR-404 Lower Holds** | Um parent home path: lower holds é verdadeiro quando o lower vinculado é keeps house at holds. |
| **DR-405 Meets** | Um parent home path é considerado como satisfazendo: se tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. |
| **DR-406 Chain is on** | Um parent home path: chain is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-407 Start is Child At Home** | Um parent home path: start is child at home é verdadeiro quando o path start vinculado é um child at home. |
| **DR-408 Holds** | Um parent home path é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; o indicador “lower holds” está ativado; e o indicador “start is child at home” está ativado. |
| **DR-409 Parent Home is in** | Um parent home path: parent home is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-410 Parent Home Holds** | Um parent home path está marcado como parent home holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “parent home is in” está ativado. |
| **DR-411 Lives At is in** | Um parent home path: lives at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-412 Subproperty is on** | Um parent home path: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-413 Lives At Holds** | Um parent home path é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado; o indicador “lives at is in” está ativado; o indicador “parent home is in” está ativado; o indicador “subproperty is on” está ativado; e o path start não é o path end. |
| **DR-414 Path Start Label** | Um parent home path: path start label é o object label do upper vinculado. |
| **DR-415 Middle Label** | Um parent home path: middle label é o subject label do upper vinculado. |
| **DR-416 Path End Label** | Um parent home path: path end label é o object label do lower vinculado. |
| **DR-417 Name** | Um teaches at path: name é calculado como o path start label, seguido de “ teaches at ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. |
| **DR-418 Path Start** | Um teaches at path: path start é o subject do upper vinculado. |
| **DR-419 Middle** | Um teaches at path: middle é o object do upper vinculado. |
| **DR-420 Lower Start** | Um teaches at path: lower start é o subject do lower vinculado. |
| **DR-421 Path End** | Um teaches at path: path end é o object do lower vinculado. |
| **DR-422 Upper Holds** | Um teaches at path: upper holds é verdadeiro quando o upper vinculado é teaches holds. |
| **DR-423 Lower Holds** | Um teaches at path: lower holds é verdadeiro quando o lower vinculado é attends holds. |
| **DR-424 Meets** | Um teaches at path é considerado como satisfazendo: se tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. |
| **DR-425 Chain is on** | Um teaches at path: chain is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-426 Holds** | Um teaches at path é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. |
| **DR-427 Teaches At is in** | Um teaches at path: teaches at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-428 Teaches At Holds** | Um teaches at path é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “teaches at is in” está ativado. |
| **DR-429 Path Start Label** | Um teaches at path: path start label é o subject label do upper vinculado. |
| **DR-430 Middle Label** | Um teaches at path: middle label é o object label do upper vinculado. |
| **DR-431 Path End Label** | Um teaches at path: path end label é o object label do lower vinculado. |

## 5 Rastreabilidade ao esquema

_A coluna de expressão é a definição da regra em notação Documentação —
a mesma lógica que o livro de regras armazena, escrita para um leitor de negócio._

| Elemento do esquema | Tipo | Expressão |
|----------------|------|------------|
| **Individuals.Name** | fórmula | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | consulta | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | fórmula | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | consulta | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | fórmula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | consulta | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | fórmula | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | fórmula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | consulta | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | fórmula | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | consulta | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | consulta | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | fórmula | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | consulta | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | fórmula | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | consulta | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | fórmula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | consulta | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | fórmula | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | consulta | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | fórmula | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | fórmula | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | consulta | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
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
| **Individuals.NotAParentClassIsIn** | consulta | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | fórmula | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | fórmula | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | consulta | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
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
| **Individuals.EmptyBuildingClassIsIn** | consulta | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | fórmula | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | agregado | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | agregado | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | agregado | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | agregado | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | agregado | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | fórmula | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | consulta | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | fórmula | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | consulta | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | fórmula | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | consulta | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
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
| **Individuals.DisjointIsOn** | consulta | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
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
| **IsParentOfLinks.IsChildOfIsIn** | consulta | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | consulta | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | consulta | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | fórmula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | fórmula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | consulta | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | fórmula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | fórmula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agregado | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | consulta | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | fórmula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | fórmula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | fórmula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | fórmula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | fórmula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | fórmula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | consulta | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | fórmula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | fórmula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agregado | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | fórmula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | fórmula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | fórmula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | fórmula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | fórmula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | fórmula | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | consulta | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | fórmula | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | consulta | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | fórmula | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | fórmula | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | fórmula | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | fórmula | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | fórmula | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | fórmula | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | consulta | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | fórmula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | fórmula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agregado | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | fórmula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | fórmula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | fórmula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | fórmula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | fórmula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | fórmula | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | consulta | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | fórmula | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | agregado | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | fórmula | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | fórmula | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | fórmula | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | fórmula | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | fórmula | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | fórmula | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | fórmula | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | consulta | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | fórmula | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | agregado | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | fórmula | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | consulta | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | fórmula | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | fórmula | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | fórmula | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | fórmula | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | fórmula | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | fórmula | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | fórmula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | consulta | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | fórmula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | consulta | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | consulta | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | fórmula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | fórmula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | fórmula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | fórmula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | consulta | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | fórmula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agregado | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | fórmula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agregado | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | consulta | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | fórmula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | fórmula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | fórmula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | fórmula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | fórmula | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | consulta | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | fórmula | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | agregado | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | agregado | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | agregado | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | fórmula | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | fórmula | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | fórmula | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | fórmula | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | fórmula | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | fórmula | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | consulta | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | fórmula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agregado | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | fórmula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | fórmula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | fórmula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | fórmula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | fórmula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | consulta | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | fórmula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | fórmula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agregado | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | fórmula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | fórmula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | fórmula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | fórmula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | fórmula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | fórmula | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | fórmula | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | agregado | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | agregado | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | agregado | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | agregado | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | agregado | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | agregado | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | fórmula | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | fórmula | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | fórmula | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | fórmula | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | fórmula | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | fórmula | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | consulta | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | fórmula | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | agregado | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | fórmula | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | fórmula | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | fórmula | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | fórmula | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | fórmula | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | consulta | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | fórmula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | fórmula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agregado | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | fórmula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | fórmula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | fórmula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | fórmula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | fórmula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | fórmula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | consulta | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | fórmula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | fórmula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | fórmula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | fórmula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | fórmula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | fórmula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | consulta | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | fórmula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | fórmula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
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
| **Reasoning.IsSpouseOfLinksConclusionCount** | agregado | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agregado | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | agregado | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | agregado | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | agregado | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | agregado | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | agregado | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | agregado | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agregado | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agregado | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | agregado | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | agregado | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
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
| **Reasoning.CountOfStatedFacts** | fórmula | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | fórmula | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | fórmula | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | fórmula | `0` |
| **Reasoning.IsConsistent** | fórmula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | fórmula | `0` |
| **IsGrandparentOfPaths.Name** | fórmula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | consulta | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | consulta | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | consulta | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | consulta | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | consulta | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | consulta | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | consulta | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | consulta | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | fórmula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | consulta | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | consulta | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | consulta | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | fórmula | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | consulta | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | consulta | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | consulta | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | consulta | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | consulta | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | consulta | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | consulta | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | consulta | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | consulta | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | fórmula | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | consulta | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | fórmula | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | fórmula | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | consulta | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | consulta | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | consulta | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | fórmula | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | consulta | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | consulta | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | consulta | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | consulta | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | consulta | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | consulta | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | consulta | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | consulta | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | consulta | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | fórmula | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | consulta | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | fórmula | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | consulta | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | consulta | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | consulta | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | fórmula | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | consulta | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | consulta | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | consulta | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | consulta | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | consulta | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | consulta | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | consulta | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | consulta | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | fórmula | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | consulta | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | consulta | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | consulta | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — a notação declarativa de regras de negócio criada por **Ronald G. Ross**, seguindo as convenções do **SBVR** — chegará em breve. Até lá, esta página mostra a documentação comum. [www.RonRoss.info](https://www.RonRoss.info)
