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
| Is Stated Bandstand | Bernilai benar jika teks kosong. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Bernilai benar jika teks kosong. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Bernilai benar jika teks kosong. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Bernilai benar jika teks kosong. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Bernilai benar jika teks kosong. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Bernilai benar jika teks kosong. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Atribut terdefinisi. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Atribut terdefinisi. | _hasAddress._ |
| Has Favorite Color | Atribut terdefinisi. | _hasFavoriteColor._ |
| Has Grade Level | Atribut terdefinisi. | _hasGradeLevel._ |
| Has Role | Atribut terdefinisi. | _hasRole._ |
| Is Juggler | Bernilai benar jika teks kosong. | _isJuggler._ |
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
| Empty Building Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “empty building class is in” aktif dan semua kondisi berikut terpenuhi: penanda “building” aktif dan empty building count adalah 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Friend of As Subject Count | Jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Jumlah is sibling of links dari individual tersebut yang tergolong “sibling of holds”. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Jumlah is spouse of links dari individual tersebut yang tergolong “spouse of holds”. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Friend of As Object Count | Jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: is friend of as subject count lebih dari 0; is parent of as subject count lebih dari 0; is sibling of as subject count lebih dari 0; is spouse of as subject count lebih dari 0; is friend of as object count lebih dari 0; is parent of as object count lebih dari 0; has address memiliki nilai; has favorite color memiliki nilai; atau is juggler, diikuti teks kosong memiliki nilai. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “student” aktif. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Person is part of the ontology._ |
| Is Person | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated person” aktif, penanda “person by domain” aktif, atau penanda “person by subclass” aktif. | _TRUE when this individual is a Person: stated, or concluded._ |
| Teacher Class is in | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teacher class is in” aktif dan penanda “stated teacher” aktif. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “bandstand” aktif dan penanda “stated bandstand” tidak aktif. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “building” aktif dan penanda “stated building” tidak aktif. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person” aktif dan penanda “stated person” tidak aktif. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school” aktif dan penanda “stated school” tidak aktif. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “student” aktif dan penanda “stated student” tidak aktif. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teacher” aktif dan penanda “stated teacher” tidak aktif. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Is Stated Bandstand and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated bandstand” aktif dan penanda “bandstand class is in” aktif. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated building” aktif dan penanda “building class is in” aktif. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Person and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated person” aktif dan penanda “person class is in” aktif. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated school” aktif dan penanda “school class is in” aktif. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated student” aktif dan penanda “student class is in” aktif. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated teacher” aktif dan penanda “teacher class is in” aktif. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “bandstand concluded” aktif, penanda “big school” aktif, penanda “big school student” aktif, penanda “building concluded” aktif, penanda “empty building” aktif, penanda “person concluded” aktif, penanda “school concluded” aktif, penanda “student concluded” aktif, dan penanda “teacher concluded” aktif. | _How many conclusions are counted on this row._ |
| Stated Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “stated bandstand and in” aktif; penanda “stated building and in” aktif; penanda “stated person and in” aktif; penanda “stated school and in” aktif; penanda “stated student and in” aktif; penanda “stated teacher and in” aktif; has address memiliki nilai; has favorite color memiliki nilai; has grade level memiliki nilai; has role memiliki nilai; dan is juggler, diikuti teks kosong memiliki nilai. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | 4 | true | — | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | true | — | — | true | — | true | — | — | false | false | false | false | false | false | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | world:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | 0 | true | — | 0 | 0 | 0 | 1 | 0 | 0 | true | false | true | true | true | — | — | — | true | — | — | — | false | false | false | false | false | false | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | world:bremen-musician-town | 3 Market Sq | — | 3 | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | 0 | true | — | 2 | 0 | 1 | 0 | 2 | 1 | true | true | true | true | true | — | — | — | true | — | true | — | false | false | false | false | false | false | 3 | 2 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is parent of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Is Stated As Inverse | Bernilai benar jika teks kosong. | — |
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
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is spouse of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is grandparent of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is ancestor of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is classmate of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ plays at ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| Is Stated | Bernilai benar jika teks kosong. | — |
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
| Is Symmetric | Bernilai benar jika teks kosong. | — |
| Is Transitive | Bernilai benar jika teks kosong. | — |
| Is Functional | Bernilai benar jika teks kosong. | — |
| Is Irreflexive | Bernilai benar jika teks kosong. | — |
| Is Asymmetric | Bernilai benar jika teks kosong. | — |
| Sub Property of | Atribut terdefinisi. | — |
| Disjoint With | Atribut terdefinisi. | — |
| Chain of | Atribut terdefinisi. | — |
| Domain Class | Atribut terdefinisi. | — |
| Range Class | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | Person | Person |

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
| Rows are Distinct | Bernilai benar jika teks kosong. | — |
| Is Functional | Bernilai benar jika teks kosong. | — |
| Is Symmetric | Bernilai benar jika teks kosong. | — |
| Is Transitive | Bernilai benar jika teks kosong. | — |
| Is Irreflexive | Bernilai benar jika teks kosong. | — |
| Is Asymmetric | Bernilai benar jika teks kosong. | — |
| Sub Property of | Atribut terdefinisi. | — |
| Disjoint With | Atribut terdefinisi. | — |
| Domain Class | Atribut terdefinisi. | — |
| Range Class | Atribut terdefinisi. | — |
| Intersection of | Atribut terdefinisi. | — |
| On Property | Atribut terdefinisi. | — |
| On Inverse | Bernilai benar jika teks kosong. | — |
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
| Object is Literal | Bernilai benar jika teks kosong. | — |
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
| Inverse is on | Bernilai benar jika teks kosong. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Bernilai benar jika teks kosong. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Bernilai benar jika teks kosong. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Bernilai benar jika teks kosong. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Bernilai benar jika teks kosong. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Bernilai benar jika teks kosong. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Bernilai benar jika teks kosong. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Bernilai benar jika teks kosong. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Bernilai benar jika teks kosong. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Bernilai benar jika teks kosong. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Bernilai benar jika teks kosong. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Bernilai benar jika teks kosong. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Bernilai benar jika teks kosong. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Bernilai benar jika teks kosong. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Bernilai benar jika teks kosong. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Bernilai benar jika teks kosong. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Bernilai benar jika teks kosong. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Bernilai benar jika teks kosong. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Bernilai benar jika teks kosong. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Bernilai benar jika teks kosong. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Bernilai benar jika teks kosong. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Bernilai benar jika teks kosong. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Bernilai benar jika teks kosong. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Empty Building Class is in | Bernilai benar jika teks kosong. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Person Class is in | Bernilai benar jika teks kosong. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Bernilai benar jika teks kosong. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Bernilai benar jika teks kosong. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Bernilai benar jika teks kosong. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Atribut terdefinisi. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Atribut terdefinisi. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Bernilai benar jika teks kosong. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Atribut terdefinisi. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Dihitung sebagai jumlah detik dari clock set at hingga tanggal dan waktu saat ini dikali clock speed dibulatkan hingga 0 angka di belakang koma detik setelah clock instant jika semua kondisi berikut terpenuhi: penanda “clock is running” aktif dan clock set at memiliki nilai, dan dalam semua kasus lainnya clock instant jika clock instant memiliki nilai, dan dalam semua kasus lainnya nilai kosong. ⚠︎ mekanis <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Atribut terdefinisi. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Nilai total conclusion count pada seluruh attends links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Nilai total stated count pada seluruh attends links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Nilai total conclusion count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Nilai total stated count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Nilai total conclusion count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Nilai total stated count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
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
| Is Spouse of Links Conclusion Count | Nilai total conclusion count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Nilai total stated count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Nilai total conclusion count pada seluruh plays at links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Nilai total stated count pada seluruh plays at links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Nilai total conclusion count pada seluruh teaches links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Nilai total stated count pada seluruh teaches links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “bandstand”. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “big school”. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “big school student”. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “building”. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Empty Building Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “empty building”. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Person Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “person”. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “school”. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “student”. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Jumlah individuals dari reasoning tersebut yang tergolong “teacher”. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Dihitung sebagai attends links stated count ditambah individuals stated count ditambah is ancestor of links stated count ditambah is classmate of links stated count ditambah is friend of links stated count ditambah is grandparent of links stated count ditambah is parent of links stated count ditambah is sibling of links stated count ditambah is spouse of links stated count ditambah plays at links stated count ditambah teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Dihitung sebagai attends links conclusion count ditambah individuals conclusion count ditambah is ancestor of links conclusion count ditambah is classmate of links conclusion count ditambah is friend of links conclusion count ditambah is grandparent of links conclusion count ditambah is parent of links conclusion count ditambah is sibling of links conclusion count ditambah is spouse of links conclusion count ditambah plays at links conclusion count ditambah teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Sama dengan is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Dihitung sebagai 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Bernilai benar jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of violations adalah 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Contoh data</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Empty Building Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Empty Building Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | false | true | false | true | false | true | true | true | false | false | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | — | 3 | 0 | 4 | 18 | 15 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 8 | 1 | 4 | 1 | 28 | 27 | 0 | 0 | true |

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
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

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
| On Inverse | Bernilai benar jika teks kosong. | _TRUE when the property is read backwards._ |
| Has Value | Atribut terdefinisi. | _The value, or the individual, the property must have._ |
| Some Values From | Atribut terdefinisi. | _The class at least one of the property's values must be of._ |
| Min Count | Atribut terdefinisi. | _The least number of the property's values._ |
| Min Count From | Atribut terdefinisi. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Atribut terdefinisi. | _The class the counted values must be of._ |
| Max Count | Atribut terdefinisi. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Bernilai benar jika teks kosong. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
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
- Setiap **is spouse of links** dapat merujuk pada satu **individual**
- Setiap **attends link** dapat merujuk pada satu **individual**
- Setiap **is grandparent of links** dapat merujuk pada satu **individual**
- Setiap **is sibling of links** dapat merujuk pada satu **individual**
- Setiap **is ancestor of links** dapat merujuk pada satu **individual**
- Setiap **is classmate of links** dapat merujuk pada satu **individual**
- Setiap **plays at link** dapat merujuk pada satu **individual**
- Setiap **teaches link** dapat merujuk pada satu **individual**
- Setiap **is grandparent of paths** dapat merujuk pada satu **is parent of links**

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
| **DR-24 Empty Building Count** | Untuk setiap individual, empty building count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-25 Empty Building Class is in** | Untuk setiap individual, empty building class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-26 Is Empty Building** | Setiap individual dianggap “empty building” jika semua kondisi berikut terpenuhi: penanda “empty building class is in” aktif dan semua kondisi berikut terpenuhi: penanda “building” aktif dan empty building count adalah 0. |
| **DR-27 Is Friend of As Subject Count** | Untuk setiap individual, is friend of as subject count adalah jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. |
| **DR-28 Is Parent of As Subject Count** | Untuk setiap individual, is parent of as subject count adalah jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. |
| **DR-29 Is Sibling of As Subject Count** | Untuk setiap individual, is sibling of as subject count adalah jumlah is sibling of links dari individual tersebut yang tergolong “sibling of holds”. |
| **DR-30 Is Spouse of As Subject Count** | Untuk setiap individual, is spouse of as subject count adalah jumlah is spouse of links dari individual tersebut yang tergolong “spouse of holds”. |
| **DR-31 Is Friend of As Object Count** | Untuk setiap individual, is friend of as object count adalah jumlah is friend of links dari individual tersebut yang tergolong “friend of holds”. |
| **DR-32 Is Parent of As Object Count** | Untuk setiap individual, is parent of as object count adalah jumlah is parent of links dari individual tersebut yang tergolong “parent of holds”. |
| **DR-33 Is Person by Domain** | Setiap individual dianggap “person by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: is friend of as subject count lebih dari 0; is parent of as subject count lebih dari 0; is sibling of as subject count lebih dari 0; is spouse of as subject count lebih dari 0; is friend of as object count lebih dari 0; is parent of as object count lebih dari 0; has address memiliki nilai; has favorite color memiliki nilai; atau is juggler, diikuti teks kosong memiliki nilai. |
| **DR-34 Is Person by Subclass** | Setiap individual dianggap “person by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “student” aktif. |
| **DR-35 Person Class is in** | Untuk setiap individual, person class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-36 Is Person** | Setiap individual dianggap “person” jika semua kondisi berikut terpenuhi: penanda “person class is in” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated person” aktif, penanda “person by domain” aktif, atau penanda “person by subclass” aktif. |
| **DR-37 Teacher Class is in** | Untuk setiap individual, teacher class is in bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “in”. |
| **DR-38 Is Teacher** | Setiap individual dianggap “teacher” jika semua kondisi berikut terpenuhi: penanda “teacher class is in” aktif dan penanda “stated teacher” aktif. |
| **DR-39 Is Bandstand Concluded** | Setiap individual dianggap “bandstand concluded” jika semua kondisi berikut terpenuhi: penanda “bandstand” aktif dan penanda “stated bandstand” tidak aktif. |
| **DR-40 Is Building Concluded** | Setiap individual dianggap “building concluded” jika semua kondisi berikut terpenuhi: penanda “building” aktif dan penanda “stated building” tidak aktif. |
| **DR-41 Is Person Concluded** | Setiap individual dianggap “person concluded” jika semua kondisi berikut terpenuhi: penanda “person” aktif dan penanda “stated person” tidak aktif. |
| **DR-42 Is School Concluded** | Setiap individual dianggap “school concluded” jika semua kondisi berikut terpenuhi: penanda “school” aktif dan penanda “stated school” tidak aktif. |
| **DR-43 Is Student Concluded** | Setiap individual dianggap “student concluded” jika semua kondisi berikut terpenuhi: penanda “student” aktif dan penanda “stated student” tidak aktif. |
| **DR-44 Is Teacher Concluded** | Setiap individual dianggap “teacher concluded” jika semua kondisi berikut terpenuhi: penanda “teacher” aktif dan penanda “stated teacher” tidak aktif. |
| **DR-45 Is Stated Bandstand and in** | Setiap individual dianggap “stated bandstand and in” jika semua kondisi berikut terpenuhi: penanda “stated bandstand” aktif dan penanda “bandstand class is in” aktif. |
| **DR-46 Is Stated Building and in** | Setiap individual dianggap “stated building and in” jika semua kondisi berikut terpenuhi: penanda “stated building” aktif dan penanda “building class is in” aktif. |
| **DR-47 Is Stated Person and in** | Setiap individual dianggap “stated person and in” jika semua kondisi berikut terpenuhi: penanda “stated person” aktif dan penanda “person class is in” aktif. |
| **DR-48 Is Stated School and in** | Setiap individual dianggap “stated school and in” jika semua kondisi berikut terpenuhi: penanda “stated school” aktif dan penanda “school class is in” aktif. |
| **DR-49 Is Stated Student and in** | Setiap individual dianggap “stated student and in” jika semua kondisi berikut terpenuhi: penanda “stated student” aktif dan penanda “student class is in” aktif. |
| **DR-50 Is Stated Teacher and in** | Setiap individual dianggap “stated teacher and in” jika semua kondisi berikut terpenuhi: penanda “stated teacher” aktif dan penanda “teacher class is in” aktif. |
| **DR-51 Conclusion Count** | Untuk setiap individual, conclusion count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “bandstand concluded” aktif, penanda “big school” aktif, penanda “big school student” aktif, penanda “building concluded” aktif, penanda “empty building” aktif, penanda “person concluded” aktif, penanda “school concluded” aktif, penanda “student concluded” aktif, dan penanda “teacher concluded” aktif. |
| **DR-52 Stated Count** | Untuk setiap individual, stated count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “stated bandstand and in” aktif; penanda “stated building and in” aktif; penanda “stated person and in” aktif; penanda “stated school and in” aktif; penanda “stated student and in” aktif; penanda “stated teacher and in” aktif; has address memiliki nilai; has favorite color memiliki nilai; has grade level memiliki nilai; has role memiliki nilai; dan is juggler, diikuti teks kosong memiliki nilai. |
| **DR-53 Name** | Untuk setiap is parent of links, name dihitung sebagai subject label, diikuti “ is parent of ”, diikuti object label. |
| **DR-54 Is Child of is in** | Untuk setiap is parent of links, is child of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “child of is in”. |
| **DR-55 Is Parent of is in** | Untuk setiap is parent of links, is parent of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “parent of is in”. |
| **DR-56 Inverse is on** | Untuk setiap is parent of links, inverse is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-57 Is Child of Holds Reversed** | Setiap is parent of links dianggap “child of holds reversed” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. |
| **DR-58 Is Parent of Holds** | Setiap is parent of links dianggap “parent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object. |
| **DR-59 Is Ancestor of is in** | Untuk setiap is parent of links, is ancestor of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “ancestor of is in”. |
| **DR-60 Subproperty is on** | Untuk setiap is parent of links, subproperty is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-61 Is Ancestor of Holds** | Setiap is parent of links dianggap “ancestor of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “ancestor of is in” aktif, penanda “parent of is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “ancestor of is in” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, penanda “subproperty is on” aktif, dan subject bukan object. |
| **DR-62 Is Child of is Concluded Reversed** | Setiap is parent of links dianggap “child of is concluded reversed” jika semua kondisi berikut terpenuhi: penanda “child of holds reversed” aktif dan penanda “stated as inverse” tidak aktif. |
| **DR-63 Is Parent of is Concluded** | Setiap is parent of links dianggap “parent of is concluded” jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-64 Is Parent of Meets is Spouse of Count** | Untuk setiap is parent of links, is parent of meets is spouse of count adalah jumlah is spouse of links yang terkait dengan is parent of links tersebut. |
| **DR-65 Disjoint is on** | Untuk setiap is parent of links, disjoint is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-66 Is Parent of Clashes is Spouse of** | Setiap is parent of links dianggap “parent of clashes is spouse of” jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan is parent of meets is spouse of count lebih dari 0. |
| **DR-67 Subject Label** | Untuk setiap is parent of links, subject label adalah name dari subject yang tertaut pada is parent of links tersebut. |
| **DR-68 Object Label** | Untuk setiap is parent of links, object label adalah name dari object yang tertaut pada is parent of links tersebut. |
| **DR-69 Is Child of is Stated and in** | Setiap is parent of links dianggap “child of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. |
| **DR-70 Is Parent of is Stated and in** | Setiap is parent of links dianggap “parent of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif. |
| **DR-71 Conclusion Count** | Untuk setiap is parent of links, conclusion count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is concluded reversed” aktif dan penanda “parent of is concluded” aktif. |
| **DR-72 Contradiction Count** | Untuk setiap is parent of links, contradiction count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “parent of clashes is spouse of” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-73 Stated Count** | Untuk setiap is parent of links, stated count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is stated and in” aktif dan penanda “parent of is stated and in” aktif. |
| **DR-74 Name** | Untuk setiap is friend of links, name dihitung sebagai subject label, diikuti “ is friend of ”, diikuti object label. |
| **DR-75 Is Friend of is in** | Untuk setiap is friend of links, is friend of is in bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “friend of is in”. |
| **DR-76 Is Friend of Stated Here** | Setiap is friend of links dianggap “friend of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. |
| **DR-77 Symmetric is on** | Untuk setiap is friend of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “on”. |
| **DR-78 Is Friend of Holds Reversed** | Setiap is friend of links dianggap “friend of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “friend of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-79 Is Friend of From is Friend of Links Reversed Count** | Untuk setiap is friend of links, is friend of from is friend of links reversed count adalah jumlah is friend of links yang terkait dengan is friend of links tersebut. |
| **DR-80 Is Friend of Holds** | Setiap is friend of links dianggap “friend of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “friend of stated here” aktif atau is friend of from is friend of links reversed count lebih dari 0. |
| **DR-81 Is Friend of is Concluded** | Setiap is friend of links dianggap “friend of is concluded” jika semua kondisi berikut terpenuhi: penanda “friend of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-82 Subject Label** | Untuk setiap is friend of links, subject label adalah name dari subject yang tertaut pada is friend of links tersebut. |
| **DR-83 Object Label** | Untuk setiap is friend of links, object label adalah name dari object yang tertaut pada is friend of links tersebut. |
| **DR-84 Is Friend of is Stated and in** | Setiap is friend of links dianggap “friend of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. |
| **DR-85 Conclusion Count** | Untuk setiap is friend of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “friend of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-86 Stated Count** | Untuk setiap is friend of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “friend of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-87 Name** | Untuk setiap is spouse of links, name dihitung sebagai subject label, diikuti “ is spouse of ”, diikuti object label. |
| **DR-88 Is Spouse of is in** | Untuk setiap is spouse of links, is spouse of is in bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “spouse of is in”. |
| **DR-89 Is Spouse of Stated Here** | Setiap is spouse of links dianggap “spouse of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. |
| **DR-90 Symmetric is on** | Untuk setiap is spouse of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “on”. |
| **DR-91 Is Spouse of Holds Reversed** | Setiap is spouse of links dianggap “spouse of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-92 Is Spouse of From is Spouse of Links Reversed Count** | Untuk setiap is spouse of links, is spouse of from is spouse of links reversed count adalah jumlah is spouse of links yang terkait dengan is spouse of links tersebut. |
| **DR-93 Is Spouse of Holds** | Setiap is spouse of links dianggap “spouse of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse of stated here” aktif atau is spouse of from is spouse of links reversed count lebih dari 0. |
| **DR-94 Is Spouse of is Concluded** | Setiap is spouse of links dianggap “spouse of is concluded” jika semua kondisi berikut terpenuhi: penanda “spouse of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-95 Subject Label** | Untuk setiap is spouse of links, subject label adalah name dari subject yang tertaut pada is spouse of links tersebut. |
| **DR-96 Object Label** | Untuk setiap is spouse of links, object label adalah name dari object yang tertaut pada is spouse of links tersebut. |
| **DR-97 Is Spouse of is Stated and in** | Setiap is spouse of links dianggap “spouse of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. |
| **DR-98 Conclusion Count** | Untuk setiap is spouse of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-99 Stated Count** | Untuk setiap is spouse of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-100 Name** | Untuk setiap attends link, name dihitung sebagai subject label, diikuti “ attends ”, diikuti object label. |
| **DR-101 Attends is in** | Untuk setiap attends link, attends is in bernilai benar jika reasoning yang tertaut pada attends link tersebut tergolong “in”. |
| **DR-102 Attends Holds** | Setiap attends link dianggap memenuhi kondisi “attends holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. |
| **DR-103 Subject is Student** | Untuk setiap attends link, subject is student bernilai benar jika subject yang tertaut pada attends link tersebut tergolong “student”. |
| **DR-104 Object is Big School** | Untuk setiap attends link, object is big school bernilai benar jika object yang tertaut pada attends link tersebut tergolong “big school”. |
| **DR-105 Attends is Concluded** | Setiap attends link dianggap memenuhi kondisi “attends is concluded” jika semua kondisi berikut terpenuhi: penanda “attends holds” aktif dan penanda “stated” tidak aktif. |
| **DR-106 Subject Label** | Untuk setiap attends link, subject label adalah name dari subject yang tertaut pada attends link tersebut. |
| **DR-107 Object Label** | Untuk setiap attends link, object label adalah name dari object yang tertaut pada attends link tersebut. |
| **DR-108 Attends is Stated and in** | Setiap attends link dianggap memenuhi kondisi “attends is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. |
| **DR-109 Conclusion Count** | Untuk setiap attends link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “attends is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-110 Stated Count** | Untuk setiap attends link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “attends is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-111 Name** | Untuk setiap is grandparent of links, name dihitung sebagai subject label, diikuti “ is grandparent of ”, diikuti object label. |
| **DR-112 Is Grandparent of is in** | Untuk setiap is grandparent of links, is grandparent of is in bernilai benar jika reasoning yang tertaut pada is grandparent of links tersebut tergolong “grandparent of is in”. |
| **DR-113 Is Grandparent of Stated Here** | Setiap is grandparent of links dianggap “grandparent of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. |
| **DR-114 Is Grandparent of From is Grandparent of Paths Count** | Untuk setiap is grandparent of links, is grandparent of from is grandparent of paths count adalah jumlah is grandparent of paths yang terkait dengan is grandparent of links tersebut. |
| **DR-115 Is Grandparent of Holds** | Setiap is grandparent of links dianggap “grandparent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “grandparent of stated here” aktif atau is grandparent of from is grandparent of paths count lebih dari 0. |
| **DR-116 Is Grandparent of is Concluded** | Setiap is grandparent of links dianggap “grandparent of is concluded” jika semua kondisi berikut terpenuhi: penanda “grandparent of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-117 Subject Label** | Untuk setiap is grandparent of links, subject label adalah name dari subject yang tertaut pada is grandparent of links tersebut. |
| **DR-118 Object Label** | Untuk setiap is grandparent of links, object label adalah name dari object yang tertaut pada is grandparent of links tersebut. |
| **DR-119 Is Grandparent of is Stated and in** | Setiap is grandparent of links dianggap “grandparent of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. |
| **DR-120 Conclusion Count** | Untuk setiap is grandparent of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “grandparent of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-121 Stated Count** | Untuk setiap is grandparent of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “grandparent of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-122 Name** | Untuk setiap is sibling of links, name dihitung sebagai subject label, diikuti “ is sibling of ”, diikuti object label. |
| **DR-123 Is Sibling of is in** | Untuk setiap is sibling of links, is sibling of is in bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “sibling of is in”. |
| **DR-124 Is Sibling of Stated Here** | Setiap is sibling of links dianggap “sibling of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. |
| **DR-125 Symmetric is on** | Untuk setiap is sibling of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “on”. |
| **DR-126 Is Sibling of Holds Reversed** | Setiap is sibling of links dianggap “sibling of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “sibling of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-127 Is Sibling of From is Sibling of Links Reversed Count** | Untuk setiap is sibling of links, is sibling of from is sibling of links reversed count adalah jumlah is sibling of links yang terkait dengan is sibling of links tersebut. |
| **DR-128 Is Sibling of Holds** | Setiap is sibling of links dianggap “sibling of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “sibling of stated here” aktif atau is sibling of from is sibling of links reversed count lebih dari 0. |
| **DR-129 Is Sibling of is Concluded** | Setiap is sibling of links dianggap “sibling of is concluded” jika semua kondisi berikut terpenuhi: penanda “sibling of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-130 Subject Label** | Untuk setiap is sibling of links, subject label adalah name dari subject yang tertaut pada is sibling of links tersebut. |
| **DR-131 Object Label** | Untuk setiap is sibling of links, object label adalah name dari object yang tertaut pada is sibling of links tersebut. |
| **DR-132 Is Sibling of is Stated and in** | Setiap is sibling of links dianggap “sibling of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. |
| **DR-133 Conclusion Count** | Untuk setiap is sibling of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “sibling of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-134 Stated Count** | Untuk setiap is sibling of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “sibling of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-135 Name** | Untuk setiap is ancestor of links, name dihitung sebagai subject label, diikuti “ is ancestor of ”, diikuti object label. |
| **DR-136 Is Ancestor of is in** | Untuk setiap is ancestor of links, is ancestor of is in bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “ancestor of is in”. |
| **DR-137 Is Ancestor of Stated Here** | Setiap is ancestor of links dianggap “ancestor of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. |
| **DR-138 Is Ancestor of From is Parent of Links Count** | Untuk setiap is ancestor of links, is ancestor of from is parent of links count adalah jumlah is parent of links yang terkait dengan is ancestor of links tersebut. |
| **DR-139 Holds Directly** | Setiap is ancestor of links dianggap memenuhi kondisi “holds directly” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “ancestor of stated here” aktif atau is ancestor of from is parent of links count lebih dari 0. |
| **DR-140 Is Ancestor of Reach Count** | Untuk setiap is ancestor of links, is ancestor of reach count adalah jumlah vw is ancestor of links closure where holds directly yang terkait dengan is ancestor of links tersebut. |
| **DR-141 Transitive is on** | Untuk setiap is ancestor of links, transitive is on bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “on”. |
| **DR-142 Is Ancestor of Holds** | Setiap is ancestor of links dianggap “ancestor of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan is ancestor of reach count lebih dari 0. |
| **DR-143 Is Ancestor of is Concluded** | Setiap is ancestor of links dianggap “ancestor of is concluded” jika semua kondisi berikut terpenuhi: penanda “ancestor of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-144 Subject Label** | Untuk setiap is ancestor of links, subject label adalah name dari subject yang tertaut pada is ancestor of links tersebut. |
| **DR-145 Object Label** | Untuk setiap is ancestor of links, object label adalah name dari object yang tertaut pada is ancestor of links tersebut. |
| **DR-146 Is Ancestor of is Stated and in** | Setiap is ancestor of links dianggap “ancestor of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. |
| **DR-147 Conclusion Count** | Untuk setiap is ancestor of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “ancestor of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-148 Stated Count** | Untuk setiap is ancestor of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “ancestor of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-149 Name** | Untuk setiap is classmate of links, name dihitung sebagai subject label, diikuti “ is classmate of ”, diikuti object label. |
| **DR-150 Is Classmate of is in** | Untuk setiap is classmate of links, is classmate of is in bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “classmate of is in”. |
| **DR-151 Is Classmate of Stated Here** | Setiap is classmate of links dianggap “classmate of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. |
| **DR-152 Symmetric is on** | Untuk setiap is classmate of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “on”. |
| **DR-153 Is Classmate of Holds Reversed** | Setiap is classmate of links dianggap “classmate of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “classmate of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-154 Is Classmate of From is Classmate of Links Reversed Count** | Untuk setiap is classmate of links, is classmate of from is classmate of links reversed count adalah jumlah is classmate of links yang terkait dengan is classmate of links tersebut. |
| **DR-155 Is Classmate of Holds** | Setiap is classmate of links dianggap “classmate of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “classmate of stated here” aktif atau is classmate of from is classmate of links reversed count lebih dari 0. |
| **DR-156 Is Classmate of is Concluded** | Setiap is classmate of links dianggap “classmate of is concluded” jika semua kondisi berikut terpenuhi: penanda “classmate of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-157 Subject Label** | Untuk setiap is classmate of links, subject label adalah name dari subject yang tertaut pada is classmate of links tersebut. |
| **DR-158 Object Label** | Untuk setiap is classmate of links, object label adalah name dari object yang tertaut pada is classmate of links tersebut. |
| **DR-159 Is Classmate of is Stated and in** | Setiap is classmate of links dianggap “classmate of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. |
| **DR-160 Conclusion Count** | Untuk setiap is classmate of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “classmate of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-161 Stated Count** | Untuk setiap is classmate of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “classmate of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-162 Name** | Untuk setiap plays at link, name dihitung sebagai subject label, diikuti “ plays at ”, diikuti object label. |
| **DR-163 Plays At is in** | Untuk setiap plays at link, plays at is in bernilai benar jika reasoning yang tertaut pada plays at link tersebut tergolong “in”. |
| **DR-164 Plays At Holds** | Setiap plays at link dianggap memenuhi kondisi “plays at holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. |
| **DR-165 Plays At is Concluded** | Setiap plays at link dianggap memenuhi kondisi “plays at is concluded” jika semua kondisi berikut terpenuhi: penanda “plays at holds” aktif dan penanda “stated” tidak aktif. |
| **DR-166 Subject Label** | Untuk setiap plays at link, subject label adalah name dari subject yang tertaut pada plays at link tersebut. |
| **DR-167 Object Label** | Untuk setiap plays at link, object label adalah name dari object yang tertaut pada plays at link tersebut. |
| **DR-168 Plays At is Stated and in** | Setiap plays at link dianggap memenuhi kondisi “plays at is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. |
| **DR-169 Conclusion Count** | Untuk setiap plays at link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “plays at is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-170 Stated Count** | Untuk setiap plays at link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “plays at is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-171 Name** | Untuk setiap teaches link, name dihitung sebagai subject label, diikuti “ teaches ”, diikuti object label. |
| **DR-172 Teaches is in** | Untuk setiap teaches link, teaches is in bernilai benar jika reasoning yang tertaut pada teaches link tersebut tergolong “in”. |
| **DR-173 Teaches Holds** | Setiap teaches link dianggap memenuhi kondisi “teaches holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. |
| **DR-174 Teaches is Concluded** | Setiap teaches link dianggap memenuhi kondisi “teaches is concluded” jika semua kondisi berikut terpenuhi: penanda “teaches holds” aktif dan penanda “stated” tidak aktif. |
| **DR-175 Subject Label** | Untuk setiap teaches link, subject label adalah name dari subject yang tertaut pada teaches link tersebut. |
| **DR-176 Object Label** | Untuk setiap teaches link, object label adalah name dari object yang tertaut pada teaches link tersebut. |
| **DR-177 Teaches is Stated and in** | Setiap teaches link dianggap memenuhi kondisi “teaches is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. |
| **DR-178 Conclusion Count** | Untuk setiap teaches link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-179 Stated Count** | Untuk setiap teaches link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-180 World Now** | Untuk setiap reasoning, world now dihitung sebagai jumlah detik dari clock set at hingga tanggal dan waktu saat ini dikali clock speed dibulatkan hingga 0 angka di belakang koma detik setelah clock instant jika semua kondisi berikut terpenuhi: penanda “clock is running” aktif dan clock set at memiliki nilai, dan dalam semua kasus lainnya clock instant jika clock instant memiliki nilai, dan dalam semua kasus lainnya nilai kosong. ⚠︎ mekanis <!-- rulespeak:reword --> |
| **DR-181 Attends Links Conclusion Count** | Untuk setiap reasoning, attends links conclusion count adalah nilai total conclusion count pada seluruh attends links yang terkait dengan reasoning tersebut. |
| **DR-182 Attends Links Stated Count** | Untuk setiap reasoning, attends links stated count adalah nilai total stated count pada seluruh attends links yang terkait dengan reasoning tersebut. |
| **DR-183 Individuals Conclusion Count** | Untuk setiap reasoning, individuals conclusion count adalah nilai total conclusion count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-184 Individuals Stated Count** | Untuk setiap reasoning, individuals stated count adalah nilai total stated count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-185 Is Ancestor of Links Conclusion Count** | Untuk setiap reasoning, is ancestor of links conclusion count adalah nilai total conclusion count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. |
| **DR-186 Is Ancestor of Links Stated Count** | Untuk setiap reasoning, is ancestor of links stated count adalah nilai total stated count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. |
| **DR-187 Is Classmate of Links Conclusion Count** | Untuk setiap reasoning, is classmate of links conclusion count adalah nilai total conclusion count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. |
| **DR-188 Is Classmate of Links Stated Count** | Untuk setiap reasoning, is classmate of links stated count adalah nilai total stated count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. |
| **DR-189 Is Friend of Links Conclusion Count** | Untuk setiap reasoning, is friend of links conclusion count adalah nilai total conclusion count pada seluruh is friend of links yang terkait dengan reasoning tersebut. |
| **DR-190 Is Friend of Links Stated Count** | Untuk setiap reasoning, is friend of links stated count adalah nilai total stated count pada seluruh is friend of links yang terkait dengan reasoning tersebut. |
| **DR-191 Is Grandparent of Links Conclusion Count** | Untuk setiap reasoning, is grandparent of links conclusion count adalah nilai total conclusion count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. |
| **DR-192 Is Grandparent of Links Stated Count** | Untuk setiap reasoning, is grandparent of links stated count adalah nilai total stated count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. |
| **DR-193 Is Parent of Links Conclusion Count** | Untuk setiap reasoning, is parent of links conclusion count adalah nilai total conclusion count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-194 Is Parent of Links Contradiction Count** | Untuk setiap reasoning, is parent of links contradiction count adalah nilai total contradiction count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-195 Is Parent of Links Stated Count** | Untuk setiap reasoning, is parent of links stated count adalah nilai total stated count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-196 Is Sibling of Links Conclusion Count** | Untuk setiap reasoning, is sibling of links conclusion count adalah nilai total conclusion count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. |
| **DR-197 Is Sibling of Links Stated Count** | Untuk setiap reasoning, is sibling of links stated count adalah nilai total stated count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. |
| **DR-198 Is Spouse of Links Conclusion Count** | Untuk setiap reasoning, is spouse of links conclusion count adalah nilai total conclusion count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. |
| **DR-199 Is Spouse of Links Stated Count** | Untuk setiap reasoning, is spouse of links stated count adalah nilai total stated count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. |
| **DR-200 Plays At Links Conclusion Count** | Untuk setiap reasoning, plays at links conclusion count adalah nilai total conclusion count pada seluruh plays at links yang terkait dengan reasoning tersebut. |
| **DR-201 Plays At Links Stated Count** | Untuk setiap reasoning, plays at links stated count adalah nilai total stated count pada seluruh plays at links yang terkait dengan reasoning tersebut. |
| **DR-202 Teaches Links Conclusion Count** | Untuk setiap reasoning, teaches links conclusion count adalah nilai total conclusion count pada seluruh teaches links yang terkait dengan reasoning tersebut. |
| **DR-203 Teaches Links Stated Count** | Untuk setiap reasoning, teaches links stated count adalah nilai total stated count pada seluruh teaches links yang terkait dengan reasoning tersebut. |
| **DR-204 Bandstand Member Count** | Untuk setiap reasoning, bandstand member count adalah jumlah individuals dari reasoning tersebut yang tergolong “bandstand”. |
| **DR-205 Big School Member Count** | Untuk setiap reasoning, big school member count adalah jumlah individuals dari reasoning tersebut yang tergolong “big school”. |
| **DR-206 Big School Student Member Count** | Untuk setiap reasoning, big school student member count adalah jumlah individuals dari reasoning tersebut yang tergolong “big school student”. |
| **DR-207 Building Member Count** | Untuk setiap reasoning, building member count adalah jumlah individuals dari reasoning tersebut yang tergolong “building”. |
| **DR-208 Empty Building Member Count** | Untuk setiap reasoning, empty building member count adalah jumlah individuals dari reasoning tersebut yang tergolong “empty building”. |
| **DR-209 Person Member Count** | Untuk setiap reasoning, person member count adalah jumlah individuals dari reasoning tersebut yang tergolong “person”. |
| **DR-210 School Member Count** | Untuk setiap reasoning, school member count adalah jumlah individuals dari reasoning tersebut yang tergolong “school”. |
| **DR-211 Student Member Count** | Untuk setiap reasoning, student member count adalah jumlah individuals dari reasoning tersebut yang tergolong “student”. |
| **DR-212 Teacher Member Count** | Untuk setiap reasoning, teacher member count adalah jumlah individuals dari reasoning tersebut yang tergolong “teacher”. |
| **DR-213 Count of Stated Facts** | Untuk setiap reasoning, count of stated facts dihitung sebagai attends links stated count ditambah individuals stated count ditambah is ancestor of links stated count ditambah is classmate of links stated count ditambah is friend of links stated count ditambah is grandparent of links stated count ditambah is parent of links stated count ditambah is sibling of links stated count ditambah is spouse of links stated count ditambah plays at links stated count ditambah teaches links stated count. |
| **DR-214 Count of Conclusions** | Untuk setiap reasoning, count of conclusions dihitung sebagai attends links conclusion count ditambah individuals conclusion count ditambah is ancestor of links conclusion count ditambah is classmate of links conclusion count ditambah is friend of links conclusion count ditambah is grandparent of links conclusion count ditambah is parent of links conclusion count ditambah is sibling of links conclusion count ditambah is spouse of links conclusion count ditambah plays at links conclusion count ditambah teaches links conclusion count. |
| **DR-215 Count of Contradictions** | Untuk setiap reasoning, count of contradictions sama dengan is parent of links contradiction count. |
| **DR-216 Count of Violations** | Untuk setiap reasoning, count of violations dihitung sebagai 0. |
| **DR-217 Is Consistent** | Setiap reasoning dianggap “consistent” jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of violations adalah 0. |
| **DR-218 Name** | Untuk setiap is grandparent of paths, name dihitung sebagai path start label, diikuti “ is grandparent of ”, diikuti path end label, diikuti “ through ”, diikuti middle label. |
| **DR-219 Path Start** | Untuk setiap is grandparent of paths, path start adalah subject dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-220 Middle** | Untuk setiap is grandparent of paths, middle adalah object dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-221 Lower Start** | Untuk setiap is grandparent of paths, lower start adalah subject dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-222 Path End** | Untuk setiap is grandparent of paths, path end adalah object dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-223 Upper Holds** | Untuk setiap is grandparent of paths, upper holds bernilai benar jika upper yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. |
| **DR-224 Lower Holds** | Untuk setiap is grandparent of paths, lower holds bernilai benar jika lower yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. |
| **DR-225 Meets** | Setiap is grandparent of paths dianggap memenuhi kondisi “meets” jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. |
| **DR-226 Chain is on** | Untuk setiap is grandparent of paths, chain is on bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “on”. |
| **DR-227 Holds** | Setiap is grandparent of paths dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. |
| **DR-228 Is Grandparent of is in** | Untuk setiap is grandparent of paths, is grandparent of is in bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “grandparent of is in”. |
| **DR-229 Is Grandparent of Holds** | Setiap is grandparent of paths dianggap “grandparent of holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “grandparent of is in” aktif. |
| **DR-230 Path Start Label** | Untuk setiap is grandparent of paths, path start label adalah subject label dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-231 Middle Label** | Untuk setiap is grandparent of paths, middle label adalah object label dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-232 Path End Label** | Untuk setiap is grandparent of paths, path end label adalah object label dari lower yang tertaut pada is grandparent of paths tersebut. |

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
| **Individuals.EmptyBuildingCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | pencarian | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | rumus | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.IsFriendOfAsSubjectCount** | agregasi | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | agregasi | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | agregasi | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | agregasi | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsFriendOfAsObjectCount** | agregasi | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | agregasi | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | rumus | `And(DomainRangeIsOn, Or(IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | rumus | `And(SubclassIsOn, IsStudent)` |
| **Individuals.PersonClassIsIn** | pencarian | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | rumus | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.TeacherClassIsIn** | pencarian | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | rumus | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | rumus | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | rumus | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | rumus | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | rumus | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | rumus | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | rumus | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.IsStatedBandstandAndIn** | rumus | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | rumus | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | rumus | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | rumus | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | rumus | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | rumus | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | rumus | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | rumus | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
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
| **Reasoning.IndividualsConclusionCount** | agregasi | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agregasi | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agregasi | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agregasi | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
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
| **Reasoning.IsSpouseOfLinksConclusionCount** | agregasi | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agregasi | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agregasi | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agregasi | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agregasi | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agregasi | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | rumus | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | rumus | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | rumus | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | rumus | `0` |
| **Reasoning.IsConsistent** | rumus | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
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

---

> **RuleSpeak®** — notasi aturan bisnis deklaratif ciptaan **Ronald G. Ross** yang mengikuti konvensi **SBVR** — segera hadir. Sampai saat itu, halaman ini menampilkan dokumentasi biasa. [www.RonRoss.info](https://www.RonRoss.info)
