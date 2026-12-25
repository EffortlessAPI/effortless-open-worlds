# 📘 Effortless Open Worlds, with a rulebook underneath — Dokumentasi

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Aturan bisnis deklaratif yang disusun dari buku aturan. Setiap pernyataan
> di bawah ini mengungkapkan kebenaran dalam domain bisnis — bukan prosedur
> dan bukan pula perintah. Rumus dalam buku aturan merupakan satu-satunya sumber kebenaran;
> dokumen ini adalah pembacaannya dalam bahasa sehari-hari.

## 1 Kosakata Bisnis

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Ditentukan menurut prioritas: individual ID jika label kosong; dalam semua kasus lainnya, label. | _The individual's label, or its id when it has none._ |
| Label | Atribut terdefinisi. | _Its rdfs:label._ |
| Is Stated Bandstand | Atribut terdefinisi. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Atribut terdefinisi. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Atribut terdefinisi. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Atribut terdefinisi. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Atribut terdefinisi. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Atribut terdefinisi. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Atribut terdefinisi. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Atribut terdefinisi. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Atribut terdefinisi. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Atribut terdefinisi. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Atribut terdefinisi. | _hasFavoriteColor._ |
| Has Grade Level | Atribut terdefinisi. | _hasGradeLevel._ |
| Has Role | Atribut terdefinisi. | _hasRole._ |
| House Number | Atribut terdefinisi. | _houseNumber._ |
| Is Juggler | Atribut terdefinisi. | _isJuggler._ |
| On Street | Atribut terdefinisi. | _onStreet._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “bandstand class is in” aktif dan penanda “stated bandstand” aktif. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan attends as object count lebih dari 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class School is part of the ontology._ |
| Is School | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated school” aktif atau penanda “school by domain” aktif. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: attends as subject count lebih dari 0, has grade level memiliki nilai, atau has role memiliki nilai. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Student is part of the ontology._ |
| Is Student | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “student class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated student” aktif atau penanda “student by domain” aktif. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Diambil dari reasoning yang tertaut. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “subject is student”. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “big school class is in” aktif dan semua kondisi berikut terpenuhi: penanda “school” aktif dan big school count tidak kurang dari big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “object is big school”. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “big school student class is in” aktif dan big school student count lebih dari 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “school” aktif. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Building is part of the ontology._ |
| Is Building | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “building class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated building” aktif atau penanda “building by subclass” aktif. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child at home class is in” aktif dan penanda “stated child at home” aktif. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “child at home itself” aktif. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut memiliki “no home stated class is in”. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “no home stated class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated has no home stated” aktif atau penanda “has no home stated by subclass” aktif. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Jumlah has home links dari individual tersebut yang memiliki “home holds”. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Jumlah is ancestor of links dari individual tersebut yang tergolong “ancestor of holds”. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Jumlah is sibling of links dari individual tersebut yang tergolong “sibling of holds”. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Jumlah is spouse of links dari individual tersebut yang tergolong “spouse of holds”. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Jumlah is ancestor of links dari individual tersebut yang tergolong “ancestor of holds”. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: has home as subject count lebih dari 0; is ancestor of as subject count lebih dari 0; is friend of as subject count lebih dari 0; is parent of as subject count lebih dari 0; is sibling of as subject count lebih dari 0; is spouse of as subject count lebih dari 0; is ancestor of as object count lebih dari 0; is friend of as object count lebih dari 0; is parent of as object count lebih dari 0; has favorite color memiliki nilai; atau is juggler, diikuti teks kosong memiliki nilai. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “child at home itself” aktif. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “not a parent class is in” aktif dan penanda “not a parent by subclass” aktif. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “has no home stated itself” aktif, penanda “not a parent itself” aktif, atau penanda “student” aktif. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Person is part of the ontology._ |
| Is Person | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated person” aktif, penanda “person by domain” aktif, atau penanda “person by subclass” aktif. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Jumlah has home links dari individual tersebut yang memiliki “home holds”. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person” aktif dan has no home stated count adalah 0. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “no home stated class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “has no home stated itself” aktif atau penanda “has no home stated by definition” aktif. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person” aktif dan not a parent count adalah 0. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “not a parent class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “not a parent itself” aktif atau penanda “not a parent by definition” aktif. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “has no home stated” aktif dan penanda “not a parent” aktif. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child at home class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “child at home itself” aktif atau penanda “child at home by definition” aktif. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “empty building class is in” aktif dan semua kondisi berikut terpenuhi: penanda “building” aktif dan empty building count adalah 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Jumlah has home links dari individual tersebut yang memiliki “home holds”. | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | Jumlah lives at links dari individual tersebut yang memenuhi kondisi “lives at holds”. | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: has home as object count lebih dari 0, lives at as object count lebih dari 0, house number memiliki nilai, atau on street memiliki nilai. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class House is part of the ontology._ |
| Is House | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “house class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated house” aktif atau penanda “house by domain” aktif. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “juggles class is in” aktif dan semua kondisi berikut terpenuhi: is juggler, diikuti teks kosong memiliki nilai dan is juggler adalah benar. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teacher class is in” aktif dan penanda “stated teacher” aktif. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “bandstand” aktif dan penanda “stated bandstand” tidak aktif. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “building” aktif dan penanda “stated building” tidak aktif. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child at home” aktif dan penanda “stated child at home” tidak aktif. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “has no home stated” aktif dan penanda “stated has no home stated” tidak aktif. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “house” aktif dan penanda “stated house” tidak aktif. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person” aktif dan penanda “stated person” tidak aktif. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school” aktif dan penanda “stated school” tidak aktif. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “student” aktif dan penanda “stated student” tidak aktif. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teacher” aktif dan penanda “stated teacher” tidak aktif. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “house” aktif, dan penanda “person” aktif. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated bandstand” aktif dan penanda “bandstand class is in” aktif. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated building” aktif dan penanda “building class is in” aktif. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated child at home” aktif dan penanda “child at home class is in” aktif. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated has no home stated” aktif dan penanda “no home stated class is in” aktif. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated house” aktif dan penanda “house class is in” aktif. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated person” aktif dan penanda “person class is in” aktif. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated school” aktif dan penanda “school class is in” aktif. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated student” aktif dan penanda “student class is in” aktif. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated teacher” aktif dan penanda “teacher class is in” aktif. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “bandstand concluded” aktif, penanda “big school” aktif, penanda “big school student” aktif, penanda “building concluded” aktif, penanda “child at home concluded” aktif, penanda “empty building” aktif, penanda “has no home stated concluded” aktif, penanda “house concluded” aktif, penanda “juggles” aktif, penanda “not a parent” aktif, penanda “person concluded” aktif, penanda “school concluded” aktif, penanda “student concluded” aktif, dan penanda “teacher concluded” aktif. | _How many conclusions are counted on this row._ |
| Contradiction Count | Ditentukan menurut prioritas: 1 jika penanda “house and person” aktif; dalam semua kasus lainnya, 0. | _How many contradictions this row shows._ |
| Stated Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “stated bandstand and in” aktif; penanda “stated building and in” aktif; penanda “stated child at home and in” aktif; penanda “stated has no home stated and in” aktif; penanda “stated house and in” aktif; penanda “stated person and in” aktif; penanda “stated school and in” aktif; penanda “stated student and in” aktif; penanda “stated teacher and in” aktif; has favorite color memiliki nilai; has grade level memiliki nilai; has role memiliki nilai; house number memiliki nilai; is juggler, diikuti teks kosong memiliki nilai; dan on street memiliki nilai. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is parent of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Is Stated As Inverse | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “child of is in”. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “parent of is in”. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “ancestor of is in”. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “ancestor of is in” aktif, penanda “parent of is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “ancestor of is in” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, penanda “subproperty is on” aktif, dan subject bukan object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child of holds reversed” aktif dan penanda “stated as inverse” tidak aktif. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Jumlah is spouse of links yang terkait dengan is parent of links tersebut. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan is parent of meets is spouse of count lebih dari 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Nilai name dari subject yang tertaut pada is parent of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is parent of links tersebut. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is concluded reversed” aktif dan penanda “parent of is concluded” aktif. | _How many conclusions are counted on this row._ |
| Contradiction Count | Ditentukan menurut prioritas: 1 jika penanda “parent of clashes is spouse of” aktif; dalam semua kasus lainnya, 0. | _How many contradictions this row shows._ |
| Stated Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is stated and in” aktif dan penanda “parent of is stated and in” aktif. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is friend of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “friend of is in”. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “friend of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Jumlah is friend of links yang terkait dengan is friend of links tersebut. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “friend of stated here” aktif atau is friend of from is friend of links reversed count lebih dari 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “friend of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is friend of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is friend of links tersebut. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “friend of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “friend of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ has home ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | Bernilai benar jika reasoning yang tertaut pada has home link tersebut memiliki “home is in”. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “home is in” aktif. | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | Bernilai benar jika reasoning yang tertaut pada has home link tersebut tergolong “in”. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada has home link tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “home is in” aktif, penanda “lives at is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “home holds” aktif dan penanda “stated” tidak aktif. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada has home link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada has home link tersebut. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “home is in” aktif. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “home is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “home is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is spouse of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “spouse of is in”. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Jumlah is spouse of links yang terkait dengan is spouse of links tersebut. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse of stated here” aktif atau is spouse of from is spouse of links reversed count lebih dari 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “spouse of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is spouse of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is spouse of links tersebut. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “spouse of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “spouse of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ attends ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Bernilai benar jika reasoning yang tertaut pada attends link tersebut tergolong “in”. | _Whether attends is part of the ontology._ |
| Attends Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Bernilai benar jika subject yang tertaut pada attends link tersebut tergolong “student”. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Bernilai benar jika object yang tertaut pada attends link tersebut tergolong “big school”. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “attends holds” aktif dan penanda “stated” tidak aktif. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada attends link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada attends link tersebut. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “attends is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “attends is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is ancestor of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “ancestor of is in”. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Jumlah is parent of links yang terkait dengan is ancestor of links tersebut. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “ancestor of stated here” aktif atau is ancestor of from is parent of links count lebih dari 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Atribut terdefinisi. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Jumlah vw is ancestor of links closure where holds directly yang terkait dengan is ancestor of links tersebut. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “on”. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan is ancestor of reach count lebih dari 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “ancestor of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is ancestor of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is ancestor of links tersebut. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “ancestor of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “ancestor of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is a child at home of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | Bernilai benar jika reasoning yang tertaut pada is child at home of links tersebut tergolong “child at home of is in”. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “child at home of is in” aktif. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | Jumlah is child at home of paths yang terkait dengan is child at home of links tersebut. | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “child at home of stated here” aktif atau is child at home of from is child at home of paths count lebih dari 0. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Bernilai benar jika reasoning yang tertaut pada is child at home of links tersebut tergolong “in”. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada is child at home of links tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child at home of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is child at home of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is child at home of links tersebut. | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “child at home of is in” aktif. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “child at home of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “child at home of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is a spouse at home of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | Bernilai benar jika reasoning yang tertaut pada is spouse at home of links tersebut tergolong “spouse at home of is in”. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse at home of is in” aktif. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | Jumlah is spouse at home of paths yang terkait dengan is spouse at home of links tersebut. | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse at home of stated here” aktif atau is spouse at home of from is spouse at home of paths count lebih dari 0. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | Bernilai benar jika reasoning yang tertaut pada is spouse at home of links tersebut tergolong “in”. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada is spouse at home of links tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “spouse at home of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is spouse at home of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is spouse at home of links tersebut. | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse at home of is in” aktif. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “spouse at home of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “spouse at home of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ lives at ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | Bernilai benar jika reasoning yang tertaut pada lives at link tersebut tergolong “in”. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “lives at is in” aktif. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Jumlah has home links yang terkait dengan lives at link tersebut. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | Jumlah lives at paths yang terkait dengan lives at link tersebut. | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “lives at stated here” aktif, lives at from has home links count lebih dari 0, atau lives at from lives at paths count lebih dari 0. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “lives at holds” aktif dan penanda “stated” tidak aktif. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada lives at link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada lives at link tersebut. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “lives at is in” aktif. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “lives at is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “lives at is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is grandparent of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Bernilai benar jika reasoning yang tertaut pada is grandparent of links tersebut tergolong “grandparent of is in”. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Jumlah is grandparent of paths yang terkait dengan is grandparent of links tersebut. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “grandparent of stated here” aktif atau is grandparent of from is grandparent of paths count lebih dari 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “grandparent of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is grandparent of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is grandparent of links tersebut. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “grandparent of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “grandparent of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is sibling of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “sibling of is in”. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “sibling of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Jumlah is sibling of links yang terkait dengan is sibling of links tersebut. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “sibling of stated here” aktif atau is sibling of from is sibling of links reversed count lebih dari 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “sibling of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is sibling of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is sibling of links tersebut. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “sibling of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “sibling of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ teaches at ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | Bernilai benar jika reasoning yang tertaut pada teaches at link tersebut tergolong “in”. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches at is in” aktif. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Jumlah teaches at paths yang terkait dengan teaches at link tersebut. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “teaches at stated here” aktif atau teaches at from teaches at paths count lebih dari 0. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teaches at holds” aktif dan penanda “stated” tidak aktif. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada teaches at link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada teaches at link tersebut. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches at is in” aktif. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “teaches at is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “teaches at is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is classmate of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “classmate of is in”. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “classmate of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Jumlah is classmate of links yang terkait dengan is classmate of links tersebut. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “classmate of stated here” aktif atau is classmate of from is classmate of links reversed count lebih dari 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “classmate of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is classmate of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is classmate of links tersebut. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “classmate of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “classmate of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ makes their home with ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | Bernilai benar jika reasoning yang tertaut pada makes home with link tersebut tergolong “in”. | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “makes home with is in” aktif. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | Jumlah is child at home of links yang terkait dengan makes home with link tersebut. | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | Jumlah is child at home of paths yang terkait dengan makes home with link tersebut. | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | Jumlah is spouse at home of links yang terkait dengan makes home with link tersebut. | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | Jumlah is spouse at home of paths yang terkait dengan makes home with link tersebut. | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “makes home with stated here” aktif, makes home with from is child at home of links count lebih dari 0, makes home with from is child at home of paths count lebih dari 0, makes home with from is spouse at home of links count lebih dari 0, atau makes home with from is spouse at home of paths count lebih dari 0. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | Atribut terdefinisi. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | Jumlah vw makes home with links closure where holds directly yang terkait dengan makes home with link tersebut. | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | Bernilai benar jika reasoning yang tertaut pada makes home with link tersebut tergolong “on”. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan makes home with reach count lebih dari 0. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “makes home with holds” aktif dan penanda “stated” tidak aktif. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada makes home with link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada makes home with link tersebut. | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “makes home with is in” aktif. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “makes home with is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “makes home with is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ plays at ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Bernilai benar jika reasoning yang tertaut pada plays at link tersebut tergolong “in”. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “plays at holds” aktif dan penanda “stated” tidak aktif. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada plays at link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada plays at link tersebut. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “plays at is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “plays at is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ teaches ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Atribut terdefinisi. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Bernilai benar jika reasoning yang tertaut pada teaches link tersebut tergolong “in”. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teaches holds” aktif dan penanda “stated” tidak aktif. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada teaches link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada teaches link tersebut. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “teaches is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “teaches is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Table** | ERB table diidentifikasi melalui table name. | — |
| Table Name | Atribut terdefinisi. | — |
| Ontology Role | Atribut terdefinisi. | — |
| Ontology Label | Atribut terdefinisi. | — |
| Rdfs Label | Atribut terdefinisi. | — |
| Subject Field | Atribut terdefinisi. | — |
| Object Field | Atribut terdefinisi. | — |
| Value Field | Atribut terdefinisi. | — |
| Stated Field | Atribut terdefinisi. | — |
| Inverse Label | Atribut terdefinisi. | — |
| Inverse Rdfs Label | Atribut terdefinisi. | — |
| Inverse Stated Field | Atribut terdefinisi. | — |
| Is Symmetric | Atribut terdefinisi. | — |
| Is Transitive | Atribut terdefinisi. | — |
| Is Functional | Atribut terdefinisi. | — |
| Is Irreflexive | Atribut terdefinisi. | — |
| Is Asymmetric | Atribut terdefinisi. | — |
| Sub Property of | Atribut terdefinisi. | — |
| Disjoint With | Atribut terdefinisi. | — |
| Chain of | Atribut terdefinisi. | — |
| Chain From | Atribut terdefinisi. | — |
| Domain Class | Atribut terdefinisi. | — |
| Range Class | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Field** | ERB field diidentifikasi melalui ERB table. | — |
| ERB Table | Atribut terdefinisi. | — |
| Field Name | Atribut terdefinisi. | — |
| Ontology Role | Atribut terdefinisi. | — |
| Ontology Label | Atribut terdefinisi. | — |
| Type of | Atribut terdefinisi. | — |
| Rdfs Label | Atribut terdefinisi. | — |
| Disjoint Classes | Atribut terdefinisi. | — |
| Rows are Distinct | Atribut terdefinisi. | — |
| Is Functional | Atribut terdefinisi. | — |
| Is Symmetric | Atribut terdefinisi. | — |
| Is Transitive | Atribut terdefinisi. | — |
| Is Irreflexive | Atribut terdefinisi. | — |
| Is Asymmetric | Atribut terdefinisi. | — |
| Sub Property of | Atribut terdefinisi. | — |
| Disjoint With | Atribut terdefinisi. | — |
| Domain Class | Atribut terdefinisi. | — |
| Range Class | Atribut terdefinisi. | — |
| Intersection of | Atribut terdefinisi. | — |
| On Property | Atribut terdefinisi. | — |
| On Inverse | Atribut terdefinisi. | — |
| Has Value | Atribut terdefinisi. | — |
| Some Values From | Atribut terdefinisi. | — |
| Min Count | Atribut terdefinisi. | — |
| On Class | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Atribut terdefinisi. | — |
| Predicate | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Object is Literal | Atribut terdefinisi. | — |
| Datatype | Atribut terdefinisi. | — |
| Turtle | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary diidentifikasi melalui label. | — |
| Label | Atribut terdefinisi. | — |
| Namespace | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link diidentifikasi melalui thing. | — |
| Thing | Atribut terdefinisi. | — |
| Property | Atribut terdefinisi. | — |
| Relation | Atribut terdefinisi. | — |
| Vocabulary | Atribut terdefinisi. | — |
| Local Name | Atribut terdefinisi. | — |
| Outside Label | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Atribut terdefinisi. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Atribut terdefinisi. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Atribut terdefinisi. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Atribut terdefinisi. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Atribut terdefinisi. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Atribut terdefinisi. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Atribut terdefinisi. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Atribut terdefinisi. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Atribut terdefinisi. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Atribut terdefinisi. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Atribut terdefinisi. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | Atribut terdefinisi. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Atribut terdefinisi. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Atribut terdefinisi. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Atribut terdefinisi. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Atribut terdefinisi. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Atribut terdefinisi. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Atribut terdefinisi. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | Atribut terdefinisi. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Atribut terdefinisi. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Atribut terdefinisi. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | Atribut terdefinisi. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Atribut terdefinisi. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Atribut terdefinisi. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Atribut terdefinisi. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Atribut terdefinisi. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Atribut terdefinisi. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Atribut terdefinisi. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Atribut terdefinisi. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Atribut terdefinisi. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Atribut terdefinisi. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Atribut terdefinisi. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Atribut terdefinisi. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Atribut terdefinisi. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Atribut terdefinisi. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Atribut terdefinisi. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Atribut terdefinisi. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Atribut terdefinisi. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Atribut terdefinisi. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Atribut terdefinisi. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Atribut terdefinisi. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Atribut terdefinisi. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Atribut terdefinisi. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Dihitung sebagai jumlah detik dari clock set at hingga tanggal dan waktu saat ini dikali clock speed dibulatkan hingga 0 angka di belakang koma detik setelah clock instant jika semua kondisi berikut terpenuhi: penanda “clock is running” aktif dan clock set at memiliki nilai, dan dalam semua kasus lainnya clock instant jika clock instant memiliki nilai, dan dalam semua kasus lainnya nilai kosong. ⚠︎ mekanis <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Atribut terdefinisi. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Nilai total conclusion count pada seluruh attends links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Nilai total stated count pada seluruh attends links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Nilai total conclusion count pada seluruh has home links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Nilai total stated count pada seluruh has home links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Nilai total conclusion count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Nilai total contradiction count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Nilai total stated count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Nilai total conclusion count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Nilai total stated count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | Nilai total conclusion count pada seluruh is child at home of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | Nilai total stated count pada seluruh is child at home of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | Nilai total conclusion count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Nilai total stated count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Nilai total conclusion count pada seluruh is friend of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Nilai total stated count pada seluruh is friend of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Nilai total conclusion count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Nilai total stated count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Nilai total conclusion count pada seluruh is parent of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Nilai total contradiction count pada seluruh is parent of links yang terkait dengan reasoning tersebut. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Nilai total stated count pada seluruh is parent of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Nilai total conclusion count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Nilai total stated count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | Nilai total conclusion count pada seluruh is spouse at home of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | Nilai total stated count pada seluruh is spouse at home of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | Nilai total conclusion count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Nilai total stated count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | Nilai total conclusion count pada seluruh lives at links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Nilai total stated count pada seluruh lives at links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | Nilai total conclusion count pada seluruh makes home with links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | Nilai total stated count pada seluruh makes home with links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | Nilai total conclusion count pada seluruh plays at links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Nilai total stated count pada seluruh plays at links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | Nilai total conclusion count pada seluruh teaches at links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Nilai total stated count pada seluruh teaches at links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Nilai total conclusion count pada seluruh teaches links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Nilai total stated count pada seluruh teaches links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “bandstand”. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “big school”. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “big school student”. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “building”. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “child at home”. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “empty building”. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “has no home stated”. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “house”. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “juggles”. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “not a parent”. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “person”. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “school”. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “student”. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “teacher”. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Dihitung sebagai attends links stated count ditambah has home links stated count ditambah individuals stated count ditambah is ancestor of links stated count ditambah is child at home of links stated count ditambah is classmate of links stated count ditambah is friend of links stated count ditambah is grandparent of links stated count ditambah is parent of links stated count ditambah is sibling of links stated count ditambah is spouse at home of links stated count ditambah is spouse of links stated count ditambah lives at links stated count ditambah makes home with links stated count ditambah plays at links stated count ditambah teaches at links stated count ditambah teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Dihitung sebagai attends links conclusion count ditambah has home links conclusion count ditambah individuals conclusion count ditambah is ancestor of links conclusion count ditambah is child at home of links conclusion count ditambah is classmate of links conclusion count ditambah is friend of links conclusion count ditambah is grandparent of links conclusion count ditambah is parent of links conclusion count ditambah is sibling of links conclusion count ditambah is spouse at home of links conclusion count ditambah is spouse of links conclusion count ditambah lives at links conclusion count ditambah makes home with links conclusion count ditambah plays at links conclusion count ditambah teaches at links conclusion count ditambah teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Dihitung sebagai individuals contradiction count ditambah is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Dihitung sebagai 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Bernilai benar jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of violations adalah 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Contoh data</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:41:28+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | Dihitung sebagai path start label, diikuti “ is a spouse at home of ”, diikuti path end label. | _The row in words._ |
| Upper | Atribut terdefinisi. | _The row that makes isSpouseOf true._ |
| Path Start | Nilai subject dari upper yang tertaut pada is spouse at home of paths tersebut. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | Nilai object dari upper yang tertaut pada is spouse at home of paths tersebut. | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada is spouse at home of paths tersebut tergolong “spouse of holds”. | _Whether the isSpouseOf fact holds._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Meets | Bernilai benar jika path start bukan path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | Bernilai benar jika path start yang tertaut pada is spouse at home of paths tersebut tergolong “has no home stated”. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “start is has no home stated” aktif. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | Bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “spouse at home of is in”. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “spouse at home of is in” aktif. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “in”. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif, penanda “spouse at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan path start bukan path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Nilai subject label dari upper yang tertaut pada is spouse at home of paths tersebut. | _The name of the individual the path begins at._ |
| Path End Label | Nilai object label dari upper yang tertaut pada is spouse at home of paths tersebut. | _The name of the individual the path ends at._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Dihitung sebagai path start label, diikuti “ is grandparent of ”, diikuti path end label, diikuti “ through ”, diikuti middle label. | _The row in words._ |
| Upper | Atribut terdefinisi. | _The row that makes isParentOf true._ |
| Lower | Atribut terdefinisi. | _The row that makes isParentOf true._ |
| Path Start | Nilai subject dari upper yang tertaut pada is grandparent of paths tersebut. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Nilai object dari upper yang tertaut pada is grandparent of paths tersebut. | _Where the isParentOf fact ends._ |
| Lower Start | Nilai subject dari lower yang tertaut pada is grandparent of paths tersebut. | _Where the isParentOf fact begins._ |
| Path End | Nilai object dari lower yang tertaut pada is grandparent of paths tersebut. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. | _Whether the isParentOf fact holds._ |
| Lower Holds | Bernilai benar jika lower yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. | _Whether the isParentOf fact holds._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Meets | Bernilai benar jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “grandparent of is in”. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “grandparent of is in” aktif. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | Nilai subject label dari upper yang tertaut pada is grandparent of paths tersebut. | _The name of the individual the path begins at._ |
| Middle Label | Nilai object label dari upper yang tertaut pada is grandparent of paths tersebut. | _The name of the individual the path passes through._ |
| Path End Label | Nilai object label dari lower yang tertaut pada is grandparent of paths tersebut. | _The name of the individual the path ends at._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | Dihitung sebagai path start label, diikuti “ is a child at home of ”, diikuti path end label. | _The row in words._ |
| Upper | Atribut terdefinisi. | _The row that makes isChildOf true._ |
| Path Start | Nilai object dari upper yang tertaut pada is child at home of paths tersebut. | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | Nilai subject dari upper yang tertaut pada is child at home of paths tersebut. | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada is child at home of paths tersebut tergolong “child of holds reversed”. | _Whether the isChildOf fact holds._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Meets | Bernilai benar jika path start bukan path end. | _Whether the path does not come back to where it began._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | Bernilai benar jika path start yang tertaut pada is child at home of paths tersebut tergolong “child at home”. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “start is child at home” aktif. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | Bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “child at home of is in”. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “child at home of is in” aktif. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | Bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “in”. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif, penanda “child at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan path start bukan path end. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | Nilai object label dari upper yang tertaut pada is child at home of paths tersebut. | _The name of the individual the path begins at._ |
| Path End Label | Nilai subject label dari upper yang tertaut pada is child at home of paths tersebut. | _The name of the individual the path ends at._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | Dihitung sebagai path start label, diikuti “ lives at ”, diikuti path end label, diikuti “ through ”, diikuti middle label. | _The row in words._ |
| Upper | Atribut terdefinisi. | _The row that makes makesHomeWith true._ |
| Lower | Atribut terdefinisi. | _The row that makes hasHome true._ |
| Path Start | Nilai subject dari upper yang tertaut pada lives at path tersebut. | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | Nilai object dari upper yang tertaut pada lives at path tersebut. | _Where the makesHomeWith fact ends._ |
| Lower Start | Nilai subject dari lower yang tertaut pada lives at path tersebut. | _Where the hasHome fact begins._ |
| Path End | Nilai object dari lower yang tertaut pada lives at path tersebut. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada lives at path tersebut memenuhi kondisi “makes home with holds”. | _Whether the makesHomeWith fact holds._ |
| Lower Holds | Bernilai benar jika lower yang tertaut pada lives at path tersebut memiliki “home holds”. | _Whether the hasHome fact holds._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Meets | Bernilai benar jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada lives at path tersebut tergolong “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | Bernilai benar jika reasoning yang tertaut pada lives at path tersebut tergolong “in”. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “lives at is in” aktif. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | Nilai subject label dari upper yang tertaut pada lives at path tersebut. | _The name of the individual the path begins at._ |
| Middle Label | Nilai object label dari upper yang tertaut pada lives at path tersebut. | _The name of the individual the path passes through._ |
| Path End Label | Nilai object label dari lower yang tertaut pada lives at path tersebut. | _The name of the individual the path ends at._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Dihitung sebagai path start label, diikuti “ teaches at ”, diikuti path end label, diikuti “ through ”, diikuti middle label. | _The row in words._ |
| Upper | Atribut terdefinisi. | _The row that makes teaches true._ |
| Lower | Atribut terdefinisi. | _The row that makes attends true._ |
| Path Start | Nilai subject dari upper yang tertaut pada teaches at path tersebut. | _Where the path begins: who the teaches fact is said of._ |
| Middle | Nilai object dari upper yang tertaut pada teaches at path tersebut. | _Where the teaches fact ends._ |
| Lower Start | Nilai subject dari lower yang tertaut pada teaches at path tersebut. | _Where the attends fact begins._ |
| Path End | Nilai object dari lower yang tertaut pada teaches at path tersebut. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada teaches at path tersebut memenuhi kondisi “teaches holds”. | _Whether the teaches fact holds._ |
| Lower Holds | Bernilai benar jika lower yang tertaut pada teaches at path tersebut memenuhi kondisi “attends holds”. | _Whether the attends fact holds._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Meets | Bernilai benar jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada teaches at path tersebut tergolong “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | Bernilai benar jika reasoning yang tertaut pada teaches at path tersebut tergolong “in”. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “teaches at is in” aktif. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | Nilai subject label dari upper yang tertaut pada teaches at path tersebut. | _The name of the individual the path begins at._ |
| Middle Label | Nilai object label dari upper yang tertaut pada teaches at path tersebut. | _The name of the individual the path passes through._ |
| Path End Label | Nilai object label dari lower yang tertaut pada teaches at path tersebut. | _The name of the individual the path ends at._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Atribut terdefinisi. | _link (a property's fact) or class (a membership)._ |
| Term | Atribut terdefinisi. | _The property or the class._ |
| Words | Atribut terdefinisi. | _The term in words: its label where the ontology gives one._ |
| Table Name | Atribut terdefinisi. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Atribut terdefinisi. | _The field holding who the fact is said of._ |
| Object Field | Atribut terdefinisi. | _The field holding what it links to; none for a class._ |
| Holds Field | Atribut terdefinisi. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Atribut terdefinisi. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Atribut terdefinisi. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Atribut terdefinisi. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Contoh data</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Atribut terdefinisi. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Atribut terdefinisi. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Atribut terdefinisi. | _The table whose rows can fail it._ |
| Subject Field | Atribut terdefinisi. | _The field holding the first individual._ |
| Object Field | Atribut terdefinisi. | _The field holding the second; none for classes._ |
| Flag Field | Atribut terdefinisi. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Contoh data</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Atribut terdefinisi. | _What it says._ |
| Why | Atribut terdefinisi. | _Why no formula reads it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Atribut terdefinisi. | _The class in words._ |
| Intersection of | Atribut terdefinisi. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Atribut terdefinisi. | _The property the definition asks about._ |
| On Inverse | Atribut terdefinisi. | _TRUE when the property is read backwards._ |
| Has Value | Atribut terdefinisi. | _The value, or the individual, the property must have._ |
| Some Values From | Atribut terdefinisi. | _The class at least one of the property's values must be of._ |
| Min Count | Atribut terdefinisi. | _The least number of the property's values._ |
| Min Count From | Atribut terdefinisi. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Atribut terdefinisi. | _The class the counted values must be of._ |
| Max Count | Atribut terdefinisi. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Atribut terdefinisi. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Atribut terdefinisi. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Atribut terdefinisi. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Atribut terdefinisi. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Atribut terdefinisi. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Contoh data</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Jenis Fakta

- Setiap **is parent of links** dapat merujuk pada satu **individual**
- Setiap **is friend of links** dapat merujuk pada satu **individual**
- Setiap **has home link** dapat merujuk pada satu **individual**
- Setiap **is spouse of links** dapat merujuk pada satu **individual**
- Setiap **attends link** dapat merujuk pada satu **individual**
- Setiap **is ancestor of links** dapat merujuk pada satu **individual**
- Setiap **is child at home of links** dapat merujuk pada satu **individual**
- Setiap **is spouse at home of links** dapat merujuk pada satu **individual**
- Setiap **lives at link** dapat merujuk pada satu **individual**
- Setiap **is grandparent of links** dapat merujuk pada satu **individual**
- Setiap **is sibling of links** dapat merujuk pada satu **individual**
- Setiap **teaches at link** dapat merujuk pada satu **individual**
- Setiap **is classmate of links** dapat merujuk pada satu **individual**
- Setiap **makes home with link** dapat merujuk pada satu **individual**
- Setiap **plays at link** dapat merujuk pada satu **individual**
- Setiap **teaches link** dapat merujuk pada satu **individual**
- Setiap **is spouse at home of paths** dapat merujuk pada satu **is spouse of links**
- Setiap **is grandparent of paths** dapat merujuk pada satu **is parent of links**
- Setiap **is child at home of paths** dapat merujuk pada satu **is parent of links**
- Setiap **lives at path** dapat merujuk pada satu **makes home with link**
- Setiap **lives at path** dapat merujuk pada satu **has home link**
- Setiap **teaches at path** dapat merujuk pada satu **teaches link**
- Setiap **teaches at path** dapat merujuk pada satu **attends link**

## 2b Aturan Keterjangkauan

_Aturan keterjangkauan adalah tutupan transitif: relasi yang berlaku tidak hanya
secara langsung, tetapi juga melalui rantai apa pun dari relasi yang sama. Sisi yang dinyatakan
merupakan satu-satunya sumber kebenaran; sisi yang disimpulkan adalah konsekuensi logisnya._

- **Is Ancestor of Closure** — suatu is ancestor of links dapat dijangkau dari is ancestor of links lain melalui relasi **is ancestor of**
  jika yang kedua dapat dicapai dari yang pertama dengan mengikuti satu atau lebih sisi **is ancestor of**
  (dari subject ke object), baik dinyatakan secara langsung maupun dicapai secara transitif.
  - Suatu sisi bersifat **dinyatakan** jika terdapat langsung dalam is ancestor of links; sisi bersifat **disimpulkan**
    jika tidak ada sisi langsung yang menyatakannya, tetapi sisi itu mengikuti dari rantai sisi yang dinyatakan.
  - **Jarak lompatan** suatu pasangan yang terjangkau adalah panjang rantai terpendek semacam itu
    (1 untuk sisi yang dinyatakan secara langsung).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — suatu makes home with link dapat dijangkau dari makes home with link lain melalui relasi **makes home with**
  jika yang kedua dapat dicapai dari yang pertama dengan mengikuti satu atau lebih sisi **makes home with**
  (dari subject ke object), baik dinyatakan secara langsung maupun dicapai secara transitif.
  - Suatu sisi bersifat **dinyatakan** jika terdapat langsung dalam makes home with links; sisi bersifat **disimpulkan**
    jika tidak ada sisi langsung yang menyatakannya, tetapi sisi itu mengikuti dari rantai sisi yang dinyatakan.
  - **Jarak lompatan** suatu pasangan yang terjangkau adalah panjang rantai terpendek semacam itu
    (1 untuk sisi yang dinyatakan secara langsung).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 Aturan Operatif

_Belum ada aturan operatif. Kolom wajib dan kunci asing dengan sendirinya menyiratkan aturan struktural
`harus`; untuk menyatakan kewajiban semantik (`harus` / `tidak boleh` / `sebaiknya`), tambahkan tabel **Constraints** yang baris-barisnya menunjuk ke
kolom terhitung bertipe boolean. Lihat README alat ini untuk ketentuan kolomnya._

## 4 Aturan Definisional

_Semua pernyataan mengungkapkan kebenaran dalam domain bisnis; bukan prosedur
dan bukan pula perintah. “Jika dan hanya jika” dihindari dan diganti dengan “hanya jika” agar
syarat perlu yang searah tidak disalahartikan sebagai kesetaraan. Tanda
**⚠︎ mekanis** menandai aturan yang rumusan deterministiknya setia pada rumus
tetapi kaku — isyarat untuk penyuntingan ulang yang opsional, bukan suatu cacat._

| ID | Aturan deklaratif |
|----|------------------|
| **DR-1 Name** | Untuk setiap individual, name ditentukan menurut urutan prioritas berikut:<br>1. individual ID, jika label kosong;<br>2. dalam semua kasus lainnya, label. |
| **DR-2 Bandstand Class is in** | Untuk setiap individual, bandstand class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-3 Is Bandstand** | Setiap individual dianggap “bandstand” jika semua kondisi berikut terpenuhi: penanda “bandstand class is in” aktif dan penanda “stated bandstand” aktif. |
| **DR-4 Attends As Object Count** | Untuk setiap individual, attends as object count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-5 Domain Range is on** | Untuk setiap individual, domain range is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-6 Is School by Domain** | Setiap individual dianggap “school by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan attends as object count lebih dari 0. |
| **DR-7 School Class is in** | Untuk setiap individual, school class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-8 Is School** | Setiap individual dianggap “school” jika semua kondisi berikut terpenuhi: penanda “school class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated school” aktif atau penanda “school by domain” aktif. |
| **DR-9 Attends As Subject Count** | Untuk setiap individual, attends as subject count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-10 Is Student by Domain** | Setiap individual dianggap “student by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: attends as subject count lebih dari 0, has grade level memiliki nilai, atau has role memiliki nilai. |
| **DR-11 Student Class is in** | Untuk setiap individual, student class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-12 Is Student** | Setiap individual dianggap “student” jika semua kondisi berikut terpenuhi: penanda “student class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated student” aktif atau penanda “student by domain” aktif. |
| **DR-13 Big School Min Size** | Untuk setiap individual, big school min size diambil dari reasoning yang tertaut. |
| **DR-14 Big School Count** | Untuk setiap individual, big school count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “subject is student”. |
| **DR-15 Big School Class is in** | Untuk setiap individual, big school class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-16 Is Big School** | Setiap individual dianggap “big school” jika semua kondisi berikut terpenuhi: penanda “big school class is in” aktif dan semua kondisi berikut terpenuhi: penanda “school” aktif dan big school count tidak kurang dari big school min size. |
| **DR-17 Big School Student Count** | Untuk setiap individual, big school student count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “object is big school”. |
| **DR-18 Big School Student Class is in** | Untuk setiap individual, big school student class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-19 Is Big School Student** | Setiap individual dianggap “big school student” jika semua kondisi berikut terpenuhi: penanda “big school student class is in” aktif dan big school student count lebih dari 0. |
| **DR-20 Subclass is on** | Untuk setiap individual, subclass is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-21 Is Building by Subclass** | Setiap individual dianggap “building by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “school” aktif. |
| **DR-22 Building Class is in** | Untuk setiap individual, building class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-23 Is Building** | Setiap individual dianggap “building” jika semua kondisi berikut terpenuhi: penanda “building class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated building” aktif atau penanda “building by subclass” aktif. |
| **DR-24 Child At Home Class is in** | Untuk setiap individual, child at home class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-25 Is Child At Home Itself** | Setiap individual dianggap “child at home itself” jika semua kondisi berikut terpenuhi: penanda “child at home class is in” aktif dan penanda “stated child at home” aktif. |
| **DR-26 Is Has No Home Stated by Subclass** | Setiap individual dianggap “has no home stated by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “child at home itself” aktif. |
| **DR-27 Has No Home Stated Class is in** | Untuk setiap individual, has no home stated class is in bernilai benar jika reasoning yang tertaut pada individual tersebut memiliki “no home stated class is in”. |
| **DR-28 Is Has No Home Stated Itself** | Setiap individual dianggap “has no home stated itself” jika semua kondisi berikut terpenuhi: penanda “no home stated class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated has no home stated” aktif atau penanda “has no home stated by subclass” aktif. |
| **DR-29 Has Home As Subject Count** | Untuk setiap individual, has home as subject count adalah jumlah has home links dari individual tersebut yang memiliki “home holds”. |
| **DR-30 Is Ancestor of As Subject Count** | Untuk setiap individual, is ancestor of as subject count adalah jumlah is ancestor of links dari individual tersebut yang tergolong “ancestor of holds”. |
| **DR-31 Is Friend of As Subject Count** | Untuk setiap individual, is friend of as subject count adalah jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. |
| **DR-32 Is Parent of As Subject Count** | Untuk setiap individual, is parent of as subject count adalah jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. |
| **DR-33 Is Sibling of As Subject Count** | Untuk setiap individual, is sibling of as subject count adalah jumlah is sibling of links dari individual tersebut yang tergolong “sibling of holds”. |
| **DR-34 Is Spouse of As Subject Count** | Untuk setiap individual, is spouse of as subject count adalah jumlah is spouse of links dari individual tersebut yang tergolong “spouse of holds”. |
| **DR-35 Is Ancestor of As Object Count** | Untuk setiap individual, is ancestor of as object count adalah jumlah is ancestor of links dari individual tersebut yang tergolong “ancestor of holds”. |
| **DR-36 Is Friend of As Object Count** | Untuk setiap individual, is friend of as object count adalah jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. |
| **DR-37 Is Parent of As Object Count** | Untuk setiap individual, is parent of as object count adalah jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. |
| **DR-38 Is Person by Domain** | Setiap individual dianggap “person by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: has home as subject count lebih dari 0; is ancestor of as subject count lebih dari 0; is friend of as subject count lebih dari 0; is parent of as subject count lebih dari 0; is sibling of as subject count lebih dari 0; is spouse of as subject count lebih dari 0; is ancestor of as object count lebih dari 0; is friend of as object count lebih dari 0; is parent of as object count lebih dari 0; has favorite color memiliki nilai; atau is juggler, diikuti teks kosong memiliki nilai. |
| **DR-39 Is Not a Parent by Subclass** | Setiap individual dianggap “not a parent by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “child at home itself” aktif. |
| **DR-40 Not a Parent Class is in** | Untuk setiap individual, not a parent class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-41 Is Not a Parent Itself** | Setiap individual dianggap “not a parent itself” jika semua kondisi berikut terpenuhi: penanda “not a parent class is in” aktif dan penanda “not a parent by subclass” aktif. |
| **DR-42 Is Person by Subclass** | Setiap individual dianggap “person by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “has no home stated itself” aktif, penanda “not a parent itself” aktif, atau penanda “student” aktif. |
| **DR-43 Person Class is in** | Untuk setiap individual, person class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-44 Is Person** | Setiap individual dianggap “person” jika semua kondisi berikut terpenuhi: penanda “person class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated person” aktif, penanda “person by domain” aktif, atau penanda “person by subclass” aktif. |
| **DR-45 Has No Home Stated Count** | Untuk setiap individual, has no home stated count adalah jumlah has home links dari individual tersebut yang memiliki “home holds”. |
| **DR-46 Is Has No Home Stated by Definition** | Setiap individual dianggap “has no home stated by definition” jika semua kondisi berikut terpenuhi: penanda “person” aktif dan has no home stated count adalah 0. |
| **DR-47 Is Has No Home Stated** | Setiap individual dianggap “has no home stated” jika semua kondisi berikut terpenuhi: penanda “no home stated class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “has no home stated itself” aktif atau penanda “has no home stated by definition” aktif. |
| **DR-48 Not a Parent Count** | Untuk setiap individual, not a parent count adalah jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. |
| **DR-49 Is Not a Parent by Definition** | Setiap individual dianggap “not a parent by definition” jika semua kondisi berikut terpenuhi: penanda “person” aktif dan not a parent count adalah 0. |
| **DR-50 Is Not a Parent** | Setiap individual dianggap “not a parent” jika semua kondisi berikut terpenuhi: penanda “not a parent class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “not a parent itself” aktif atau penanda “not a parent by definition” aktif. |
| **DR-51 Is Child At Home by Definition** | Setiap individual dianggap “child at home by definition” jika semua kondisi berikut terpenuhi: penanda “has no home stated” aktif dan penanda “not a parent” aktif. |
| **DR-52 Is Child At Home** | Setiap individual dianggap “child at home” jika semua kondisi berikut terpenuhi: penanda “child at home class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “child at home itself” aktif atau penanda “child at home by definition” aktif. |
| **DR-53 Empty Building Count** | Untuk setiap individual, empty building count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-54 Empty Building Class is in** | Untuk setiap individual, empty building class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-55 Is Empty Building** | Setiap individual dianggap “empty building” jika semua kondisi berikut terpenuhi: penanda “empty building class is in” aktif dan semua kondisi berikut terpenuhi: penanda “building” aktif dan empty building count adalah 0. |
| **DR-56 Has Home As Object Count** | Untuk setiap individual, has home as object count adalah jumlah has home links dari individual tersebut yang memiliki “home holds”. |
| **DR-57 Lives At As Object Count** | Untuk setiap individual, lives at as object count adalah jumlah lives at links dari individual tersebut yang memenuhi kondisi “lives at holds”. |
| **DR-58 Is House by Domain** | Setiap individual dianggap “house by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: has home as object count lebih dari 0, lives at as object count lebih dari 0, house number memiliki nilai, atau on street memiliki nilai. |
| **DR-59 House Class is in** | Untuk setiap individual, house class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-60 Is House** | Setiap individual dianggap “house” jika semua kondisi berikut terpenuhi: penanda “house class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated house” aktif atau penanda “house by domain” aktif. |
| **DR-61 Juggles Class is in** | Untuk setiap individual, juggles class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-62 Is Juggles** | Setiap individual dianggap “juggles” jika semua kondisi berikut terpenuhi: penanda “juggles class is in” aktif dan semua kondisi berikut terpenuhi: is juggler, diikuti teks kosong memiliki nilai dan is juggler adalah benar. |
| **DR-63 Teacher Class is in** | Untuk setiap individual, teacher class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-64 Is Teacher** | Setiap individual dianggap “teacher” jika semua kondisi berikut terpenuhi: penanda “teacher class is in” aktif dan penanda “stated teacher” aktif. |
| **DR-65 Is Bandstand Concluded** | Setiap individual dianggap “bandstand concluded” jika semua kondisi berikut terpenuhi: penanda “bandstand” aktif dan penanda “stated bandstand” tidak aktif. |
| **DR-66 Is Building Concluded** | Setiap individual dianggap “building concluded” jika semua kondisi berikut terpenuhi: penanda “building” aktif dan penanda “stated building” tidak aktif. |
| **DR-67 Is Child At Home Concluded** | Setiap individual dianggap “child at home concluded” jika semua kondisi berikut terpenuhi: penanda “child at home” aktif dan penanda “stated child at home” tidak aktif. |
| **DR-68 Is Has No Home Stated Concluded** | Setiap individual dianggap “has no home stated concluded” jika semua kondisi berikut terpenuhi: penanda “has no home stated” aktif dan penanda “stated has no home stated” tidak aktif. |
| **DR-69 Is House Concluded** | Setiap individual dianggap “house concluded” jika semua kondisi berikut terpenuhi: penanda “house” aktif dan penanda “stated house” tidak aktif. |
| **DR-70 Is Person Concluded** | Setiap individual dianggap “person concluded” jika semua kondisi berikut terpenuhi: penanda “person” aktif dan penanda “stated person” tidak aktif. |
| **DR-71 Is School Concluded** | Setiap individual dianggap “school concluded” jika semua kondisi berikut terpenuhi: penanda “school” aktif dan penanda “stated school” tidak aktif. |
| **DR-72 Is Student Concluded** | Setiap individual dianggap “student concluded” jika semua kondisi berikut terpenuhi: penanda “student” aktif dan penanda “stated student” tidak aktif. |
| **DR-73 Is Teacher Concluded** | Setiap individual dianggap “teacher concluded” jika semua kondisi berikut terpenuhi: penanda “teacher” aktif dan penanda “stated teacher” tidak aktif. |
| **DR-74 Disjoint is on** | Untuk setiap individual, disjoint is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-75 Is House and Person** | Setiap individual dianggap “house and person” jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “house” aktif, dan penanda “person” aktif. |
| **DR-76 Is Stated Bandstand and in** | Setiap individual dianggap “stated bandstand and in” jika semua kondisi berikut terpenuhi: penanda “stated bandstand” aktif dan penanda “bandstand class is in” aktif. |
| **DR-77 Is Stated Building and in** | Setiap individual dianggap “stated building and in” jika semua kondisi berikut terpenuhi: penanda “stated building” aktif dan penanda “building class is in” aktif. |
| **DR-78 Is Stated Child At Home and in** | Setiap individual dianggap “stated child at home and in” jika semua kondisi berikut terpenuhi: penanda “stated child at home” aktif dan penanda “child at home class is in” aktif. |
| **DR-79 Is Stated Has No Home Stated and in** | Setiap individual dianggap “stated has no home stated and in” jika semua kondisi berikut terpenuhi: penanda “stated has no home stated” aktif dan penanda “no home stated class is in” aktif. |
| **DR-80 Is Stated House and in** | Setiap individual dianggap “stated house and in” jika semua kondisi berikut terpenuhi: penanda “stated house” aktif dan penanda “house class is in” aktif. |
| **DR-81 Is Stated Person and in** | Setiap individual dianggap “stated person and in” jika semua kondisi berikut terpenuhi: penanda “stated person” aktif dan penanda “person class is in” aktif. |
| **DR-82 Is Stated School and in** | Setiap individual dianggap “stated school and in” jika semua kondisi berikut terpenuhi: penanda “stated school” aktif dan penanda “school class is in” aktif. |
| **DR-83 Is Stated Student and in** | Setiap individual dianggap “stated student and in” jika semua kondisi berikut terpenuhi: penanda “stated student” aktif dan penanda “student class is in” aktif. |
| **DR-84 Is Stated Teacher and in** | Setiap individual dianggap “stated teacher and in” jika semua kondisi berikut terpenuhi: penanda “stated teacher” aktif dan penanda “teacher class is in” aktif. |
| **DR-85 Conclusion Count** | Untuk setiap individual, conclusion count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “bandstand concluded” aktif, penanda “big school” aktif, penanda “big school student” aktif, penanda “building concluded” aktif, penanda “child at home concluded” aktif, penanda “empty building” aktif, penanda “has no home stated concluded” aktif, penanda “house concluded” aktif, penanda “juggles” aktif, penanda “not a parent” aktif, penanda “person concluded” aktif, penanda “school concluded” aktif, penanda “student concluded” aktif, dan penanda “teacher concluded” aktif. |
| **DR-86 Contradiction Count** | Untuk setiap individual, contradiction count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “house and person” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-87 Stated Count** | Untuk setiap individual, stated count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “stated bandstand and in” aktif; penanda “stated building and in” aktif; penanda “stated child at home and in” aktif; penanda “stated has no home stated and in” aktif; penanda “stated house and in” aktif; penanda “stated person and in” aktif; penanda “stated school and in” aktif; penanda “stated student and in” aktif; penanda “stated teacher and in” aktif; has favorite color memiliki nilai; has grade level memiliki nilai; has role memiliki nilai; house number memiliki nilai; is juggler, diikuti teks kosong memiliki nilai; dan on street memiliki nilai. |
| **DR-88 Name** | Untuk setiap is parent of links, name dihitung sebagai subject label, diikuti “ is parent of ”, diikuti object label. |
| **DR-89 Is Child of is in** | Untuk setiap is parent of links, is child of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “child of is in”. |
| **DR-90 Is Parent of is in** | Untuk setiap is parent of links, is parent of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “parent of is in”. |
| **DR-91 Inverse is on** | Untuk setiap is parent of links, inverse is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-92 Is Child of Holds Reversed** | Setiap is parent of links dianggap “child of holds reversed” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. |
| **DR-93 Is Parent of Holds** | Setiap is parent of links dianggap “parent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object. |
| **DR-94 Is Ancestor of is in** | Untuk setiap is parent of links, is ancestor of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “ancestor of is in”. |
| **DR-95 Subproperty is on** | Untuk setiap is parent of links, subproperty is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-96 Is Ancestor of Holds** | Setiap is parent of links dianggap “ancestor of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “ancestor of is in” aktif, penanda “parent of is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “ancestor of is in” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, penanda “subproperty is on” aktif, dan subject bukan object. |
| **DR-97 Is Child of is Concluded Reversed** | Setiap is parent of links dianggap “child of is concluded reversed” jika semua kondisi berikut terpenuhi: penanda “child of holds reversed” aktif dan penanda “stated as inverse” tidak aktif. |
| **DR-98 Is Parent of is Concluded** | Setiap is parent of links dianggap “parent of is concluded” jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-99 Is Parent of Meets is Spouse of Count** | Untuk setiap is parent of links, is parent of meets is spouse of count adalah jumlah is spouse of links yang terkait dengan is parent of links tersebut. |
| **DR-100 Disjoint is on** | Untuk setiap is parent of links, disjoint is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-101 Is Parent of Clashes is Spouse of** | Setiap is parent of links dianggap “parent of clashes is spouse of” jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan is parent of meets is spouse of count lebih dari 0. |
| **DR-102 Subject Label** | Untuk setiap is parent of links, subject label adalah name dari subject yang tertaut pada is parent of links tersebut. |
| **DR-103 Object Label** | Untuk setiap is parent of links, object label adalah name dari object yang tertaut pada is parent of links tersebut. |
| **DR-104 Is Child of is Stated and in** | Setiap is parent of links dianggap “child of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. |
| **DR-105 Is Parent of is Stated and in** | Setiap is parent of links dianggap “parent of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif. |
| **DR-106 Conclusion Count** | Untuk setiap is parent of links, conclusion count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is concluded reversed” aktif dan penanda “parent of is concluded” aktif. |
| **DR-107 Contradiction Count** | Untuk setiap is parent of links, contradiction count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “parent of clashes is spouse of” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-108 Stated Count** | Untuk setiap is parent of links, stated count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is stated and in” aktif dan penanda “parent of is stated and in” aktif. |
| **DR-109 Name** | Untuk setiap is friend of links, name dihitung sebagai subject label, diikuti “ is friend of ”, diikuti object label. |
| **DR-110 Is Friend of is in** | Untuk setiap is friend of links, is friend of is in bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “friend of is in”. |
| **DR-111 Is Friend of Stated Here** | Setiap is friend of links dianggap “friend of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. |
| **DR-112 Symmetric is on** | Untuk setiap is friend of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “on”. |
| **DR-113 Is Friend of Holds Reversed** | Setiap is friend of links dianggap “friend of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “friend of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | Untuk setiap is friend of links, is friend of from is friend of links reversed count adalah jumlah is friend of links yang terkait dengan is friend of links tersebut. |
| **DR-115 Is Friend of Holds** | Setiap is friend of links dianggap “friend of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “friend of stated here” aktif atau is friend of from is friend of links reversed count lebih dari 0. |
| **DR-116 Is Friend of is Concluded** | Setiap is friend of links dianggap “friend of is concluded” jika semua kondisi berikut terpenuhi: penanda “friend of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-117 Subject Label** | Untuk setiap is friend of links, subject label adalah name dari subject yang tertaut pada is friend of links tersebut. |
| **DR-118 Object Label** | Untuk setiap is friend of links, object label adalah name dari object yang tertaut pada is friend of links tersebut. |
| **DR-119 Is Friend of is Stated and in** | Setiap is friend of links dianggap “friend of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. |
| **DR-120 Conclusion Count** | Untuk setiap is friend of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “friend of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-121 Stated Count** | Untuk setiap is friend of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “friend of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-122 Name** | Untuk setiap has home link, name dihitung sebagai subject label, diikuti “ has home ”, diikuti object label. |
| **DR-123 Has Home is in** | Untuk setiap has home link, has home is in bernilai benar jika reasoning yang tertaut pada has home link tersebut memiliki “home is in”. |
| **DR-124 Has Home Holds** | Setiap has home link dianggap memiliki “home holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “home is in” aktif. |
| **DR-125 Lives At is in** | Untuk setiap has home link, lives at is in bernilai benar jika reasoning yang tertaut pada has home link tersebut tergolong “in”. |
| **DR-126 Subproperty is on** | Untuk setiap has home link, subproperty is on bernilai benar jika reasoning yang tertaut pada has home link tersebut tergolong “on”. |
| **DR-127 Lives At Holds** | Setiap has home link dianggap memenuhi kondisi “lives at holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “home is in” aktif, penanda “lives at is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object. |
| **DR-128 Has Home is Concluded** | Setiap has home link dianggap memiliki “home is concluded” jika semua kondisi berikut terpenuhi: penanda “home holds” aktif dan penanda “stated” tidak aktif. |
| **DR-129 Subject Label** | Untuk setiap has home link, subject label adalah name dari subject yang tertaut pada has home link tersebut. |
| **DR-130 Object Label** | Untuk setiap has home link, object label adalah name dari object yang tertaut pada has home link tersebut. |
| **DR-131 Has Home is Stated and in** | Setiap has home link dianggap memiliki “home is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “home is in” aktif. |
| **DR-132 Conclusion Count** | Untuk setiap has home link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “home is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-133 Stated Count** | Untuk setiap has home link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “home is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-134 Name** | Untuk setiap is spouse of links, name dihitung sebagai subject label, diikuti “ is spouse of ”, diikuti object label. |
| **DR-135 Is Spouse of is in** | Untuk setiap is spouse of links, is spouse of is in bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “spouse of is in”. |
| **DR-136 Is Spouse of Stated Here** | Setiap is spouse of links dianggap “spouse of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. |
| **DR-137 Symmetric is on** | Untuk setiap is spouse of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “on”. |
| **DR-138 Is Spouse of Holds Reversed** | Setiap is spouse of links dianggap “spouse of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | Untuk setiap is spouse of links, is spouse of from is spouse of links reversed count adalah jumlah is spouse of links yang terkait dengan is spouse of links tersebut. |
| **DR-140 Is Spouse of Holds** | Setiap is spouse of links dianggap “spouse of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse of stated here” aktif atau is spouse of from is spouse of links reversed count lebih dari 0. |
| **DR-141 Is Spouse of is Concluded** | Setiap is spouse of links dianggap “spouse of is concluded” jika semua kondisi berikut terpenuhi: penanda “spouse of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-142 Subject Label** | Untuk setiap is spouse of links, subject label adalah name dari subject yang tertaut pada is spouse of links tersebut. |
| **DR-143 Object Label** | Untuk setiap is spouse of links, object label adalah name dari object yang tertaut pada is spouse of links tersebut. |
| **DR-144 Is Spouse of is Stated and in** | Setiap is spouse of links dianggap “spouse of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. |
| **DR-145 Conclusion Count** | Untuk setiap is spouse of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-146 Stated Count** | Untuk setiap is spouse of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-147 Name** | Untuk setiap attends link, name dihitung sebagai subject label, diikuti “ attends ”, diikuti object label. |
| **DR-148 Attends is in** | Untuk setiap attends link, attends is in bernilai benar jika reasoning yang tertaut pada attends link tersebut tergolong “in”. |
| **DR-149 Attends Holds** | Setiap attends link dianggap memenuhi kondisi “attends holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. |
| **DR-150 Subject is Student** | Untuk setiap attends link, subject is student bernilai benar jika subject yang tertaut pada attends link tersebut tergolong “student”. |
| **DR-151 Object is Big School** | Untuk setiap attends link, object is big school bernilai benar jika object yang tertaut pada attends link tersebut tergolong “big school”. |
| **DR-152 Attends is Concluded** | Setiap attends link dianggap memenuhi kondisi “attends is concluded” jika semua kondisi berikut terpenuhi: penanda “attends holds” aktif dan penanda “stated” tidak aktif. |
| **DR-153 Subject Label** | Untuk setiap attends link, subject label adalah name dari subject yang tertaut pada attends link tersebut. |
| **DR-154 Object Label** | Untuk setiap attends link, object label adalah name dari object yang tertaut pada attends link tersebut. |
| **DR-155 Attends is Stated and in** | Setiap attends link dianggap memenuhi kondisi “attends is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. |
| **DR-156 Conclusion Count** | Untuk setiap attends link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “attends is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-157 Stated Count** | Untuk setiap attends link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “attends is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-158 Name** | Untuk setiap is ancestor of links, name dihitung sebagai subject label, diikuti “ is ancestor of ”, diikuti object label. |
| **DR-159 Is Ancestor of is in** | Untuk setiap is ancestor of links, is ancestor of is in bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “ancestor of is in”. |
| **DR-160 Is Ancestor of Stated Here** | Setiap is ancestor of links dianggap “ancestor of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | Untuk setiap is ancestor of links, is ancestor of from is parent of links count adalah jumlah is parent of links yang terkait dengan is ancestor of links tersebut. |
| **DR-162 Holds Directly** | Setiap is ancestor of links dianggap memenuhi kondisi “holds directly” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “ancestor of stated here” aktif atau is ancestor of from is parent of links count lebih dari 0. |
| **DR-163 Is Ancestor of Reach Count** | Untuk setiap is ancestor of links, is ancestor of reach count adalah jumlah vw is ancestor of links closure where holds directly yang terkait dengan is ancestor of links tersebut. |
| **DR-164 Transitive is on** | Untuk setiap is ancestor of links, transitive is on bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “on”. |
| **DR-165 Is Ancestor of Holds** | Setiap is ancestor of links dianggap “ancestor of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan is ancestor of reach count lebih dari 0. |
| **DR-166 Is Ancestor of is Concluded** | Setiap is ancestor of links dianggap “ancestor of is concluded” jika semua kondisi berikut terpenuhi: penanda “ancestor of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-167 Subject Label** | Untuk setiap is ancestor of links, subject label adalah name dari subject yang tertaut pada is ancestor of links tersebut. |
| **DR-168 Object Label** | Untuk setiap is ancestor of links, object label adalah name dari object yang tertaut pada is ancestor of links tersebut. |
| **DR-169 Is Ancestor of is Stated and in** | Setiap is ancestor of links dianggap “ancestor of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. |
| **DR-170 Conclusion Count** | Untuk setiap is ancestor of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “ancestor of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-171 Stated Count** | Untuk setiap is ancestor of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “ancestor of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-172 Name** | Untuk setiap is child at home of links, name dihitung sebagai subject label, diikuti “ is a child at home of ”, diikuti object label. |
| **DR-173 Is Child At Home of is in** | Untuk setiap is child at home of links, is child at home of is in bernilai benar jika reasoning yang tertaut pada is child at home of links tersebut tergolong “child at home of is in”. |
| **DR-174 Is Child At Home of Stated Here** | Setiap is child at home of links dianggap “child at home of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “child at home of is in” aktif. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | Untuk setiap is child at home of links, is child at home of from is child at home of paths count adalah jumlah is child at home of paths yang terkait dengan is child at home of links tersebut. |
| **DR-176 Is Child At Home of Holds** | Setiap is child at home of links dianggap “child at home of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “child at home of stated here” aktif atau is child at home of from is child at home of paths count lebih dari 0. |
| **DR-177 Makes Home With is in** | Untuk setiap is child at home of links, makes home with is in bernilai benar jika reasoning yang tertaut pada is child at home of links tersebut tergolong “in”. |
| **DR-178 Subproperty is on** | Untuk setiap is child at home of links, subproperty is on bernilai benar jika reasoning yang tertaut pada is child at home of links tersebut tergolong “on”. |
| **DR-179 Makes Home With Holds** | Setiap is child at home of links dianggap memenuhi kondisi “makes home with holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object. |
| **DR-180 Is Child At Home of is Concluded** | Setiap is child at home of links dianggap “child at home of is concluded” jika semua kondisi berikut terpenuhi: penanda “child at home of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-181 Subject Label** | Untuk setiap is child at home of links, subject label adalah name dari subject yang tertaut pada is child at home of links tersebut. |
| **DR-182 Object Label** | Untuk setiap is child at home of links, object label adalah name dari object yang tertaut pada is child at home of links tersebut. |
| **DR-183 Is Child At Home of is Stated and in** | Setiap is child at home of links dianggap “child at home of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “child at home of is in” aktif. |
| **DR-184 Conclusion Count** | Untuk setiap is child at home of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “child at home of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-185 Stated Count** | Untuk setiap is child at home of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “child at home of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-186 Name** | Untuk setiap is spouse at home of links, name dihitung sebagai subject label, diikuti “ is a spouse at home of ”, diikuti object label. |
| **DR-187 Is Spouse At Home of is in** | Untuk setiap is spouse at home of links, is spouse at home of is in bernilai benar jika reasoning yang tertaut pada is spouse at home of links tersebut tergolong “spouse at home of is in”. |
| **DR-188 Is Spouse At Home of Stated Here** | Setiap is spouse at home of links dianggap “spouse at home of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse at home of is in” aktif. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | Untuk setiap is spouse at home of links, is spouse at home of from is spouse at home of paths count adalah jumlah is spouse at home of paths yang terkait dengan is spouse at home of links tersebut. |
| **DR-190 Is Spouse At Home of Holds** | Setiap is spouse at home of links dianggap “spouse at home of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse at home of stated here” aktif atau is spouse at home of from is spouse at home of paths count lebih dari 0. |
| **DR-191 Makes Home With is in** | Untuk setiap is spouse at home of links, makes home with is in bernilai benar jika reasoning yang tertaut pada is spouse at home of links tersebut tergolong “in”. |
| **DR-192 Subproperty is on** | Untuk setiap is spouse at home of links, subproperty is on bernilai benar jika reasoning yang tertaut pada is spouse at home of links tersebut tergolong “on”. |
| **DR-193 Makes Home With Holds** | Setiap is spouse at home of links dianggap memenuhi kondisi “makes home with holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object. |
| **DR-194 Is Spouse At Home of is Concluded** | Setiap is spouse at home of links dianggap “spouse at home of is concluded” jika semua kondisi berikut terpenuhi: penanda “spouse at home of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-195 Subject Label** | Untuk setiap is spouse at home of links, subject label adalah name dari subject yang tertaut pada is spouse at home of links tersebut. |
| **DR-196 Object Label** | Untuk setiap is spouse at home of links, object label adalah name dari object yang tertaut pada is spouse at home of links tersebut. |
| **DR-197 Is Spouse At Home of is Stated and in** | Setiap is spouse at home of links dianggap “spouse at home of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse at home of is in” aktif. |
| **DR-198 Conclusion Count** | Untuk setiap is spouse at home of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse at home of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-199 Stated Count** | Untuk setiap is spouse at home of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse at home of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-200 Name** | Untuk setiap lives at link, name dihitung sebagai subject label, diikuti “ lives at ”, diikuti object label. |
| **DR-201 Lives At is in** | Untuk setiap lives at link, lives at is in bernilai benar jika reasoning yang tertaut pada lives at link tersebut tergolong “in”. |
| **DR-202 Lives At Stated Here** | Setiap lives at link dianggap memenuhi kondisi “lives at stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “lives at is in” aktif. |
| **DR-203 Lives At From Has Home Links Count** | Untuk setiap lives at link, lives at from has home links count adalah jumlah has home links yang terkait dengan lives at link tersebut. |
| **DR-204 Lives At From Lives At Paths Count** | Untuk setiap lives at link, lives at from lives at paths count adalah jumlah lives at paths yang terkait dengan lives at link tersebut. |
| **DR-205 Lives At Holds** | Setiap lives at link dianggap memenuhi kondisi “lives at holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “lives at stated here” aktif, lives at from has home links count lebih dari 0, atau lives at from lives at paths count lebih dari 0. |
| **DR-206 Lives At is Concluded** | Setiap lives at link dianggap memenuhi kondisi “lives at is concluded” jika semua kondisi berikut terpenuhi: penanda “lives at holds” aktif dan penanda “stated” tidak aktif. |
| **DR-207 Subject Label** | Untuk setiap lives at link, subject label adalah name dari subject yang tertaut pada lives at link tersebut. |
| **DR-208 Object Label** | Untuk setiap lives at link, object label adalah name dari object yang tertaut pada lives at link tersebut. |
| **DR-209 Lives At is Stated and in** | Setiap lives at link dianggap memenuhi kondisi “lives at is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “lives at is in” aktif. |
| **DR-210 Conclusion Count** | Untuk setiap lives at link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “lives at is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-211 Stated Count** | Untuk setiap lives at link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “lives at is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-212 Name** | Untuk setiap is grandparent of links, name dihitung sebagai subject label, diikuti “ is grandparent of ”, diikuti object label. |
| **DR-213 Is Grandparent of is in** | Untuk setiap is grandparent of links, is grandparent of is in bernilai benar jika reasoning yang tertaut pada is grandparent of links tersebut tergolong “grandparent of is in”. |
| **DR-214 Is Grandparent of Stated Here** | Setiap is grandparent of links dianggap “grandparent of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | Untuk setiap is grandparent of links, is grandparent of from is grandparent of paths count adalah jumlah is grandparent of paths yang terkait dengan is grandparent of links tersebut. |
| **DR-216 Is Grandparent of Holds** | Setiap is grandparent of links dianggap “grandparent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “grandparent of stated here” aktif atau is grandparent of from is grandparent of paths count lebih dari 0. |
| **DR-217 Is Grandparent of is Concluded** | Setiap is grandparent of links dianggap “grandparent of is concluded” jika semua kondisi berikut terpenuhi: penanda “grandparent of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-218 Subject Label** | Untuk setiap is grandparent of links, subject label adalah name dari subject yang tertaut pada is grandparent of links tersebut. |
| **DR-219 Object Label** | Untuk setiap is grandparent of links, object label adalah name dari object yang tertaut pada is grandparent of links tersebut. |
| **DR-220 Is Grandparent of is Stated and in** | Setiap is grandparent of links dianggap “grandparent of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. |
| **DR-221 Conclusion Count** | Untuk setiap is grandparent of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “grandparent of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-222 Stated Count** | Untuk setiap is grandparent of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “grandparent of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-223 Name** | Untuk setiap is sibling of links, name dihitung sebagai subject label, diikuti “ is sibling of ”, diikuti object label. |
| **DR-224 Is Sibling of is in** | Untuk setiap is sibling of links, is sibling of is in bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “sibling of is in”. |
| **DR-225 Is Sibling of Stated Here** | Setiap is sibling of links dianggap “sibling of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. |
| **DR-226 Symmetric is on** | Untuk setiap is sibling of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “on”. |
| **DR-227 Is Sibling of Holds Reversed** | Setiap is sibling of links dianggap “sibling of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “sibling of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | Untuk setiap is sibling of links, is sibling of from is sibling of links reversed count adalah jumlah is sibling of links yang terkait dengan is sibling of links tersebut. |
| **DR-229 Is Sibling of Holds** | Setiap is sibling of links dianggap “sibling of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “sibling of stated here” aktif atau is sibling of from is sibling of links reversed count lebih dari 0. |
| **DR-230 Is Sibling of is Concluded** | Setiap is sibling of links dianggap “sibling of is concluded” jika semua kondisi berikut terpenuhi: penanda “sibling of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-231 Subject Label** | Untuk setiap is sibling of links, subject label adalah name dari subject yang tertaut pada is sibling of links tersebut. |
| **DR-232 Object Label** | Untuk setiap is sibling of links, object label adalah name dari object yang tertaut pada is sibling of links tersebut. |
| **DR-233 Is Sibling of is Stated and in** | Setiap is sibling of links dianggap “sibling of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. |
| **DR-234 Conclusion Count** | Untuk setiap is sibling of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “sibling of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-235 Stated Count** | Untuk setiap is sibling of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “sibling of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-236 Name** | Untuk setiap teaches at link, name dihitung sebagai subject label, diikuti “ teaches at ”, diikuti object label. |
| **DR-237 Teaches At is in** | Untuk setiap teaches at link, teaches at is in bernilai benar jika reasoning yang tertaut pada teaches at link tersebut tergolong “in”. |
| **DR-238 Teaches At Stated Here** | Setiap teaches at link dianggap memenuhi kondisi “teaches at stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches at is in” aktif. |
| **DR-239 Teaches At From Teaches At Paths Count** | Untuk setiap teaches at link, teaches at from teaches at paths count adalah jumlah teaches at paths yang terkait dengan teaches at link tersebut. |
| **DR-240 Teaches At Holds** | Setiap teaches at link dianggap memenuhi kondisi “teaches at holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “teaches at stated here” aktif atau teaches at from teaches at paths count lebih dari 0. |
| **DR-241 Teaches At is Concluded** | Setiap teaches at link dianggap memenuhi kondisi “teaches at is concluded” jika semua kondisi berikut terpenuhi: penanda “teaches at holds” aktif dan penanda “stated” tidak aktif. |
| **DR-242 Subject Label** | Untuk setiap teaches at link, subject label adalah name dari subject yang tertaut pada teaches at link tersebut. |
| **DR-243 Object Label** | Untuk setiap teaches at link, object label adalah name dari object yang tertaut pada teaches at link tersebut. |
| **DR-244 Teaches At is Stated and in** | Setiap teaches at link dianggap memenuhi kondisi “teaches at is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches at is in” aktif. |
| **DR-245 Conclusion Count** | Untuk setiap teaches at link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches at is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-246 Stated Count** | Untuk setiap teaches at link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches at is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-247 Name** | Untuk setiap is classmate of links, name dihitung sebagai subject label, diikuti “ is classmate of ”, diikuti object label. |
| **DR-248 Is Classmate of is in** | Untuk setiap is classmate of links, is classmate of is in bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “classmate of is in”. |
| **DR-249 Is Classmate of Stated Here** | Setiap is classmate of links dianggap “classmate of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. |
| **DR-250 Symmetric is on** | Untuk setiap is classmate of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “on”. |
| **DR-251 Is Classmate of Holds Reversed** | Setiap is classmate of links dianggap “classmate of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “classmate of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | Untuk setiap is classmate of links, is classmate of from is classmate of links reversed count adalah jumlah is classmate of links yang terkait dengan is classmate of links tersebut. |
| **DR-253 Is Classmate of Holds** | Setiap is classmate of links dianggap “classmate of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “classmate of stated here” aktif atau is classmate of from is classmate of links reversed count lebih dari 0. |
| **DR-254 Is Classmate of is Concluded** | Setiap is classmate of links dianggap “classmate of is concluded” jika semua kondisi berikut terpenuhi: penanda “classmate of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-255 Subject Label** | Untuk setiap is classmate of links, subject label adalah name dari subject yang tertaut pada is classmate of links tersebut. |
| **DR-256 Object Label** | Untuk setiap is classmate of links, object label adalah name dari object yang tertaut pada is classmate of links tersebut. |
| **DR-257 Is Classmate of is Stated and in** | Setiap is classmate of links dianggap “classmate of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. |
| **DR-258 Conclusion Count** | Untuk setiap is classmate of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “classmate of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-259 Stated Count** | Untuk setiap is classmate of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “classmate of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-260 Name** | Untuk setiap makes home with link, name dihitung sebagai subject label, diikuti “ makes their home with ”, diikuti object label. |
| **DR-261 Makes Home With is in** | Untuk setiap makes home with link, makes home with is in bernilai benar jika reasoning yang tertaut pada makes home with link tersebut tergolong “in”. |
| **DR-262 Makes Home With Stated Here** | Setiap makes home with link dianggap memenuhi kondisi “makes home with stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “makes home with is in” aktif. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | Untuk setiap makes home with link, makes home with from is child at home of links count adalah jumlah is child at home of links yang terkait dengan makes home with link tersebut. |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | Untuk setiap makes home with link, makes home with from is child at home of paths count adalah jumlah is child at home of paths yang terkait dengan makes home with link tersebut. |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | Untuk setiap makes home with link, makes home with from is spouse at home of links count adalah jumlah is spouse at home of links yang terkait dengan makes home with link tersebut. |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | Untuk setiap makes home with link, makes home with from is spouse at home of paths count adalah jumlah is spouse at home of paths yang terkait dengan makes home with link tersebut. |
| **DR-267 Holds Directly** | Setiap makes home with link dianggap memenuhi kondisi “holds directly” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “makes home with stated here” aktif, makes home with from is child at home of links count lebih dari 0, makes home with from is child at home of paths count lebih dari 0, makes home with from is spouse at home of links count lebih dari 0, atau makes home with from is spouse at home of paths count lebih dari 0. |
| **DR-268 Makes Home With Reach Count** | Untuk setiap makes home with link, makes home with reach count adalah jumlah vw makes home with links closure where holds directly yang terkait dengan makes home with link tersebut. |
| **DR-269 Transitive is on** | Untuk setiap makes home with link, transitive is on bernilai benar jika reasoning yang tertaut pada makes home with link tersebut tergolong “on”. |
| **DR-270 Makes Home With Holds** | Setiap makes home with link dianggap memenuhi kondisi “makes home with holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan makes home with reach count lebih dari 0. |
| **DR-271 Makes Home With is Concluded** | Setiap makes home with link dianggap memenuhi kondisi “makes home with is concluded” jika semua kondisi berikut terpenuhi: penanda “makes home with holds” aktif dan penanda “stated” tidak aktif. |
| **DR-272 Subject Label** | Untuk setiap makes home with link, subject label adalah name dari subject yang tertaut pada makes home with link tersebut. |
| **DR-273 Object Label** | Untuk setiap makes home with link, object label adalah name dari object yang tertaut pada makes home with link tersebut. |
| **DR-274 Makes Home With is Stated and in** | Setiap makes home with link dianggap memenuhi kondisi “makes home with is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “makes home with is in” aktif. |
| **DR-275 Conclusion Count** | Untuk setiap makes home with link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “makes home with is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-276 Stated Count** | Untuk setiap makes home with link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “makes home with is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-277 Name** | Untuk setiap plays at link, name dihitung sebagai subject label, diikuti “ plays at ”, diikuti object label. |
| **DR-278 Plays At is in** | Untuk setiap plays at link, plays at is in bernilai benar jika reasoning yang tertaut pada plays at link tersebut tergolong “in”. |
| **DR-279 Plays At Holds** | Setiap plays at link dianggap memenuhi kondisi “plays at holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. |
| **DR-280 Plays At is Concluded** | Setiap plays at link dianggap memenuhi kondisi “plays at is concluded” jika semua kondisi berikut terpenuhi: penanda “plays at holds” aktif dan penanda “stated” tidak aktif. |
| **DR-281 Subject Label** | Untuk setiap plays at link, subject label adalah name dari subject yang tertaut pada plays at link tersebut. |
| **DR-282 Object Label** | Untuk setiap plays at link, object label adalah name dari object yang tertaut pada plays at link tersebut. |
| **DR-283 Plays At is Stated and in** | Setiap plays at link dianggap memenuhi kondisi “plays at is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. |
| **DR-284 Conclusion Count** | Untuk setiap plays at link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “plays at is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-285 Stated Count** | Untuk setiap plays at link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “plays at is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-286 Name** | Untuk setiap teaches link, name dihitung sebagai subject label, diikuti “ teaches ”, diikuti object label. |
| **DR-287 Teaches is in** | Untuk setiap teaches link, teaches is in bernilai benar jika reasoning yang tertaut pada teaches link tersebut tergolong “in”. |
| **DR-288 Teaches Holds** | Setiap teaches link dianggap memenuhi kondisi “teaches holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. |
| **DR-289 Teaches is Concluded** | Setiap teaches link dianggap memenuhi kondisi “teaches is concluded” jika semua kondisi berikut terpenuhi: penanda “teaches holds” aktif dan penanda “stated” tidak aktif. |
| **DR-290 Subject Label** | Untuk setiap teaches link, subject label adalah name dari subject yang tertaut pada teaches link tersebut. |
| **DR-291 Object Label** | Untuk setiap teaches link, object label adalah name dari object yang tertaut pada teaches link tersebut. |
| **DR-292 Teaches is Stated and in** | Setiap teaches link dianggap memenuhi kondisi “teaches is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. |
| **DR-293 Conclusion Count** | Untuk setiap teaches link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-294 Stated Count** | Untuk setiap teaches link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-295 World Now** | Untuk setiap reasoning, world now dihitung sebagai jumlah detik dari clock set at hingga tanggal dan waktu saat ini dikali clock speed dibulatkan hingga 0 angka di belakang koma detik setelah clock instant jika semua kondisi berikut terpenuhi: penanda “clock is running” aktif dan clock set at memiliki nilai, dan dalam semua kasus lainnya clock instant jika clock instant memiliki nilai, dan dalam semua kasus lainnya nilai kosong. ⚠︎ mekanis <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | Untuk setiap reasoning, attends links conclusion count adalah nilai total conclusion count pada seluruh attends links yang terkait dengan reasoning tersebut. |
| **DR-297 Attends Links Stated Count** | Untuk setiap reasoning, attends links stated count adalah nilai total stated count pada seluruh attends links yang terkait dengan reasoning tersebut. |
| **DR-298 Has Home Links Conclusion Count** | Untuk setiap reasoning, has home links conclusion count adalah nilai total conclusion count pada seluruh has home links yang terkait dengan reasoning tersebut. |
| **DR-299 Has Home Links Stated Count** | Untuk setiap reasoning, has home links stated count adalah nilai total stated count pada seluruh has home links yang terkait dengan reasoning tersebut. |
| **DR-300 Individuals Conclusion Count** | Untuk setiap reasoning, individuals conclusion count adalah nilai total conclusion count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-301 Individuals Contradiction Count** | Untuk setiap reasoning, individuals contradiction count adalah nilai total contradiction count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-302 Individuals Stated Count** | Untuk setiap reasoning, individuals stated count adalah nilai total stated count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-303 Is Ancestor of Links Conclusion Count** | Untuk setiap reasoning, is ancestor of links conclusion count adalah nilai total conclusion count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. |
| **DR-304 Is Ancestor of Links Stated Count** | Untuk setiap reasoning, is ancestor of links stated count adalah nilai total stated count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. |
| **DR-305 Is Child At Home of Links Conclusion Count** | Untuk setiap reasoning, is child at home of links conclusion count adalah nilai total conclusion count pada seluruh is child at home of links yang terkait dengan reasoning tersebut. |
| **DR-306 Is Child At Home of Links Stated Count** | Untuk setiap reasoning, is child at home of links stated count adalah nilai total stated count pada seluruh is child at home of links yang terkait dengan reasoning tersebut. |
| **DR-307 Is Classmate of Links Conclusion Count** | Untuk setiap reasoning, is classmate of links conclusion count adalah nilai total conclusion count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. |
| **DR-308 Is Classmate of Links Stated Count** | Untuk setiap reasoning, is classmate of links stated count adalah nilai total stated count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. |
| **DR-309 Is Friend of Links Conclusion Count** | Untuk setiap reasoning, is friend of links conclusion count adalah nilai total conclusion count pada seluruh is friend of links yang terkait dengan reasoning tersebut. |
| **DR-310 Is Friend of Links Stated Count** | Untuk setiap reasoning, is friend of links stated count adalah nilai total stated count pada seluruh is friend of links yang terkait dengan reasoning tersebut. |
| **DR-311 Is Grandparent of Links Conclusion Count** | Untuk setiap reasoning, is grandparent of links conclusion count adalah nilai total conclusion count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. |
| **DR-312 Is Grandparent of Links Stated Count** | Untuk setiap reasoning, is grandparent of links stated count adalah nilai total stated count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. |
| **DR-313 Is Parent of Links Conclusion Count** | Untuk setiap reasoning, is parent of links conclusion count adalah nilai total conclusion count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-314 Is Parent of Links Contradiction Count** | Untuk setiap reasoning, is parent of links contradiction count adalah nilai total contradiction count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-315 Is Parent of Links Stated Count** | Untuk setiap reasoning, is parent of links stated count adalah nilai total stated count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-316 Is Sibling of Links Conclusion Count** | Untuk setiap reasoning, is sibling of links conclusion count adalah nilai total conclusion count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. |
| **DR-317 Is Sibling of Links Stated Count** | Untuk setiap reasoning, is sibling of links stated count adalah nilai total stated count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | Untuk setiap reasoning, is spouse at home of links conclusion count adalah nilai total conclusion count pada seluruh is spouse at home of links yang terkait dengan reasoning tersebut. |
| **DR-319 Is Spouse At Home of Links Stated Count** | Untuk setiap reasoning, is spouse at home of links stated count adalah nilai total stated count pada seluruh is spouse at home of links yang terkait dengan reasoning tersebut. |
| **DR-320 Is Spouse of Links Conclusion Count** | Untuk setiap reasoning, is spouse of links conclusion count adalah nilai total conclusion count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. |
| **DR-321 Is Spouse of Links Stated Count** | Untuk setiap reasoning, is spouse of links stated count adalah nilai total stated count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. |
| **DR-322 Lives At Links Conclusion Count** | Untuk setiap reasoning, lives at links conclusion count adalah nilai total conclusion count pada seluruh lives at links yang terkait dengan reasoning tersebut. |
| **DR-323 Lives At Links Stated Count** | Untuk setiap reasoning, lives at links stated count adalah nilai total stated count pada seluruh lives at links yang terkait dengan reasoning tersebut. |
| **DR-324 Makes Home With Links Conclusion Count** | Untuk setiap reasoning, makes home with links conclusion count adalah nilai total conclusion count pada seluruh makes home with links yang terkait dengan reasoning tersebut. |
| **DR-325 Makes Home With Links Stated Count** | Untuk setiap reasoning, makes home with links stated count adalah nilai total stated count pada seluruh makes home with links yang terkait dengan reasoning tersebut. |
| **DR-326 Plays At Links Conclusion Count** | Untuk setiap reasoning, plays at links conclusion count adalah nilai total conclusion count pada seluruh plays at links yang terkait dengan reasoning tersebut. |
| **DR-327 Plays At Links Stated Count** | Untuk setiap reasoning, plays at links stated count adalah nilai total stated count pada seluruh plays at links yang terkait dengan reasoning tersebut. |
| **DR-328 Teaches At Links Conclusion Count** | Untuk setiap reasoning, teaches at links conclusion count adalah nilai total conclusion count pada seluruh teaches at links yang terkait dengan reasoning tersebut. |
| **DR-329 Teaches At Links Stated Count** | Untuk setiap reasoning, teaches at links stated count adalah nilai total stated count pada seluruh teaches at links yang terkait dengan reasoning tersebut. |
| **DR-330 Teaches Links Conclusion Count** | Untuk setiap reasoning, teaches links conclusion count adalah nilai total conclusion count pada seluruh teaches links yang terkait dengan reasoning tersebut. |
| **DR-331 Teaches Links Stated Count** | Untuk setiap reasoning, teaches links stated count adalah nilai total stated count pada seluruh teaches links yang terkait dengan reasoning tersebut. |
| **DR-332 Bandstand Member Count** | Untuk setiap reasoning, bandstand member count adalah jumlah individuals dari reasoning tersebut yang tergolong “bandstand”. |
| **DR-333 Big School Member Count** | Untuk setiap reasoning, big school member count adalah jumlah individuals dari reasoning tersebut yang tergolong “big school”. |
| **DR-334 Big School Student Member Count** | Untuk setiap reasoning, big school student member count adalah jumlah individuals dari reasoning tersebut yang tergolong “big school student”. |
| **DR-335 Building Member Count** | Untuk setiap reasoning, building member count adalah jumlah individuals dari reasoning tersebut yang tergolong “building”. |
| **DR-336 Child At Home Member Count** | Untuk setiap reasoning, child at home member count adalah jumlah individuals dari reasoning tersebut yang tergolong “child at home”. |
| **DR-337 Empty Building Member Count** | Untuk setiap reasoning, empty building member count adalah jumlah individuals dari reasoning tersebut yang tergolong “empty building”. |
| **DR-338 Has No Home Stated Member Count** | Untuk setiap reasoning, has no home stated member count adalah jumlah individuals dari reasoning tersebut yang tergolong “has no home stated”. |
| **DR-339 House Member Count** | Untuk setiap reasoning, house member count adalah jumlah individuals dari reasoning tersebut yang tergolong “house”. |
| **DR-340 Juggles Member Count** | Untuk setiap reasoning, juggles member count adalah jumlah individuals dari reasoning tersebut yang tergolong “juggles”. |
| **DR-341 Not a Parent Member Count** | Untuk setiap reasoning, not a parent member count adalah jumlah individuals dari reasoning tersebut yang tergolong “not a parent”. |
| **DR-342 Person Member Count** | Untuk setiap reasoning, person member count adalah jumlah individuals dari reasoning tersebut yang tergolong “person”. |
| **DR-343 School Member Count** | Untuk setiap reasoning, school member count adalah jumlah individuals dari reasoning tersebut yang tergolong “school”. |
| **DR-344 Student Member Count** | Untuk setiap reasoning, student member count adalah jumlah individuals dari reasoning tersebut yang tergolong “student”. |
| **DR-345 Teacher Member Count** | Untuk setiap reasoning, teacher member count adalah jumlah individuals dari reasoning tersebut yang tergolong “teacher”. |
| **DR-346 Count of Stated Facts** | Untuk setiap reasoning, count of stated facts dihitung sebagai attends links stated count ditambah has home links stated count ditambah individuals stated count ditambah is ancestor of links stated count ditambah is child at home of links stated count ditambah is classmate of links stated count ditambah is friend of links stated count ditambah is grandparent of links stated count ditambah is parent of links stated count ditambah is sibling of links stated count ditambah is spouse at home of links stated count ditambah is spouse of links stated count ditambah lives at links stated count ditambah makes home with links stated count ditambah plays at links stated count ditambah teaches at links stated count ditambah teaches links stated count. |
| **DR-347 Count of Conclusions** | Untuk setiap reasoning, count of conclusions dihitung sebagai attends links conclusion count ditambah has home links conclusion count ditambah individuals conclusion count ditambah is ancestor of links conclusion count ditambah is child at home of links conclusion count ditambah is classmate of links conclusion count ditambah is friend of links conclusion count ditambah is grandparent of links conclusion count ditambah is parent of links conclusion count ditambah is sibling of links conclusion count ditambah is spouse at home of links conclusion count ditambah is spouse of links conclusion count ditambah lives at links conclusion count ditambah makes home with links conclusion count ditambah plays at links conclusion count ditambah teaches at links conclusion count ditambah teaches links conclusion count. |
| **DR-348 Count of Contradictions** | Untuk setiap reasoning, count of contradictions dihitung sebagai individuals contradiction count ditambah is parent of links contradiction count. |
| **DR-349 Count of Violations** | Untuk setiap reasoning, count of violations dihitung sebagai 0. |
| **DR-350 Is Consistent** | Setiap reasoning dianggap “consistent” jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of violations adalah 0. |
| **DR-351 Name** | Untuk setiap is spouse at home of paths, name dihitung sebagai path start label, diikuti “ is a spouse at home of ”, diikuti path end label. |
| **DR-352 Path Start** | Untuk setiap is spouse at home of paths, path start adalah subject dari upper yang tertaut pada is spouse at home of paths tersebut. |
| **DR-353 Path End** | Untuk setiap is spouse at home of paths, path end adalah object dari upper yang tertaut pada is spouse at home of paths tersebut. |
| **DR-354 Upper Holds** | Untuk setiap is spouse at home of paths, upper holds bernilai benar jika upper yang tertaut pada is spouse at home of paths tersebut tergolong “spouse of holds”. |
| **DR-355 Meets** | Setiap is spouse at home of paths dianggap memenuhi kondisi “meets” jika path start bukan path end. |
| **DR-356 Chain is on** | Untuk setiap is spouse at home of paths, chain is on bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “on”. |
| **DR-357 Start is Has No Home Stated** | Untuk setiap is spouse at home of paths, start is has no home stated bernilai benar jika path start yang tertaut pada is spouse at home of paths tersebut tergolong “has no home stated”. |
| **DR-358 Holds** | Setiap is spouse at home of paths dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “start is has no home stated” aktif. |
| **DR-359 Is Spouse At Home of is in** | Untuk setiap is spouse at home of paths, is spouse at home of is in bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “spouse at home of is in”. |
| **DR-360 Is Spouse At Home of Holds** | Setiap is spouse at home of paths dianggap “spouse at home of holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “spouse at home of is in” aktif. |
| **DR-361 Makes Home With is in** | Untuk setiap is spouse at home of paths, makes home with is in bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “in”. |
| **DR-362 Subproperty is on** | Untuk setiap is spouse at home of paths, subproperty is on bernilai benar jika reasoning yang tertaut pada is spouse at home of paths tersebut tergolong “on”. |
| **DR-363 Makes Home With Holds** | Setiap is spouse at home of paths dianggap memenuhi kondisi “makes home with holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif, penanda “spouse at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan path start bukan path end. |
| **DR-364 Path Start Label** | Untuk setiap is spouse at home of paths, path start label adalah subject label dari upper yang tertaut pada is spouse at home of paths tersebut. |
| **DR-365 Path End Label** | Untuk setiap is spouse at home of paths, path end label adalah object label dari upper yang tertaut pada is spouse at home of paths tersebut. |
| **DR-366 Name** | Untuk setiap is grandparent of paths, name dihitung sebagai path start label, diikuti “ is grandparent of ”, diikuti path end label, diikuti “ through ”, diikuti middle label. |
| **DR-367 Path Start** | Untuk setiap is grandparent of paths, path start adalah subject dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-368 Middle** | Untuk setiap is grandparent of paths, middle adalah object dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-369 Lower Start** | Untuk setiap is grandparent of paths, lower start adalah subject dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-370 Path End** | Untuk setiap is grandparent of paths, path end adalah object dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-371 Upper Holds** | Untuk setiap is grandparent of paths, upper holds bernilai benar jika upper yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. |
| **DR-372 Lower Holds** | Untuk setiap is grandparent of paths, lower holds bernilai benar jika lower yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. |
| **DR-373 Meets** | Setiap is grandparent of paths dianggap memenuhi kondisi “meets” jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. |
| **DR-374 Chain is on** | Untuk setiap is grandparent of paths, chain is on bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “on”. |
| **DR-375 Holds** | Setiap is grandparent of paths dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. |
| **DR-376 Is Grandparent of is in** | Untuk setiap is grandparent of paths, is grandparent of is in bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “grandparent of is in”. |
| **DR-377 Is Grandparent of Holds** | Setiap is grandparent of paths dianggap “grandparent of holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “grandparent of is in” aktif. |
| **DR-378 Path Start Label** | Untuk setiap is grandparent of paths, path start label adalah subject label dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-379 Middle Label** | Untuk setiap is grandparent of paths, middle label adalah object label dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-380 Path End Label** | Untuk setiap is grandparent of paths, path end label adalah object label dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-381 Name** | Untuk setiap is child at home of paths, name dihitung sebagai path start label, diikuti “ is a child at home of ”, diikuti path end label. |
| **DR-382 Path Start** | Untuk setiap is child at home of paths, path start adalah object dari upper yang tertaut pada is child at home of paths tersebut. |
| **DR-383 Path End** | Untuk setiap is child at home of paths, path end adalah subject dari upper yang tertaut pada is child at home of paths tersebut. |
| **DR-384 Upper Holds** | Untuk setiap is child at home of paths, upper holds bernilai benar jika upper yang tertaut pada is child at home of paths tersebut tergolong “child of holds reversed”. |
| **DR-385 Meets** | Setiap is child at home of paths dianggap memenuhi kondisi “meets” jika path start bukan path end. |
| **DR-386 Chain is on** | Untuk setiap is child at home of paths, chain is on bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “on”. |
| **DR-387 Start is Child At Home** | Untuk setiap is child at home of paths, start is child at home bernilai benar jika path start yang tertaut pada is child at home of paths tersebut tergolong “child at home”. |
| **DR-388 Holds** | Setiap is child at home of paths dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “start is child at home” aktif. |
| **DR-389 Is Child At Home of is in** | Untuk setiap is child at home of paths, is child at home of is in bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “child at home of is in”. |
| **DR-390 Is Child At Home of Holds** | Setiap is child at home of paths dianggap “child at home of holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “child at home of is in” aktif. |
| **DR-391 Makes Home With is in** | Untuk setiap is child at home of paths, makes home with is in bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “in”. |
| **DR-392 Subproperty is on** | Untuk setiap is child at home of paths, subproperty is on bernilai benar jika reasoning yang tertaut pada is child at home of paths tersebut tergolong “on”. |
| **DR-393 Makes Home With Holds** | Setiap is child at home of paths dianggap memenuhi kondisi “makes home with holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif, penanda “child at home of is in” aktif, penanda “makes home with is in” aktif, penanda “subproperty is on” aktif, dan path start bukan path end. |
| **DR-394 Path Start Label** | Untuk setiap is child at home of paths, path start label adalah object label dari upper yang tertaut pada is child at home of paths tersebut. |
| **DR-395 Path End Label** | Untuk setiap is child at home of paths, path end label adalah subject label dari upper yang tertaut pada is child at home of paths tersebut. |
| **DR-396 Name** | Untuk setiap lives at path, name dihitung sebagai path start label, diikuti “ lives at ”, diikuti path end label, diikuti “ through ”, diikuti middle label. |
| **DR-397 Path Start** | Untuk setiap lives at path, path start adalah subject dari upper yang tertaut pada lives at path tersebut. |
| **DR-398 Middle** | Untuk setiap lives at path, middle adalah object dari upper yang tertaut pada lives at path tersebut. |
| **DR-399 Lower Start** | Untuk setiap lives at path, lower start adalah subject dari lower yang tertaut pada lives at path tersebut. |
| **DR-400 Path End** | Untuk setiap lives at path, path end adalah object dari lower yang tertaut pada lives at path tersebut. |
| **DR-401 Upper Holds** | Untuk setiap lives at path, upper holds bernilai benar jika upper yang tertaut pada lives at path tersebut memenuhi kondisi “makes home with holds”. |
| **DR-402 Lower Holds** | Untuk setiap lives at path, lower holds bernilai benar jika lower yang tertaut pada lives at path tersebut memiliki “home holds”. |
| **DR-403 Meets** | Setiap lives at path dianggap memenuhi kondisi “meets” jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. |
| **DR-404 Chain is on** | Untuk setiap lives at path, chain is on bernilai benar jika reasoning yang tertaut pada lives at path tersebut tergolong “on”. |
| **DR-405 Holds** | Setiap lives at path dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. |
| **DR-406 Lives At is in** | Untuk setiap lives at path, lives at is in bernilai benar jika reasoning yang tertaut pada lives at path tersebut tergolong “in”. |
| **DR-407 Lives At Holds** | Setiap lives at path dianggap memenuhi kondisi “lives at holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “lives at is in” aktif. |
| **DR-408 Path Start Label** | Untuk setiap lives at path, path start label adalah subject label dari upper yang tertaut pada lives at path tersebut. |
| **DR-409 Middle Label** | Untuk setiap lives at path, middle label adalah object label dari upper yang tertaut pada lives at path tersebut. |
| **DR-410 Path End Label** | Untuk setiap lives at path, path end label adalah object label dari lower yang tertaut pada lives at path tersebut. |
| **DR-411 Name** | Untuk setiap teaches at path, name dihitung sebagai path start label, diikuti “ teaches at ”, diikuti path end label, diikuti “ through ”, diikuti middle label. |
| **DR-412 Path Start** | Untuk setiap teaches at path, path start adalah subject dari upper yang tertaut pada teaches at path tersebut. |
| **DR-413 Middle** | Untuk setiap teaches at path, middle adalah object dari upper yang tertaut pada teaches at path tersebut. |
| **DR-414 Lower Start** | Untuk setiap teaches at path, lower start adalah subject dari lower yang tertaut pada teaches at path tersebut. |
| **DR-415 Path End** | Untuk setiap teaches at path, path end adalah object dari lower yang tertaut pada teaches at path tersebut. |
| **DR-416 Upper Holds** | Untuk setiap teaches at path, upper holds bernilai benar jika upper yang tertaut pada teaches at path tersebut memenuhi kondisi “teaches holds”. |
| **DR-417 Lower Holds** | Untuk setiap teaches at path, lower holds bernilai benar jika lower yang tertaut pada teaches at path tersebut memenuhi kondisi “attends holds”. |
| **DR-418 Meets** | Setiap teaches at path dianggap memenuhi kondisi “meets” jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. |
| **DR-419 Chain is on** | Untuk setiap teaches at path, chain is on bernilai benar jika reasoning yang tertaut pada teaches at path tersebut tergolong “on”. |
| **DR-420 Holds** | Setiap teaches at path dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. |
| **DR-421 Teaches At is in** | Untuk setiap teaches at path, teaches at is in bernilai benar jika reasoning yang tertaut pada teaches at path tersebut tergolong “in”. |
| **DR-422 Teaches At Holds** | Setiap teaches at path dianggap memenuhi kondisi “teaches at holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “teaches at is in” aktif. |
| **DR-423 Path Start Label** | Untuk setiap teaches at path, path start label adalah subject label dari upper yang tertaut pada teaches at path tersebut. |
| **DR-424 Middle Label** | Untuk setiap teaches at path, middle label adalah object label dari upper yang tertaut pada teaches at path tersebut. |
| **DR-425 Path End Label** | Untuk setiap teaches at path, path end label adalah object label dari lower yang tertaut pada teaches at path tersebut. |

## 5 Ketertelusuran ke Skema

_Kolom ekspresi memuat definisi aturan dalam notasi Dokumentasi —
logika yang sama dengan yang disimpan dalam buku aturan, ditulis untuk pembaca bisnis._

| Elemen skema | Jenis | Ekspresi |
|----------------|------|------------|
| **Individuals.Name** | rumus | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | pencarian | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | rumus | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | pencarian | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | rumus | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | pencarian | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | rumus | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | agregasi | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | rumus | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | pencarian | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | rumus | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | pencarian | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | pencarian | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | rumus | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | agregasi | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | pencarian | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | rumus | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | pencarian | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | rumus | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | pencarian | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | rumus | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | pencarian | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | rumus | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | rumus | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | pencarian | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | rumus | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | agregasi | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | agregasi | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | agregasi | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | agregasi | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | agregasi | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | agregasi | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | agregasi | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | agregasi | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | agregasi | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | rumus | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | rumus | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | pencarian | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | rumus | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | rumus | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | pencarian | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | rumus | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | agregasi | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | rumus | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | rumus | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | agregasi | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | rumus | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | rumus | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | rumus | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | rumus | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | pencarian | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | rumus | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | agregasi | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | agregasi | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | rumus | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | pencarian | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | rumus | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | pencarian | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | rumus | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | pencarian | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | rumus | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | rumus | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | rumus | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | rumus | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | rumus | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | rumus | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | rumus | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | rumus | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | rumus | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | rumus | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | pencarian | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | rumus | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | rumus | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | rumus | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | rumus | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | rumus | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | rumus | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | rumus | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | rumus | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | rumus | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | rumus | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | rumus | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | rumus | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | rumus | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | rumus | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | pencarian | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | pencarian | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | pencarian | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | rumus | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | rumus | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | pencarian | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | rumus | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | rumus | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | rumus | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agregasi | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | pencarian | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | rumus | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | rumus | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | rumus | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | rumus | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | rumus | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | rumus | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | rumus | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | pencarian | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | rumus | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | rumus | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agregasi | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | rumus | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | rumus | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | rumus | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | rumus | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | rumus | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | rumus | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | pencarian | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | rumus | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | pencarian | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | rumus | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | rumus | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | rumus | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | rumus | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | rumus | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | rumus | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | pencarian | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | rumus | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | rumus | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agregasi | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | rumus | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | rumus | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | rumus | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | rumus | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | rumus | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | rumus | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | pencarian | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | rumus | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | pencarian | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | pencarian | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | rumus | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | rumus | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | rumus | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | rumus | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | rumus | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | pencarian | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | rumus | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agregasi | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | rumus | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agregasi | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | pencarian | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | rumus | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | rumus | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | rumus | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | rumus | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | rumus | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | rumus | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | pencarian | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | rumus | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | agregasi | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | rumus | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | pencarian | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | rumus | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | rumus | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | rumus | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | rumus | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | rumus | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | rumus | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | pencarian | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | rumus | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | agregasi | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | rumus | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | pencarian | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | rumus | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | rumus | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | rumus | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | rumus | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | rumus | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | rumus | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | pencarian | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | rumus | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | agregasi | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | agregasi | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | rumus | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | rumus | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | rumus | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | rumus | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | rumus | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | rumus | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | pencarian | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | rumus | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agregasi | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | rumus | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | rumus | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | rumus | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | rumus | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | rumus | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | rumus | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | pencarian | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | rumus | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | rumus | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agregasi | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | rumus | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | rumus | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | rumus | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | rumus | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | rumus | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | rumus | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | pencarian | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | rumus | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | agregasi | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | rumus | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | rumus | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | rumus | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | rumus | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | rumus | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | rumus | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | pencarian | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | rumus | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | rumus | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agregasi | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | rumus | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | rumus | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | rumus | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | rumus | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | rumus | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | rumus | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | pencarian | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | rumus | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | agregasi | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | agregasi | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | agregasi | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | agregasi | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | rumus | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | agregasi | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | pencarian | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | rumus | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | rumus | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | rumus | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | rumus | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | rumus | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | rumus | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | pencarian | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | rumus | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | rumus | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | rumus | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | rumus | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | rumus | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | rumus | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | pencarian | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | rumus | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | rumus | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | rumus | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | rumus | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | rumus | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | rumus | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | agregasi | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | agregasi | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | agregasi | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | agregasi | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | agregasi | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | agregasi | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agregasi | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agregasi | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agregasi | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | agregasi | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | agregasi | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | agregasi | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | agregasi | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | agregasi | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | agregasi | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | agregasi | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | agregasi | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | agregasi | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | agregasi | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | agregasi | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | agregasi | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | agregasi | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | agregasi | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | agregasi | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | agregasi | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agregasi | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | agregasi | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | agregasi | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | agregasi | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | agregasi | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agregasi | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agregasi | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | agregasi | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | agregasi | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agregasi | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agregasi | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | rumus | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | rumus | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | rumus | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | rumus | `0` |
| **Reasoning.IsConsistent** | rumus | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | rumus | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | pencarian | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | pencarian | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | pencarian | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | rumus | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | pencarian | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | rumus | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | pencarian | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | rumus | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | pencarian | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | rumus | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | pencarian | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | pencarian | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | rumus | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | pencarian | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | pencarian | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | pencarian | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | pencarian | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | pencarian | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | pencarian | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | rumus | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | rumus | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | pencarian | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | rumus | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | pencarian | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | pencarian | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | pencarian | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | rumus | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | pencarian | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | pencarian | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | pencarian | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | rumus | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | pencarian | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | rumus | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | pencarian | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | rumus | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | pencarian | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | rumus | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | pencarian | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | pencarian | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | rumus | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | pencarian | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | pencarian | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | pencarian | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | pencarian | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | pencarian | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | pencarian | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | rumus | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | rumus | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | pencarian | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | rumus | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | pencarian | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | pencarian | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | pencarian | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | rumus | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | pencarian | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | pencarian | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | pencarian | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | pencarian | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | pencarian | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | pencarian | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | rumus | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | rumus | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | pencarian | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | rumus | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | pencarian | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | pencarian | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | pencarian | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — notasi aturan bisnis deklaratif ciptaan **Ronald G. Ross** yang mengikuti konvensi **SBVR** — segera hadir. Sampai saat itu, halaman ini menampilkan dokumentasi biasa. [www.RonRoss.info](https://www.RonRoss.info)
